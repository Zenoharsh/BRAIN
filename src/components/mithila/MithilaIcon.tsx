export type IconName =
  | 'research'
  | 'rural-life'
  | 'market'
  | 'heritage'
  | 'government'
  | 'digital'
  | 'law'
  | 'health'
  | 'citizens'
  | 'leadership'
  | 'education'
  | 'diaspora'
  | 'volunteering';

/** The petal colour of each medallion, used to tint the shadow of the card it sits on. */
export const ICON_GLOW: Record<IconName, string> = {
  research: '#e0457b',
  'rural-life': '#1f7a4c',
  market: '#e0457b',
  heritage: '#c8202f',
  government: '#1d6fa5',
  digital: '#e0457b',
  law: '#5a3492',
  health: '#1f7a4c',
  citizens: '#c8202f',
  leadership: '#1d6fa5',
  education: '#1f7a4c',
  diaspora: '#e0457b',
  volunteering: '#c8202f',
};

/** Petal-ringed medallion in the style of the year book. Always sits beside a text label, so it is hidden from screen readers. */
export default function MithilaIcon({ name, className = 'h-20 w-20' }: { name: IconName; className?: string }) {
  return <img src={`/mithila/icons/${name}.svg`} alt="" aria-hidden="true" draggable={false} className={`mithila-icon shrink-0 ${className}`} />;
}
