"use client";

import { useRef, type CSSProperties, type ElementType, type HTMLAttributes } from 'react';
import { useInView } from 'framer-motion';

interface RevealProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Defaults to a div. */
  as?: ElementType;
  /** Seconds to wait once in view, for staggering neighbours. */
  delay?: number;
  /** Colour of the shadow under a glass card, in place of the default. */
  glow?: string;
  /** For `as="a"`. */
  href?: string;
}

/**
 * Holds the "painted in" entrances (the paint-* classes in globals.css) on
 * itself and everything inside it until it first scrolls into view. Content at
 * the top of a page doesn't need this: there the classes play on load.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, glow, className = '', style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });

  return (
    <Tag
      ref={ref}
      data-seen={seen || undefined}
      className={`paint ${className}`}
      style={{ '--delay': `${delay}s`, ...(glow && { '--glow': glow }), ...style } as CSSProperties}
      {...rest}
    />
  );
}
