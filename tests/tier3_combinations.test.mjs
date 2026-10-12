/**
 * tests/tier3_combinations.test.mjs
 * Tier 3: Cross-Feature Combinations (10 tests)
 *
 * Covers:
 * 1. Custom brand + splash disabled
 * 2. Custom logoUrl + custom brand name
 * 3. Global siteConfig mutation propagation across components
 * 4. Custom brand + missing optional fields
 * 5. Splash enabled + custom brand + custom logo
 * 6. Dynamic navigation links + custom brand
 * 7. Custom CTA text and path propagation
 * 8. Sequential configuration hot-swapping
 * 9. Custom brand with showText suppression
 * 10. Visual theme color configuration propagation
 */

import { describe, it, expect, registry, before, after } from './helpers/test-runner.mjs';
import { loadComponent, renderComponent, renderInRouter, closeViteServer } from './helpers/ssr-loader.mjs';
import { withSiteConfig, auraGrillConfig, letoileConfig } from './helpers/config-fixtures.mjs';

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

describe('Tier 3: Cross-Feature Combinations', () => {
  it('T3.1 - Custom brand ("Aura Grill") with splash disabled bypasses splash and renders immediately in Navbar', async () => {
    await withSiteConfig(
      {
        brand: { name: 'Aura Grill' },
        visuals: { enableSplash: false }
      },
      async () => {
        const splashHtml = renderComponent(CurtainSplash, { onComplete: () => {} });
        const navHtml = renderInRouter(Navbar, {}, ['/']);

        expect(splashHtml).toBe('');
        expect(navHtml).toContain('Aura Grill');
        expect(navHtml).toContain('href="/"');
      }
    );
  });

  it('T3.2 - Custom logoUrl with custom brand name renders custom image and matching alt text in Logo', () => {
    const html = renderComponent(Logo, {
      logoUrl: '/branding/custom-crest.svg',
      brandName: 'Royal Grill'
    });

    expect(html).toContain('<img');
    expect(html).toContain('src="/branding/custom-crest.svg"');
    expect(html).toContain('alt="Royal Grill"');
    expect(html).toContain('Royal Grill');
  });

  it('T3.3 - Global siteConfig mutation propagates simultaneously to Logo, Navbar, and CurtainSplash', async () => {
    await withSiteConfig({ brand: { name: "L'Étoile Paris" } }, async () => {
      const logoHtml = renderComponent(Logo);
      const navHtml = renderInRouter(Navbar, {}, ['/']);
      const splashHtml = renderComponent(CurtainSplash, { onComplete: () => {} });

      expect(logoHtml).toContain("L&#x27;Étoile Paris");
      expect(navHtml).toContain("L&#x27;Étoile Paris");
      expect(splashHtml).toContain("L&#x27;Étoile Paris");
    });
  });

  it('T3.4 - Custom brand with missing optional fields (null tagline, null philosophy) renders without exception', async () => {
    await withSiteConfig(
      {
        brand: {
          name: 'Minimalist Dining',
          tagline: null,
          philosophy: null
        }
      },
      async () => {
        const splashHtml = renderComponent(CurtainSplash, { onComplete: () => {} });
        const navHtml = renderInRouter(Navbar, {}, ['/']);

        expect(splashHtml).toContain('Minimalist Dining');
        expect(splashHtml).not.toContain('null');
        expect(navHtml).toContain('Minimalist Dining');
      }
    );
  });

  it('T3.5 - Splash enabled with custom brand and custom logoUrl renders full splash reveal and image logo in Navbar', async () => {
    await withSiteConfig(
      {
        brand: { name: 'Aura Grill', tagline: 'Luxury Cuts' },
        visuals: { enableSplash: true, logoUrl: '/branding/aura-logo.svg' }
      },
      async () => {
        const splashHtml = renderComponent(CurtainSplash, { onComplete: () => {} });
        const navHtml = renderInRouter(Navbar, {}, ['/']);

        expect(splashHtml).toContain('Aura Grill');
        expect(splashHtml).toContain('Luxury Cuts');
        expect(navHtml).toContain('src="/branding/aura-logo.svg"');
        expect(navHtml).toContain('Aura Grill');
      }
    );
  });

  it('T3.6 - Dynamic navigation links combined with custom brand render updated navigation menu in Navbar', async () => {
    const customLinks = [
      { name: 'Tasting', path: '/tasting' },
      { name: 'Cellar', path: '/cellar' },
      { name: 'Private Room', path: '/private' }
    ];

    await withSiteConfig(
      {
        brand: { name: 'Château Luxe' },
        navigation: { links: customLinks }
      },
      async () => {
        const navHtml = renderInRouter(Navbar, {}, ['/tasting']);

        expect(navHtml).toContain('Château Luxe');
        expect(navHtml).toContain('href="/tasting"');
        expect(navHtml).toContain('href="/cellar"');
        expect(navHtml).toContain('href="/private"');
        expect(navHtml).toContain('Tasting');
        expect(navHtml).toContain('Cellar');
        expect(navHtml).toContain('Private Room');
      }
    );
  });

  it('T3.7 - Custom CTA text and path in siteConfig.navigation propagate cleanly into Navbar desktop button', async () => {
    await withSiteConfig(
      {
        navigation: {
          ctaText: 'VIP Reservations',
          ctaPath: '/vip-booking'
        }
      },
      async () => {
        const navHtml = renderInRouter(Navbar, {}, ['/']);
        expect(navHtml).toContain('VIP Reservations');
        expect(navHtml).toContain('href="/vip-booking"');
      }
    );
  });

  it('T3.8 - Sequential configuration hot-swapping between distinct client profiles causes zero cross-talk', async () => {
    // 1. Switch to Aura Grill
    await withSiteConfig(auraGrillConfig, async () => {
      const nav1 = renderInRouter(Navbar, {}, ['/']);
      expect(nav1).toContain('Aura Grill');
      expect(nav1).toContain('src="/branding/aura-grill.svg"');
    });

    // 2. Switch to L'Étoile
    await withSiteConfig(letoileConfig, async () => {
      const nav2 = renderInRouter(Navbar, {}, ['/']);
      const splash2 = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(nav2).toContain("L&#x27;Étoile");
      expect(nav2).toContain('<svg'); // Geometric emblem
      expect(splash2).toBe(''); // Disabled splash
    });

    // 3. Verify return to clean baseline
    const navDefault = renderInRouter(Navbar, {}, ['/']);
    expect(navDefault).toContain('[Restaurant Name]');
  });

  it('T3.9 - Custom brand with showText suppression renders only the emblem/image mark', () => {
    const html = renderComponent(Logo, {
      logoUrl: '/branding/symbol-only.svg',
      brandName: 'NoTextBrand',
      showText: false
    });

    expect(html).toContain('src="/branding/symbol-only.svg"');
    expect(html).not.toContain('<span');
  });

  it('T3.10 - Visual themeColor configuration value updates cleanly in siteConfig.visuals', async () => {
    await withSiteConfig({ visuals: { themeColor: '#00ffcc' } }, async () => {
      const { siteConfig: currentConfig } = await import('../src/config/siteConfig.js');
      expect(currentConfig.visuals.themeColor).toBe('#00ffcc');
    });
  });
});

// Run standalone if executed directly
if (process.argv[1]?.endsWith('tier3_combinations.test.mjs')) {
  registry.run('Tier 3: Cross-Feature Combinations').then((res) => {
    process.exit(res.failed > 0 ? 1 : 0);
  });
}
