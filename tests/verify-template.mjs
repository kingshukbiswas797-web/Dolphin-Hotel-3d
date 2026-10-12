import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('=== Template Verification Suite ===');
let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`[PASS] ${message}`);
    passCount++;
  } else {
    console.error(`[FAIL] ${message}`);
    failCount++;
  }
}

// Test 1: Verify siteConfig.js exists and exports siteConfig
const siteConfigPath = path.join(rootDir, 'src', 'config', 'siteConfig.js');
assert(fs.existsSync(siteConfigPath), 'src/config/siteConfig.js exists');

const siteConfigContent = fs.readFileSync(siteConfigPath, 'utf8');
assert(siteConfigContent.includes('export const siteConfig = {'), 'siteConfig.js exports siteConfig object');
assert(siteConfigContent.includes('export default siteConfig;'), 'siteConfig.js exports default siteConfig');
assert(siteConfigContent.includes('[Restaurant Name]'), 'siteConfig uses [Restaurant Name] token');
assert(siteConfigContent.includes('enableSplash: true'), 'siteConfig has enableSplash flag');

// Test 2: Check for zero residual Dolphin branding in src/ and index.html
function searchInDirectory(dir, pattern, matches = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== 'dist' && entry.name !== '.git' && entry.name !== '.agents') {
        searchInDirectory(fullPath, pattern, matches);
      }
    } else if (/\.(jsx?|tsx?|html|css|json)$/.test(entry.name) && entry.name !== 'package-lock.json') {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (pattern.test(content)) {
        matches.push(fullPath);
      }
    }
  }
  return matches;
}

const forbiddenPattern = /\b(dolphin|dollphin)\b/i;
const srcMatches = searchInDirectory(path.join(rootDir, 'src'), forbiddenPattern);
const indexHtmlContent = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const indexHtmlMatch = forbiddenPattern.test(indexHtmlContent);

assert(srcMatches.length === 0, `No hardcoded "dolphin"/"dollphin" found in src/ (matches: ${srcMatches.length})`);
assert(!indexHtmlMatch, 'No hardcoded "dolphin"/"dollphin" in index.html');

// Test 3: Verify Logo component
const logoPath = path.join(rootDir, 'src', 'components', 'Logo.jsx');
assert(fs.existsSync(logoPath), 'src/components/Logo.jsx exists');
const logoContent = fs.readFileSync(logoPath, 'utf8');
assert(logoContent.includes('siteConfig.visuals.logoUrl'), 'Logo handles custom logoUrl fallback');
assert(logoContent.includes('<svg'), 'Logo contains geometric SVG emblem fallback');

// Test 4: Verify CurtainSplash component
const curtainSplashPath = path.join(rootDir, 'src', 'components', 'CurtainSplash.jsx');
assert(fs.existsSync(curtainSplashPath), 'src/components/CurtainSplash.jsx exists');
const curtainSplashContent = fs.readFileSync(curtainSplashPath, 'utf8');
assert(curtainSplashContent.includes('siteConfig.visuals.enableSplash'), 'CurtainSplash respects enableSplash toggle');
assert(curtainSplashContent.includes('onAnimationComplete={onComplete}'), 'CurtainSplash fires onComplete callback');

// Test 5: Verify all 5 routes exist
const requiredPages = ['Home.jsx', 'Menu.jsx', 'Gallery.jsx', 'About.jsx', 'Contact.jsx'];
for (const page of requiredPages) {
  const pagePath = path.join(rootDir, 'src', 'pages', page);
  assert(fs.existsSync(pagePath), `src/pages/${page} exists`);
}

// Test 6: Verify production build artifacts
const distIndexPath = path.join(rootDir, 'dist', 'index.html');
assert(fs.existsSync(distIndexPath), 'dist/index.html was produced by build');
if (fs.existsSync(distIndexPath)) {
  const distContent = fs.readFileSync(distIndexPath, 'utf8');
  assert(!forbiddenPattern.test(distContent), 'dist/index.html has zero forbidden brand matches');
  assert(distContent.includes('[Restaurant Name]'), 'dist/index.html contains template placeholder');
}

console.log(`\nResults: ${passCount} PASSED, ${failCount} FAILED`);
if (failCount > 0) {
  process.exit(1);
} else {
  console.log('All verification checks passed successfully!');
  process.exit(0);
}
