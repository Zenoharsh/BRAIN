import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import PaintedWords from '@/components/PaintedWords';

/** Full page for when something is missing or broken: a message on glass over a pond of fish. */
export default function FishMessage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navigation />
      <main className="relative isolate flex flex-grow items-center overflow-hidden bg-[#8ed0e6] px-6 py-36 dark:bg-[#0b4a5c]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[url(/mithila/lake/waves-a.svg)] [--wheel:1100px]">
          {[
            { left: '6%', top: '20%', src: 1, delay: '0s' },
            { left: '62%', top: '12%', src: 2, delay: '-0.9s' },
            { left: '72%', top: '62%', src: 4, delay: '-1.7s' },
            { left: '10%', top: '70%', src: 3, delay: '-1.2s' },
            { left: '40%', top: '80%', src: 2, delay: '-2.1s' },
          ].map((fish) => (
            <div key={fish.left} className="absolute" style={{ left: fish.left, top: fish.top }}>
              <img src={`/mithila/fish-${fish.src}.svg`} alt="" className="fish !m-0 max-w-none" style={{ animationDelay: fish.delay }} />
            </div>
          ))}
        </div>
        <div className="paint-card glass-scene mx-auto w-full max-w-xl px-7 py-12 text-center md:px-12">
          <h1 className="mb-4 text-[clamp(32px,8vw,46px)] leading-tight text-ink text-balance dark:text-cream"><PaintedWords text={title} /></h1>
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
