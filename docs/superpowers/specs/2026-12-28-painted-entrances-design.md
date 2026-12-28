# Painted entrances

## Intent
Give text and cards on every page a livelier entrance than one small fade, in
the spirit of the Mithila artwork.

## Approaches
- **A. Painted in. Picked:** heading words rise one by one, cards float up, then
  each Mithila icon spins open like a flower.
- B. Page turn: headings drawn from left to right, cards swing open like pages.
- C. Soft focus: blur to clear. Calmest.

## Builder's calls
- Plain CSS classes (`paint-*` in `globals.css`), so the top of a page plays
  without waiting for scripts. `Reveal` holds the rest until it scrolls into view.
- Each entrance plays once per page visit. Reduced motion turns them all off.
- Long reading stays still: article text, privacy policy and terms.
- The "Explore Our Pillars" button is there from the start.
- The map's district card only rises; its text already has its own fade.
