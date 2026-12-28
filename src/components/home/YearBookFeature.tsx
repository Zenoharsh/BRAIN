"use client";

import { useRef, useState, type CSSProperties } from 'react';
import { useAnimationFrame, useInView, useReducedMotion } from 'framer-motion';
import PaintedWords from '@/components/PaintedWords';
import Reveal from '@/components/Reveal';
import { artGlow } from '@/lib/glow';

const BOOK = '/yearbook-2026';
const LIGHT = 'text-white';
const DARK = 'text-ink';

// Names, colours and themes follow the contents page of the year book (February a shade darker, for contrast)
const MONTHS = [
  { slug: 'january', name: 'January', hindi: 'जनवरी', theme: 'Sankranti, startups and three Padma Shri honours', bg: '#8ed0e6', text: DARK },
  { slug: 'february', name: 'February', hindi: 'फ़रवरी', theme: 'Six Ramsar wetlands', bg: '#0f7a84', text: LIGHT },
  { slug: 'march', name: 'March', hindi: 'मार्च', theme: 'Bihar Diwas', bg: '#f28ba8', text: DARK },
  { slug: 'april', name: 'April', hindi: 'अप्रैल', theme: 'Golghar and Tikuli art', bg: '#f9c22e', text: DARK },
  { slug: 'may', name: 'May', hindi: 'मई', theme: 'Malmas Mela and a relay medal', bg: '#a8d45a', text: DARK },
  { slug: 'june', name: 'June', hindi: 'जून', theme: 'Three GI-tagged crafts', bg: '#c8202f', text: LIGHT },
  { slug: 'july', name: 'July', hindi: 'जुलाई', theme: 'A 700-year-old banyan', bg: '#17573a', text: LIGHT },
  { slug: 'august', name: 'August', hindi: 'अगस्त', theme: 'Mithila paintings return', bg: '#2a2f7e', text: LIGHT },
  { slug: 'september', name: 'September', hindi: 'सितंबर', theme: 'Saras Mela and a satellite launch', bg: '#6cc0dd', text: DARK },
  { slug: 'october', name: 'October', hindi: 'अक्टूबर', theme: 'Valmiki and Rajgir sport', bg: '#f0872b', text: DARK },
  { slug: 'november', name: 'November', hindi: 'नवंबर', theme: 'Chhath, Sonepur and a new bridge', bg: '#f26a3d', text: DARK },
  { slug: 'december', name: 'December', hindi: 'दिसंबर', theme: 'The first State Games', bg: '#5a3492', text: LIGHT },
];

const SPEED = 0.034; // pixels per millisecond

export default function YearBookFeature() {
  const scroller = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const held = useRef(false); // pointer over the row, or keyboard focus inside it
  const resumeAt = useRef(0);
  const [playing, setPlaying] = useState(true);
  const inView = useInView(scroller);
  const reduceMotion = useReducedMotion();
  const moving = playing && !reduceMotion;

  useAnimationFrame((time, delta) => {
    const row = scroller.current;
    if (!row || !inView || !moving) return;
    // The visitor swiped or scrolled the row: carry on from where they left it
    if (Math.abs(row.scrollLeft - position.current) > 2) {
      position.current = row.scrollLeft;
      resumeAt.current = time + 1500;
    }
    if (held.current || time < resumeAt.current) return;
    // The list is rendered twice, so jumping back by one copy is invisible
    const oneCopy = row.scrollWidth / 2;
    position.current = (position.current + Math.min(delta, 50) * SPEED) % oneCopy;
    row.scrollLeft = position.current;
  });

  return (
    <section aria-labelledby="yearbook-heading" className="relative overflow-hidden bg-marigold text-ink dark:bg-[#241a4d] dark:text-cream">
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pt-20 pb-10 md:flex-row md:items-end md:justify-between md:px-8 md:pt-24">
        <div>
          <p lang="hi" className="paint-line mb-2 text-[22px] font-semibold text-inherit">बिहार वार्षिकी</p>
          <h2 id="yearbook-heading" className="font-display text-[44px] leading-[1.02] text-inherit lg:text-[68px]">
            <PaintedWords text="Bihar Year Book 2026" />
          </h2>
          <p className="paint-line mt-5 max-w-xl text-[18px] leading-relaxed text-inherit text-balance">
            Twelve months of craft, rivers, records and new beginnings, each opening with a drawing in the spirit of Mithila line art.
          </p>
        </div>
        <div className="paint-line flex shrink-0 items-center gap-3">
          <a href={BOOK} className="btn-ink px-8 py-4">
            Open the Year Book
          </a>
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? 'Pause the moving drawings' : 'Play the moving drawings'}
              className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-current"
            >
              <span className="material-symbols-outlined" aria-hidden="true">{playing ? 'pause' : 'play_arrow'}</span>
            </button>
          )}
        </div>
      </Reveal>

      <Reveal className="paint-rise">
        <div
          ref={scroller}
          className="hide-scrollbar flex overflow-x-auto pt-3 pb-20 md:pb-24"
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') held.current = true; }}
          onPointerLeave={() => { held.current = false; }}
          onFocus={() => { held.current = true; }}
          onBlur={() => { held.current = false; }}
        >
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0">
              {MONTHS.map((month) => (
                <li key={month.slug} className="shrink-0 pl-5">
                  <a
                    href={`${BOOK}/${month.slug}`}
                    tabIndex={copy ? -1 : undefined}
                    style={{ backgroundColor: month.bg, '--glow': artGlow(month.bg) } as CSSProperties}
                    className={`glow glow-lift flex h-[320px] w-[290px] flex-col overflow-hidden rounded-2xl border-[2.5px] border-ink transition-[translate,box-shadow] duration-300 hover:-translate-y-2 md:w-[340px] ${month.text}`}
                  >
                    <span className="flex items-baseline justify-between px-5 pt-4">
                      <span className="font-display text-[32px] leading-none">{month.name}</span>
                      <span lang="hi" className="text-[17px] font-semibold">{month.hindi}</span>
                    </span>
                    <span className="px-5 pt-2 text-[15px] font-medium leading-snug">{month.theme}</span>
                    <img src={`${BOOK}/img/${month.slug}-1.svg`} alt="" loading="lazy" draggable={false} className="mt-auto w-full" />
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
