/**
 * tests/tier1_features.test.mjs
 * Tier 1: Feature Coverage (≥5 tests per feature)
 *
 * Covers:
 * 1. siteConfig schema structure
 * 2. Explicit placeholder tokens
 * 3. enableSplash toggle
 * 4. logoUrl handling
 * 5. Navbar render
 * 6. Splash parting + centered text reveal
 * 7. Route definitions
 */

import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect, registry, before, after } from './helpers/test-runner.mjs';
import { loadComponent, renderComponent, renderInRouter, closeViteServer } from './helpers/ssr-loader.mjs';
import { siteConfig } from '../src/config/siteConfig.js';
import { withSiteConfig } from './helpers/config-fixtures.mjs';

let Logo;
let CurtainSplash;
let Navbar;

before(async () => {
  Logo = await loadComponent('src/components/Logo.jsx');
  CurtainSplash = await loadComponent('src/components/CurtainSplash.jsx');
  Navbar = await loadComponent('src/components/Navbar.jsx');
});

after(async () => {
  await closeViteServer();
});

// =========================================================================
// FEATURE 1: siteConfig Schema Structure (≥5 tests)
// =========================================================================
describe('Feature 1: siteConfig Schema Structure', () => {
  it('T1.1.1 - Brand schema defines all required brand identity properties', () => {
    expect(siteConfig).toHaveProperty ? true : Boolean(siteConfig.brand);
    expect(siteConfig.brand).toBeDefined();
    expect(typeof siteConfig.brand.name).toBe('string');
    expect(typeof siteConfig.brand.shortName).toBe('string');
    expect(typeof siteConfig.brand.heroPrimary).toBe('string');
    expect(typeof siteConfig.brand.heroSecondary).toBe('string');
    expect(typeof siteConfig.brand.tagline).toBe('string');
    expect(typeof siteConfig.brand.heroDescription).toBe('string');
    expect(siteConfig.brand.philosophy).toBeDefined();
    expect(typeof siteConfig.brand.philosophy.title).toBe('string');
    expect(siteConfig.brand.about).toBeDefined();
    expect(typeof siteConfig.brand.about.storyParagraph1).toBe('string');
  });

  it('T1.1.2 - Visuals schema defines logoUrl, enableSplash toggle, and theme tokens', () => {
    expect(siteConfig.visuals).toBeDefined();
    expect('logoUrl' in siteConfig.visuals).toBe(true);
    expect(typeof siteConfig.visuals.enableSplash).toBe('boolean');
    expect(typeof siteConfig.visuals.themeColor).toBe('string');
    expect(typeof siteConfig.visuals.heroImage).toBe('string');
    expect(typeof siteConfig.visuals.aboutImage).toBe('string');
  });

  it('T1.1.3 - Contact schema defines comprehensive communication and structured address', () => {
    expect(siteConfig.contact).toBeDefined();
    expect(typeof siteConfig.contact.phone).toBe('string');
    expect(typeof siteConfig.contact.phoneRaw).toBe('string');
    expect(typeof siteConfig.contact.whatsappRaw).toBe('string');
    expect(typeof siteConfig.contact.email).toBe('string');
    expect(siteConfig.contact.address).toBeDefined();
    expect(typeof siteConfig.contact.address.line1).toBe('string');
    expect(typeof siteConfig.contact.address.city).toBe('string');
    expect(typeof siteConfig.contact.address.country).toBe('string');
    expect(typeof siteConfig.contact.address.full).toBe('string');
    expect(typeof siteConfig.contact.hours.regular).toBe('string');
    expect(typeof siteConfig.contact.mapsUrl).toBe('string');
  });

  it('T1.1.4 - Navigation schema defines structured routes and header CTA attributes', () => {
    expect(siteConfig.navigation).toBeDefined();
    expect(Array.isArray(siteConfig.navigation.links)).toBe(true);
    expect(siteConfig.navigation.links.length).toBeGreaterThanOrEqual(5);
    const paths = siteConfig.navigation.links.map((l) => l.path);
    expect(paths).toContain('/');
    expect(paths).toContain('/menu');
    expect(paths).toContain('/gallery');
    expect(paths).toContain('/about');
    expect(paths).toContain('/contact');
    expect(typeof siteConfig.navigation.ctaText).toBe('string');
    expect(typeof siteConfig.navigation.ctaPath).toBe('string');
  });

  it('T1.1.5 - SEO, signature dishes, and guest reviews schema structures conform to specification', () => {
    expect(siteConfig.seo).toBeDefined();
    expect(typeof siteConfig.seo.title).toBe('string');
    expect(typeof siteConfig.seo.description).toBe('string');
    expect(typeof siteConfig.seo.keywords).toBe('string');

    expect(Array.isArray(siteConfig.signatureDishes)).toBe(true);
    expect(siteConfig.signatureDishes.length).toBeGreaterThanOrEqual(4);
    siteConfig.signatureDishes.forEach((dish) => {
      expect(typeof dish.title).toBe('string');
      expect(typeof dish.desc).toBe('string');
      expect(typeof dish.img).toBe('string');
    });

    expect(Array.isArray(siteConfig.reviews)).toBe(true);
    expect(siteConfig.reviews.length).toBeGreaterThanOrEqual(3);
    siteConfig.reviews.forEach((review) => {
      expect(typeof review.text).toBe('string');
      expect(typeof review.name).toBe('string');
      expect(typeof review.date).toBe('string');
    });
  });
});

