import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mimaji.org',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      serialize(item) {
        if (item.url === 'https://mimaji.org/') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        }
        if (item.url.includes('/stories/') && item.url !== 'https://mimaji.org/stories/') {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        }
        if (item.url.includes('/majimap')) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        }
        if (item.url.includes('/the-problem')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        }
        if (item.url.includes('/know-your-water')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        }
        if (item.url.includes('/take-action')) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        }
        return item;
      }
    })
  ],
  output: 'static',
});
