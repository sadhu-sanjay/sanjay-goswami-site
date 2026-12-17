import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://sanjaygoswami.online/',
  integrations: [mdx(), sitemap(), tailwind()],
  vite: {
    server: {
      allowedHosts: ['69195dd8-c328-4272-8417-1e5e340237a4--4321.westus3.adcproxy.io']
    }
  }
});