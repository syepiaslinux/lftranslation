import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://idsye.github.io/lftranslation',
  base: '/lftranslation',
  output: 'static',
  integrations: [tailwind()],
});
