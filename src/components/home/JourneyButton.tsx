"use client";

import { useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

const PILL = { width: 250, height: 56 };
const HUB_SHARE = 0.245; // hub diameter as a share of the wheel's width; fills the empty centre

const mix = (from: number, to: number, t: number) => from + (to - from) * Math.min(1, Math.max(0, t));

interface JourneyButtonProps {
  /** Positioned ancestor that contains both the hero and the wheel. */
  trackRef: RefObject<HTMLElement | null>;
  /** Empty box in the hero that marks where the button starts. */
  startRef: RefObject<HTMLElement | null>;
  /** The wheel whose centre the button lands on. */
  wheelRef: RefObject<HTMLElement | null>;
  onSpin: () => void;
  /** Called once the button is in place, so the static link under it can hide. */
  onReady: () => void;
}

/**
 * The hero's "Explore Our Pillars" button. It sticks to the middle of the
 * screen while scrolling, shrinks to a small sun, then settles into the empty
 * centre of the fish wheel as its BRAIN hub. Start and end are measured, so it lands on the wheel's
 * centre at any screen size.
 */
export default function JourneyButton({ trackRef, startRef, wheelRef, onSpin, onReady }: JourneyButtonProps) {
  const [path, setPath] = useState<{ start: number; end: number; hub: number } | null>(null);
  const landing = useRef(1); // scroll position at which the button reaches the wheel
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const [landed, setLanded] = useState(false);

  const update = (y: number) => {
    const p = Math.min(1, Math.max(0, y / landing.current));
    progress.set(p);
    setLanded(p > 0.97);
  };
  useMotionValueEvent(scrollY, 'change', update);

  useEffect(() => {
    const track = trackRef.current;
    const startBox = startRef.current;
    const wheel = wheelRef.current;
    if (!track || !startBox || !wheel) return;

    const measure = () => {
      const top = track.getBoundingClientRect().top;
      const centre = (el: HTMLElement) => {
        const box = el.getBoundingClientRect();
        return box.top - top + box.height / 2;
      };
      const end = centre(wheel);
      landing.current = Math.max(1, end + top + window.scrollY - window.innerHeight / 2);
      setPath({ start: centre(startBox), end, hub: Math.round(wheel.offsetWidth * HUB_SHARE) });
      update(window.scrollY);
      onReady();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(wheel);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refs, motion values and callbacks are stable
  }, []);

  // First half: pill narrows to a sun. Second half: sun grows into the hub.
  const grow = (p: number, from: number) => {
    if (p < 0.45) return `${mix(from, PILL.height, p / 0.45)}px`;
    const t = Math.min(1, Math.max(0, (p - 0.6) / 0.4));
    return `calc(${PILL.height * (1 - t)}px + ${t} * var(--hub))`;
  };
  const width = useTransform(progress, (p) => grow(p, PILL.width));
  const height = useTransform(progress, (p) => grow(p, PILL.height));
  const backgroundColor = useTransform(progress, [0.75, 0.97], ['#f6b21b', '#1b1440']);
  const borderColor = useTransform(progress, [0.3, 0.45, 0.8, 0.97], ['#f6b21b', '#1b1440', '#1b1440', '#f6b21b']);
  const labelOpacity = useTransform(progress, [0, 0.2], [1, 0]);
  const faceOpacity = useTransform(progress, [0.3, 0.45, 0.8, 0.92], [0, 1, 1, 0]);
  const hubOpacity = useTransform(progress, [0.85, 1], [0, 1]);

  if (!path) return null;

  return (
    <div
      className="pointer-events-none absolute inset-x-0 z-20"
      style={{
        top: path.start - path.hub / 2,
        height: path.end - path.start + path.hub,
        ['--hub' as string]: `${path.hub}px`,
      }}
    >
      <div className="sticky flex h-[var(--hub)] items-center justify-center" style={{ top: 'calc(50vh - var(--hub) / 2)' }}>
        <motion.button
          type="button"
          aria-label={landed ? 'Spin the wheel' : 'Explore our pillars'}
          onClick={() => (landed ? onSpin() : window.scrollTo({ top: landing.current, behavior: 'smooth' }))}
          whileTap={{ scale: 0.94 }}
          style={{ width, height, backgroundColor, borderColor }}
          className="pointer-events-auto relative flex cursor-pointer items-center justify-center overflow-hidden rounded-full border-[3px] shadow-[0_10px_36px_rgba(27,20,64,0.35)]"
        >
          <motion.span style={{ opacity: labelOpacity }} className="absolute whitespace-nowrap text-[18px] font-bold text-ink">
            Explore Our Pillars
          </motion.span>
          <motion.img src="/mithila/sun-face.svg" alt="" draggable={false} style={{ opacity: faceOpacity }} className="absolute h-[88%] max-w-none" />
          <motion.span style={{ opacity: hubOpacity, fontSize: 'calc(var(--hub) * 0.21)' }} className="absolute font-display leading-none text-white">
            BRAIN
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}