// =========================================================================
// FEATURE 2: Explicit Placeholder Tokens (≥5 tests)
// =========================================================================
describe('Feature 2: Explicit Placeholder Tokens', () => {
  it('T1.2.1 - Brand identity defaults use explicit placeholder tokens', () => {
    expect(siteConfig.brand.name).toBe('[Restaurant Name]');
    expect(siteConfig.brand.shortName).toBe('[Restaurant]');
    expect(siteConfig.brand.heroPrimary).toBe('[Restaurant]');
    expect(siteConfig.brand.heroSecondary).toBe('[Lounge]');
    expect(siteConfig.brand.tagline).toBe('[Fine Dining & Coastal Flavors]');
  });

  it('T1.2.2 - Contact phone, email, and hours defaults use explicit placeholder tokens', () => {
    expect(siteConfig.contact.phone).toBe('[+00 000 000 0000]');
    expect(siteConfig.contact.email).toBe('[contact@restaurant.com]');
    expect(siteConfig.contact.hours.regular).toBe('[Mon - Sun: 12:00 PM - 11:00 PM]');
  });

  it('T1.2.3 - Postal address defaults use explicit street, city, and country placeholder tokens', () => {
    expect(siteConfig.contact.address.line1).toBe('[123 Street Address]');
    expect(siteConfig.contact.address.city).toBe('[City]');
    expect(siteConfig.contact.address.country).toBe('[Country]');
    expect(siteConfig.contact.address.full).toBe('[123 Street Address, City, Country]');
  });

  it('T1.2.4 - Maps URL query defaults to search query with [Restaurant+Name] token', () => {
    expect(siteConfig.contact.mapsUrl).toContain('[Restaurant+Name]');
  });

  it('T1.2.5 - SEO title, description, and keywords contain [Restaurant Name] token', () => {
    expect(siteConfig.seo.title).toContain('[Restaurant Name]');
    expect(siteConfig.seo.description).toContain('[Restaurant Name]');
    expect(siteConfig.seo.keywords).toContain('[Restaurant Name]');
  });
});

// =========================================================================
// FEATURE 3: enableSplash Toggle (≥5 tests)
// =========================================================================
describe('Feature 3: enableSplash Toggle', () => {
  it('T1.3.1 - Default configuration sets enableSplash to boolean true', () => {
    expect(siteConfig.visuals.enableSplash).toBe(true);
  });

  it('T1.3.2 - CurtainSplash renders non-empty DOM container when enableSplash is true', async () => {
    await withSiteConfig({ visuals: { enableSplash: true } }, async () => {
      const html = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(html.length).toBeGreaterThan(0);
      expect(html).toContain('fixed inset-0');
      expect(html).toContain('[Restaurant Name]');
    });
  });

  it('T1.3.3 - CurtainSplash returns null (empty markup) when enableSplash is false', async () => {
    await withSiteConfig({ visuals: { enableSplash: false } }, async () => {
      const html = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(html).toBe('');
    });
  });

  it('T1.3.4 - CurtainSplash invokes onComplete callback guard when enableSplash is false', async () => {
    const splashCode = fs.readFileSync(path.resolve('src/components/CurtainSplash.jsx'), 'utf-8');
    // Verifies the defensive lifecycle guard calling onComplete when disabled
    expect(splashCode).toMatch(/!siteConfig\.visuals\.enableSplash[\s\S]*onComplete\?\.?\(\)/);
    expect(splashCode).toMatch(/if\s*\(!siteConfig\.visuals\.enableSplash\)\s*\{\s*return\s*null;?\s*\}/);
  });

  it('T1.3.5 - CurtainSplash wires onComplete to animation finish when enableSplash is true', async () => {
    const splashCode = fs.readFileSync(path.resolve('src/components/CurtainSplash.jsx'), 'utf-8');
    expect(splashCode).toContain('onAnimationComplete={onComplete}');
  });
});

