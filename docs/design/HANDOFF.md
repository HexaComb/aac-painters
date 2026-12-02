# Homepage redesign handoff: lead-first layout (holiday)

Design source: `docs/design/homepage-design.dc.html` (exported from the approved design canvas).
Base branch: PR #14 (holiday theme). Build on top of it; do not revert any holiday components.

## Goal
Keep everything the client loves (paintbrush before/after slider, epoxy process breakdown) but reorder the homepage so a visitor can become a lead from anywhere on the page, not only at the bottom.

## Section order (top to bottom)
1. **Holiday greeting bar** (`HolidayGreetingBar.astro`): keep as is, plus a Santa sleigh with two reindeer that slides from `left: 0` (fully off-screen left) to `left: 100%` (fully off-screen right) and loops, about 22s per pass. It passes behind the text. Hide it under `prefers-reduced-motion: reduce`. Scope it under `:root.xmas-theme` so it is removed with the holiday commit.
2. **Header**: real logo (`/images/brand/aac-painters-logo.png`, 86x79, existing drop shadow), nav (Services, Before & After, Epoxy Process, Reviews), phone link, red "Free Estimate" button that jumps to the hero form.
3. **Hero** (two columns):
   - Left: the current slogan "Preserving the past, inspiring the future." with the existing per-word paint swaths in alternating red/green (`heroPaintColors`), plus small white and gold snowflakes on word corners (holiday only). Under it: the subhead, "Call (209) 485-5103" and "Text Alex a photo" (existing `smsHref`), and a trust row (CSLB Lic #1039849, Google reviews, free estimates).
   - Right: the **estimate form moved up from the bottom**, using the existing present-wrapped `.estimate-white-card` style. Fields: project type (from `quoteOptions.ts`), City or ZIP, Name, Phone. Submit goes through the existing `/api/quote` + Turnstile flow. Short form first; the full QuoteBuilderForm can stay as step two or remain lower on the page.
   - Bottom edge: string of Christmas lights replacing the spectrum bar. It must not clip: no `overflow: hidden`, it hangs across the section boundary with a z-index above the next section.
4. **"What can we help with?"**: four photo cards (Epoxy Floors, Garage Floors, Commercial, Building Exteriors), each linking to the estimate form with that service preselected. Swap "Garage Floors" for "Home Painting" once a residential paint photo is available.
5. **Before & after**: the existing slider (keep `beforeAfterBrush.ts` and its wet-paint trail) at 7 columns, project tabs under it (Garage flake, Auto shop, Warehouse). Holiday: the drag handle is a **Christmas tree** instead of the brush/ornament. Right column: heading, project title/story/spec from `siteData`, red "Get a floor estimate" button and "Text us your floor". Note: the heading says "Drag the brush"; while the tree handle is showing, consider "Drag the tree" or a neutral "Drag to see the difference."
6. **Epoxy process**: four stages joined by arrows (never numbered 01/02/03): ASSESS (warehouse-floor-before) → GRIND (warehouse-floor-grinding-dust) → REPAIR (auto-shop-floor-patched) → FINISH (warehouse-flake-epoxy-after). Ends with a dark CTA bar: "Not sure what your slab needs? We'll look at it for free." + "Book a free slab check".
7. **Reviews**: heading "Our clients said it best". The three real Google reviews from `GoogleReviews.astro` (do not invent reviews) as white paint-chip cards hanging from a light string, slightly tilted, each with a colored chip top: "Brand New Home" (red), "Right On Time" (green), "Pro Grade Gold" (gold). Link to Google reviews.
8. **Closing CTA** (holiday green `#0c2419`): "Ready to transform your space?" + inline Name / Phone / "Call me back" form.
9. **Footer** (existing).

## Image mapping (design uses uploaded copies)
| Design blob | Repo file |
|---|---|
| 5c15d623… | residential-garage-before.png |
| 3b976593… | residential-garage-flake-epoxy-after.png |
| 6bb2226b… | auto-shop-floor-before.png |
| 2a24bbe5… | auto-shop-epoxy-floor-after.png |
| bad337bf… | warehouse-floor-before.jpeg |
| 3c516d45… | warehouse-floor-grinding-dust.png |
| 60b47191… | auto-shop-floor-patched.png |
| 05488c64… | warehouse-flake-epoxy-after.png |
| d2b9c3b1… | mcauley-building-after.png (hero background) |
| 3e6b48ec… | mcdonalds-696-awning-after.png |
| bca7c063… | brand/aac-painters-logo.png |

## Rules
- Follow `DESIGN.md` tokens and fonts (Schibsted Grotesk / Public Sans).
- No em dashes in copy. No sequential numbering for steps; use arrows. No small eyebrow/pill labels above headings.
- All holiday-only pieces (Santa, snowflakes, tree handle, light strings, present ribbon, green CTA) live under `:root.xmas-theme` / `src/components/holiday/` so they revert cleanly.
- Keep SEO intact: one h1, existing meta/schema, FAQ section can stay below reviews.
- Mobile: hero stacks with the form directly under the slogan; add a sticky bottom Call / Text bar on phones.
