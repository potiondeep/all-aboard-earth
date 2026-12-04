# Archived: the `/cool-careers` page

Taken off the site on 2026-12-03. Links and the menu now go straight to the portal
(`LINKS.coolCareers` → `cool-careers.allaboardearth.com/s?from=site`, which opens on the
music video), and `/cool-careers` redirects there. The school-facing explanation moved to
the portal's teacher side, `/t/schools`.

Nothing here is built or linted into the site. The git tag `cool-careers-page-live` marks the
last commit where the page was live, if you want to see it exactly as it was.

## Restore

```bash
git mv archive/cool-careers/index.html cool-careers/index.html
git mv archive/cool-careers/cool-careers-main.jsx src/
git mv archive/cool-careers/CoolCareers.jsx archive/cool-careers/coolCareersCopy.js archive/cool-careers/coolCareersDeck.js src/pages/
git mv archive/cool-careers/cool-careers-proof.mjs scripts/
```

Then:

1. `vite.config.js`: add `coolCareers: resolve(import.meta.dirname, 'cool-careers/index.html')`.
2. `vercel.json`: add the `/cool-careers` → `/cool-careers/index.html` rewrite back; remove the
   `/cool-careers` redirects; point `/curriculum`, `/mentorship` and `/solar` back at `/cool-careers`.
3. `src/theme.js`: `LINKS.coolCareers: "/cool-careers"`.
4. `public/sitemap.xml`, `scripts/verify-site.mjs` and `scripts/site-proof.mjs`: add the page back.
5. The page imports from `../theme.js` and `./chrome.jsx`. If those have moved on, fix the imports,
   then check the copy's numbers against the platform and re-shoot `portal-preview-*`.

Its art is still in `public/art/cool-careers/` and `src/assets/`; the homepage uses the `cards/` folder.
