import { writeFileSync } from 'fs';
import { resolve } from 'path';

const SITE_URL = 'https://nexo21studio.site';

const routes = [
  { path: '/', changefreq: 'weekly', priority: 1.0 },
  { path: '/#servicos', changefreq: 'monthly', priority: 0.9 },
  { path: '/#portfolio', changefreq: 'weekly', priority: 0.9 },
  { path: '/#sobre', changefreq: 'monthly', priority: 0.8 },
  { path: '/#contato', changefreq: 'monthly', priority: 0.8 },
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes.map(route => `  <url>
    <loc>${SITE_URL}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE_URL}${route.path}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${route.path}" />
  </url>`).join('\n')}
</urlset>`;

  const outputPath = resolve('dist/public/sitemap.xml');
  writeFileSync(outputPath, sitemap);
  console.log('✅ sitemap.xml gerado em:', outputPath);
}

function generateRobots() {
  const robots = `# Robots.txt para Nexo 21 Studio
User-agent: *
Allow: /

# Sitemap
Sitemap: ${SITE_URL}/sitemap.xml

# Host
Host: ${SITE_URL}

# Crawl-delay (opcional, para não sobrecarregar o servidor)
Crawl-delay: 10`;

  const outputPath = resolve('dist/public/robots.txt');
  writeFileSync(outputPath, robots);
  console.log('✅ robots.txt gerado em:', outputPath);
}

generateSitemap();
generateRobots();
console.log('🎉 Arquivos de SEO gerados com sucesso!');