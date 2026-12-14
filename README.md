# alpickett.com — Astro rebuild (v2, Dec 2026 Blackprint design)

A faithful rebuild of the current [alpickett.com](https://alpickett.com/) (the black-and-gold "Blackprint"
design on HighLevel, captured Dec 10, 2026) with **Astro + Tailwind CSS**, deployed on **Cloudflare**.

Same copy, sections, colors (gold `#D4A017` on near-black), fonts (Playfair Display + Inter), images, welcome popup,
testimonial video, AWeber signup form, YouCanBook.me booking links and social links as the live site. The Privacy
Policy and Terms & Conditions pages are copied word for word at the same URLs.

Earlier versions built from the previous design: [alpickett-astro](https://github.com/finnious/alpickett-astro)
and [alpickett-dream1](https://github.com/finnious/alpickett-dream1).

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in ./dist
npm run deploy    # build + wrangler deploy (Cloudflare Workers static assets)
```

Cloudflare (dashboard): Workers & Pages → Create → Continue with GitHub → this repo → defaults
(`npm run build` / `npx wrangler deploy`). Every push to `main` redeploys.

## Pages

| URL | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/privacy-policy` | `src/pages/privacy-policy.astro` |
| `/terms-and-conditions` | `src/pages/terms-and-conditions.astro` |
| `/edge` | `src/pages/edge.astro` — *You Are The Edge* book sales page (gold 2023 design, kept as-is). All buy buttons use PayPal hosted button `MJYWER8S6VE9Q` (set once at the top of the file). |

## Images

The photos still live in HighLevel's file library. `scripts/fetch-assets.mjs` runs before `dev` and `build`,
downloads them into `public/images/`, and shrinks anything wider than 1800px (the live site serves a 4032px photo).
Run `npm run fetch-assets` once and commit `public/images/` so the site no longer depends on HighLevel.

## Integrations

| Piece | How it works here |
| --- | --- |
| Get Insights form | Posts to the same AWeber list (`awlist3489119`, form `646625316`) — `src/components/AweberForm.astro` |
| Talk to Al / Talk with Al | `https://alpickett.youcanbook.me/` — set once in `src/site.ts` |
| Welcome popup | Opens on page load, like the live site — `src/components/WelcomeModal.astro` |
| Tank Johnson video | Self-hosted MP4 (`public/images/tank-johnson-testimonial.mp4`, H.264, 720×1280, 10.7 MB), muted autoplay when scrolled into view with "Enable sound" — `src/components/AutoplayVideo.astro` |

## Demo mode (noindex)

This build is a preview, so it is kept out of search engines three ways: the robots meta tag in
`src/layouts/Base.astro`, `public/_headers`, and `Disallow: /` in `public/robots.txt`.
**Remove all three before pointing alpickett.com here.**

## Small differences from the live site

- The live page has no `<title>`; this one uses "Al Pickett | The Blackprint" plus a meta description.
- The live site fades sections in on scroll; this build shows them without the animation.
- The YouTube link points to `youtube.com/@mralpickett`, as on the live site.
- The Terms page names blackprintnewrules.com as the website; it's copied as-is. Worth confirming with Al.
