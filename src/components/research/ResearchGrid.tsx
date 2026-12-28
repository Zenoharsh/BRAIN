"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import CategoryArt, { categoryColour } from './CategoryArt';
import { artGlow } from '@/lib/glow';
import { formatDate } from '@/lib/date';
import { CATEGORIES, type Category, type Publication } from '@/sanity/publications';

type Tab = 'All' | Category;
const TABS: Tab[] = ['All', ...CATEGORIES];

const PLURALS: Record<Category, string> = {
  Article: 'articles',
  'Policy Brief': 'policy briefs',
  Report: 'reports',
  Newsletter: 'newsletters',
};

export default function ResearchGrid({ publications }: { publications: Publication[] }) {
  const [activeTab, setActiveTab] = useState<Tab>('All');
  const shown = activeTab === 'All' ? publications : publications.filter((item) => item.category === activeTab);

  return (
    <>
      {/* The tabs sit half over the garland above, so it shows through the glass */}
      <div className="relative z-10 -mt-9 mb-14 flex justify-center">
        <div role="group" aria-label="Filter by type" className="glass-scene hide-scrollbar flex max-w-full gap-1 overflow-x-auto !rounded-full p-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className="relative cursor-pointer whitespace-nowrap rounded-full px-5 py-3 text-[15px] font-bold text-ink dark:text-cream"
            >
              {activeTab === tab && (
                <motion.span
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-full bg-marigold"
                  transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                />
              )}
              <span className={`relative ${activeTab === tab ? 'text-ink' : ''}`}>{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {shown.length > 0 ? (
        <ul className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((item, i) => (
            <Reveal as="li" key={`${activeTab}-${item._id}`} delay={(i % 3) * 0.1} glow={artGlow(categoryColour(item.category))} className="paint-card">
              <Link
                href={`/research/${item.slug}`}
                className="glow glow-lift group relative flex h-full flex-col overflow-hidden rounded-3xl border-[2.5px] border-ink bg-[#fffaf0] transition-[translate,box-shadow] duration-300 hover:-translate-y-2 dark:border-cream/30 dark:bg-[#241a4d]"
              >
                <CategoryArt category={item.category} cover={item.cover} />
                {/* Spacer: the glass panel starts partway down the art */}
                <div className="aspect-[16/7]" />
                <div className="glass-scene relative mx-3 mb-3 flex flex-grow flex-col !shadow-none p-5">
                  <div className="mb-3 flex items-center justify-between gap-3 text-[14px] font-semibold text-ink dark:text-cream">
                    <span className="rounded-full bg-ink px-3 py-1 text-[13px] text-white dark:bg-marigold dark:text-ink">{item.category}</span>
                    {formatDate(item.publishedAt, 'short')}
                  </div>
                  <h2 className="mb-2 text-[24px] leading-[1.15] text-ink dark:text-cream">{item.title}</h2>
                  {item.excerpt && (
                    <p className="mb-4 line-clamp-3 text-[16px] leading-relaxed text-ink/90 dark:text-cream/90">{item.excerpt}</p>
                  )}
                  <div className="mt-auto flex items-center justify-between gap-3 text-[15px] font-semibold text-ink dark:text-cream">
                    {item.author || 'BRAIN Team'}
                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      ) : (
        <Reveal key={activeTab} className="paint-card mx-auto max-w-xl py-10 text-center">
          <img src="/mithila/garland/sparrow.svg" alt="" className="perch mx-auto mb-6 w-36" />
          <h2 className="mb-3 text-[30px] leading-tight text-ink dark:text-cream">
            {activeTab === 'All' ? 'Our first publications are on their way' : `No ${PLURALS[activeTab]} yet`}
          </h2>
          <p className="mb-7 text-[17px] leading-relaxed text-ink/90 dark:text-cream/90">
            In the meantime, read the Bihar Year Book 2026, our month-by-month record of the state.
          </p>
          <a href="/yearbook-2026" className="btn-ink px-8 py-3.5">Open the Year Book</a>
        </Reveal>
      )}
    </>
  );
}
