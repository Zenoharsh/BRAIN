import type { Metadata } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PaintedWords from '@/components/PaintedWords';
import SparrowVine from '@/components/mithila/SparrowVine';
import ResearchGrid from '@/components/research/ResearchGrid';
import { getPublications, type Publication } from '@/sanity/publications';

export const revalidate = 60;

const description =
  'Data-driven profiles, policy notes and in-depth studies on Bihar from the BRAIN Foundation.';

export const metadata: Metadata = {
  title: 'Research & Publications | BRAIN Foundation',
  description,
  openGraph: { title: 'Research & Publications | BRAIN Foundation', description },
};

export default async function ResearchPage() {
  let publications: Publication[] | null = null;
  try {
    publications = await getPublications();
  } catch (error) {
    // A Sanity outage must not fail the whole deploy; the page refills on the
    // next revalidation. On the live site, rethrow so Next.js keeps serving the
    // last good copy instead of caching an empty list.
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
    console.error('Could not load publications from Sanity during build:', error);
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-cream dark:bg-night">
      <Navigation />

      <main className="flex-grow">
        <header className="relative overflow-hidden bg-[#f7a8be] dark:bg-[#4a1d45]">
          <div className="relative z-10 mx-auto max-w-5xl px-6 pt-32 text-center">
            <h1 className="mb-5 text-[clamp(38px,10vw,72px)] leading-[1.04] text-ink dark:text-cream"><PaintedWords text="Research & Publications" /></h1>
            <p className="paint-line mx-auto max-w-3xl text-[18px] leading-relaxed text-ink dark:text-cream">
              Explore our data-driven profiles, actionable policy notes, and in-depth studies aimed at bridging the gap between rigorous research and grassroots reality in Bihar.
            </p>
          </div>
          <SparrowVine className="left-1/2 -ml-[max(50vw,360px)] w-[max(100vw,720px)] -mt-2 xl:-mt-6" />
          <div aria-hidden="true" className="h-[88px] bg-[url(/mithila/garland/flowers.svg)] bg-[position:50%_0] bg-repeat-x" />
        </header>

        <div className="mx-auto max-w-7xl px-6 pb-28 md:px-8">
          {publications ? (
            <ResearchGrid publications={publications} />
          ) : (
            <p className="py-24 text-center text-lg text-ink dark:text-cream">
              Publications are temporarily unavailable. Please check back in a few minutes.
            </p>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
