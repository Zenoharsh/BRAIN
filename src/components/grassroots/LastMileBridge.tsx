"use client";

import { useRef } from 'react';
import { motion, type MotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { CMS_DATA } from '@/lib/data';
import styles from './grassroots.module.css';

const PROGRAMMES = CMS_DATA.strategy.pillars[1].items.slice(0, 3);

const STOPS = [
  { title: 'State Intent', description: 'Policy documents, fund allocation, and administrative goals.', icon: 'account_balance', color: 'bg-[#1d6fa5]' },
  { ...PROGRAMMES[0], icon: 'devices', color: 'bg-[#c2316a]' },
  { ...PROGRAMMES[1], icon: 'gavel', color: 'bg-[#5a3492]' },
  { ...PROGRAMMES[2], icon: 'health_and_safety', color: 'bg-[#1f7a4c]' },
  { title: 'Citizen Experience', description: 'Empowered lives, accessible services, and informed communities.', icon: 'diversity_3', color: 'bg-[#c8202f]' },
];

const HEIGHT = 400;
const WATERLINE = 372;
const deckY = (t: number) => 250 - 70 * 4 * t * (1 - t);

const points = (width: number, dy = 0, steps = 40) =>
  Array.from({ length: steps + 1 }, (_, i) => `${((i / steps) * width).toFixed(1)} ${(deckY(i / steps) + dy).toFixed(1)}`);

interface BridgeProps {
  width: number;
  arches: number;
  progress: MotionValue<number>;
  className: string;
}

/** An arched bridge. The torch runner's position and the lit path follow `progress` (0 to 1). */
function Bridge({ width, arches, progress, className }: BridgeProps) {
  const span = width / arches;
  const x = useTransform(progress, (p) => width * (0.04 + 0.9 * p));
  const y = useTransform(progress, (p) => deckY(0.04 + 0.9 * p));
  const posts = arches * 4;

  const openings = Array.from({ length: arches }, (_, i) => {
    const left = i * span + span * 0.13;
    const right = (i + 1) * span - span * 0.13;
    const top = deckY((i + 0.5) / arches) + 44;
    return `M${left} ${WATERLINE + 30}V${top + 50}Q${left} ${top} ${(left + right) / 2} ${top}T${right} ${top + 50}V${WATERLINE + 30}Z`;
  }).join('');

  return (
    <svg viewBox={`0 0 ${width} ${HEIGHT}`} className={`relative block w-full overflow-visible ${className}`} aria-hidden="true">
      <g stroke="#1b1440" strokeLinejoin="round" strokeLinecap="round">
        <path d={`M${points(width).join('L')}V${WATERLINE + 30}H0Z${openings}`} fillRule="evenodd" fill="#ee6c2b" strokeWidth={3} />
        {/* Petals around each opening */}
        {Array.from({ length: arches }, (_, i) => {
          const cx = (i + 0.5) * span;
          const cy = deckY((i + 0.5) / arches) + 34;
          return <circle key={i} cx={cx} cy={cy} r={6} fill="#ffffff" strokeWidth={2} />;
        })}
        {/* Railing */}
        {Array.from({ length: posts + 1 }, (_, i) => {
          const t = i / posts;
          return (
            <g key={i}>
              <path d={`M${t * width} ${deckY(t)}v-26`} strokeWidth={3} />
              <circle cx={t * width} cy={deckY(t) - 30} r={5} fill={i % 2 ? '#e0457b' : '#f9bf24'} strokeWidth={2} />
            </g>
          );
        })}
        <path d={`M${points(width, -18).join('L')}`} fill="none" strokeWidth={3} />
        {/* Deck, and the part already crossed */}
        <path d={`M${points(width, 8).join('L')}`} fill="none" strokeWidth={24} strokeLinecap="butt" />
        <path d={`M${points(width, 8).join('L')}`} fill="none" stroke="#fdf3dc" strokeWidth={18} strokeLinecap="butt" />
        <motion.path d={`M${points(width, 8).join('L')}`} fill="none" stroke="#f6b21b" strokeWidth={18} strokeLinecap="butt" style={{ pathLength: progress }} />
      </g>
      <motion.g style={{ x, y }}>
        {/* Drawn at 646,296 in the year book; scaled so the feet stand on the deck */}
        <g transform="scale(0.56) translate(-650 -297)">
          <g className={styles.stride}>
            <image href="/mithila/bridge/runner.svg" x={553} y={78} width={190} height={222} />
            <image href="/mithila/bridge/flame.svg" x={713} y={51} width={40} height={68} className={styles.flame} />
          </g>
        </g>
      </motion.g>
    </svg>
  );
}

export default function LastMileBridge() {
  const bridgeRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: bridgeRef, offset: ['start 95%', 'end 55%'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });
  const progress = useTransform(smooth, (p) => (reduceMotion ? 1 : p));

  return (
    <section aria-labelledby="bridge-heading" className="relative overflow-hidden bg-[#c9e9f1] dark:bg-gradient-to-b dark:from-[#17103f] dark:to-[#4a2c6e]">
      {/* Hills */}
      <svg viewBox="0 0 1200 420" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[70px] h-[480px] w-full md:h-[640px]" aria-hidden="true">
        <g stroke="#1b1440" strokeWidth={3} vectorEffect="non-scaling-stroke">
          <path d="M-10 430V210Q160 20 330 190T700 170T1210 120V430Z" fill="#a8d45a" />
          <path d="M-10 430V320Q200 170 430 290T860 270T1210 260V430Z" fill="#6f9f2c" />
        </g>
      </svg>

      <div className="relative mx-auto max-w-7xl px-6 pt-20 md:px-8 lg:pt-28">
        <h2 id="bridge-heading" className="mb-12 text-center text-[38px] leading-tight text-ink dark:text-cream md:text-[54px]">The Last-Mile Bridge</h2>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STOPS.map((stop, i) => (
            <motion.li
              key={stop.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
              className="glass-scene p-5 last:sm:col-span-2 last:lg:col-span-1"
            >
              <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink text-white ${stop.color}`}>
                <span className="material-symbols-outlined" aria-hidden="true">{stop.icon}</span>
              </span>
              <h3 className="mb-2 font-display text-[21px] leading-tight text-ink dark:text-cream">{stop.title}</h3>
              <p className="text-[15px] leading-relaxed text-ink/90 dark:text-cream/90">{stop.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      <div ref={bridgeRef} className="relative mt-4">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[38%] overflow-hidden border-t-[3px] border-ink bg-[#0b5e78]">
          <div className={styles.waves} style={{ backgroundImage: 'url(/mithila/lake/waves-a.svg)' }} />
          <div className={styles.waves} style={{ backgroundImage: 'url(/mithila/lake/waves-b.svg)' }} />
        </div>
        <Bridge width={1200} arches={6} progress={progress} className="hidden pb-10 md:block" />
        <Bridge width={520} arches={3} progress={progress} className="pb-10 md:hidden" />
        <img src="/mithila/lake/lotus-pink.svg" alt="" className={`${styles.bob} absolute bottom-1 left-[8%] w-24 md:w-36`} />
        <img src="/mithila/lake/lotus-gold.svg" alt="" className={`${styles.bob} absolute right-[14%] bottom-2 w-16 [animation-delay:-2s] md:w-24`} />
      </div>
    </section>
  );
}
