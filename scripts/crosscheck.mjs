import fs from 'fs';
import path from 'path';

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
  'app/tattoo-services/page.jsx',
  'app/piercing-services/page.jsx',
  'app/services/[slug]/page.jsx',
  'app/artists/page.jsx',
  'app/artists/[slug]/page.jsx',
  'app/booking/page.jsx',
  'app/about/page.jsx',
  'app/contact/page.jsx',
  'app/faq/page.jsx',
  'app/aftercare-guide/page.jsx',
  'app/your-first-tattoo/page.jsx',
  'app/preparing-for-your-appointment/page.jsx',
  'app/refund-policy/page.jsx',
  'app/gift-cards/page.jsx',
  'app/blog/page.jsx',
  'app/blog/[slug]/page.jsx',
  'app/privacy/page.jsx',
  'app/terms/page.jsx',
  'app/work/page.jsx',
  'app/sitemap.js',
  'app/robots.js',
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
for (const legacy of ['app/aftercare/page.jsx', 'app/giftcards/page.jsx']) {
  const full = path.resolve(process.cwd(), legacy);
  if (fs.existsSync(full)) {
    const content = fs.readFileSync(full, 'utf8');
    check(`${legacy} permanently redirects to canonical route`, content.includes('permanentRedirect('));
  }
}

// 7. Check robots.js & sitemap.js rules
const robotsPath = path.resolve(process.cwd(), 'app/robots.js');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  check('robots.js disallows /admin/', robots.includes("'/admin/'"));
  check('robots.js disallows /order/', robots.includes("'/order/'"));
  check('robots.js references sitemap.xml', robots.includes('sitemap.xml'));
}

const sitemapPath = path.resolve(process.cwd(), 'app/sitemap.js');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  check('sitemap.js includes /artists/', sitemap.includes('/artists/'));
  check('sitemap.js includes /services/', sitemap.includes('/services/'));
  check('sitemap.js includes /blog/', sitemap.includes('/blog/'));
  check('sitemap.js includes /refund-policy/', sitemap.includes('/refund-policy/'));
  check('sitemap.js includes /your-first-tattoo/', sitemap.includes('/your-first-tattoo/'));
  check('sitemap.js includes /preparing-for-your-appointment/', sitemap.includes('/preparing-for-your-appointment/'));
  check('sitemap.js excludes /admin/', !sitemap.includes("'/admin/'"));
  check('sitemap.js excludes /order/', !sitemap.includes("'/order/'"));
  check('sitemap.js excludes /aftercare/ legacy duplicate', !sitemap.includes("'/aftercare/'"));
  check('sitemap.js excludes /giftcards/ legacy duplicate', !sitemap.includes("'/giftcards/'"));
}

// 8. Check buildMetadata is exported on all core public routes / layouts
const metadataFiles = [
  'app/page.jsx',
  'app/tattoo-services/page.jsx',
  'app/piercing-services/page.jsx',
  'app/services/page.jsx',
  'app/services/[slug]/page.jsx',
  'app/artists/page.jsx',
  'app/artists/[slug]/page.jsx',
  'app/booking/layout.jsx',
  'app/about/page.jsx',
  'app/contact/layout.jsx',
  'app/faq/layout.jsx',
  'app/work/layout.jsx',
  'app/aftercare-guide/page.jsx',
  'app/your-first-tattoo/page.jsx',
  'app/preparing-for-your-appointment/page.jsx',
  'app/refund-policy/page.jsx',
  'app/gift-cards/page.jsx',
  'app/blog/page.jsx',
  'app/blog/[slug]/page.jsx',
  'app/privacy/page.jsx',
  'app/terms/page.jsx',
  'app/flash-days/page.jsx',
  'app/tour-dates/page.jsx',
  'app/studio-mobile/page.jsx',
  'app/wholesale/page.jsx',
  'app/shop/layout.jsx',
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
  'app/about/page.jsx',
  'app/contact/page.jsx',
  'app/tattoo-services/page.jsx',
  'app/piercing-services/page.jsx',
  'app/services/[slug]/page.jsx',
  'app/artists/page.jsx',
  'app/artists/[slug]/page.jsx',
  'app/aftercare-guide/page.jsx',
  'app/your-first-tattoo/page.jsx',
  'app/preparing-for-your-appointment/page.jsx',
  'app/refund-policy/page.jsx',
  'app/gift-cards/page.jsx',
  'app/blog/page.jsx',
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

console.log("\n-------------------------------------------");
if (errors === 0) {
  console.log("✓ Pre-ship crosscheck PASSED with 0 errors.\n");
  process.exit(0);
} else {
  console.error(`✗ Pre-ship crosscheck FAILED with ${errors} error(s).\n`);
  process.exit(1);
}
