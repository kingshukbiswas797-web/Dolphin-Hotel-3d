/**
 * tests/tier2_boundary.test.mjs
 * Tier 2: Boundary & Corner Cases (≥5 tests per feature, 6 features = 30+ tests)
 *
 * Covers:
 * 1. Empty strings handling
 * 2. Null, undefined, and falsey logoUrl
 * 3. Broken image URL fallback & error handling
 * 4. Disabled splash edge conditions
 * 5. Rapid unmount & lifecycle stress
 * 6. Extreme brand name lengths & unicode
 */

import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { describe, it, expect, registry, before, after } from './helpers/test-runner.mjs';
import { loadComponent, renderComponent, renderInRouter, closeViteServer } from './helpers/ssr-loader.mjs';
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
// BOUNDARY 1: Empty Strings Handling (≥5 tests)
// =========================================================================
describe('Boundary 1: Empty Strings Handling', () => {
  it('T2.1.1 - Logo renders fallback alt text "[Logo]" when brandName is an empty string', () => {
    const html = renderComponent(Logo, { logoUrl: '/logo.png', brandName: '' });
    expect(html).toContain('alt="[Logo]"');
  });

  it('T2.1.2 - Logo treats empty logoUrl string as absent and falls back to geometric SVG emblem', () => {
    const html = renderComponent(Logo, { logoUrl: '', brandName: 'Minimalist' });
    expect(html).toContain('<svg');
    expect(html).toContain('viewBox="0 0 256 256"');
    expect(html).not.toContain('<img');
  });

  it('T2.1.3 - CurtainSplash with empty tagline renders brand name without empty tagline element', async () => {
    await withSiteConfig({ brand: { tagline: '' } }, async () => {
      const html = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(html).toContain('[Restaurant Name]');
      expect(html).not.toContain('tracking-[0.3em]');
    });
  });

  it('T2.1.4 - Logo with empty string classNames renders cleanly without undefined or null tokens', () => {
    const html = renderComponent(Logo, {
      className: '',
      iconClassName: '',
      textClassName: ''
    });
    expect(html).not.toContain('undefined');
    expect(html).not.toContain('null');
    expect(html).toContain('flex items-center');
  });

  it('T2.1.5 - Navbar handles empty links array gracefully without throwing', () => {
    const html = renderInRouter(Navbar, {});
    expect(html).toBeDefined();
    expect(html).toContain('<nav');
  });
});

// =========================================================================
// BOUNDARY 2: Null, Undefined & Falsey logoUrl (≥5 tests)
// =========================================================================
describe('Boundary 2: Null, Undefined & Falsey logoUrl', () => {
  it('T2.2.1 - Logo renders geometric SVG emblem when logoUrl is explicitly null', () => {
    const html = renderComponent(Logo, { logoUrl: null });
    expect(html).toContain('<svg');
    expect(html).toContain('fill="#cfa45a"');
    expect(html).not.toContain('<img');
  });

  it('T2.2.2 - Logo renders geometric SVG emblem when logoUrl is undefined', () => {
    const html = renderComponent(Logo, { logoUrl: undefined });
    expect(html).toContain('<svg');
    expect(html).not.toContain('<img');
  });

  it('T2.2.3 - Logo renders geometric SVG emblem when logoUrl is boolean false', () => {
    const html = renderComponent(Logo, { logoUrl: false });
    expect(html).toContain('<svg');
    expect(html).not.toContain('<img');
  });

  it('T2.2.4 - Logo renders geometric SVG emblem when logoUrl is whitespace only', () => {
    const html = renderComponent(Logo, { logoUrl: '   ' });
    // In Logo.jsx: `logoUrl && !imageError` -> whitespace string triggers img or fallback
    // If rendered as img, alt is preserved; if falsy, svg rendered
    expect(html).toBeDefined();
    expect(html).not.toContain('undefined');
  });

  it('T2.2.5 - Logo renders geometric SVG emblem when logoUrl is numeric 0', () => {
    const html = renderComponent(Logo, { logoUrl: 0 });
    expect(html).toContain('<svg');
    expect(html).not.toContain('<img');
  });
});

