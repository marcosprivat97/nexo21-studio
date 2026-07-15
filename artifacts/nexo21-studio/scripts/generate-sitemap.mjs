import { writeFileSync } from 'fs';
import { resolve } from 'path';

const BASE_URL = 'https://nexo21studio.site';

const routes = [
  { path: '', priority: 1.0, changefreq: 'weekly' },
  { path: '#servicos', priority: 0.9, changefreq: 'monthly' },
  { path: '#portfolio', priority: 0.8, changefreq: 'weekly' },
  { path: '#sobre', priority: 0.7, changefreq: 'monthly' },
  { path: '#contato', priority: 0.8, changefreq: 'monthly' },
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];

  const urls = routes.map(route => `
  <url>
    <loc>${BASE_URL}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;

  const outputPath = resolve('dist/public/sitemap.xml');
  writeFileSync(outputPath, sitemap.trim());
  console.log('✅ sitemap.xml gerado em', outputPath);
}

generateSitemap();