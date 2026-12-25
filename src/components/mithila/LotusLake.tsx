"use client";

import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import styles from './LotusLake.module.css';

const ART = '/mithila/lake';

// Negative delays start each bird partway across the sky
const BIRDS = [
  { top: 60, width: 54, delay: -14 },
  { top: 112, width: 36, delay: -17 },
  { top: 84, width: 30, delay: -36 },
];

const Art = ({ name, className }: { name: string; className: string }) => (
  <div className={className}>
    <img src={`${ART}/${name}.svg`} alt="" loading="lazy" draggable={false} className="block w-full" />
  </div>
);

/** The February lotus lake from the year book as a living backdrop. Children sit on top. */
export default function LotusLake({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const sunY = useTransform(scrollYProgress, [0.2, 1], [reduceMotion ? 0 : 420, 0]);

  return (
    <section ref={ref} className={styles.scene}>
      <div aria-hidden="true">
        <motion.div className={styles.sun} style={{ y: sunY }}>
          <img src={`${ART}/sun-rays.svg`} alt="" className={styles.rays} />
          <img src={`${ART}/sun-disc.svg`} alt="" />
        </motion.div>
        {BIRDS.map((bird) => (
          <div key={bird.top} className={styles.bird} style={{ top: bird.top, width: bird.width, animationDelay: `${bird.delay}s` }}>
            <img src={`${ART}/bird.svg`} alt="" />
          </div>
        ))}
        <div className={styles.water}>
          <div className={styles.waves} style={{ backgroundImage: `url(${ART}/waves-a.svg)` }} />
          <div className={styles.waves} style={{ backgroundImage: `url(${ART}/waves-b.svg)` }} />
        </div>
        <Art name="reeds-left" className={`${styles.reeds} ${styles.reedsLeft}`} />
        <Art name="reeds-right" className={`${styles.reeds} ${styles.reedsRight}`} />
        <Art name="stork-pink" className={`${styles.stork} ${styles.storkLeft}`} />
        <Art name="stork-tall" className={`${styles.stork} ${styles.storkRight}`} />
        <div className={styles.shallows} />
        <Art name="lotus-pink" className={`${styles.lotus} ${styles.lotusLeft}`} />
        <Art name="lotus-pink" className={`${styles.lotus} ${styles.lotusRight}`} />
        <Art name="lotus-gold" className={`${styles.lotus} ${styles.lotusGold}`} />
      </div>
      {children}
    </section>
  );
}
