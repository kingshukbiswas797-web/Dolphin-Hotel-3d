/**
 * tests/helpers/config-fixtures.mjs
 * Preset client configurations and scoped siteConfig mutation manager.
 */

import { siteConfig as nodeConfig } from '../../src/config/siteConfig.js';
import { loadSiteConfig } from './ssr-loader.mjs';

/**
 * Deep clone utility.
 */
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Deep merge utility to patch target with source.
 */
export function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key])
    ) {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

/**
 * Aura Grill - Luxury American Steakhouse Preset
 */
export const auraGrillConfig = {
  brand: {
    name: 'Aura Grill',
    shortName: 'Aura',
    heroPrimary: 'AURA',
    heroSecondary: 'GRILL',
    tagline: 'Wood-Fired Steaks & Artisanal Spirits',
    heroDescription: 'Masterfully prepared dry-aged cuts and craft cocktails in a luxury bronze setting.',
    philosophy: {
      eyebrow: 'Art of Smoke',
      title: 'Precision Fire',
      titleHighlight: 'unapologetic flavor.',
      description: 'Crafted over seasoned white oak embers, our prime cuts honor the ancient art of the flame.'
    },
    about: {
      headline: 'THE NEW STANDARD IN STEAK.',
      headlineHighlight: 'WOOD-FIRED PERFECTION.',
      storyParagraph1: 'Located on Lexington Avenue in Midtown Manhattan, Aura Grill redefines the modern steakhouse.',
      storyParagraph2: 'From our custom aging lockers to table-side carving, every detail commands attention.'
    }
  },
  visuals: {
    logoUrl: '/branding/aura-grill.svg',
    enableSplash: true,
    themeColor: '#d4af37',
    heroImage: '/branding/aura-hero.jpg',
    aboutImage: '/branding/aura-interior.jpg'
  },
  contact: {
    phone: '+1 212 555 0199',
    phoneRaw: '+12125550199',
    whatsappRaw: '12125550199',
    email: 'concierge@auragrill.com',
    address: {
      line1: '450 Lexington Ave',
      district: 'Midtown East',
      city: 'New York',
      region: 'NY',
      country: 'USA',
      postalCode: '10017',
      full: '450 Lexington Ave, New York, NY 10017',
      displayShort: '450 Lexington Ave, New York'
    },
    hours: {
      regular: 'Tue - Sun: 5:00 PM - 11:00 PM',
      schemaHours: 'Tu-Su 17:00-23:00'
    },
    mapsUrl: 'https://maps.google.com/?q=Aura+Grill+New+York'
  },
  navigation: {
    links: [
      { name: 'Home', path: '/' },
      { name: 'Steaks & Menu', path: '/menu' },
      { name: 'Atmosphere', path: '/gallery' },
      { name: 'Heritage', path: '/about' },
      { name: 'Reservations', path: '/contact' }
    ],
    ctaText: 'Reserve Table',
    ctaPath: '/contact'
  },
  seo: {
    title: 'Aura Grill | Luxury Wood-Fired Steakhouse New York',
    description: 'Experience premier dry-aged prime steaks, craft mixology, and luxury dining in Midtown Manhattan at Aura Grill.',
    keywords: 'Aura Grill, New York Steakhouse, Prime Steaks, Luxury Dining NYC, Wood-Fired Grill',
    ogImage: '/branding/aura-og.jpg',
    twitterCard: 'summary_large_image',
    priceRange: '$$$$',
    servesCuisine: ['Steakhouse', 'American', 'Wood-Fired']
  }
};

/**
 * L'Étoile - French Fine Dining Bistro Preset
 */
export const letoileConfig = {
  brand: {
    name: "L'Étoile",
    shortName: 'Étoile',
    heroPrimary: "L'ÉTOILE",
    heroSecondary: 'BISTRO',
    tagline: 'Haute Cuisine & Vins Rares',
    heroDescription: 'Une expérience gastronomique raffinée alliant tradition parisienne et modernité audacieuse.',
    philosophy: {
      eyebrow: 'Héritage Gastronomique',
      title: 'La haute cuisine',
      titleHighlight: 'un art sans compromis.',
      description: 'Chaque assiette célèbre la richesse des terroirs français à travers des techniques séculaires.'
    },
    about: {
      headline: 'PLUS QU’UN RESTAURANT.',
      headlineHighlight: 'UNE ODYSSÉE CULINAIRE.',
      storyParagraph1: "Niché au cœur de la Madeleine à Paris, L'Étoile bouscule les codes de la haute gastronomie.",
      storyParagraph2: 'Des accords mets et vins d’exception sublimés par le savoir-faire de nos chefs étoilés.'
    }
  },
  visuals: {
    logoUrl: null, // Client uses the sleek gold geometric emblem
    enableSplash: false, // Instant bypass without splash animation
    themeColor: '#cfa45a',
    heroImage: '/branding/letoile-hero.jpg',
    aboutImage: '/branding/letoile-interior.jpg'
  },
  contact: {
    phone: '+33 1 42 68 55 00',
    phoneRaw: '+33142685500',
    whatsappRaw: '33142685500',
    email: 'contact@letoile-paris.fr',
    address: {
      line1: '14 Rue Royale',
      district: 'Madeleine',
      city: 'Paris',
      region: 'Île-de-France',
      country: 'France',
      postalCode: '75008',
      full: '14 Rue Royale, 75008 Paris, France',
      displayShort: '14 Rue Royale, Paris'
    },
    hours: {
      regular: 'Mon - Sat: 19:00 - 23:30',
      schemaHours: 'Mo-Sa 19:00-23:30'
    },
    mapsUrl: 'https://maps.google.com/?q=LEtoile+Paris'
  },
  navigation: {
    links: [
      { name: 'Accueil', path: '/' },
      { name: 'Carte & Menus', path: '/menu' },
      { name: 'Galerie', path: '/gallery' },
      { name: 'Maison', path: '/about' },
      { name: 'Réservation', path: '/contact' }
    ],
    ctaText: 'Réserver',
    ctaPath: '/contact'
  },
  seo: {
    title: "L'Étoile | Restaurant Gastronomique Paris 8ème",
    description: "Découvrez l'excellence culinaire française et une sélection de grands crus au cœur de Paris chez L'Étoile.",
    keywords: "L'Étoile, Restaurant Gastronomique, Paris 8, Haute Cuisine, Vins Rares",
    ogImage: '/branding/letoile-og.jpg',
    twitterCard: 'summary_large_image',
    priceRange: '€€€€',
    servesCuisine: ['Gastronomique', 'Français', 'Haute Cuisine']
  }
};

/**
 * Scoped configuration mutation manager.
 * Safely applies overrides to both Node and Vite SSR siteConfig instances,
 * runs the provided async callback, and guarantees complete restoration.
 *
 * @param {object} overrides - Partial siteConfig to merge
 * @param {Function} testFn - Async callback to execute
 */
export async function withSiteConfig(overrides, testFn) {
  const ssrConfig = await loadSiteConfig();

  // Snapshot original state
  const nodeBackup = deepClone(nodeConfig);
  const ssrBackup = deepClone(ssrConfig);

  try {
    // Apply overrides
    deepMerge(nodeConfig, overrides);
    deepMerge(ssrConfig, overrides);

    return await testFn();
  } finally {
    // Restore exact original state
    for (const key of Object.keys(nodeConfig)) {
      delete nodeConfig[key];
    }
    Object.assign(nodeConfig, nodeBackup);

    for (const key of Object.keys(ssrConfig)) {
      delete ssrConfig[key];
    }
    Object.assign(ssrConfig, ssrBackup);
  }
}
