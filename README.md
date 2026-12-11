# SAR — Jodidaar Youth Foundation (formerly Bircom Search and Rescue Foundation)

Mobile-first React website for [sar.bircom.in](https://sar.bircom.in/).

Donations and bank compliance copy live on the separate site [donate.bircom.in](https://donate.bircom.in/donate.html).

Content and policy notes: `SITE_INVENTORY.md`.

## Development

```sh
cd site
npm install
npm run dev
```

## Production build

```sh
cd site
npm run lint
npm run build
```

GitHub Pages deploys `site/dist` on push to `main` (see `.github/workflows/pages.yml`).
