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

/** Petal-ringed medallion in the style of the year book. Always sits beside a text label, so it is hidden from screen readers. */
export default function MithilaIcon({ name, className = 'h-20 w-20' }: { name: IconName; className?: string }) {
  return <img src={`/mithila/icons/${name}.svg`} alt="" aria-hidden="true" draggable={false} className={`mithila-icon shrink-0 ${className}`} />;
}
