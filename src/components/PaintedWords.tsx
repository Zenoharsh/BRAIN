import { Fragment, type CSSProperties } from 'react';

/**
 * Splits a heading into words that rise into place one after another.
 * `from` continues the count when a heading is made of several parts.
 */
export default function PaintedWords({ text, from = 0 }: { text: string; from?: number }) {
  let index = from;

  return text.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {/* Hyphenated words may still wrap after each hyphen */}
      {(word.match(/[^-]+-?|-/g) ?? []).map((part, j) => (
        <span key={j} className="paint-word">
          <span style={{ '--i': index++ } as CSSProperties}>{part}</span>
        </span>
      ))}
    </Fragment>
  ));
}
