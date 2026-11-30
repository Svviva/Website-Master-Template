// @ts-check
import { defineConfig } from 'astro/config';

// Set `site` to your real domain before launch (used for canonical links and share previews).
export default defineConfig({
  vite: {
    // Pin this site's own tsconfig so the bundler never picks up the parent repository's one.
    // @ts-ignore -- `tsconfig` is a Vite 8 option not yet in Astro's typings
    tsconfig: './tsconfig.json',
  },
});
