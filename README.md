# Brovchak Dental

A portfolio landing page for Brovchak Dental, based on the existing project. This is an independent demo, not the clinic's official website.

## Development

Use Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

Build and serve the static site locally:

```sh
npm run build
npm run preview
```

Open http://127.0.0.1:4388/brovchak-clinic/.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run test:responsive
```

The browser checks require Google Chrome. Responsive checks can also run with Playwright Firefox or WebKit when those engines are installed.

The booking form validates input and prepares a draft for the clinic's official Telegram account. It does not store or submit appointments automatically.

The original portfolio media are retained. Official clinic videos are embedded through YouTube. Additional clinical images were not copied, and published prices are indicative.

GitHub Pages deploys the static export when changes are pushed to main.
