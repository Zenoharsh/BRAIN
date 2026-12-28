import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import PaintedWords from '@/components/PaintedWords';
import { SOCIAL_LINKS, mailto } from '@/lib/contact';

interface ComingSoonProps {
  title: string;
  /** Page background classes, light and dark */
  sky: string;
  /** Artwork, positioned inside the full-height scene */
  scene: ReactNode;
  children: ReactNode;
}

/** An initiative that has not launched yet: a painted scene with the idea on glass. */
export default function ComingSoon({ title, sky, scene, children }: ComingSoonProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navigation />
      <main className={`relative isolate flex-grow overflow-hidden px-6 pt-44 pb-[62vw] sm:pb-[44vw] lg:pt-52 xl:pb-[400px] ${sky}`}>
        <div aria-hidden="true" className="absolute inset-0 -z-10">{scene}</div>
        <div className="paint-card glass-scene mx-auto max-w-2xl px-7 py-11 text-center md:px-14">
          <p className="mx-auto mb-5 w-fit rounded-full bg-marigold px-4 py-1.5 text-[15px] font-bold text-ink">Coming soon</p>
          <h1 className="mb-5 text-[clamp(36px,8vw,58px)] leading-[1.06] text-ink text-balance dark:text-cream"><PaintedWords text={title} /></h1>
          <p className="mb-8 text-[18px] leading-relaxed text-ink/95 dark:text-cream/95">{children}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={mailto(title)} className="btn-ink px-7 py-3.5">Ask us about it</a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="btn-marigold border-2 border-ink px-7 py-3">Follow on Instagram</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
