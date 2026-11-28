// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://gengu312.github.io',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
