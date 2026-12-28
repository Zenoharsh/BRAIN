import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PaintedWords from '@/components/PaintedWords';
import Reveal from '@/components/Reveal';
import GalleryWall from '@/components/about/GalleryWall';
import GolgharScene from '@/components/about/GolgharScene';
import PatternStrip from '@/components/mithila/PatternStrip';
import { CMS_DATA } from '@/lib/data';

const title = 'About Us | BRAIN Foundation';
const description =
  'Who we are, how we work, and the people behind the Bihar Rejuvenation and Innovation Network Foundation.';

export const metadata: Metadata = { title, description, openGraph: { title, description } };

const { corporateInfo } = CMS_DATA.about;

const DETAILS = [
  { label: 'Legal name', value: corporateInfo.legalName },
  { label: 'Type', value: corporateInfo.type },
  { label: 'Date of incorporation', value: corporateInfo.incorporationDate },
  { label: 'CIN', value: corporateInfo.cin },
  { label: 'PAN', value: corporateInfo.pan },
  { label: 'Scope of operations', value: corporateInfo.scopeOfOperations },
];

const cardTitle = 'mb-5 text-[34px] leading-tight text-ink dark:text-cream';
const cardText = 'text-[17px] leading-relaxed text-ink/90 dark:text-cream/90';

export default function AboutPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-cream dark:bg-night">
      <Navigation />

      <main className="flex-grow">

        {/* 1. Vision, over Golghar */}
        <header className="relative h-[760px] bg-[#f9c22e] dark:bg-gradient-to-b dark:from-[#2a1d5e] dark:to-[#8a3a5e] md:h-[860px] lg:h-[720px]">
          <GolgharScene />
          <div className="relative mx-auto max-w-7xl px-6 pt-32 md:px-8 lg:pt-44">
            <h1 className="max-w-[9em] text-[clamp(42px,11vw,84px)] leading-[1.02] text-ink dark:text-cream">
              <PaintedWords text="Our Vision for an Equitable Bihar" />
            </h1>
          </div>
        </header>

        {/* 2. Who we are: the cards overlap the garden in front of Golghar */}
        <section className="relative z-10 mx-auto -mt-14 grid max-w-7xl grid-cols-1 gap-6 px-6 pb-24 md:px-8 lg:grid-cols-12 lg:pb-32">
          <Reveal className="paint-card glass-scene p-7 md:p-11 lg:col-span-7">
            <h2 className={cardTitle}>Who We Are</h2>
            <p className={`${cardText} mb-5`}>
              Bihar Rejuvenation and Innovation Network Foundation (BRAIN Foundation) is a not-for-profit Section 8 organisation dedicated to advancing research, innovation, public policy, education and community development across India.
            </p>
            <p className={cardText}>
              Founded with the vision of building a knowledge-driven and inclusive society, it works at the intersection of governance, public welfare, technology, entrepreneurship and sustainable development. The Foundation serves as a platform that connects researchers, policymakers, institutions, communities and young leaders to generate practical solutions for contemporary challenges.
            </p>
          </Reveal>
          <Reveal delay={0.14} className="paint-card glass-scene p-7 md:p-11 lg:col-span-5">
            <h2 className={cardTitle}>The Approach</h2>
            <p className={`${cardText} mb-5`}>
              We don&rsquo;t just write reports; we build capacities. By engaging deeply with local communities, deploying targeted digital solutions, and fostering a network of global diaspora, we are laying the groundwork for a robust, self-sustaining ecosystem of growth.
            </p>
            <p className={cardText}>
              Our methodologies are data-driven, yet deeply rooted in the cultural and social fabric of the state. We believe in inclusive progress where no citizen is left behind.
            </p>
          </Reveal>
        </section>

        {/* 3. The team, on a gallery wall */}
        <PatternStrip tone="pink" />
        <section aria-labelledby="team-heading" className="relative overflow-hidden bg-[#2a2f7e] dark:bg-[#1d2160]">
          <div className="mx-auto max-w-7xl px-6 pt-20 pb-28 md:px-8 lg:pt-28 lg:pb-36">
            <Reveal as="h2" id="team-heading" className="mb-10 text-center text-[40px] leading-tight text-cream md:mb-14 md:text-[58px]"><PaintedWords text="The Core Circle" /></Reveal>
            <GalleryWall />
          </div>
          {/* Wooden floor */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-10 border-t-[3px] border-ink bg-[#a65a24]">
            <div className="mt-4 border-t-2 border-ink/60" />
          </div>
        </section>

        {/* 4. Registration details */}
        <section aria-labelledby="details-heading" className="mx-auto max-w-7xl px-6 py-24 md:px-8 lg:py-32">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 id="details-heading" className="text-[38px] leading-tight text-ink dark:text-cream md:text-[50px]"><PaintedWords text="Corporate Identity" /></h2>
              <p className="paint-line mt-2 text-[17px] text-ink/85 dark:text-cream/85">Official registration and compliance details</p>
            </div>
            <p className="paint-line flex items-center gap-2.5 rounded-full bg-[#1f7a4c] px-5 py-2 text-[15px] font-bold text-white">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#a8d45a]" />
              Status: Active
            </p>
          </Reveal>
          <Reveal as="dl" className="grid grid-cols-1 gap-x-10 border-t-[3px] border-ink dark:border-marigold sm:grid-cols-2 lg:grid-cols-3">
            {DETAILS.map(({ label, value }, i) => (
              <div key={label} style={{ '--i': i } as CSSProperties} className="paint-line border-b border-ink/25 py-6 dark:border-cream/25">
                <dt className="mb-1 text-[15px] font-semibold text-ink/80 dark:text-cream/80">{label}</dt>
                <dd className="text-[19px] font-bold leading-snug text-ink [overflow-wrap:anywhere] dark:text-cream">{value}</dd>
              </div>
            ))}
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
