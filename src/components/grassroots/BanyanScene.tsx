import type { ReactNode } from 'react';
import styles from './grassroots.module.css';

const ART = '/mithila/banyan';

// Position each piece where it sits in the 794x436 July drawing
const place = (x: number, y: number, width: number) => ({
  left: `${(x / 794) * 100}%`,
  top: `${((y - 28) / 436) * 100}%`,
  width: `${(width / 794) * 100}%`,
});

const LEAVES = [
  { left: '34%', top: '44%', delay: 0 },
  { left: '46%', top: '50%', delay: -3 },
  { left: '58%', top: '42%', delay: -6.5 },
  { left: '72%', top: '48%', delay: -1.5 },
  { left: '86%', top: '44%', delay: -8 },
];

/** The July banyan from the year book, with swaying leaves. Children sit on top. */
export default function BanyanScene({ children }: { children: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#17573a] dark:bg-[#0e3a27]">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 bottom-0 h-16 border-t-[3px] border-ink bg-[#7fb23a] bg-[length:126px_28px] bg-[position:0_70%] bg-repeat-x" style={{ backgroundImage: `url(${ART}/flowers.svg)` }} />
        <div className="absolute bottom-10 left-1/2 aspect-[794/402] w-[780px] -translate-x-[58%] lg:w-[1240px] lg:-translate-x-1/2">
          <img src={`${ART}/trunk.svg`} alt="" className="absolute max-w-none" style={place(270, 157, 453)} />
          <img src={`${ART}/canopy.svg`} alt="" className={`absolute max-w-none ${styles.canopy}`} style={place(225, -5, 561)} />
          <img src={`${ART}/bird-pink.svg`} alt="" className={`absolute max-w-none ${styles.hop}`} style={place(117, 356, 127)} />
          <img src={`${ART}/bird-orange.svg`} alt="" className={`absolute max-w-none ${styles.hop}`} style={{ ...place(6, 369, 103), animationDelay: '-2.2s' }} />
          {LEAVES.map((leaf) => (
            <img key={leaf.left} src={`${ART}/leaf.svg`} alt="" className={`w-7 ${styles.leaf}`} style={{ left: leaf.left, top: leaf.top, animationDelay: `${leaf.delay}s` }} />
          ))}
        </div>
      </div>
      {children}
    </section>
  );
}
