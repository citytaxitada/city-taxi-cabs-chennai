// Shared above-the-fold copy for static pages whose React hero previously
// replaced the prerendered LCP element after hydration. Consumed by the React
// pages AND scripts/vite-plugin-prerender.mjs so both paint identical text.
// Wording is the existing React wording — unchanged.

export const CONTACT_HERO = {
  h1: 'Contact City Cabs Chennai - Your Trusted Transportation Partner',
} as const;

export const RESOURCES_HERO = {
  h1: 'Chennai Cab Travel Resources',
  introBefore:
    'A single index of the travel guides, route explainers and planning content we publish — grouped by the way most travellers actually search. Every article is written or reviewed by our operations desk. See our ',
  linkLabel: 'editorial & content governance',
  linkHref: '/about#editorial',
  introAfter: ' for how these pages are maintained.',
} as const;
export const RESOURCES_HERO_INTRO =
  RESOURCES_HERO.introBefore + RESOURCES_HERO.linkLabel + RESOURCES_HERO.introAfter;

export const LUXURY_HERO = {
  h1: 'Luxury Car Rental in Chennai',
  intro:
    'Chauffeur-driven Innova Crysta, Hycross, Fortuner, Mercedes-Benz, Vellfire & Luxury Tempo Traveller for airport transfers, corporate travel, weddings, and outstation tours across South India.',
} as const;
