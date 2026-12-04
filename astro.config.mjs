import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  base: '/lftranslation',
  output: 'static',
  integrations: [tailwind()],
});
