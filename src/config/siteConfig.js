/**
 * src/config/siteConfig.js
 * Centralized Site Configuration for White-Label Luxury Restaurant Template.
 * All brand text, contact details, operational toggles, and metadata are defined here.
 */

export const siteConfig = {
  // Brand Identity
  brand: {
    name: "[Restaurant Name]",
    shortName: "[Restaurant]",
    heroPrimary: "[Restaurant]",
    heroSecondary: "[Lounge]",
    tagline: "[Fine Dining & Coastal Flavors]",
    heroDescription: "Culinary excellence blending traditional heritage with contemporary flavors.",
    philosophy: {
      eyebrow: "Our Legacy",
      title: "Culinary excellence",
      titleHighlight: "is not polite.",
      description:
        "It is a bold statement of flavor, history, and passion. We don't just serve food; we craft centuries of perfected recipes to leave an unforgettable mark on your palate."
    },
    about: {
      headline: "NOT JUST A RESTAURANT.",
      headlineHighlight: "A CULINARY REVOLUTION.",
      storyParagraph1:
        "We rebel against the ordinary. Located in the heart of [City], [Restaurant Name] shatters the mold of traditional dining.",
      storyParagraph2:
        "We blend ancient culinary secrets with aggressive, modern execution. Every dish is an uncompromising statement."
    }
  },

  // Visuals & Layout Toggles
  visuals: {
    // If null or empty string, <Logo /> renders the sleek gold geometric placeholder emblem
    logoUrl: null,
    // When true, the split-curtain + centered text reveal plays on initial load; when false, bypasses immediately
    enableSplash: true,
    themeColor: "#cfa45a",
    heroImage: "/assets/hero-interior.jpg",
    aboutImage: "/assets/interior_1.jpg"
  },

  // Contact & Location Details
  contact: {
    phone: "[+00 000 000 0000]",
    phoneRaw: "+000000000000",
    whatsappRaw: "000000000000",
    email: "[contact@restaurant.com]",
    address: {
      line1: "[123 Street Address]",
      district: "[Culinary District]",
      city: "[City]",
      region: "[State/Region]",
      country: "[Country]",
      postalCode: "[00000]",
      full: "[123 Street Address, City, Country]",
      displayShort: "123 Culinary District, [City]"
    },
    hours: {
      regular: "[Mon - Sun: 12:00 PM - 11:00 PM]",
      schemaHours: "Mo-Su 12:00-23:00"
    },
    mapsUrl: "https://maps.google.com/?q=[Restaurant+Name]"
  },

  // Navigation Links
  navigation: {
    links: [
      { name: "Home", path: "/" },
      { name: "Menu", path: "/menu" },
      { name: "Gallery", path: "/gallery" },
      { name: "About", path: "/about" },
      { name: "Contact", path: "/contact" }
    ],
    ctaText: "Book Table",
    ctaPath: "/contact"
  },

  // Social Channels
  social: {
    instagram: "#",
    facebook: "#",
    tripadvisor: "#",
    twitter: "#"
  },

  // SEO & Social Graph Metadata
  seo: {
    title: "[Restaurant Name] | Luxury Dining Experience",
    description:
      "Experience [Restaurant Name]'s premier dining destination. Authentic culinary flavors, artisanal spices, and an unforgettable luxurious atmosphere.",
    keywords:
      "[Restaurant Name], Fine Dining, Luxury Restaurant, Culinary Experience, Signature Dishes, Tasting Menu",
    ogImage: "/assets/interior_1.jpg",
    twitterCard: "summary_large_image",
    priceRange: "$$$",
    servesCuisine: ["Contemporary", "Artisanal", "Regional"]
  },

  // Curated Signature Dishes (Home Page Showcase)
  signatureDishes: [
    {
      title: "Chef's Signature Murg",
      desc: "A bold, heavily spiced centerpiece dish commanding absolute attention.",
      img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Artisanal Mustard Fish",
      desc: "Aggressive mustard notes cutting through rich, slow-cooked river fish.",
      img: "/assets/hilsa_sorse.jpg"
    },
    {
      title: "Traditional Kadhai Medley",
      desc: "Robust flavors cooked in a traditional wok with fiery coastal spices.",
      img: "/assets/mutton_kadhai.jpg"
    },
    {
      title: "Coastal Malai Curry",
      desc: "A luxurious take on coastal richness. Massive flavors, zero apologies.",
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600"
    }
  ],

  // Guest Reviews
  reviews: [
    {
      text: "A breathtaking experience. The spices tell a story that goes back centuries.",
      name: "Rahul S.",
      date: "August 2026"
    },
    {
      text: "Easily the most stunning dining environment in the region.",
      name: "Priya M.",
      date: "July 2026"
    },
    {
      text: "Every plate is a masterpiece of uncompromising flavors.",
      name: "Amit B.",
      date: "July 2026"
    }
  ]
};

export default siteConfig;
