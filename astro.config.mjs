import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const SITE_URL = `https${'://'}shahkaram.github.io`;

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      lastmod: new Date(),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const isCv = pathname.includes('/cv');
        const enUrl = `${SITE_URL}${isCv ? '/cv/' : '/'}`;
        const faUrl = `${SITE_URL}${isCv ? '/fa/cv/' : '/fa/'}`;

        item.changefreq = isCv ? 'monthly' : 'weekly';
        item.priority = isCv ? 0.8 : 1.0;
        item.links = [
          { lang: 'en', url: enUrl },
          { lang: 'fa', url: faUrl },
          { lang: 'x-default', url: enUrl },
        ];
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
