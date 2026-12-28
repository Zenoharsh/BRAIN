"use client";

import { useEffect, useId, useRef, useState } from 'react';
import { LakeScenery, LakeSun } from './LakeScenery';
import MithilaIcon, { type IconName } from './MithilaIcon';
import lake from './LotusLake.module.css';
import styles from './MedallionGame.module.css';

const MEDALLIONS: { icon: IconName; label: string }[] = [
  { icon: 'research', label: 'Research' },
  { icon: 'rural-life', label: 'Rural life' },
  { icon: 'market', label: 'Market' },
  { icon: 'heritage', label: 'Heritage' },
  { icon: 'government', label: 'Government' },
  { icon: 'digital', label: 'Digital' },
  { icon: 'law', label: 'Law' },
  { icon: 'health', label: 'Health' },
  { icon: 'citizens', label: 'Citizens' },
  { icon: 'leadership', label: 'Leadership' },
  { icon: 'education', label: 'Education' },
  { icon: 'diaspora', label: 'Diaspora' },
  { icon: 'volunteering', label: 'Volunteering' },
];

const PAIRS = 6;
const TURN_BACK_AFTER = 1000; // milliseconds a wrong pair stays face up

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Six medallions picked at random, two of each, in random order. */
function deal() {
  const chosen = shuffle(MEDALLIONS).slice(0, PAIRS);
  return shuffle([...chosen, ...chosen]);
}

/** The hidden matching game, full screen over the lotus lake. Mount it to open it. */
export default function MedallionGame({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const againRef = useRef<HTMLButtonElement>(null);
  const firstCardRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState<number[]>([]); // face up, not yet matched
  const [found, setFound] = useState<IconName[]>([]);
  const [turns, setTurns] = useState(0);
  const [news, setNews] = useState(''); // read out by screen readers

  const won = found.length === PAIRS;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      firstCardRef.current?.focus();
    }
    // Rest the page behind: no scrolling, painting or animation while playing.
    // The padding stands in for the scrollbar, so the page keeps its width.
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    root.style.paddingRight = `${scrollbar}px`;
    root.classList.add(styles.playing);
    return () => {
      root.style.overflow = '';
      root.style.paddingRight = '';
      root.classList.remove(styles.playing);
    };
  }, []);

  useEffect(() => {
    if (open.length < 2) return;
    const timer = setTimeout(() => setOpen([]), TURN_BACK_AFTER);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (won) againRef.current?.focus();
  }, [won]);

  const turnOver = (index: number) => {
    const card = cards[index];
    if (found.includes(card.icon) || (open.length === 1 && open[0] === index)) return;

    // First card of a turn. Any wrong pair still showing turns back at once.
    if (open.length !== 1) {
      setOpen([index]);
      setNews(card.label);
      return;
    }

    const first = cards[open[0]];
    setTurns(turns + 1);
    if (first.icon === card.icon) {
      setFound([...found, card.icon]);
      setOpen([]);
      setNews(found.length + 1 === PAIRS ? `All pairs found in ${turns + 1} turns` : `${card.label}. Pair found`);
    } else {
      setOpen([open[0], index]);
      setNews(`${card.label}. Not a pair with ${first.label}`);
    }
  };

  const playAgain = () => {
    setCards(deal());
    setOpen([]);
    setFound([]);
    setTurns(0);
    setNews('New game');
    firstCardRef.current?.focus();
  };

  return (
    <dialog ref={dialogRef} aria-labelledby={titleId} onClose={onClose} data-lenis-prevent="" className={styles.dialog}>
      <div className={`${lake.scene} ${styles.scene}`}>
        <LakeScenery />
        <div aria-hidden="true" className={lake.sun}>
          <LakeSun />
        </div>

        <div className={`glass-scene ${styles.panel}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id={titleId} className="font-display text-[29px] leading-[1.1] text-ink sm:text-[40px] dark:text-cream">
                {won ? 'You found them all!' : 'Match the Medallions'}
              </h2>
              <p className="mt-2 text-[15px] leading-snug text-ink sm:text-[17px] dark:text-cream">
                {won ? `Six pairs in ${turns} turns. Can you do it in fewer?` : 'Turn over two cards at a time and find all six pairs.'}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close the game"
              onClick={() => dialogRef.current?.close()}
              className={`${styles.focus} grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-current text-ink dark:text-cream`}
            >
              <svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d="M3 3L15 15M15 3L3 15" />
              </svg>
            </button>
          </div>

          <div className="my-2 flex min-h-11 flex-wrap items-center gap-x-3 whitespace-nowrap text-[15px] font-semibold text-ink sm:text-[16px] dark:text-cream">
            <span>Turns <b className={styles.score}>{turns}</b></span>
            <span className="sm:ml-2">Pairs <b className={styles.score}>{found.length} of {PAIRS}</b></span>
            {won && (
              <button ref={againRef} type="button" onClick={playAgain} className={`btn-ink ${styles.focus} ml-auto min-h-11 cursor-pointer px-4 sm:px-5`}>
                Play again
              </button>
            )}
          </div>

          <div className={styles.grid}>
            {cards.map((card, index) => {
              const matched = found.includes(card.icon);
              const faceUp = matched || open.includes(index);
              return (
                <button
                  key={index}
                  ref={index === 0 ? firstCardRef : undefined}
                  type="button"
                  aria-label={`Card ${index + 1}, ${faceUp ? card.label : 'face down'}${matched ? ', matched' : ''}`}
                  aria-disabled={matched || (faceUp && open.length === 1)}
                  onClick={() => turnOver(index)}
                  className={`${styles.card} ${styles.focus} ${faceUp ? styles.faceUp : ''} ${matched ? styles.matched : ''}`}
                >
                  <span className={styles.turner}>
                    <span className={`${styles.side} ${styles.back}`}>
                      <img src="/mithila/rosette.svg" alt="" draggable={false} />
                    </span>
                    <span className={`${styles.side} ${styles.front}`}>
                      <MithilaIcon name={card.icon} className={styles.medallion} />
                      {card.label}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <p role="status" className="sr-only">{news}</p>
        </div>

        {won && (
          <div aria-hidden="true" className={styles.petals}>
            {Array.from({ length: 16 }, (_, i) => (
              <img
                key={i}
                src="/mithila/icons/bullet-flower.svg"
                alt=""
                style={{ left: `${(i * 37) % 100}%`, width: 22 + (i % 4) * 7, animationDelay: `${(i % 8) * 0.22}s` }}
              />
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
