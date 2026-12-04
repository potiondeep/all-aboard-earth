# All Aboard Earth site — Project Brief

**Last refreshed:** 2026-12-03 · after commit `71a43da` + the donate page
Read by the All Aboard Earth claude.ai Project on "sync from the repo". Refreshed by Claude Code at the end of every
session that changes the site (see `CLAUDE.md`). Workflow detail lives in `.claude/skills/aae-site/SKILL.md`.

## What it is
The public marketing site, a Vite multi-page React app on Vercel. Every page is bilingual EN/ES; the Spanish is
unofficial until Michael signs off (`CONTENT_NEEDED.md`). Push to `main` deploys to production.

## Pages (7)
`/` home · `/cool-careers` · `/edutainment` · `/regenerative-art` · `/contact` · `/donate` · `/privacy` (English only)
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
Every nav carries a **page menu** (`PageMenu` in `src/pages/chrome.jsx`) — a dropdown of six pages (all but privacy), marking the current page. Pages
only — the Cool Careers portal is reached from its own page, by the button closing the spark→paycheck arc. The homepage and Cool Careers have their own nav and import `menuCss` separately.

## `/cool-careers` — rebuilt 2026-09-28
Written against `PROJECT_BRIEF.md` in `potiondeep/cool-careers`, not by feel. Four sections on the blue ground — the
four thematic lines (renewable energy 12, regenerative agriculture
9, sustainable water 7, circular economy 8) told in 23 self-hosted card illustrations that link into the Deck Explorer;
the 104-station curriculum, shown as four real teacher-deck plates — one station per thematic line, not four views of the same card; The Green Line, opening on the module's own **Now Boarding** hub plate
(`public/greenline/now-boarding.webp` in the platform repo, derived into `/art/cool-careers/greenline`) above a CSS
route diagram of the eight stops running my money → our money; and the spark→paycheck arc (102 videos · 86 education routes · 85 internships · 340 mentors · Fare & Return on BLS wages).
Trimmed hard on 2026-09-29 at Michael's direction, over several passes: the five-step game walkthrough, the whole
"How the game works" section and its deck tiles, the element-card tile, the cross-cutting careers block, the per-line
station plates, the 01–04 pathway stages, "What students do", "What teachers get", the marigold game-portal block and
the pilot line all came out, along with several stray lines of body copy. Page height 11,537 → 7,909px at 1280. Orphaned art was deleted with them, so nothing unused ships.
The eagle stayed and moved to sit beside the standards heading. The one portal link is now a single button closing the
spark→paycheck arc, labelled "Open the Cool Careers Portal"; the hero keeps only "Book a pilot demo". The stats section
is titled "Why it's important" rather than "Why now".
Standards (NGSS · NM HB 171 financial literacy · 2024 Career Clusters + Perkins V) sit beside district approval.
The page went fully cyanotype on 2026-09-29 — the cream "paper" one-pager is gone, so all five pages now share the same
mottled blue ground. Its cards became the dark panels the rest of the page uses, and and the eagle now shows **whole on its own white
studio card** (`eagle-plain.*`), paired with the portal screenshot beside it and stretched to the same height. Keying it
out was tried twice and abandoned: every cut loses something at the silhouette, because the head is cream against white
and the wing fringe is soft. The card is `#FFF` because that is what the browser decodes the clip's background to
(measured). The keyed alpha pair (`eagle.webm` alpha_mode=1, `eagle-hevc.mov`) is kept but not rendered. The way into the portal sits opposite the eagle: a framed screenshot of the student home a visitor actually lands on,
with a full-width button under it. **The screenshot goes stale** — it is `public/art/cool-careers/portal-preview-*.webp`,
captured from the free tier of cool-careers.allaboardearth.com with the access banner scrolled off. Re-shoot it when the
portal's home screen changes (last done 2026-10-07, when the portal's doors were reordered to lead with *Discover what
lights you up!*). **The portal now answers 403 "Vercel Security Checkpoint" to headless Chrome and curl**, so the shot
has to come from a real browser — the in-app browser pane passes it; puppeteer does not. Thematic grouping lives in `src/pages/coolCareersDeck.js`; it is a second reading of the 40 career
cards, not the platform's spine, which is still Clusters + the seven elements.
Migrations 0031 + 0033 were applied 2026-09-28, so the page now states plainly that station rows and files are gated at
the database and the file store. **One claim it still avoids:** that every station has a video — 6 of 104 branded reels
have landed, so the page cites the 102-video resource library instead.
The four teacher-deck plates are derived from `~/Projects/station-pipeline`; originals untouched.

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
- Standard security response headers (nosniff, referrer and permissions policies, frame protection), long caching for hashed assets, a `/.well-known/security.txt` and a Content-Security-Policy in **report-only** mode are written in `vercel.json` on a branch, **not yet live**: they go out when Michael approves the merge. Report-only first; enforcing it is a later, separate step. The Edutainment Spotify player is now click-to-load, like the YouTube videos (same branch).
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
- Cool Careers numbers are copied from the platform repo and the Wix CMS exports. Re-check them there when it moves.
