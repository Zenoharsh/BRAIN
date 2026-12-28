/** Shadow colour for a card painted in `colour`: the same hue, deep enough to show on a pale page. */
export const artGlow = (colour: string) => `color-mix(in srgb, ${colour} 65%, var(--color-ink))`;