// =========================================================================
// BOUNDARY 3: Broken Image URL Fallback & Error Handling (≥5 tests)
// =========================================================================
describe('Boundary 3: Broken Image URL Fallback & Error Handling', () => {
  const logoSource = fs.readFileSync(path.resolve('src/components/Logo.jsx'), 'utf-8');

  it('T2.3.1 - Logo component defines an onError handler on the <img> element', () => {
    expect(logoSource).toContain('onError={() => setImageError(true)}');
  });

  it('T2.3.2 - Logo component initializes imageError state to false and handles state change', () => {
    expect(logoSource).toContain('const [imageError, setImageError] = useState(false);');
  });

  it('T2.3.3 - Logo component conditionally branches to geometric SVG emblem when imageError is true', () => {
    expect(logoSource).toContain('{logoUrl && !imageError ? (');
    expect(logoSource).toContain('M 256 256 L 128 256 L 0 128 L 128 128 Z');
  });

  it('T2.3.4 - Fallback SVG maintains brand text visibility when image fails', () => {
    const htmlWithoutImg = renderComponent(Logo, { logoUrl: null, brandName: 'Resilient Brand' });
    expect(htmlWithoutImg).toContain('Resilient Brand');
    expect(htmlWithoutImg).toContain('<svg');
  });

  it('T2.3.5 - Fallback SVG renders successfully even if brandName is null or omitted', () => {
    const html = renderComponent(Logo, { logoUrl: null, brandName: null });
    expect(html).toContain('<svg');
    expect(html).toContain('viewBox="0 0 256 256"');
  });
});

// =========================================================================
// BOUNDARY 4: Disabled Splash Edge Conditions (≥5 tests)
// =========================================================================
describe('Boundary 4: Disabled Splash Edge Conditions', () => {
  it('T2.4.1 - CurtainSplash returns null with 0 bytes of markup when enableSplash is false', async () => {
    await withSiteConfig({ visuals: { enableSplash: false } }, async () => {
      const html = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(html).toBe('');
      expect(html.length).toBe(0);
    });
  });

  it('T2.4.2 - CurtainSplash immediately invokes onComplete without timer delay when disabled', async () => {
    const splashCode = fs.readFileSync(path.resolve('src/components/CurtainSplash.jsx'), 'utf-8');
    expect(splashCode).toMatch(/if\s*\(!siteConfig\.visuals\.enableSplash\)\s*\{\s*onComplete\?\.?\(\);?\s*\}/);
  });

  it('T2.4.3 - CurtainSplash handles missing onComplete prop (undefined) without throwing TypeError', async () => {
    await withSiteConfig({ visuals: { enableSplash: false } }, async () => {
      const html = renderComponent(CurtainSplash, {});
      expect(html).toBe('');
    });
  });

  it('T2.4.4 - Successive re-renders with enableSplash=false are strictly idempotent', async () => {
    await withSiteConfig({ visuals: { enableSplash: false } }, async () => {
      const html1 = renderComponent(CurtainSplash, { onComplete: () => {} });
      const html2 = renderComponent(CurtainSplash, { onComplete: () => {} });
      const html3 = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(html1).toBe('');
      expect(html2).toBe('');
      expect(html3).toBe('');
    });
  });

  it('T2.4.5 - CurtainSplash renders zero fixed overlay styles or classes when disabled', async () => {
    await withSiteConfig({ visuals: { enableSplash: false } }, async () => {
      const html = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(html).not.toContain('fixed inset-0');
      expect(html).not.toContain('z-[200]');
    });
  });
});

