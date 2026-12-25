"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  // Sanity Studio scrolls inside its own panels, which Lenis would block.
  const isStudio = usePathname().startsWith('/studio');

  useEffect(() => {
    if (isStudio) return;

    // Initialize Lenis for buttery smooth, heavy inertia scrolling
    const lenis = new Lenis({
      duration: 1.2, // Slightly faster to prevent trackpad lag/jitter at boundaries
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing function
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1, // Restore 1:1 wheel mapping for precision trackpads
      touchMultiplier: 2,
      infinite: false,
    });

    let frameId: number;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [isStudio]);

  return <>{children}</>;
}
