import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { SITE } from './site-config.mjs';
import { SERVICES } from '../data/services.mjs';
import { GUIDES } from '../data/guides.mjs';
import {
  buildHomePage,
  buildAboutPage,
  buildSuppliesPage,
  buildContactPage,
  build404Page,
} from './pages-main.mjs';
import { buildServicesIndexPage, buildServiceDetailPage } from './pages-services.mjs';
import { buildGuidesIndexPage, buildGuideArticlePage } from './pages-guides.mjs';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+/, '');
  const outFile = clean.endsWith('.html')
    ? path.join(DIST, clean)
    : path.join(DIST, clean, 'index.html');
  ensureDir(path.dirname(outFile));
  fs.writeFileSync(outFile, html, 'utf8');
  return routePath;
}

function copyDir(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// 1. Clean and prepare dist/
fs.rmSync(DIST, { recursive: true, force: true });
ensureDir(path.join(DIST, 'assets'));

// 2. Compile & minify Tailwind CSS
console.log('Compiling Tailwind CSS...');
execSync('npx @tailwindcss/cli -i ./src/styles/input.css -o ./dist/assets/styles.css --minify', {
  stdio: 'inherit',
  cwd: ROOT,
});

// 3. Copy static assets
copyDir(path.join(ROOT, 'src', 'assets', 'images'), path.join(DIST, 'assets', 'images'));
fs.copyFileSync(path.join(ROOT, 'src', 'assets', 'logo.svg'), path.join(DIST, 'assets', 'logo.svg'));
fs.copyFileSync(path.join(ROOT, 'src', 'js', 'main.js'), path.join(DIST, 'assets', 'main.js'));

// 4. Generate all English & Amharic pages
const sitemapPairs = [];

function registerPair(enPath, amPath, renderEn, renderAm) {
  writeRoute(enPath, renderEn());
  writeRoute(amPath, renderAm());
  sitemapPairs.push({ en: enPath, am: amPath });
}

registerPair('/', '/am/', () => buildHomePage('en'), () => buildHomePage('am'));
registerPair('/about/', '/am/about/', () => buildAboutPage('en'), () => buildAboutPage('am'));
registerPair('/services/', '/am/services/', () => buildServicesIndexPage('en'), () => buildServicesIndexPage('am'));
registerPair('/supplies/', '/am/supplies/', () => buildSuppliesPage('en'), () => buildSuppliesPage('am'));
registerPair('/guides/', '/am/guides/', () => buildGuidesIndexPage('en'), () => buildGuidesIndexPage('am'));
registerPair('/contact/', '/am/contact/', () => buildContactPage('en'), () => buildContactPage('am'));

for (const service of SERVICES) {
  registerPair(
    `/services/${service.slug}/`,
    `/am/services/${service.slug}/`,
    () => buildServiceDetailPage(service, 'en'),
    () => buildServiceDetailPage(service, 'am')
  );
}

for (const guide of GUIDES) {
  registerPair(
    `/guides/${guide.slug}/`,
    `/am/guides/${guide.slug}/`,
    () => buildGuideArticlePage(guide, 'en'),
    () => buildGuideArticlePage(guide, 'am')
  );
}

// Custom 404
writeRoute('/404.html', build404Page());

// 5. Generate XML Sitemap with hreflang annotations
const today = new Date().toISOString().split('T')[0];
const urlEntries = [];
for (const pair of sitemapPairs) {
  const enUrl = `${SITE.domain}${pair.en}`;
  const amUrl = `${SITE.domain}${pair.am}`;
  for (const loc of [enUrl, amUrl]) {
    urlEntries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="am" href="${amUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>`);
  }
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

// 6. Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

// 7. Generate Apache .htaccess for Plesk (404 handler, compression, caching, security headers)
const htaccess = `# TOM Animal Clinic - Static Site Apache Rules for Plesk
ErrorDocument 404 /404.html

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/xml image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 6 months"
  ExpiresByType image/svg+xml "access plus 6 months"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
`;
fs.writeFileSync(path.join(DIST, '.htaccess'), htaccess, 'utf8');

console.log(`Build complete! Generated ${sitemapPairs.length * 2} bilingual pages + 404.html, sitemap.xml, robots.txt, and .htaccess in dist/.`);

