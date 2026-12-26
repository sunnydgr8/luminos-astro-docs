# LuminOS Docs (Astro + Starlight)

Documentation site for the **LuminOS** Shopify theme. Deploy on **Vercel** at `docs.lumintheme.com`. The community lives in the Support Hub (`dashboard.lumintheme.com/community`). Activation app is a separate Vercel project later.

## Local development

```bash
npm install
npm run generate   # build section reference from ../LuminOS New
npm run dev        # http://localhost:4321
```

Override theme path if needed:

```bash
LUMINOS_THEME_PATH="/path/to/LuminOS New" npm run generate
```

## Content

| Path | Purpose |
| --- | --- |
| `src/content/docs/` | Guides and pages (MD/MDX) |
| `src/content/docs/sections/` | Auto-generated section/block reference |
| `public/images/` | Screenshots and static assets |
| `src/assets/` | Logos used by Starlight |
| `scripts/generate-docs.mjs` | Schema → Markdown generator |

Edit only inside `<!-- MANUAL:START -->` … `<!-- MANUAL:END -->` on generated pages so tips/videos survive re-runs.

## Deploy to Vercel

1. Push this folder to a GitHub repo (e.g. `luminos-astro-docs`).
2. [vercel.com/new](https://vercel.com/new) → import the repo.
3. Framework preset: **Astro** (auto-detected). Build: `npm run build`. Output: `dist`.
4. Add domain `docs.lumintheme.com` in Vercel → Domains, then create the DNS records Vercel shows (usually CNAME `docs` → `cname.vercel-dns.com`).
5. Optional build step: add `npm run generate` before build if the theme repo is available in CI; otherwise commit generated `sections/` pages.

## Brand

Colors and font match [lumintheme.com](https://lumintheme.com): accent `#0066CC`, **DM Sans**, dark-friendly backgrounds.

## Guide screenshots

Screenshots are redacted and annotated with `scripts/annotate-screenshots.py` (needs Python 3 with Pillow).

1. Put raw captures in `screenshots-raw/<guide>/`. This folder is git-ignored because raw captures can show names, emails and store domains.
2. Describe each image in `scripts/screenshots/<guide>.json`: areas to pixelate (`redact`), stray pointers to remove (`erase`), numbered highlight boxes (`highlight`), optional `spotlight` and `crop`. Coordinates are pixels in the raw image.
3. Run `python3 scripts/annotate-screenshots.py <guide>` (or `--all`). Finished images go to `public/images/<guide>/`.
4. Open each output and check that nothing personal is still readable before committing.
