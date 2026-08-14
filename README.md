# Mandeep Singh — Edmonton Real Estate

A mobile-first lead-generation website for Mandeep Singh, serving buyers,
sellers, and investors in Edmonton and surrounding communities.

## Live website

[simarchauhan.github.io/mandeep-edmonton-real-estate](https://simarchauhan.github.io/mandeep-edmonton-real-estate/)

## Features

- Responsive black-and-gold real estate brand experience
- Buyer, seller, and investor service paths
- Edmonton-area community positioning
- Direct phone, email, and Instagram actions
- Consultation form that prepares a pre-filled email
- Accessible mobile navigation and reduced-motion support
- Open Graph and X sharing metadata
- Automated GitHub Pages deployment from `main`

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Build and validate the worker deployment:

```bash
npm test
```

Build the GitHub Pages static export:

```bash
GITHUB_PAGES=true \
NEXT_PUBLIC_SITE_URL=https://simarchauhan.github.io/mandeep-edmonton-real-estate \
NEXT_PUBLIC_ASSET_BASE=/mandeep-edmonton-real-estate \
npm run build
```

## Publishing

Pushes to `main` run the GitHub Pages workflow in
`.github/workflows/deploy-pages.yml`. The workflow builds the static export,
prepares the repository-path asset layout, and deploys it to Pages.

Before promoting the site, confirm the licensed name, brokerage wording, and
required advertising disclosures with the brokerage.
