"use client";

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { LakeScenery, LakeSun } from './LakeScenery';
import MedallionGame from './MedallionGame';
import styles from './LotusLake.module.css';

/**
 * The February lotus lake from the year book as a living backdrop. Children sit on top.
 * The sun is a button that opens a hidden game and `content` lets taps through to it.
 */
export default function LotusLake({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const sunRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  // Fully risen while the top of the lake is still well below the menu
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.3'] });
  const sunY = useTransform(scrollYProgress, [0.2, 1], [reduceMotion ? 0 : 420, 0]);

  const wasPlaying = useRef(false);
  useEffect(() => {
    // The page is hidden during the game, so the browser can't return focus by itself
    if (wasPlaying.current && !playing) sunRef.current?.focus({ preventScroll: true });
    wasPlaying.current = playing;
  }, [playing]);

  return (
    <>
      <section ref={ref} className={styles.scene}>
        <motion.div className={styles.sun} style={{ y: sunY }}>
          <LakeSun />
          <button ref={sunRef} type="button" aria-label="Play a hidden matching game" onClick={() => setPlaying(true)} className={styles.sunButton} />
        </motion.div>
        <LakeScenery />
        <div className={styles.content}>{children}</div>
      </section>
      {playing && <MedallionGame onClose={() => setPlaying(false)} />}
    </>
  );
}
