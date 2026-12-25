"use client";

import React, { useRef, useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import JourneyButton from '@/components/home/JourneyButton';
import YearBookFeature from '@/components/home/YearBookFeature';
import FishWheel from '@/components/mithila/FishWheel';
import LotusLake from '@/components/mithila/LotusLake';
import PatternStrip from '@/components/mithila/PatternStrip';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { CMS_DATA } from '@/lib/data';

const PILLARS = [
  { href: '/research', icon: 'biotech', color: 'bg-[#1d6fa5]' },
  { href: '/grassroots', icon: 'nature_people', color: 'bg-[#1f7a4c]' },
  { href: '/bihar-mart', icon: 'storefront', color: 'bg-[#c2316a]' },
  { href: '/heritage-tours', icon: 'account_balance', color: 'bg-[#c8202f]' },
];

export default function HomePage() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const trackRef = useRef<HTMLElement>(null);
  const startRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [journeyReady, setJourneyReady] = useState(false);
  const boost = useMotionValue(0);

  return (
    <div className="relative min-h-screen flex flex-col">

      <Navigation />

      <main ref={trackRef} className="flex-grow relative">

        <JourneyButton
          trackRef={trackRef}
          startRef={startRef}
          wheelRef={wheelRef}
          onSpin={() => boost.set(0.45)}
          onReady={() => setJourneyReady(true)}
        />

        {/* 1. Hero */}
        <section className="relative h-screen min-h-[560px] w-full flex flex-col items-center justify-center overflow-hidden bg-[#26332b]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <video autoPlay loop muted playsInline poster="/hero-poster.jpg" className="absolute inset-0 w-full h-full object-cover">
              <source src="/hero-bg-720.mp4" type="video/mp4" media="(max-width: 768px)" />
              <source src="/hero-bg.mp4" type="video/mp4" />
            </video>
            {/* Darker behind the menu and headline, clearer over the fields */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/25" />
          </div>

          <motion.div className="relative text-center px-6 md:px-8 max-w-5xl mx-auto" style={{ opacity: heroOpacity }}>
            <h1 className="font-display text-[42px] sm:text-[60px] md:text-[84px] leading-[1.08] text-white drop-shadow-lg mb-6 text-balance">
              Bihar <span className="text-marigold">Rejuvenation</span> &<br className="hidden md:block" /> Innovation Network
            </h1>
            <p className="text-[18px] md:text-[22px] font-medium text-white drop-shadow max-w-2xl mx-auto text-balance">
              Building a knowledge-driven future for Bihar.
            </p>
          </motion.div>
          {/* The travelling button starts here. Until it is ready, a plain link takes its place. */}
          <div ref={startRef} className="relative mt-10 h-14 w-[250px] shrink-0">
            {!journeyReady && (
              <a href="#pillars" className="flex h-full items-center justify-center rounded-full bg-marigold text-[18px] font-bold text-ink">
                Explore Our Pillars
              </a>
            )}
          </div>
        </section>

        {/* 2. Knowledge-to-Impact Flywheel */}
        <section id="pillars" className="relative overflow-hidden bg-cream dark:bg-night">
          <PatternStrip />

          <div className="max-w-7xl mx-auto px-6 md:px-8 pt-20 md:pt-28 pb-24 md:pb-32">
            {/* z-30 keeps the text above the travelling button as they cross */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-30 pointer-events-none text-center mb-14"
            >
              <h2 className="font-display text-[36px] md:text-[54px] leading-[1.1] text-ink dark:text-cream mb-5 text-balance">
                The Knowledge-to-Impact Flywheel
              </h2>
              <p className="text-[18px] text-ink/80 dark:text-cream/80 max-w-2xl mx-auto leading-relaxed">
                Our ecosystem thrives on a continuous cycle of research, capacity building, and enterprise integration.
              </p>
            </motion.div>

            {/* Phone: wheel, then cards overlapping its lower edge. Wider: a card on each corner of the wheel. */}
            <div className="relative mx-auto max-w-[1000px] [--wheel:min(88vw,400px)] sm:[--wheel:500px] lg:[--wheel:680px] sm:h-[760px] lg:h-[720px]">
              <div ref={wheelRef} className="mx-auto w-[var(--wheel)] sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                <FishWheel boost={boost} className="w-full drop-shadow-[0_20px_40px_rgba(27,20,64,0.25)]" />
              </div>

              <div className="relative z-30 pointer-events-none grid grid-cols-1 gap-5 -mt-8 sm:mt-0 sm:h-full sm:grid-cols-2 sm:content-between sm:justify-between">
                {CMS_DATA.strategy.pillars.map((pillar, index) => {
                  const { href, icon, color } = PILLARS[index];
                  return (
                    <div
                      key={pillar.id}
                      className={`float-slow pointer-events-auto w-full max-w-[340px] mx-auto sm:mx-0 sm:max-w-[230px] lg:max-w-[260px] ${index % 2 ? 'sm:justify-self-end' : ''}`}
                      style={{ animationDelay: `${-2 * index}s` }}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6, delay: 0.1 * index }}
                        whileHover={{ y: -8, scale: 1.03, transition: { type: "spring", stiffness: 400, damping: 20 } }}
                        className="glass-scene h-full"
                      >
                        <Link href={href} className="flex h-full flex-col p-6">
                          <span className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink text-white ${color}`}>
                            <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
                          </span>
                          <h3 className="font-display text-[22px] leading-tight text-ink dark:text-cream mb-2">
                            {pillar.name.split('(')[0].trim()}
                          </h3>
                          <p className="text-[14px] leading-relaxed text-ink/85 dark:text-cream/85 line-clamp-3">
                            <span className="font-semibold">{pillar.items[0]?.title}:</span> {pillar.items[0]?.description}
                          </p>
                        </Link>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <PatternStrip tone="pink" />
        </section>

        {/* 3. Bihar Year Book */}
        <YearBookFeature />
        <PatternStrip tone="teal" />

        {/* 4. Closing scene */}
        <LotusLake>
          <div className="relative z-10 mx-auto max-w-[720px] px-6 pt-28 pb-[340px] xl:flex xl:min-h-[820px] xl:items-center xl:px-0 xl:py-24">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="glass-scene px-7 py-12 text-center md:px-14 md:py-16"
            >
              <h2 className="font-display text-[36px] md:text-[48px] leading-[1.1] text-ink dark:text-cream mb-6 text-balance">
                Connecting the Dots for Bihar
              </h2>
              <p className="text-[18px] leading-relaxed text-ink/90 dark:text-cream/90 mb-10">
                The BRAIN Foundation serves as the ultimate connective platform. We bring together academic rigor, pragmatic policymaking, and dynamic grassroots communities to co-create sustainable, inclusive growth across the state.
              </p>
              <Link href="/about" className="inline-block rounded-full bg-ink px-9 py-4 font-bold text-white transition-transform hover:-translate-y-0.5 dark:bg-marigold dark:text-ink">
                Read Our Story
              </Link>
            </motion.div>
          </div>
        </LotusLake>
        <PatternStrip />

      </main>

      <Footer />
    </div>
  );
}
