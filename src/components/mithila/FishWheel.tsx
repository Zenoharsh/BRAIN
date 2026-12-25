"use client";

import { useRef } from 'react';
import { motion, type MotionValue, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// Fish positions, as a share of the wheel's width. Drawn facing left at the top.
const FISH = Array.from({ length: 12 }, (_, i) => {
  const angle = i * 30;
  const rad = (angle * Math.PI) / 180;
  const radius = 248 / 716;
  return {
    angle,
    left: `${((0.5 + radius * Math.sin(rad)) * 100).toFixed(3)}%`,
    top: `${((0.5 - radius * Math.cos(rad)) * 100).toFixed(3)}%`,
    src: `/mithila/fish-${(i % 4) + 1}.svg`,
  };
});

const IDLE_SPEED = 0.004; // degrees per millisecond: one turn every 90 seconds
const layer = 'absolute inset-0 h-full w-full select-none';

interface FishWheelProps {
  /** Extra spin in degrees per millisecond. Set it to push the wheel; it eases back to rest. */
  boost: MotionValue<number>;
  className?: string;
}

/**
 * The fish wheel from the Bihar Year Book cover, split into layers that turn
 * at different speeds. It idles slowly and turns further as the page scrolls.
 */
export default function FishWheel({ boost, className = '' }: FishWheelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const spin = useMotionValue(0);
  const drift = useRef(0);

  useAnimationFrame((_, delta) => {
    if (!inView || reduceMotion) return;
    const step = Math.min(delta, 50); // avoid a jump after the tab was in the background
    drift.current += step * (IDLE_SPEED + boost.get());
    boost.set(boost.get() * Math.exp(-step / 900));
    spin.set(drift.current + scrollY.get() * 0.05);
  });

  const shoal = useTransform(spin, (v) => -v);
  const rim = useTransform(spin, (v) => v * 0.4);
  const petals = useTransform(spin, (v) => v * 0.9);
  const core = useTransform(spin, (v) => -v * 1.3);

  return (
    <div ref={ref} aria-hidden="true" className={`relative aspect-square ${className}`}>
      <motion.img src="/mithila/wheel-rim.svg" alt="" draggable={false} className={layer} style={{ rotate: rim }} />
      <motion.div className={layer} style={{ rotate: shoal }}>
        <img src="/mithila/wheel-flowers.svg" alt="" draggable={false} className={layer} />
        {FISH.map((fish, i) => (
          <div key={fish.angle} className="absolute h-0 w-0" style={{ left: fish.left, top: fish.top, rotate: `${fish.angle}deg` }}>
            <img
              src={fish.src}
              alt=""
              draggable={false}
              className="fish max-w-none select-none"
              style={{ animationDelay: `${-0.37 * i}s` }}
            />
          </div>
        ))}
      </motion.div>
      <motion.img src="/mithila/wheel-petals.svg" alt="" draggable={false} className={layer} style={{ rotate: petals }} />
      <motion.img src="/mithila/wheel-core.svg" alt="" draggable={false} className={layer} style={{ rotate: core }} />
      <img src="/mithila/wheel-socket.svg" alt="" draggable={false} className={layer} />
    </div>
  );
}
