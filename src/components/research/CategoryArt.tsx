import { coverUrl, type Category, type Cover } from '@/sanity/publications';

const STYLES: Record<Category, { bg: string; motif: string; motifClass: string }> = {
  Article: { bg: '#8ed0e6', motif: '/mithila/fish-1.svg', motifClass: 'left-[14%] top-[14%] w-[62%] group-hover:-translate-x-3' },
  'Policy Brief': { bg: '#f28ba8', motif: '/mithila/rosette.svg', motifClass: 'left-[26%] top-[4%] w-[48%] group-hover:rotate-[20deg]' },
  Report: { bg: '#a8d45a', motif: '/mithila/lake/lotus-pink.svg', motifClass: 'left-[18%] top-[13%] w-[64%] group-hover:-translate-y-2' },
  Newsletter: { bg: '#f9c22e', motif: '/mithila/garland/sparrow.svg', motifClass: 'left-[24%] top-[10%] w-[52%] group-hover:-translate-y-2' },
};

export const categoryColour = (category: Category) => (STYLES[category] ?? STYLES.Article).bg;

/** The top of a publication card: its cover photo, or a drawing for its category. */
export default function CategoryArt({ category, cover }: { category: Category; cover?: Cover | null }) {
  const style = STYLES[category] ?? STYLES.Article;
  return (
    <div className="absolute inset-x-0 top-0 aspect-[16/10] overflow-hidden" style={{ backgroundColor: style.bg }}>
      {cover ? (
        <img src={coverUrl(cover, 800, 500)} alt={cover.alt ?? ''} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <img src={style.motif} alt="" loading="lazy" className={`absolute max-w-none transition-transform duration-500 ${style.motifClass}`} />
      )}
    </div>
  );
}
