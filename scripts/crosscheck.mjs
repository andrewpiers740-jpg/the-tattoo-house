import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';

console.log("Running WebForge pre-ship crosscheck for The Tattoo House...");

let errors = 0;

function check(desc, condition) {
  if (condition) {
    console.log(`  ✓ ${desc}`);
  } else {
    console.error(`  ✗ FAIL: ${desc}`);
    errors++;
  }
}

function walkFiles(dir, exts = ['.js', '.jsx', '.ts', '.tsx']) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.next', '.git'].includes(entry.name)) continue;
      results.push(...walkFiles(full, exts));
    } else if (exts.includes(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

// 1. Check all 16 required routes + SEO files exist
const requiredPages = [
  'app/page.jsx',
  'app/tattoo-near-me/page.jsx',
  'app/piercing-studio-near-me/page.jsx',
  'app/services/[slug]/page.jsx',
  'app/tattoo-artists-near-me/page.jsx',
  'app/artists/[slug]/page.jsx',
  'app/book-tattoo-studio-near-me/page.jsx',
  'app/about-the-tattoo-house/page.jsx',
  'app/contact-tattoo-shop-bundaberg/page.jsx',
  'app/faq-how-much-do-tattoos-cost/page.jsx',
  'app/tattoo-aftercare/page.jsx',
  'app/your-first-tattoo/page.jsx',
  'app/preparing-for-a-tattoo/page.jsx',
  'app/refund-policy/page.jsx',
  'app/tattoo-voucher/page.jsx',
  'app/tattoo-ideas-and-meanings/page.jsx',
  'app/blog/[slug]/page.jsx',
  'app/privacy/page.jsx',
  'app/terms/page.jsx',
  'app/tattoo-studios-near-me/page.jsx',
  'app/sitemap.js',
  'public/robots.txt',
  'lib/seo.js',
  'lib/schema.js'
];

for (const p of requiredPages) {
  check(`File exists: ${p}`, fs.existsSync(path.resolve(process.cwd(), p)));
}

// 2. Check trailingSlash: true in next.config.ts
const nextConfigPath = path.resolve(process.cwd(), 'next.config.ts');
if (fs.existsSync(nextConfigPath)) {
  const nextConfig = fs.readFileSync(nextConfigPath, 'utf8');
  check('next.config.ts sets trailingSlash: true', /trailingSlash\s*:\s*true/.test(nextConfig));
}

// 3. Check site config
const siteConfigPath = path.resolve(process.cwd(), 'src/config/site.js');
check('src/config/site.js exists', fs.existsSync(siteConfigPath));
if (fs.existsSync(siteConfigPath)) {
  const content = fs.readFileSync(siteConfigPath, 'utf8');
  check('site.js exports SITE', content.includes('export const SITE'));
  check('site.js exports ARTISTS', content.includes('export const ARTISTS'));
  check('site.js exports TATTOO_SERVICES', content.includes('export const TATTOO_SERVICES'));
  check('site.js exports PIERCING_SERVICES', content.includes('export const PIERCING_SERVICES'));
  check('site.js exports PIERCING_PRICE_MENU', content.includes('PIERCING_PRICE_MENU'));
  check('site.js has domain thetattoohouse.com.au', /domain:\s*["']thetattoohouse\.com\.au["']/.test(content));
  check('site.js has no bare .com domain references', !/thetattoohouse\.com(?!\.au)/i.test(content));
  check('site.js has Trustpilot rating 4.9', /rating:\s*4\.9/.test(content));
  check('site.js uses booking@thetattoohouse.com.au', content.includes('booking@thetattoohouse.com.au'));
  check('site.js has no stale book@ prefix email', !/book@thetattoohouse/i.test(content));
}

// 4. Check Contact API exists
check('app/api/contact/route.js exists', fs.existsSync(path.resolve(process.cwd(), 'app/api/contact/route.js')));

// 5. Check zero hash-anchor navigation href="#..." or href="/#..."
const sourceFiles = [
  ...walkFiles(path.resolve(process.cwd(), 'app')),
  ...walkFiles(path.resolve(process.cwd(), 'components')),
];
const hashLinks = [];
for (const file of sourceFiles) {
  const content = fs.readFileSync(file, 'utf8');
  if (/href=["']\/?#/.test(content) || /href=\{[`'"]\/?#/.test(content)) {
    hashLinks.push(path.relative(process.cwd(), file));
  }
}
check(`Zero hash-anchor links across app/ and components/ (found ${hashLinks.length})`, hashLinks.length === 0);
if (hashLinks.length > 0) {
  console.error('    Hash links found in:', hashLinks.join(', '));
}

// 6. Check duplicate legacy routes redirect cleanly
for (const legacy of ['app/aftercare/page.jsx', 'app/giftcards/page.jsx', 'app/shop/page.jsx', 'app/wholesale/page.jsx']) {
  const full = path.resolve(process.cwd(), legacy);
  if (fs.existsSync(full)) {
    const content = fs.readFileSync(full, 'utf8');
    check(`${legacy} permanently redirects to canonical route`, content.includes('permanentRedirect('));
  }
}

// 7. Check robots.txt & sitemap.js rules
const robotsPath = path.resolve(process.cwd(), 'public/robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  check('robots.txt disallows /admin/', robots.includes('Disallow: /admin/'));
  check('robots.txt disallows /order/', robots.includes('Disallow: /order/'));
  check('robots.txt references sitemap.xml', /^Sitemap: https:\/\/\S+\/sitemap\.xml$/m.test(robots));
}

const sitemapPath = path.resolve(process.cwd(), 'app/sitemap.js');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  check('sitemap.js includes /tattoo-artists-near-me/', sitemap.includes('/tattoo-artists-near-me/'));
  check('sitemap.js includes /body-piercing-and-tattoo-near-me/', sitemap.includes('/body-piercing-and-tattoo-near-me/'));
  check('sitemap.js includes /tattoo-ideas-and-meanings/', sitemap.includes('/tattoo-ideas-and-meanings/'));
  check('sitemap.js includes /refund-policy/', sitemap.includes('/refund-policy/'));
  check('sitemap.js includes /your-first-tattoo/', sitemap.includes('/your-first-tattoo/'));
  check('sitemap.js includes /preparing-for-a-tattoo/', sitemap.includes('/preparing-for-a-tattoo/'));
  check('sitemap.js excludes /admin/', !sitemap.includes("'/admin/'"));
  check('sitemap.js excludes /order/', !sitemap.includes("'/order/'"));
  check('sitemap.js excludes /aftercare/ legacy duplicate', !sitemap.includes("'/aftercare/'"));
  check('sitemap.js excludes /giftcards/ legacy duplicate', !sitemap.includes("'/giftcards/'"));
}

// 8. Check buildMetadata is exported on all core public routes / layouts
const metadataFiles = [
  'app/page.jsx',
  'app/tattoo-near-me/page.jsx',
  'app/piercing-studio-near-me/page.jsx',
  'app/body-piercing-and-tattoo-near-me/page.jsx',
  'app/services/[slug]/page.jsx',
  'app/tattoo-artists-near-me/page.jsx',
  'app/artists/[slug]/page.jsx',
  'app/book-tattoo-studio-near-me/layout.jsx',
  'app/about-the-tattoo-house/page.jsx',
  'app/contact-tattoo-shop-bundaberg/layout.jsx',
  'app/faq-how-much-do-tattoos-cost/layout.jsx',
  'app/tattoo-studios-near-me/layout.jsx',
  'app/tattoo-aftercare/page.jsx',
  'app/your-first-tattoo/page.jsx',
  'app/preparing-for-a-tattoo/page.jsx',
  'app/refund-policy/page.jsx',
  'app/tattoo-voucher/page.jsx',
  'app/tattoo-ideas-and-meanings/page.jsx',
  'app/blog/[slug]/page.jsx',
  'app/privacy/page.jsx',
  'app/terms/page.jsx',
  'app/flash-tattoo/page.jsx',
  'app/mobile-tattoo-artist-near-me/page.jsx',
  'app/mobile-tattoo-artist/page.jsx',
  'app/admin/layout.jsx',
  'app/order/layout.jsx'
];
for (const file of metadataFiles) {
  const full = path.resolve(process.cwd(), file);
  if (fs.existsSync(full)) {
    const content = fs.readFileSync(full, 'utf8');
    check(`${file} uses buildMetadata`, content.includes('buildMetadata('));
  } else {
    check(`${file} exists for metadata`, false);
  }
}

// 9. Check single <h1> rule on key pages
const checkH1Files = [
  'components/HomeClient.jsx',
  'app/about-the-tattoo-house/page.jsx',
  'app/contact-tattoo-shop-bundaberg/page.jsx',
  'app/tattoo-near-me/page.jsx',
  'app/piercing-studio-near-me/page.jsx',
  'app/services/[slug]/page.jsx',
  'app/tattoo-artists-near-me/page.jsx',
  'app/artists/[slug]/page.jsx',
  'app/tattoo-aftercare/page.jsx',
  'app/your-first-tattoo/page.jsx',
  'app/preparing-for-a-tattoo/page.jsx',
  'app/refund-policy/page.jsx',
  'app/tattoo-voucher/page.jsx',
  'app/tattoo-ideas-and-meanings/page.jsx',
  'app/blog/[slug]/page.jsx',
  'app/privacy/page.jsx',
  'app/terms/page.jsx'
];

for (const file of checkH1Files) {
  const fullPath = path.resolve(process.cwd(), file);
  if (fs.existsSync(fullPath)) {
    const rawText = fs.readFileSync(fullPath, 'utf8');
    const textWithoutComments = rawText
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
      .replace(/<!--[\s\S]*?-->/g, '');
    const h1Matches = textWithoutComments.match(/<h1[\s>]/g) || [];
    check(`${file} has exactly one <h1> tag (found ${h1Matches.length})`, h1Matches.length === 1);
  }
}

// 10. Check global MerchantReturnPolicy & AggregateRating schema
const layoutPath = path.resolve(process.cwd(), 'app/layout.tsx');
const schemaPath = path.resolve(process.cwd(), 'lib/schema.js');
if (fs.existsSync(layoutPath) && fs.existsSync(schemaPath)) {
  const layoutContent = fs.readFileSync(layoutPath, 'utf8');
  const schemaContent = fs.readFileSync(schemaPath, 'utf8');
  check('app/layout.tsx renders global getOrganizationSchema JSON-LD', layoutContent.includes('getOrganizationSchema()'));
  check('lib/schema.js defines MerchantReturnPolicy', schemaContent.includes("'@type': 'MerchantReturnPolicy'"));
  check('lib/schema.js uses MerchantReturnNotPermitted', schemaContent.includes('MerchantReturnNotPermitted'));
  check('lib/schema.js defines AggregateRating', schemaContent.includes("'@type': 'AggregateRating'"));
}

// 11. Reviews are protected data: any change to them must be deliberate
const REVIEWS_SHA256 = 'eff30533363cacfab193784faa9c8c406401a4c63fa008aeb8176b28dd8244e2';
const REVIEWS_COUNT = 425;
const reviewsRaw = fs.readFileSync(path.resolve(process.cwd(), 'src/data/reviews.js'));
const reviewIds = new Set(reviewsRaw.toString('utf8').match(/["']?\bid["']?\s*:\s*["'][^"']+["']/g) || []);
check('src/data/reviews.js is unchanged', createHash('sha256').update(reviewsRaw).digest('hex') === REVIEWS_SHA256);
check(`reviews.js holds ${REVIEWS_COUNT} reviews (found ${reviewIds.size})`, reviewIds.size === REVIEWS_COUNT);

// 12. Every internal link in llms.txt and source files resolves to a real route
const readSource = (file) => fs.readFileSync(path.resolve(process.cwd(), file), 'utf8');
const slugsIn = (text) => [...text.matchAll(/^\s*slug:\s*["']([^"']+)["']/gm)].map((match) => match[1]);
const blogFiles = ['src/data/blogPosts.js', ...fs.readdirSync(path.resolve(process.cwd(), 'src/data/blog')).filter((file) => file !== 'index.js').map((file) => `src/data/blog/${file}`)];
const artistsBlock = readSource('src/config/site.js').split('export const ARTISTS')[1].split('];')[0];
const dynamicSlugs = {
  services: new Set(slugsIn(readSource('src/data/servicesData.js'))),
  blog: new Set(blogFiles.flatMap((file) => slugsIn(readSource(file)))),
  artists: new Set([...artistsBlock.matchAll(/\bslug:\s*["']([^"']+)["']/g)].map((match) => match[1]))
};
const routeExists = (pathname) => {
  const parts = pathname.split('/').filter(Boolean);
  if (['page.jsx', 'page.tsx', 'page.js'].some((page) => fs.existsSync(path.resolve(process.cwd(), 'app', ...parts, page)))) return true;
  if (fs.existsSync(path.resolve(process.cwd(), 'public', ...parts)) && parts.length > 0) return true;
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt') return true;
  return parts.length === 2 && Boolean(dynamicSlugs[parts[0]]?.has(parts[1]));
};
const deadLinks = [];
for (const [, pathname] of readSource('public/llms.txt').matchAll(/https:\/\/thetattoohouse\.com\.au(\/[^\s?#)]*)/g)) {
  if (!routeExists(pathname)) deadLinks.push(`llms.txt ${pathname}`);
}
const linkFiles = [...sourceFiles, ...['src/config/site.js', ...blogFiles].map((file) => path.resolve(process.cwd(), file))];
for (const file of linkFiles) {
  const content = fs.readFileSync(file, 'utf8');
  for (const match of content.matchAll(/(?:href=|href:\s*|\]\()["'(]?(\/[a-z0-9/-]*)(?=["')?])/g)) {
    if (!routeExists(match[1])) deadLinks.push(`${path.relative(process.cwd(), file)} ${match[1]}`);
  }
}
check(`Zero dead internal links (found ${deadLinks.length})`, deadLinks.length === 0);
if (deadLinks.length > 0) console.error('    Dead links:', deadLinks.join(', '));

// 13. No default passcode or hard-coded payment details in the code
const secretFiles = [...sourceFiles, ...walkFiles(path.resolve(process.cwd(), 'lib')), ...walkFiles(path.resolve(process.cwd(), 'utils'))];
const secretHits = secretFiles.filter((file) => {
  const content = fs.readFileSync(file, 'utf8');
  return /ADMIN_PASSCODE\s*(\|\||\?\?)/.test(content) || /default:\s*tattoohouse/i.test(content) || /BSB:?\s*\d{3}[- ]?\d{3}/i.test(content) || /SecureWallet/.test(content);
});
check(`No default passcode or hard-coded payment details (found ${secretHits.length})`, secretHits.length === 0);
if (secretHits.length > 0) console.error('    Found in:', secretHits.map((file) => path.relative(process.cwd(), file)).join(', '));

// 14. Every image used by the site exists, and the old generated images are gone
const imageFiles = [...linkFiles, ...['src/data/servicesData.js', 'lib/schema.js', 'lib/seo.js'].map((file) => path.resolve(process.cwd(), file))];
const missingImages = new Set();
for (const file of imageFiles) {
  for (const [image] of fs.readFileSync(file, 'utf8').matchAll(/\/(?:images|assets)\/[\w/-]+\.(?:webp|avif|jpe?g|png|svg)/g)) {
    if (!fs.existsSync(path.join(process.cwd(), 'public', image))) missingImages.add(image);
  }
}
check(`Every referenced image exists (missing ${missingImages.size})`, missingImages.size === 0);
if (missingImages.size > 0) console.error('    Missing:', [...missingImages].join(', '));
const heavyImages = fs.readdirSync(path.resolve(process.cwd(), 'public/images')).filter((file) => fs.statSync(path.resolve(process.cwd(), 'public/images', file)).size > 150 * 1024);
check(`Every site image is at most 150 KB (over ${heavyImages.length})`, heavyImages.length === 0);

// Customer WhatsApp messages must open with the site name, so links are only built in lib/whatsapp.js
const looseWaLinks = ['app', 'components', 'lib', 'src/config'].flatMap((dir) => walkFiles(path.resolve(process.cwd(), dir)))
  .filter((file) => path.basename(file) !== 'whatsapp.js' && /wa\.me|(?:api|web)\.whatsapp\.com|whatsapp:\/\//.test(fs.readFileSync(file, 'utf8')));
check(`Every WhatsApp link uses lib/whatsapp.js (outside it: ${looseWaLinks.length})`, looseWaLinks.length === 0);
check('WhatsApp messages start with the site name', fs.readFileSync(path.resolve(process.cwd(), 'lib/whatsapp.js'), 'utf8').includes('encodeURIComponent(`*${SITE.name}*\\n\\n${message}`)'));

console.log("\n-------------------------------------------");
if (errors === 0) {
  console.log("✓ Pre-ship crosscheck PASSED with 0 errors.\n");
  process.exit(0);
} else {
  console.error(`✗ Pre-ship crosscheck FAILED with ${errors} error(s).\n`);
  process.exit(1);
}