// =========================================================================
// FEATURE 4: logoUrl Handling (≥5 tests)
// =========================================================================
describe('Feature 4: logoUrl Handling', () => {
  it('T1.4.1 - When logoUrl is null, <Logo /> renders sleek gold geometric SVG emblem (#cfa45a)', () => {
    const html = renderComponent(Logo, { logoUrl: null, brandName: '[Restaurant Name]' });
    expect(html).toContain('<svg');
    expect(html).toContain('fill="#cfa45a"');
    expect(html).toContain('viewBox="0 0 256 256"');
    expect(html).toContain('M 256 256 L 128 256 L 0 128 L 128 128 Z');
    expect(html).not.toContain('<img');
  });

  it('T1.4.2 - When logoUrl is a valid URL, <Logo /> renders <img> with configured src and alt', () => {
    const html = renderComponent(Logo, {
      logoUrl: '/branding/custom-logo.svg',
      brandName: 'Grand Bistro'
    });
    expect(html).toContain('<img');
    expect(html).toContain('src="/branding/custom-logo.svg"');
    expect(html).toContain('alt="Grand Bistro"');
  });

  it('T1.4.3 - <Logo /> renders brand name text alongside mark by default', () => {
    const html = renderComponent(Logo, {
      logoUrl: null,
      brandName: 'Aura Dining'
    });
    expect(html).toContain('Aura Dining');
    expect(html).toContain('text-gold-500');
  });

  it('T1.4.4 - When showText is false, <Logo /> suppresses brand name text span', () => {
    const html = renderComponent(Logo, {
      logoUrl: null,
      brandName: 'Aura Dining',
      showText: false
    });
    expect(html).toContain('<svg');
    expect(html).not.toContain('Aura Dining');
    expect(html).not.toContain('font-display');
  });

  it('T1.4.5 - <Logo /> propagates custom className, iconClassName, and textClassName', () => {
    const html = renderComponent(Logo, {
      logoUrl: null,
      brandName: 'Luxe Cut',
      className: 'custom-container-class',
      iconClassName: 'custom-icon-class',
      textClassName: 'custom-text-class'
    });
    expect(html).toContain('custom-container-class');
    expect(html).toContain('custom-icon-class');
    expect(html).toContain('custom-text-class');
  });
});

// =========================================================================
// FEATURE 5: Navbar Render (≥5 tests)
// =========================================================================
describe('Feature 5: Navbar Render', () => {
  it('T1.5.1 - Navbar embeds modular <Logo /> within brand link to root ("/")', () => {
    const html = renderInRouter(Navbar, {}, ['/']);
    expect(html).toContain('href="/"');
    // Confirms geometric SVG emblem or brand mark is rendered inside navbar
    expect(html).toContain('viewBox="0 0 256 256"');
    expect(html).toContain(siteConfig.brand.name);
  });

  it('T1.5.2 - Navbar renders all 5 primary navigation links from siteConfig', () => {
    const html = renderInRouter(Navbar, {}, ['/']);
    siteConfig.navigation.links.forEach((link) => {
      expect(html).toContain(`href="${link.path}"`);
      expect(html).toContain(link.name);
    });
  });

  it('T1.5.3 - Navbar renders desktop CTA button with configured text and destination', () => {
    const html = renderInRouter(Navbar, {}, ['/']);
    expect(html).toContain(`href="${siteConfig.navigation.ctaPath}"`);
    expect(html).toContain(siteConfig.navigation.ctaText);
  });

  it('T1.5.4 - Navbar renders accessible mobile menu toggle button', () => {
    const html = renderInRouter(Navbar, {}, ['/']);
    expect(html).toContain('aria-label="Toggle navigation menu"');
    expect(html).toContain('<button');
  });

  it('T1.5.5 - Navbar applies active highlight styling to current route', () => {
    const htmlHome = renderInRouter(Navbar, {}, ['/']);
    expect(htmlHome).toContain('bg-gold-500 text-black');

    const htmlMenu = renderInRouter(Navbar, {}, ['/menu']);
    expect(htmlMenu).toContain('bg-gold-500 text-black');
  });
});

