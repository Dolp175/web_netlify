import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import contentDirectiveCompat from './integrations/content-directive-compat.mjs';
import siteOutput from './integrations/site-output.mjs';
import { business } from './src/data/business.ts';

export default defineConfig({
  site: business.url,
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx(), siteOutput()],
  vite: { plugins: [tailwindcss(), contentDirectiveCompat()] },
});
