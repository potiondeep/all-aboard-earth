# All Aboard Earth site — Project Brief

**Last refreshed:** 2026-12-04 · after commit `adeabf1` + Cool Careers going straight to the portal
Read by the All Aboard Earth claude.ai Project on "sync from the repo". Refreshed by Claude Code at the end of every
session that changes the site (see `CLAUDE.md`). Workflow detail lives in `.claude/skills/aae-site/SKILL.md`.

## What it is
The public marketing site, a Vite multi-page React app on Vercel. Every page is bilingual EN/ES; the Spanish is
unofficial until Michael signs off (`CONTENT_NEEDED.md`). Push to `main` deploys to production.

## Pages (6)
`/` home · `/edutainment` · `/regenerative-art` · `/contact` · `/donate` · `/privacy` (English only)
`/donate` (2026-12-03) takes gifts through our fiscal sponsor, the Tessa Foundation (Tessa Horan Foundation Inc, 501(c)(3)),
which approved it. The button is a plain link to **their** PayPal donate button with "All Aboard Earth" as the purpose
(`LINKS.paypalDonate`); PayPal offers one-time, monthly and yearly. It also gives the check address and the sponsor fine
print. Every footer's sponsor line and the page menu lead there. No real test gift has been made yet.
`/contact` replaced `/book-a-demo` on 2026-09-28 and carries three routes — pilot demo, live show, art commission —
each with its own mail subject. `/book-a-demo` and `/book-online` 308 to it, and nothing redirects *through* it.
Its plane clip is `felt-4-loop.*`, not `felt-4.*`: the original is a boomerang (second half = first half reversed), so
the loop is its forward half with the last 1.25s dissolved back into its own opening. `felt-4.*` stays — there is no
Desktop original behind it — and derives the loop if it ever needs rebuilding.
Every CTA opens a pre-addressed email (`mailTo()` in `theme.js`). None go through the old Wix booking flow.
Every nav carries a **page menu** (`PageMenu` in `src/pages/chrome.jsx`): a dropdown of five pages (all but privacy)
plus Cool Careers, marking the current page. The homepage has its own nav and imports `menuCss` separately.

## Cool Careers goes straight to the portal (2026-12-03)
The menu item, the homepage engine card and the "Explore Cool Careers" button open
`cool-careers.allaboardearth.com/s?from=site` in the same tab (`LINKS.coolCareers`). There the visitor gets the Cool
Careers music video from YouTube, full screen (Skip / Esc), then the portal's usual card flock, intro film and entry (portal side released 2026-12-04, checked by Michael on iPhone).
`/cool-careers`, `/curriculum`, `/mentorship` and `/solar` redirect to the same place, **temporarily** (307), so the page
can come back. The old page is archived in `archive/cool-careers/` (restore notes in its README; git tag
`cool-careers-page-live`). Its curriculum, standards and district-approval copy moved to the
portal's public `/t/schools`, in English only; the four career lines did not. The site itself no longer has a school-facing Cool Careers
explanation, and `/cool-careers` has left the sitemap. Its art stays in `public/art/cool-careers/`; the homepage uses the
`cards/` folder, the rest is only used by the archived page.

## Domains
| Host | Serves |
|---|---|
| `www.allaboardearth.com` | this site (the apex redirects to www) |
| `cards.allaboardearth.com` | the old Wix site, now an archive. **Keep the Wix subscription alive for now**: the printed deck's QR codes went there as permanent redirects until 2026-11, and phones cache those |
| `cool-careers.allaboardearth.com` | the Cool Careers game platform. **Every printed Career/Action QR lands here**: `/coolcareers/:slug` and `/coolactions/:slug` redirect (permanent 308, confirmed by scanning printed cards) to its Deck Explorer card, `/s/explore?card=:slug`, which works without an access code. Elements carry no QR. The printed Soil Microbiologist card's QR is misprinted as `/cool-careers/trophic-cascades`; a one-off rule sends it to that card |
| `new.allaboardearth.com` | staging for design comparisons (noindex) |

## Look
Cyanotype (deep blue) palette, adopted 2026-09-23. The green, cyanotype and darker-blue branches are kept for comparison.
The site is built around handmade art: an animated felt Earth hero, felt train and crew, wave→mountain dividers, murals and sculpture.
Target: Lighthouse mobile ≥ 85 on every page.

## Fixed 2026-09-28
- Four pages still carried the pre-cyanotype `theme-color` (`#0E2A1B`), so mobile browser chrome tinted green.
- The homepage nav had no narrow breakpoint; adding the page menu tipped it over and the CTA overlapped the language
  pill at 390–412px. It now drops the CTA below 560px like the sub pages. Lighthouse mobile accessibility 95 → 100.

## Open items
- `/privacy` says YouTube loads only when you choose to play it. True of this site; the portal page the Cool Careers links
  lead to starts the YouTube video by itself. Decide whether to say so.
- Security response headers, `/.well-known/security.txt`, immutable caching for hashed assets and the click-to-load Spotify player are live. The Content-Security-Policy is **report-only**; enforcing it is a later, separate step.
- Spanish copy needs official sign-off (mission, hero, engine names, all sub pages).
- The felt train wheels are waiting on regenerated art (two Nano Banana edits, specified in `MISSING_ART.md`).
- The mural film is 113 MB, streamed only when a visitor presses play. A trimmed, self-hosted cut is optional.
- `new.allaboardearth.com` still points at the superseded `cyanotype` branch; switch it back to Production.
- Lighthouse flags `image-aspect-ratio` on the wave→mountain dividers. It is a false positive: the bands are
  deliberately stretched to `clamp(84px,11vw,150px)` and the audit only inspects `object-fit:fill`. Clearing it means
  either a thinner divider on phones or moving the layers to CSS backgrounds and losing lazy-loading. Left as-is.
- The homepage's Regenerative Art section still uses `mural-2`, the scaffold photo removed from `/regenerative-art`.
- `/regenerative-art` photo sections were re-cut 2026-11-14 from Michael's edited files (Drive `Murals/Regenerative Art`,
  8 JPEGs, plus four renamed mural files found in `~/Downloads`; no Desktop "mural" folder exists). **Murals** (5): the
  finished wall leads (the 2855px upscale from Michael's Desktop, shown at 2000), then the mural film's play-to-load
  poster, then the sunburst, dragon-hood and zebra stills and the Santa Fe New Mexican clipping, swapped for the
  edited files. **Sculpture** (7): the new 2000px wall photo leads, then the run along the sidewalk, close-up, the build
  table with the gold-and-silver-leaf "tail" stacked under it (both uncaptioned so the tail fills the height beside the
  bloom; it is cropped to fit on desktop, whole on phones), the cut bloom, gold forms on the anvil and "Finishing on site". **Earthen art** (3): altar mid-build at Atitlan,
  the fire altar (Michael's 2348px Desktop upscale of the 1174px edit, served up to 2000) and the winged stage (in that
  order), each on its own full-width line. The old wings and altar images are gone, with their files; the gold-leaf close-up came back at Michael's request
  (still the 1400px file, no edited version exists). All tiers stop at each file's native width: nothing is upscaled. The stage photo has the
  crew in it, so it must never go through an AI upscale. Captions are drafted from what the photos show, EN + ES, and
  want Michael's eye. Rows in the Sculpture and Earthen grids are uneven (tall photo beside a short one) because the grid
  aligns to the top.
  Gigapixel's CLI needs a Pro licence (this account is Individual) and its window can't be driven from a full-screen Space.
- The advocacy-campaign row is down to two (2026-11-02): the San Ildefonso recycling symbol and the wizard poster were
  removed at Michael's request, and their art files with them.
