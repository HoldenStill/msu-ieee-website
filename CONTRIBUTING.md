# Contributing to the MSU IEEE Student Branch Website

This guide covers the conventions our team follows so the site stays fast, accessible, easy to maintain, and ready for the **IEEE SoutheastCon Website Competition**.

---

## 1. Adding a New Page

Astro uses file-based routing: any `.astro` file inside `src/pages/` becomes a route automatically.

- `src/pages/events.astro` &rarr; `/events/`
- `src/pages/projects.astro` &rarr; `/projects/`

Always wrap pages in `BaseLayout.astro` so they inherit the stylesheet, responsive viewport metadata, `Navbar`, `Footer`, and skip-to-content link:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout
  title="Events | MSU IEEE Student Branch"
  description="Upcoming meetings, technical workshops, and SoutheastCon prep sessions."
>
  <section class="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold tracking-tight text-ink">Events</h1>
    <p class="mt-3 text-ink-secondary">
      Replace this content with your events listing.
    </p>
  </section>
</BaseLayout>
```

After creating a new page, update `navLinks` in `src/components/Navbar.astro` so it uses `${base}events/` (prefixing with `base` ensures links work on both Cloudflare Pages root URLs and GitHub Pages subpaths).

---

## 2. Adding & Optimizing Images

Store all photographs and graphics inside `src/assets/`:

- Photos & event pictures: `src/assets/images/`
- Logos & icons: `src/assets/logos/`

Use Astro's built-in `<Image />` component from `astro:assets` so photos are automatically converted to compressed **WebP** with explicit dimensions (preventing layout shift):

```astro
---
import { Image } from 'astro:assets';
import workshopPhoto from '../assets/images/soldering-workshop.jpg';
---

<Image
  src={workshopPhoto}
  alt="Students practicing surface-mount soldering at the MSU IEEE lab"
  widths={[400, 800, 1200]}
  sizes="(max-width: 768px) 100vw, 800px"
  class="rounded-xl object-cover"
/>
```

### Why raw photos must NOT go in `public/`

Files in `public/` are copied straight into `dist/` **without** processing:

- Large camera JPEGs/PNGs stay multi-megabyte and slow down page loads on mobile and competition judging.
- Astro cannot convert them to WebP or generate responsive `srcset` sizes.
- Missing files or typos won't be caught as import errors during `npm run build`.

Keep `public/` only for static files that must keep an exact path (such as `robots.txt` or a `favicon.ico` if you add one later).

---

## 3. Updating Structured Data (`src/data/*.json`)

Keep repeating content in JSON files under `src/data/` instead of hardcoding copy inside HTML markup. For example, `src/data/officers.json`:

```json
[
  {
    "name": "Jordan Ellis",
    "role": "Branch Chair (Placeholder)",
    "major": "Electrical Engineering",
    "year": "Senior",
    "email": "chair-placeholder@example.edu",
    "bio": "Coordinates branch operations, SoutheastCon competition teams, and industry outreach between students and the local IEEE Section."
  }
]
```

To add a new officer, append an object with the same fields (`name`, `role`, `major`, `year`, `email`, `bio`). `OfficerCard.astro` and `src/pages/index.astro` will render it automatically.

You can follow the same pattern for future sections:

- `src/data/events.json` + `src/components/EventCard.astro`
- `src/data/projects.json` + `src/components/ProjectCard.astro`
- `src/data/sponsors.json` + `src/components/SponsorCard.astro`

---

## 4. Theme Tokens

Colors and fonts are defined in `src/styles/global.css` using Tailwind CSS v4's `@theme` block:

- **MSU Maroon**: `bg-msu-maroon`, `text-msu-maroon`, `bg-msu-maroon-dark`, `bg-msu-maroon-tint`
- **IEEE Blue**: `bg-ieee-blue`, `text-ieee-blue`, `bg-ieee-blue-dark`, `bg-ieee-blue-tint`
- **Surfaces & Borders**: `bg-surface`, `bg-surface-card`, `bg-surface-muted`, `border-border`, `border-border-subtle`
- **Text**: `text-ink`, `text-ink-secondary`, `text-ink-muted`

Prefer these semantic tokens over arbitrary hex codes so the site stays visually consistent and maintains accessible contrast.

---

## 5. IEEE SoutheastCon Rubric Reminders

Before merging any Pull Request—and especially before competition submission—verify the following:

1. **Alt text on every image**: Every `<Image />` and `<img>` must have a descriptive `alt` attribute (use `alt=""` only for purely decorative graphics).
2. **Zero broken relative links**: Check all internal links (including subpath builds with `ASTRO_BASE`) and verify every external link loads properly.
3. **Official IEEE branding rules**:
   - Replace `src/assets/logos/msu-ieee-placeholder.svg` with the official IEEE Master Brand / Student Branch logo following [IEEE Brand Experience guidelines](https://brand-experience.ieee.org/).
   - Keep clear space around the IEEE logo, never stretch or recolor it, and use approved IEEE blue (`#00629B`), black, or white versions.
   - Follow Mississippi State University brand guidelines when using official MSU wordmarks or logos.
4. **Required footer links & contacts**: Confirm `src/components/Footer.astro` links to **IEEE (`ieee.org`)**, **IEEE Region 3**, the **local IEEE Section**, **branch contact/webmaster email**, and active **social links** (replacing all placeholder URLs and emails).
5. **Accessibility & responsiveness**: Test keyboard navigation, mobile menu toggle, contrast ratios, and layouts on both narrow phone screens and desktop widths.
6. **Clean build**: Always run `npm run build` and resolve any TypeScript, Astro, or Tailwind errors or warnings before opening a Pull Request.
