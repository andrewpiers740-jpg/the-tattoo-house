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

// 1. Check essential pages exist
const requiredPages = [
  'app/page.jsx',
  'app/tattoo-services/page.jsx',
  'app/piercing-services/page.jsx',
  'app/services/[slug]/page.jsx',
  'app/about/page.jsx',
  'app/contact/page.jsx',
  'app/booking/page.jsx',
  'app/faq/page.jsx',
  'app/aftercare-guide/page.jsx',
  'app/work/page.jsx',
  'app/artists/page.jsx',
  'app/gift-cards/page.jsx',
  'app/sitemap.js'
];

for (const p of requiredPages) {
  check(`Page exists: ${p}`, fs.existsSync(path.resolve(process.cwd(), p)));
}

// 2. Check site config
const siteConfigPath = path.resolve(process.cwd(), 'src/config/site.js');
check('src/config/site.js exists', fs.existsSync(siteConfigPath));
if (fs.existsSync(siteConfigPath)) {
  const content = fs.readFileSync(siteConfigPath, 'utf8');
  check('site.js exports SITE', content.includes('export const SITE'));
  check('site.js exports ARTISTS', content.includes('export const ARTISTS'));
  check('site.js exports TATTOO_SERVICES', content.includes('export const TATTOO_SERVICES'));
  check('site.js exports PIERCING_SERVICES', content.includes('export const PIERCING_SERVICES'));
  check('site.js exports PIERCING_PRICE_MENU', content.includes('PIERCING_PRICE_MENU'));
  check('site.js has domain thetattoohouse.com', content.includes('thetattoohouse.com'));
}

// 3. Check Contact API exists
check('app/api/contact/route.js exists', fs.existsSync(path.resolve(process.cwd(), 'app/api/contact/route.js')));

// 4. Check single <h1> rule on key pages
const checkH1Files = [
  'app/page.jsx',
  'app/about/page.jsx',
  'app/contact/page.jsx',
  'app/tattoo-services/page.jsx',
  'app/piercing-services/page.jsx',
  'app/services/[slug]/page.jsx'
];

for (const file of checkH1Files) {
  const fullPath = path.resolve(process.cwd(), file);
  if (fs.existsSync(fullPath)) {
    const rawText = fs.readFileSync(fullPath, 'utf8');
    // Strip JSX and HTML comments
    const textWithoutComments = rawText
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
      .replace(/<!--[\s\S]*?-->/g, '');
    const h1Matches = textWithoutComments.match(/<h1[\s>]/g) || [];
    check(`${file} has exactly one <h1> tag (found ${h1Matches.length})`, h1Matches.length === 1);
  }
}

console.log("\n-------------------------------------------");
if (errors === 0) {
  console.log("✓ Pre-ship crosscheck PASSED with 0 errors.\n");
  process.exit(0);
} else {
  console.error(`✗ Pre-ship crosscheck FAILED with ${errors} error(s).\n`);
  process.exit(1);
}
