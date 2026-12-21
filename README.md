# Mississippi State University IEEE Student Branch Website

Starter repository for the MSU IEEE Student Branch website, built for the **IEEE SoutheastCon Website Competition** and static hosting on **Cloudflare Pages** or **GitHub Pages**.

Built with [Astro](https://astro.build/), strict [TypeScript](https://www.typescriptlang.org/), and [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`).

## Prerequisites

- **Node.js LTS** (v20 or newer recommended; includes `npm`)
- **Git**

## Local Setup

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd msu-ieee-website

# 2. Install dependencies
npm install

# 3. Start the local dev server (hot reload)
npm run dev

# 4. Type-check and build the static site to dist/
npm run build

# 5. Preview the production build locally
npm run preview
```

### Hosting on a Subpath (GitHub Pages)

By default, `astro.config.mjs` builds for the site root (`/`), which works directly on Cloudflare Pages or custom domains. When deploying to a GitHub Pages project subpath (for example, `https://<org>.github.io/msu-ieee-website/`), pass `ASTRO_BASE` at build time:

```bash
# macOS / Linux
ASTRO_BASE=/msu-ieee-website/ npm run build

# Windows PowerShell
$env:ASTRO_BASE="/msu-ieee-website/"; npm run build
```

## Project Structure

```text
msu-ieee-website/
├── astro.config.mjs          # Static output, Tailwind Vite plugin, optional ASTRO_BASE
├── package.json              # Scripts and dependencies
├── tsconfig.json             # Strict TypeScript config extending astro/tsconfigs/strict
├── CONTRIBUTING.md           # Team guide for pages, images, data, and competition rules
├── README.md                 # Setup and workflow overview
└── src/
    ├── assets/
    │   ├── images/           # Photos optimized by Astro <Image /> (.gitkeep)
    │   └── logos/            # Brand marks and SVG logos (includes placeholder SVG)
    ├── components/
    │   ├── Footer.astro      # Required IEEE links, contact emails, socials
    │   ├── Navbar.astro      # Responsive desktop nav + vanilla JS mobile drawer
    │   └── OfficerCard.astro # Reusable card component for officer entries
    ├── data/
    │   └── officers.json     # Structured content separated from layout markup
    ├── layouts/
    │   └── BaseLayout.astro  # Shared HTML shell, metadata, Navbar, and Footer
    ├── pages/
    │   └── index.astro       # Home page (file-based routing)
    └── styles/
        └── global.css        # Tailwind v4 import and MSU/IEEE @theme design tokens
```

## Git Branch & Pull Request Workflow

1. Pull the latest `main`:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Create a short-lived feature branch:
   ```bash
   git checkout -b feat/events-page
   ```
3. Make your changes and verify the build passes with zero errors or warnings:
   ```bash
   npm run build
   ```
4. Commit and push your branch:
   ```bash
   git add .
   git commit -m "Add events page and sample schedule data"
   git push -u origin feat/events-page
   ```
5. Open a **Pull Request** targeting `main`. Have at least one teammate review the PR for broken links, mobile layout, alt text, and build status before merging.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed instructions on adding pages, optimizing images, updating JSON data files, and meeting the SoutheastCon Website Competition rubric.
