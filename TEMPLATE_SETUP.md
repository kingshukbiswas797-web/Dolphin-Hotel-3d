# Luxury Restaurant Website Template — Customization Guide

Welcome to the **Luxury Restaurant 3D Website Template**! This template is built with **React 19**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scrolling. It is designed to be completely white-label and customizable via a single configuration file.

---

## 1. Quick Start

### Install & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run template verification suite
node tests/verify-template.mjs
```

---

## 2. Brand & Site Configuration (`src/config/siteConfig.js`)

All identity variables, contact info, hours, and visual toggles are centralized in [`src/config/siteConfig.js`](file:///c:/Users/kings/OneDrive/Documents/Dolphin/src/config/siteConfig.js).

```javascript
export const siteConfig = {
  brand: {
    name: "Aura Dining",                     // Full brand name displayed across the site
    shortName: "Aura",                        // Short brand name
    heroPrimary: "Aura",                      // Large script title on Hero section
    heroSecondary: "Lounge",                  // Uppercase bold subtitle on Hero section
    tagline: "Modern Fine Dining & Cocktails",// Tagline used in SEO and splash intro
    heroDescription: "Culinary artistry blending heritage recipes with modern execution.",
    philosophy: {
      eyebrow: "Our Legacy",
      title: "Culinary excellence",
      titleHighlight: "is not polite.",
      description: "It is a bold statement of flavor, history, and passion..."
    },
    about: {
      headline: "NOT JUST A RESTAURANT.",
      headlineHighlight: "A CULINARY REVOLUTION.",
      storyParagraph1: "We rebel against the ordinary...",
      storyParagraph2: "We blend ancient culinary secrets with modern execution..."
    }
  },

  visuals: {
    // Custom logo image path (e.g. '/assets/my-logo.png' or '/logo.svg').
    // If set to null, the template automatically renders the sleek gold geometric emblem.
    logoUrl: null,

    // Splash Screen: true to enable split-curtain + centered fade reveal, false to load directly
    enableSplash: true,

    themeColor: "#cfa45a",
    heroImage: "/assets/interior_1.jpg",
    aboutImage: "/assets/interior_1.jpg"
  },

  contact: {
    phone: "+1 (555) 234-5678",              // Formatted display phone number
    phoneRaw: "+15552345678",                 // Raw dialer number for click-to-call
    whatsappRaw: "15552345678",               // WhatsApp international number
    email: "reservations@auradining.com",
    address: {
      displayShort: "450 Lexington Ave, New York",
      full: "450 Lexington Ave, New York, NY 10017, USA"
    },
    hours: {
      regular: "Tue - Sun: 5:00 PM - 11:00 PM",
      schemaHours: "Tu-Su 17:00-23:00"
    },
    mapsUrl: "https://maps.google.com/?q=Aura+Dining+New+York"
  },

  // Curated Signature Dishes on Home Page
  signatureDishes: [
    {
      title: "Truffle Butter Murg",
      desc: "Slow-roasted chicken finished with cultured truffle butter.",
      img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=600"
    },
    // ...
  ],

  // Guest Reviews
  reviews: [
    {
      text: "A breathtaking experience. The spices tell a story.",
      name: "Alex M.",
      date: "September 2026"
    },
    // ...
  ]
};
```

---

## 3. Adding Your Logo

The template includes a versatile `<Logo />` component (`src/components/Logo.jsx`):

1. **Option A (Custom Logo Image/SVG)**:
   - Place your logo in the `public/` directory (e.g., `public/my-logo.svg`).
   - In `src/config/siteConfig.js`, set `visuals.logoUrl: "/my-logo.svg"`.
   - The logo will automatically render in the Navbar. If the image fails to load, it automatically falls back to the gold geometric emblem.

2. **Option B (Default Geometric Luxury Emblem)**:
   - Leave `visuals.logoUrl: null`.
   - The Navbar will render a sleek gold dual-rhombus geometric luxury mark alongside your brand name.

---

## 4. Customizing the Menu (`src/data/menuData.js`)

Edit [`src/data/menuData.js`](file:///c:/Users/kings/OneDrive/Documents/Dolphin/src/data/menuData.js) to adjust categories, dish names, and prices:

```javascript
export const menuData = [
  {
    category: "Small Plates & Appetizers",
    items: [
      { name: "Crispy Lotus Root", price: 12 },
      { name: "Truffle Paneer Skewers", price: 16 }
    ]
  },
  {
    category: "Main Courses",
    items: [
      { name: "Slow-Cooked Dal Makhani", price: 18 },
      { name: "Chef's Signature Murg", price: 28 }
    ]
  }
];
```

The Menu page includes automatic search filtering, 3D card tilt on hover/mouse move, and smooth tab switching.

---

## 5. Toggling the Intro Splash

In `src/config/siteConfig.js`:
- Set `visuals.enableSplash: true` to display the parting curtain and centered fade & scale reveal animation on first load.
- Set `visuals.enableSplash: false` to skip the intro completely and show the hero section immediately with zero flash or delay.
