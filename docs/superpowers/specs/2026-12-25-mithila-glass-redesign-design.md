# Mithila and glass redesign

## Intent
Make the site feel like Bihar rather than a generic tech company, by bringing in
the Mithila art of the Bihar Year Book, while keeping some of the glass look.

## Approaches
- A. Today's glass site with patterned borders and marigold touches. Safest, still generic.
- **B. Painted scenes with frosted glass cards on top. Picked:** glass needs colour behind it to show.
- C. Flat year book style, no glass. Boldest, but loses the glass look.

## Agreed
- The "Explore Our Pillars" button still travels down the page and becomes the
  BRAIN hub, now at the centre of the year book's fish wheel.
- The dotted Bihar map goes, page by page, as each page is repainted. In return
  the new artwork moves: turning wheel, swimming fish, drifting borders.
- One or two painted scenes per page, no more.
- Built and reviewed one step at a time.

## Builder's calls
- Headings in Rozha One (the year book's font), body text stays DM Sans.
- Palette: ink, marigold, cream; a deep night colour for dark mode.
- All idle movement stops for visitors who ask for reduced motion.

## Steps
1. Overall look (done)
2. (done) Top of Home: headline, one line on what BRAIN does, lighter video with a still image
3. (done) Flywheel: fish wheel, movement, phone layout
4. (done) Rest of Home: Year Book feature, closing scene
5. (done) Shared parts: menu, buttons, borders, footer, dark mode
6. (done) Grassroots, including the heading that overflows on phones and the bridge line over text
7. (done) Research and article pages, plus a branded error page for when Sanity is down
8. (done) About, with names and roles always visible

## Later
- Partner button opens an email for now. A proper form can come later, saving
  enquiries into the existing Sanity CMS.
- Grassroots map shows the home district (Lakhisarai) and year book stories, and
  says so. Add project districts in `src/components/grassroots/districts.ts` when ready.
- "50+ Night Schools Active" was removed until the figure is confirmed.
