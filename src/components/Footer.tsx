import React from 'react';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import PatternStrip from '@/components/mithila/PatternStrip';
import { CONTACT_EMAIL, SOCIAL_LINKS, mailto } from '@/lib/contact';

const ICONS: Record<keyof typeof SOCIAL_LINKS, React.ReactNode> = {
  facebook: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" /></svg>,
  twitter: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
  instagram: <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>,
  linkedin: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
};

const linkStyle = 'w-fit text-[15px] text-cream/85 underline-offset-4 hover:text-marigold hover:underline';

const ColumnTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-5 font-display text-[20px] leading-none text-marigold">{children}</h2>
);

export default function Footer() {
  const socials = (Object.keys(SOCIAL_LINKS) as (keyof typeof SOCIAL_LINKS)[]).filter((name) => SOCIAL_LINKS[name]);

  return (
    <footer className="relative mt-auto overflow-hidden bg-ink text-cream dark:bg-[#0d0821]">
      <PatternStrip />

      {/* Half a lotus rosette rising behind the address */}
      <img
        src="/mithila/wheel-petals.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-[340px] w-[680px] max-w-none opacity-[0.14]"
      />

      <div className="relative mx-auto max-w-7xl px-8 pt-16 pb-10">
        <Reveal className="mb-14 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">

          <div className="paint-line lg:col-span-4">
            <div className="mb-5 flex items-center gap-3">
              <img src="/logo-light.png" alt="" className="h-14 w-auto" />
              <p className="font-display text-[28px] leading-none text-cream">BRAIN Foundation</p>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-cream/85">
              Knowledge-to-Impact: From rigorous research to tangible rural transformation. Building a knowledge-driven future for Bihar.
            </p>
            <a href={mailto('Partnership enquiry')} className="btn-marigold mt-7 px-7 py-3">Partner With Us</a>
          </div>

          <nav aria-label="Footer" className="contents">
            <div className="paint-line lg:col-span-2" style={{ '--i': 1 } as React.CSSProperties}>
              <ColumnTitle>Explore</ColumnTitle>
              <div className="flex flex-col gap-3.5">
                <Link href="/" className={linkStyle}>Home</Link>
                <Link href="/about" className={linkStyle}>About Us</Link>
                <Link href="/research" className={linkStyle}>Research</Link>
                <Link href="/grassroots" className={linkStyle}>Grassroots</Link>
                <a href="/yearbook-2026" className={linkStyle}>Bihar Year Book 2026</a>
              </div>
            </div>

            <div className="paint-line lg:col-span-2" style={{ '--i': 2 } as React.CSSProperties}>
              <ColumnTitle>Initiatives</ColumnTitle>
              <div className="flex flex-col gap-3.5">
                <Link href="/bihar-mart" className={linkStyle}>Bihar Mart</Link>
                <Link href="/heritage-tours" className={linkStyle}>Heritage Tours</Link>
              </div>
            </div>
          </nav>

          <div className="paint-line lg:col-span-4" style={{ '--i': 3 } as React.CSSProperties}>
            <ColumnTitle>Registered Office</ColumnTitle>
            <address className="not-italic text-[15px] leading-relaxed text-cream/85">
              <span className="mb-1 block font-semibold text-cream">Bihar Rejuvenation and Innovation Network (BRAIN) Foundation</span>
              39, Bardokhar, Halsi, Konag<br />
              Lakhisarai – 811311<br />
              Bihar, India
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 block w-fit break-all font-semibold text-cream underline decoration-marigold decoration-2 underline-offset-4 hover:text-marigold">
                {CONTACT_EMAIL}
              </a>
            </address>
            {/* Only profiles with a URL are shown */}
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map((name) => (
                  <li key={name}>
                    <a
                      href={SOCIAL_LINKS[name]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`BRAIN Foundation on ${name[0].toUpperCase()}${name.slice(1)}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-marigold text-marigold transition-colors hover:bg-marigold hover:text-ink"
                    >
                      {ICONS[name]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/20 pt-7 text-[13px] md:flex-row">
          <p className="text-cream/85">© {new Date().getFullYear()} BRAIN Foundation. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-cream/85 underline-offset-4 hover:text-marigold hover:underline">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-cream/85 underline-offset-4 hover:text-marigold hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
