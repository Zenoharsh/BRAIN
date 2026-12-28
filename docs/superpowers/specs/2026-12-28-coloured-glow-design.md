# Coloured glow shadows

## Intent
Give cards and buttons more depth without losing the frosted glass look.

## Approaches
- **A. Coloured glow. Picked, at a lower intensity than the preview:** each card
  casts a soft shadow in the colour of its own Mithila icon.
- B. Block print: solid ink shadows. Bold, but loses the glass look.
- C. Paper layers: crisp edge shadow plus a long soft one.

## Builder's calls
- One variable, `--glow`, sets the colour. Cards without an icon use ink in
  light mode and marigold in dark mode.
- Picture cards (Year Book months, publications) use their own art's colour.
- Only cards that are links lift and glow more on hover.
