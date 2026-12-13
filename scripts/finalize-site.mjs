import { readFile, writeFile } from 'node:fs/promises';
import { portfolio } from '../src/app/core/portfolio.ts';

// Set SITE_URL in the deployment environment to the public origin of the static host.
const url = new URL(process.env.SITE_URL || 'http://127.0.0.1:4188/');
if (!['https:', 'http:'].includes(url.protocol) || url.href !== url.origin + '/') {
  throw new Error('SITE_URL must be an HTTP(S) origin, for example https://portfolio.example.org');
}
const { personal } = portfolio;
const cv = await readFile(new URL('../public/' + personal.cv, import.meta.url));
if (!cv.subarray(0, 5).equals(Buffer.from('%PDF-')) || !cv.equals(await readFile('dist/' + personal.cv))) {
  throw new Error('The CV must be a PDF and match the file in the static build.');
}
const profile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personal.name,
  jobTitle: personal.title,
  url: url.href,
  description: personal.description,
  email: personal.email,
  telephone: personal.phone,
  address: { '@type': 'PostalAddress', addressLocality: 'Cairo', addressCountry: 'EG' },
  sameAs: [personal.linkedin, personal.github],
  knowsAbout: ['Frontend Architecture', 'Angular', 'React', 'TypeScript'],
};
const head = [
  `<link rel="canonical" href="${url.href}">`,
  `<meta property="og:url" content="${url.href}">`,
  `<meta property="og:image" content="${url.href}images/code-1152.webp">`,
  `<script type="application/ld+json">${JSON.stringify(profile).replaceAll('<', '\\u003c')}</script>`,
].join('\n');
const index = (await readFile('dist/index.html', 'utf8')).replace(
  /<!-- portfolio metadata -->[\s\S]*?<!-- end portfolio metadata -->\n?/,
  '',
);
if (!index.includes('<h1') || !index.includes('Active Collections')) {
  throw new Error('Expected a fully prerendered index.html');
}
await Promise.all([
  writeFile('dist/index.html', index.replace('</head>', `<!-- portfolio metadata -->\n${head}\n<!-- end portfolio metadata -->\n</head>`)),
  writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url.href}sitemap.xml\n`),
  writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url.href}</loc></url>
</urlset>\n`),
]);
