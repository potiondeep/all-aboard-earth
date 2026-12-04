# Content needed

Open copy/content questions. Art gaps live in `MISSING_ART.md`.

## Needs your sign-off

- **Spanish donate page** (`src/pages/donateCopy.js`), including the sponsor fine print, which is legal wording.
  The footer sponsor line changed in both languages too.

1. **Spanish mission.** The official English mission is used verbatim everywhere.
   The Spanish rendering is mine, not official:

   > Un movimiento que enciende la voluntad visionaria de la humanidad para
   > fomentar la salud ecológica mediante rutas de carreras verdes,
   > edutenimiento ambiental y arte regenerativo.

   Same for the Spanish hero headline (`LA TIERRA NECESITA SOÑADORES` /
   `¡CON EL TALENTO PARA LOGRARLO!`) and the three engine names. Replace any of
   these with official wording whenever you have it — they are all in the `es`
   block of `src/AllAboardEarthPrototype.jsx`.

2. ~~**Safari alpha check.**~~ **Fixed 2026-09-12.** Safari was ignoring the
   HEVC alpha channel and showing the raw RGB, which under the keyed area was
   still the original magenta. The clip is now re-encoded so every fully-keyed
   pixel is painted Pine (`#0E2A1B`) *while keeping alpha 0* — so a browser that
   honours alpha sees a clean cut-out, and one that ignores it sees a pine
   square on a pine hero, which is invisible. Verified by discarding the alpha
   channel entirely: the result is indistinguishable from the alpha-honoured
   render.

3. **Hero button targets.** "Explore Cool Careers" jumps to the `#cool-careers`
   section; "Hear the Music" goes to `/grooves`. Both unchanged from V1 — say if
   either should point somewhere else now.

4. **Cool Careers page — archived 2026-12-03.** The site now links straight into
   the portal, and the school-facing copy moved to the portal's `/t/schools`
   (English only). The page and its Spanish are kept in `archive/cool-careers/`.
   Claims and numbers are maintained in the platform repo from here on.

5. **New sub pages — Spanish and a couple of specifics.**
   - `/edutainment` and `/regenerative-art` are fully bilingual, but the Spanish
     is my rendering (`src/pages/edutainmentCopy.js`, `src/pages/regenArtCopy.js`).
   - Photo captions are my descriptions of what's in each shot — correct any that
     name the wrong place, project or people.
   - Both pages' CTAs point at the same Wix booking service as the rest of the
     site. If commissions or show bookings should go somewhere else, say where.
   - The mural film streams from the Wix CDN (113MB, 2:37) and only loads when
     pressed. A trimmed, self-hosted cut would load faster if you want one.

## Resolved

- Cool Careers card count (2026-09-14): 100+ — the page says "100+ career cards"
  (the one-pager said 90+, the game portal still says "all 85 cards").

- Official mission (2026-09-12) — verbatim in the hero body and the meta
  description.
- `UP WE GO!` relocated to the CTA band stamp; still rides the marquee.
- Track 01 realigned to the three engines; no "four frequencies" reference
  remains in either language.