// =========================================================================
// FEATURE 6: Splash Parting + Centered Text Reveal (≥5 tests)
// =========================================================================
describe('Feature 6: Splash Parting + Centered Text Reveal', () => {
  it('T1.6.1 - CurtainSplash contains left curtain parting panel with dark styling', () => {
    const html = renderComponent(CurtainSplash, { onComplete: () => {} });
    expect(html).toContain('w-1/2');
    expect(html).toContain('bg-[#0a0a0a]');
    expect(html).toContain('border-r');
  });

  it('T1.6.2 - CurtainSplash contains right curtain parting panel with dark styling', () => {
    const html = renderComponent(CurtainSplash, { onComplete: () => {} });
    expect(html).toContain('w-1/2');
    expect(html).toContain('bg-[#0a0a0a]');
    expect(html).toContain('border-l');
  });

  it('T1.6.3 - CurtainSplash renders centered reveal displaying brand name in gold typography', () => {
    const html = renderComponent(CurtainSplash, { onComplete: () => {} });
    expect(html).toContain('absolute inset-0 flex items-center justify-center');
    expect(html).toContain('text-gold-500');
    expect(html).toContain('[Restaurant Name]');
  });

  it('T1.6.4 - CurtainSplash renders uppercase tagline when siteConfig.brand.tagline is provided', () => {
    const html = renderComponent(CurtainSplash, { onComplete: () => {} });
    expect(html).toContain('[Fine Dining &amp; Coastal Flavors]');
    expect(html).toContain('tracking-[0.3em]');
  });

  it('T1.6.5 - CurtainSplash container uses non-blocking pointer-events-none fixed overlay', () => {
    const html = renderComponent(CurtainSplash, { onComplete: () => {} });
    expect(html).toContain('fixed inset-0');
    expect(html).toContain('z-[200]');
    expect(html).toContain('pointer-events-none');
    expect(html).toContain('overflow-hidden');
  });
});

// =========================================================================
// FEATURE 7: Route Definition (≥5 tests)
// =========================================================================
describe('Feature 7: Route Definition', () => {
  const appFileContent = fs.readFileSync(path.resolve('src/App.jsx'), 'utf-8');

  it('T1.7.1 - App router defines root route ("/") mapping to Home component', () => {
    expect(appFileContent).toMatch(/<Route\s+path=["']\/["']\s+element={<Home\s*\/>}\s*\/>/);
  });

  it('T1.7.2 - App router defines menu route ("/menu") mapping to Menu component', () => {
    expect(appFileContent).toMatch(/<Route\s+path=["']\/menu["']\s+element={<Menu\s*\/>}\s*\/>/);
  });

  it('T1.7.3 - App router defines gallery route ("/gallery") mapping to Gallery component', () => {
    expect(appFileContent).toMatch(/<Route\s+path=["']\/gallery["']\s+element={<Gallery\s*\/>}\s*\/>/);
  });

  it('T1.7.4 - App router defines about route ("/about") mapping to About component', () => {
    expect(appFileContent).toMatch(/<Route\s+path=["']\/about["']\s+element={<About\s*\/>}\s*\/>/);
  });

  it('T1.7.5 - App router defines contact route ("/contact") mapping to Contact component', () => {
    expect(appFileContent).toMatch(/<Route\s+path=["']\/contact["']\s+element={<Contact\s*\/>}\s*\/>/);
  });
});

// Run standalone if executed directly
if (process.argv[1]?.endsWith('tier1_features.test.mjs')) {
  registry.run('Tier 1: Feature Coverage').then((res) => {
    process.exit(res.failed > 0 ? 1 : 0);
  });
}
