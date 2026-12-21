// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Allow overriding the base path for GitHub Pages project subpaths,
// e.g. ASTRO_BASE=/msu-ieee-website/ npm run build
const base = process.env.ASTRO_BASE ?? '/';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  base,
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    assets: '_astro',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