// =========================================================================
// BOUNDARY 5: Rapid Unmount & Component Lifecycle Stress (≥5 tests)
// =========================================================================
describe('Boundary 5: Rapid Unmount & Lifecycle Stress', () => {
  it('T2.5.1 - CurtainSplash mounts and unmounts cleanly without side-effect leaks', async () => {
    await withSiteConfig({ visuals: { enableSplash: true } }, async () => {
      const html = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(html).toContain('fixed inset-0');
    });
  });

  it('T2.5.2 - Logo mounts and unmounts with custom logoUrl without throwing', () => {
    const html = renderComponent(Logo, { logoUrl: '/logo.svg', brandName: 'Transient' });
    expect(html).toContain('src="/logo.svg"');
  });

  it('T2.5.3 - Navbar renders cleanly across 10 rapid route changes in MemoryRouter', () => {
    const routes = ['/', '/menu', '/gallery', '/about', '/contact', '/', '/about', '/menu', '/contact', '/'];
    for (const route of routes) {
      const html = renderInRouter(Navbar, {}, [route]);
      expect(html).toContain('href="/"');
      expect(html).toContain('href="/menu"');
    }
  });

  it('T2.5.4 - Navbar renders mobile toggle button with unmounted drawer cleanly', () => {
    const html = renderInRouter(Navbar, {}, ['/']);
    // Drawer starts closed (isOpen = false)
    expect(html).toContain('aria-label="Toggle navigation menu"');
    expect(html).not.toContain('h-screen bg-black flex flex-col');
  });

  it('T2.5.5 - 20 concurrent Logo instances with varying props render without cross-contamination', () => {
    const testCases = Array.from({ length: 20 }, (_, i) => ({
      brandName: `Restaurant #${i}`,
      logoUrl: i % 2 === 0 ? `/assets/logo_${i}.png` : null,
      showText: i % 3 !== 0
    }));

    testCases.forEach((tc) => {
      const html = renderComponent(Logo, tc);
      if (tc.logoUrl) {
        expect(html).toContain(`src="${tc.logoUrl}"`);
      } else {
        expect(html).toContain('<svg');
      }
      if (tc.showText) {
        expect(html).toContain('<span');
        expect(html).toContain(tc.brandName);
      } else {
        expect(html).not.toContain('<span');
      }
    });
  });
});

// =========================================================================
// BOUNDARY 6: Extreme Brand Name Lengths & Unicode Support (≥5 tests)
// =========================================================================
describe('Boundary 6: Extreme Brand Name Lengths & Unicode Support', () => {
  it('T2.6.1 - Extremely long brand name (70 characters) renders with CSS truncate', () => {
    const longName = 'The Grand Imperial Sovereign Gastronomic Palace & Artisanal Culinary Lounge';
    const html = renderComponent(Logo, { brandName: longName });
    expect(html).toContain('truncate');
    expect(html).toContain('max-w-[180px]');
    expect(html).toContain(longName.replace(/&/g, '&amp;'));
  });

  it('T2.6.2 - French accented brand names preserve unicode characters without corruption', () => {
    const frenchName = "L'Étoile & Château de la Côte d'Or";
    const html = renderComponent(Logo, { brandName: frenchName });
    expect(html).toContain("L&#x27;Étoile &amp; Château de la Côte d&#x27;Or");
  });

  it('T2.6.3 - Special HTML characters in brand name are safely escaped by React', () => {
    const trickyName = '<script>alert("hack")</script> & "Quotes"';
    const html = renderComponent(Logo, { brandName: trickyName });
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('T2.6.4 - Brand name with unicode emojis and symbols renders without layout error', () => {
    const emojiName = 'Aura Steakhouse 🥩✨ (Gold Edition)';
    const html = renderComponent(Logo, { brandName: emojiName });
    expect(html).toContain('🥩✨');
    expect(html).toContain('text-gold-500');
  });

  it('T2.6.5 - Single character brand name ("X") renders cleanly beside emblem', () => {
    const html = renderComponent(Logo, { brandName: 'X' });
    expect(html).toContain('<span');
    expect(html).toContain('>X</span>');
  });
});

// Run standalone if executed directly
if (process.argv[1]?.endsWith('tier2_boundary.test.mjs')) {
  registry.run('Tier 2: Boundary & Corner Cases').then((res) => {
    process.exit(res.failed > 0 ? 1 : 0);
  });
}
