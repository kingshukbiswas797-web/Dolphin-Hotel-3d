/**
 * tests/tier4_real_world.test.mjs
 * Tier 4: Real-World Application Scenarios (10 tests)
 *
 * Covers:
 * 1. Scenario 1: Full White-Label Client Setup - "Aura Grill" (American Luxury Steakhouse)
 * 2. Scenario 2: Full White-Label Client Setup - "L'Étoile" (French Fine Dining Bistro)
 * 3. Complete Site Re-Skinning Verification & Hot-Swapping
 * 4. Automated Zero-Branding Regression Check on Decoupled Modules
 */

import fs from 'node:fs';
import path from 'node:path';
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

// =========================================================================
// SCENARIO 1: Full White-Label Client Setup: "Aura Grill" (Luxury Steakhouse)
// =========================================================================
describe('Tier 4 - Scenario 1: Aura Grill Client Re-skinning', () => {
  it('T4.1 - Full client profile for Aura Grill applies completely to siteConfig', async () => {
    await withSiteConfig(auraGrillConfig, async () => {
      const { siteConfig } = await import('../src/config/siteConfig.js');
      expect(siteConfig.brand.name).toBe('Aura Grill');
      expect(siteConfig.brand.heroPrimary).toBe('AURA');
      expect(siteConfig.brand.heroSecondary).toBe('GRILL');
      expect(siteConfig.visuals.logoUrl).toBe('/branding/aura-grill.svg');
      expect(siteConfig.visuals.enableSplash).toBe(true);
      expect(siteConfig.contact.phone).toBe('+1 212 555 0199');
      expect(siteConfig.contact.address.city).toBe('New York');
    });
  });

  it('T4.2 - Aura Grill renders custom SVG logo image and CTA button in Navbar', async () => {
    await withSiteConfig(auraGrillConfig, async () => {
      const navHtml = renderInRouter(Navbar, {}, ['/']);
      expect(navHtml).toContain('src="/branding/aura-grill.svg"');
      expect(navHtml).toContain('alt="Aura Grill"');
      expect(navHtml).toContain('Aura Grill');
      expect(navHtml).toContain('Reserve Table');
      expect(navHtml).toContain('Steaks &amp; Menu');
    });
  });

  it('T4.3 - Aura Grill executes intro splash reveal with customized name and steakhouse tagline', async () => {
    await withSiteConfig(auraGrillConfig, async () => {
      const splashHtml = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(splashHtml).toContain('Aura Grill');
      expect(splashHtml).toContain('Wood-Fired Steaks &amp; Artisanal Spirits');
      expect(splashHtml).toContain('bg-[#0a0a0a]');
    });
  });

  it('T4.4 - Aura Grill re-skinning leaves zero residual placeholder tokens in rendered components', async () => {
    await withSiteConfig(auraGrillConfig, async () => {
      const navHtml = renderInRouter(Navbar, {}, ['/']);
      const splashHtml = renderComponent(CurtainSplash, { onComplete: () => {} });

      // Verifies no placeholder tokens leak into rendered output
      expect(navHtml).not.toContain('[Restaurant Name]');
      expect(navHtml).not.toContain('[Restaurant]');
      expect(navHtml).not.toContain('[Lounge]');
      expect(splashHtml).not.toContain('[Restaurant Name]');
      expect(splashHtml).not.toContain('[Fine Dining & Coastal Flavors]');
    });
  });
});

