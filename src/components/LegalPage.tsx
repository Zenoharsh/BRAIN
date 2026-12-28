import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import PaintedWords from '@/components/PaintedWords';
import PatternStrip from '@/components/mithila/PatternStrip';

/** Quiet layout for long legal text. */
export default function LegalPage({ title, effectiveDate, children }: { title: string; effectiveDate: string; children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#fffaf0] dark:bg-night">
      <Navigation />
      <main className="flex-grow">
        <header className="bg-cream pt-36 dark:bg-ink">
          <div className="mx-auto max-w-3xl px-6 pb-12">
            <h1 className="mb-3 text-[clamp(38px,9vw,60px)] leading-[1.06] text-ink dark:text-cream"><PaintedWords text={title} /></h1>
            <p className="paint-line text-[17px] font-semibold text-ink/85 dark:text-cream/85">Effective Date: {effectiveDate}</p>
          </div>
          <PatternStrip />
        </header>
        <div className="prose prose-lg mx-auto max-w-3xl px-6 pt-8 pb-24 prose-headings:font-normal prose-p:text-ink/95 prose-li:text-ink/95 prose-strong:text-ink prose-li:marker:text-[#c8202f] dark:prose-invert dark:prose-p:text-cream/95 dark:prose-li:text-cream/95 dark:prose-strong:text-cream dark:prose-li:marker:text-marigold">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
