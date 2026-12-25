/** Patterned Mithila border that drifts slowly sideways. Purely decorative. */
export default function PatternStrip({
  tone = 'marigold',
  className = '',
}: {
  tone?: 'marigold' | 'pink' | 'teal';
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`pattern-strip ${className}`}>
      <div style={{ backgroundImage: `url(/mithila/border-${tone}.svg)` }} />
    </div>
  );
}
