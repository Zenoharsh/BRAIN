"use client";

import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';
import FishWheel from '@/components/mithila/FishWheel';
import PatternStrip from '@/components/mithila/PatternStrip';
import { mailto } from '@/lib/contact';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/research', label: 'Research' },
  { href: '/grassroots', label: 'Grassroots' },
  { href: '/yearbook-2026', label: 'Year Book', isStatic: true },
  { href: '/about', label: 'About Us' },
];

const INITIATIVES = [
  { href: '/bihar-mart', label: 'Bihar Mart' },
  { href: '/heritage-tours', label: 'Heritage Tours' },
];

interface NavLinkProps extends React.ComponentProps<'a'> {
  href: string;
  /** The year book is a set of static pages outside the app, so it needs a full page load. */
  isStatic?: boolean;
}

const NavLink = ({ href, isStatic, ...props }: NavLinkProps) =>
  isStatic ? <a href={href} {...props} /> : <Link href={href} {...props} />;

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const wheelBoost = useMotionValue(0);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined' && window.scrollY > 50) {
      setIsScrolled(true);
    }
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // While the mobile menu is open: keep the page still behind it, and close it
  // on Escape or when the window grows to the desktop layout
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const root = document.documentElement;
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setIsMobileMenuOpen(false);
    };
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    root.style.overflow = 'hidden';
    desktop.addEventListener('change', closeOnDesktop);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      root.style.overflow = '';
      desktop.removeEventListener('change', closeOnDesktop);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isMobileMenuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50 && !isScrolled) {
      setIsScrolled(true);
    } else if (latest <= 50 && isScrolled) {
      setIsScrolled(false);
    }
  });

  const isCompact = isScrolled && !isMobileMenuOpen;
  // White text and logo over the dark hero video
  const isOverVideo = pathname === '/' && !isScrolled && !isMobileMenuOpen;
  const ink = isOverVideo ? 'text-white' : 'text-ink dark:text-cream';

  return (
    <div
      className="fixed top-0 left-0 w-full z-[9999] pointer-events-none flex justify-center"
      data-lenis-prevent={isMobileMenuOpen ? '' : undefined}
    >
      <motion.nav
        aria-label="Main"
        initial={{ y: -100 }}
        animate={{
          y: 0,
          marginTop: isCompact ? 16 : 0,
          width: isCompact ? "calc(min(1040px, 95vw))" : "100%",
          borderRadius: isCompact ? "9999px" : "0px",
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`pointer-events-auto relative z-10 ${
          isCompact
            ? "glass-panel !bg-white/90 dark:!bg-night/90 shadow-2xl"
            : "bg-transparent shadow-none"
        }`}
      >
        <div className={`mx-auto flex justify-between items-center w-full max-w-[1600px] px-5 md:px-8 transition-all duration-400 ${isCompact ? "h-16" : "h-20"}`}>
          <Link href="/" className={`flex items-center gap-2.5 transition-opacity hover:opacity-80 ${ink}`}>
            {/* logo-light.png is the white logo, logo-dark.png the black one */}
            {isOverVideo ? (
              <img src="/logo-light.png" alt="" className="h-10 md:h-12 w-auto object-contain" />
            ) : (
              <>
                <img src="/logo-dark.png" alt="" className="h-10 md:h-12 w-auto object-contain block dark:hidden" />
                <img src="/logo-light.png" alt="" className="h-10 md:h-12 w-auto object-contain hidden dark:block" />
              </>
            )}
            <span className="font-display text-[19px] leading-none md:sr-only lg:not-sr-only lg:whitespace-nowrap">BRAIN Foundation</span>
          </Link>

          <ul className="hidden md:flex gap-6 lg:gap-8">
            {LINKS.map(({ href, label, isStatic }) => {
              const isCurrent = href === '/' ? pathname === '/' : pathname.startsWith(href);
              return (
                <li key={href}>
                  <NavLink
                    href={href}
                    isStatic={isStatic}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`relative block whitespace-nowrap py-2 font-medium after:absolute after:inset-x-0 after:bottom-0.5 after:h-[3px] after:origin-left after:rounded-full after:transition-transform after:duration-300 ${
                      isCurrent ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    } ${isOverVideo ? 'after:bg-marigold' : 'after:bg-[#c8202f] dark:after:bg-marigold'} ${ink}`}
                  >
                    {label}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1 md:gap-3">
            {mounted && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                className={`w-11 h-11 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${ink}`}
                aria-label="Toggle Dark Mode"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {resolvedTheme === 'dark' ? 'light_mode' : 'dark_mode'}
                </span>
              </motion.button>
            )}
            {/* Hidden by a wrapper: the button style sets its own display */}
            <div className="hidden md:block">
              <a href={mailto('Partnership enquiry')} className={`btn-marigold border-2 py-2 px-6 text-[15px] ${isOverVideo ? 'border-marigold' : 'border-ink dark:border-marigold'}`}>Partner</a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              className={`md:hidden flex items-center justify-center w-11 h-11 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${ink}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                {isMobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 md:hidden pointer-events-auto overflow-hidden bg-cream/90 dark:bg-night/90 backdrop-blur-xl"
          >
            {/* The wheel peeks in from the corner */}
            <motion.div
              initial={{ x: 120, y: 120, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute -right-[170px] -bottom-[170px] w-[var(--wheel)] [--wheel:420px]"
            >
              <FishWheel boost={wheelBoost} className="w-full" />
            </motion.div>

            <PatternStrip className="mt-20 [--strip:22px]" />

            <div className="relative flex h-[calc(100%-102px)] flex-col items-start overflow-y-auto px-7 pt-8 pb-10">
              <ul className="space-y-5">
                {LINKS.map(({ href, label, isStatic }, i) => {
                  const isCurrent = href === pathname;
                  return (
                    <motion.li key={href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i, duration: 0.35 }}>
                      <NavLink
                        href={href}
                        isStatic={isStatic}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`font-display text-[34px] leading-tight text-ink dark:text-cream ${isCurrent ? 'underline decoration-marigold decoration-4 underline-offset-8' : ''}`}
                      >
                        {label}
                      </NavLink>
                    </motion.li>
                  );
                })}
              </ul>
              <ul className="mt-8 space-y-1">
                {INITIATIVES.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} onClick={() => setIsMobileMenuOpen(false)} className="block py-1.5 text-[18px] font-medium text-ink/85 dark:text-cream/85">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <a href={mailto('Partnership enquiry')} className="btn-marigold mt-8 shrink-0 px-8 py-3.5 text-[17px]">Partner With Us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
