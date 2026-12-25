"use client";

import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BanyanScene from '@/components/grassroots/BanyanScene';
import BiharMap from '@/components/grassroots/BiharMap';
import LastMileBridge from '@/components/grassroots/LastMileBridge';
import PatternStrip from '@/components/mithila/PatternStrip';
import { motion } from 'framer-motion';
import { mailto } from '@/lib/contact';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, delay },
});

const Medallion = ({ icon, color }: { icon: string; color: string }) => (
  <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-ink text-white ${color}`}>
    <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
  </span>
);

const heading = 'font-display leading-tight text-ink dark:text-cream';
const body = 'leading-relaxed text-ink/90 dark:text-cream/90';

export default function GrassrootsPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-grow">

        {/* 1. Heading and map */}
        <section className="relative overflow-hidden bg-cream dark:bg-night">
          <BiharMap>
            <p className="mb-4 text-[17px] font-bold text-[#17573a] dark:text-[#a8d45a]">Pillar 2</p>
            <h1 className="mb-5 text-[clamp(32px,10.2vw,60px)] leading-[1.04] text-ink dark:text-cream">
              Rural &amp; Social <span className="text-[#17573a] dark:text-[#a8d45a]">Transformation</span>
            </h1>
            <p className="max-w-xl text-[18px] leading-relaxed text-ink/90 dark:text-cream/90">
              We bridge the critical gap between macro-level policies and on-the-ground reality. Discover how state intent translates into daily citizen experiences.
            </p>
          </BiharMap>
          <PatternStrip tone="teal" />
        </section>

        {/* 2. The bridge */}
        <LastMileBridge />
        <PatternStrip />

        {/* 3. Programmes under the banyan */}
        <BanyanScene>
          <div className="mx-auto max-w-7xl px-6 pt-20 pb-[250px] md:px-8 lg:pt-28 lg:pb-[290px]">
            <h2 className="mb-10 text-[38px] leading-tight text-cream md:text-[54px]">Empowering the Ecosystem</h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
              <motion.div {...rise()} className="glass-scene p-7 md:col-span-6 md:p-9 lg:col-span-4">
                <Medallion icon="group_add" color="bg-[#1d6fa5]" />
                <h3 className={`${heading} mt-5 mb-3 text-[30px]`}>Community Leadership Programs</h3>
                <p className={`${body} mb-6 max-w-xl text-[17px]`}>
                  We invest in local leaders. Through targeted workshops, women empowerment drives, and entrepreneurial training, we build the human capital necessary to sustain rural development.
                </p>
                <ul className="mb-7 space-y-3 font-semibold text-ink dark:text-cream">
                  {['Panchayat Governance Training', 'Women Entrepreneurs Network', 'Youth Skill Mapping'].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="material-symbols-outlined flex h-6 w-6 items-center justify-center rounded-full bg-marigold !text-[17px] text-ink" aria-hidden="true">check</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href={mailto('Community Leadership Programs')} className="btn-ink px-7 py-3">Ask about this programme</a>
              </motion.div>

              <motion.div {...rise(0.1)} className="glass-scene p-7 md:col-span-6 md:p-9 lg:col-span-2">
                <Medallion icon="school" color="bg-[#1f7a4c]" />
                <h3 className={`${heading} mt-5 mb-3 text-[26px]`}>Educational Support &amp; Learning</h3>
                <p className={`${body} text-[16px]`}>
                  Redesigning the learning ecosystem. We support &lsquo;Jan Shiksha&rsquo; night schools for working adults and provide critical learning materials to under-resourced public schools.
                </p>
              </motion.div>

              {[
                { title: 'Diaspora Connect', text: 'Engaging global Biharis to fund local initiatives.', icon: 'public', color: 'bg-[#c2316a]', subject: 'Diaspora Connect' },
                { title: 'Get Involved', text: 'Join our volunteering network.', icon: 'handshake', color: 'bg-[#c8202f]', subject: 'Volunteering' },
              ].map((item, i) => (
                <motion.a
                  key={item.title}
                  {...rise(0.1 * i)}
                  whileHover={{ y: -6 }}
                  href={mailto(item.subject)}
                  className="glass-scene group flex items-center gap-5 p-6 md:col-span-3"
                >
                  <Medallion icon={item.icon} color={item.color} />
                  <span className="flex-grow">
                    <span className={`${heading} mb-1 block text-[23px]`}>{item.title}</span>
                    <span className={`${body} block text-[16px]`}>{item.text}</span>
                  </span>
                  <span className="material-symbols-outlined text-ink transition-transform group-hover:translate-x-1 dark:text-cream" aria-hidden="true">arrow_forward</span>
                </motion.a>
              ))}
            </div>
          </div>
        </BanyanScene>

      </main>

      <Footer />
    </div>
  );
}
