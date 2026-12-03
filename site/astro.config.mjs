import { defineConfig } from 'astro/config';

// Served at https://neelanjan-chakraborty.github.io/MTAIDS26/
export default defineConfig({
  site: 'https://neelanjan-chakraborty.github.io',
  base: '/MTAIDS26',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
