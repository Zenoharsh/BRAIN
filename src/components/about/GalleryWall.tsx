import Reveal from '@/components/Reveal';
import { CMS_DATA } from '@/lib/data';

const FRAME_EDGE = 'h-6 bg-[url(/mithila/border-marigold.svg)] bg-[length:auto_100%] bg-repeat-x';

/** Team portraits in Mithila frames, hung on the gallery wall from the August drawing. */
export default function GalleryWall() {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-14 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {CMS_DATA.about.coreCircle.map((person, i) => (
        <li key={person.name}>
          <Reveal delay={i * 0.14} className="paint-rise">
            <div className="hang mx-auto max-w-[340px]" style={{ animationDelay: `${-1.3 * i}s` }}>
              {/* String and nail */}
              <svg viewBox="0 0 200 60" className="mx-auto block w-1/2 overflow-visible" aria-hidden="true">
                <path d="M10 60L100 8L190 60" fill="none" stroke="#fdf3dc" strokeWidth={3} strokeLinejoin="round" />
                <circle cx={100} cy={8} r={7} fill="#f6b21b" stroke="#1b1440" strokeWidth={3} />
              </svg>
              <figure className="border-[3px] border-ink bg-marigold shadow-[0_18px_30px_rgba(0,0,0,0.35)]">
                <div aria-hidden="true" className={FRAME_EDGE} />
                <div className="mx-4 aspect-[4/5] overflow-hidden border-[3px] border-ink bg-ink">
                  <img
                    src={person.image}
                    alt={`Portrait of ${person.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: person.position, transform: person.zoom ? `scale(${person.zoom})` : undefined, transformOrigin: '100% 30%' }}
                  />
                </div>
                <figcaption className="px-4 pt-4 pb-4 text-center text-ink">
                  <span className="block font-display text-[24px] leading-tight">{person.name}</span>
                  <span className="mt-1 block text-[16px] font-semibold">{person.role}</span>
                </figcaption>
                <div aria-hidden="true" className={FRAME_EDGE} />
              </figure>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