// =========================================================================
// SCENARIO 2: Full White-Label Client Setup: "L'Étoile" (French Bistro)
// =========================================================================
describe('Tier 4 - Scenario 2: L\'Étoile Client Re-skinning', () => {
  it('T4.5 - Full client profile for L\'Étoile applies completely to siteConfig', async () => {
    await withSiteConfig(letoileConfig, async () => {
      const { siteConfig } = await import('../src/config/siteConfig.js');
      expect(siteConfig.brand.name).toBe("L'Étoile");
      expect(siteConfig.visuals.logoUrl).toBe(null);
      expect(siteConfig.visuals.enableSplash).toBe(false);
      expect(siteConfig.contact.phone).toBe('+33 1 42 68 55 00');
      expect(siteConfig.contact.address.city).toBe('Paris');
    });
  });

  it('T4.6 - L\'Étoile renders gold geometric emblem fallback and French brand name in Navbar', async () => {
    await withSiteConfig(letoileConfig, async () => {
      const navHtml = renderInRouter(Navbar, {}, ['/']);
      expect(navHtml).toContain('<svg');
      expect(navHtml).toContain('fill="#cfa45a"');
      expect(navHtml).not.toContain('<img');
      expect(navHtml).toContain("L&#x27;Étoile");
      expect(navHtml).toContain('Réserver');
    });
  });

  it('T4.7 - L\'Étoile splash screen bypasses cleanly (0 bytes) without delay or flash', async () => {
    await withSiteConfig(letoileConfig, async () => {
      const splashHtml = renderComponent(CurtainSplash, { onComplete: () => {} });
      expect(splashHtml).toBe('');
      expect(splashHtml.length).toBe(0);
    });
  });

  it('T4.8 - L\'Étoile preserves French accent characters without text corruption', async () => {
    await withSiteConfig(letoileConfig, async () => {
      const navHtml = renderInRouter(Navbar, {}, ['/']);
      expect(navHtml).toContain('Carte &amp; Menus');
      expect(navHtml).toContain('Galerie');
      expect(navHtml).toContain('Réservation');
    });
  });
});

// =========================================================================
// SCENARIO 3: Multi-Client Hot-Swapping & Decoupling Regression Audit
// =========================================================================
describe('Tier 4 - Scenario 3: Hot-Swapping & Decoupling Verification', () => {
  it('T4.9 - Hot-swapping between Aura Grill and L\'Étoile executes sequentially without cross-contamination', async () => {
    // Phase 1: Aura Grill
    await withSiteConfig(auraGrillConfig, async () => {
      const navAura = renderInRouter(Navbar, {}, ['/']);
      expect(navAura).toContain('Aura Grill');
      expect(navAura).toContain('/branding/aura-grill.svg');
    });

    // Phase 2: L'Étoile
    await withSiteConfig(letoileConfig, async () => {
      const navEtoile = renderInRouter(Navbar, {}, ['/']);
      expect(navEtoile).toContain("L&#x27;Étoile");
      expect(navEtoile).toContain('<svg');
      expect(navEtoile).not.toContain('Aura Grill');
    });

    // Phase 3: Default Template
    const navDefault = renderInRouter(Navbar, {}, ['/']);
    expect(navDefault).toContain('[Restaurant Name]');
    expect(navDefault).not.toContain('Aura Grill');
    expect(navDefault).not.toContain("L'Étoile");
  });

  it('T4.10 - Decoupled modules (siteConfig, Logo, CurtainSplash, Navbar) contain 0 occurrences of "Dolphin" / "Dollphin"', () => {
    const filesToAudit = [
      'src/config/siteConfig.js',
      'src/components/Logo.jsx',
      'src/components/CurtainSplash.jsx',
      'src/components/Navbar.jsx'
    ];

    filesToAudit.forEach((relPath) => {
      const content = fs.readFileSync(path.resolve(relPath), 'utf-8');
      const dolphinMatches = (content.match(/dolphin/gi) || []).length;
      const dollphinMatches = (content.match(/dollphin/gi) || []).length;

      expect(dolphinMatches).toBe(0);
      expect(dollphinMatches).toBe(0);
    });
  });
});

// Run standalone if executed directly
if (process.argv[1]?.endsWith('tier4_real_world.test.mjs')) {
  registry.run('Tier 4: Real-World Scenarios').then((res) => {
    process.exit(res.failed > 0 ? 1 : 0);
  });
}
