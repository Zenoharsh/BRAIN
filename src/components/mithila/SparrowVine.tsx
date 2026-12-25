const ART = '/mithila/garland';

// Positions and sizes as a share of the vine's width and height, from the March drawing
const SPARROWS = [
  { left: '14.2%', top: '17.4%', width: '25.2%', flip: false, delay: '0s' },
  { left: '42.2%', top: '30.3%', width: '23.9%', flip: true, delay: '-1.9s' },
  { left: '72.2%', top: '22.3%', width: '20.2%', flip: false, delay: '-3.4s' },
];

/** The March vine from the year book, swaying gently with sparrows that hop on it. */
export default function SparrowVine({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`breeze relative aspect-[794/172] ${className}`}>
      <img src={`${ART}/vine.svg`} alt="" className="absolute inset-0 h-full w-full" />
      {SPARROWS.map((bird) => (
        <div key={bird.left} className={`absolute ${bird.flip ? '-scale-x-100' : ''}`} style={{ left: bird.left, top: bird.top, width: bird.width }}>
          <img src={`${ART}/sparrow.svg`} alt="" className="perch w-full" style={{ animationDelay: bird.delay }} />
        </div>
      ))}
    </div>
  );
}
