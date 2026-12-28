"use client";

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { BIHAR_OUTLINE, DISTRICTS, HOME_DISTRICT } from './districts';
import Reveal from '@/components/Reveal';
import styles from './grassroots.module.css';

const HOME = DISTRICTS.findIndex((d) => d.name === HOME_DISTRICT);
const TOUR_STEP = 4500; // milliseconds per district

const capitalise = (word: string) => word[0].toUpperCase() + word.slice(1);
const control = 'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-ink text-ink transition-colors hover:bg-marigold dark:border-cream dark:text-cream dark:hover:text-ink';

/**
 * Illustrated district map. It tours the districts by itself until the visitor
 * picks one, starting from the foundation's home district.
 */
export default function BiharMap({ children }: { children: React.ReactNode }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mapRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(HOME);
  const [touring, setTouring] = useState(true);
  const isTouring = touring && !reduceMotion;
  const district = DISTRICTS[selected];
  const isHome = selected === HOME;

  useEffect(() => {
    if (!isTouring || !inView) return;
    const timer = setInterval(() => setSelected((i) => (i + 1) % DISTRICTS.length), TOUR_STEP);
    return () => clearInterval(timer);
  }, [isTouring, inView]);

  const pick = (index: number) => {
    setTouring(false);
    setSelected((index + DISTRICTS.length) % DISTRICTS.length);
  };

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-10 gap-y-10 px-6 pt-28 pb-20 md:px-8 lg:grid-cols-12 lg:pt-32 lg:pb-28">
      <div className="lg:col-span-5 lg:row-start-1">{children}</div>

      <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
        <div ref={mapRef} className="relative aspect-[710/496]">
          <img src="/mithila/bihar-districts.svg" alt="" className="absolute inset-0 h-full w-full drop-shadow-[0_18px_30px_rgba(27,20,64,0.25)]" />
          <svg viewBox="0 0 710 496" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <g transform="translate(19 5)" stroke="#1b1440" strokeLinejoin="round" strokeLinecap="round">
              {DISTRICTS.map((d, i) => (
                <motion.path
                  key={d.name}
                  d={d.path}
                  fill={d.fill}
                  strokeWidth={1.6}
                  className={styles.district}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.09, duration: 0.4 }}
                  onClick={() => pick(i)}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') pick(i); }}
                />
              ))}
              {/* The selected district lifts off the map */}
              <motion.path
                key={`lifted-${district.name}`}
                d={district.path}
                fill={district.fill}
                strokeWidth={3}
                className="pointer-events-none drop-shadow-[0_8px_5px_rgba(27,20,64,0.45)]"
                initial={{ y: 0 }}
                animate={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              />
              <motion.path
                d={BIHAR_OUTLINE}
                fill="none"
                strokeWidth={4}
                className="pointer-events-none dark:stroke-cream"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, ease: 'easeInOut' }}
              />
            </g>
          </svg>

          <ul aria-label="Districts">
            {DISTRICTS.map((d, i) => {
              const isSelected = i === selected;
              return (
                <li
                  key={d.name}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-[margin] duration-300 ${isSelected ? 'z-10 -mt-2' : ''}`}
                  style={{ left: `${(d.x / 710) * 100}%`, top: `${(d.y / 496) * 100}%` }}
                >
                  <button
                    type="button"
                    aria-label={d.name}
                    aria-pressed={isSelected}
                    onClick={() => pick(i)}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center sm:h-9 sm:w-9"
                  >
                    <span className={`relative flex items-center justify-center rounded-full border-2 border-ink ${i === HOME ? 'h-7 w-7 bg-white sm:h-9 sm:w-9' : 'h-3 w-3 bg-white sm:h-4 sm:w-4'} ${isSelected ? styles.pulse : ''}`}>
                      {i === HOME && <img src="/mithila/icons/hut.svg" alt="" className="relative h-4 w-4 sm:h-[22px] sm:w-[22px]" />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-5 text-center text-[14px] text-ink/80 dark:text-cream/80">
          The map shows stories from the Bihar Year Book 2026, not a list of our projects. Our home is Lakhisarai.
        </p>
      </div>

      <div className="relative lg:col-span-5 lg:row-start-2">
        {/* Peeks out below the card, clear of the text above it */}
        <div aria-hidden="true" className="absolute -right-16 -bottom-16 h-72 w-72 lg:-right-5 lg:-bottom-24">
          <div className={`${styles.rosette} relative h-full w-full`}>
            <img src="/mithila/wheel-petals.svg" alt="" className="absolute inset-0 scale-[1.8]" />
            <img src="/mithila/wheel-core.svg" alt="" className="absolute inset-0 scale-[1.8]" />
            <img src="/mithila/wheel-socket.svg" alt="" className="absolute inset-0 scale-[1.8]" />
          </div>
        </div>
        {/* Only the card itself rises: its text changes with every district and has its own fade */}
        <Reveal className="paint-rise glass-scene relative flex min-h-[290px] flex-col p-7" aria-live={isTouring ? 'off' : 'polite'}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={district.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="flex-grow"
            >
              <p className={`mb-3 w-fit rounded-full px-3 py-1 text-[13px] font-bold text-ink ${isHome ? 'bg-marigold' : 'border-2 border-ink/70 dark:border-cream/70 dark:text-cream'}`}>
                {isHome ? 'Home of BRAIN Foundation' : 'From the Year Book'}
              </p>
              <h2 className="mb-2 text-[32px] leading-tight text-ink dark:text-cream">{district.name}</h2>
              <p className="text-[16px] leading-relaxed text-ink/90 dark:text-cream/90">{district.story}</p>
              <p className="mt-3 text-[15px] font-semibold text-ink dark:text-cream">
                Read more in{' '}
                {district.months.map((month, i) => (
                  <span key={month}>
                    {i > 0 && (i === district.months.length - 1 ? ' and ' : ', ')}
                    <a href={`/yearbook-2026/${month}`} className="underline decoration-marigold decoration-[3px] underline-offset-4">{capitalise(month)}</a>
                  </span>
                ))}
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 flex items-center gap-2">
            <button type="button" className={control} aria-label="Previous district" onClick={() => pick(selected - 1)}>
              <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            </button>
            <button type="button" className={control} aria-label="Next district" onClick={() => pick(selected + 1)}>
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </button>
            {!reduceMotion && (
              <button type="button" className={control} aria-label={touring ? 'Pause the tour' : 'Tour the districts'} onClick={() => setTouring(!touring)}>
                <span className="material-symbols-outlined" aria-hidden="true">{touring ? 'pause' : 'play_arrow'}</span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
