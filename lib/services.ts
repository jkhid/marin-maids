export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  badge: string;
};

export const SERVICES: Service[] = [
  {
    slug: "residential",
    title: "Residential Cleaning",
    tagline: "Weekly, biweekly, or one-time",
    description:
      "A consistent, friendly crew for the homes you live in. We handle the routine cleans so your weekends stay yours — kitchens scrubbed, bathrooms shining, floors freshly mopped.",
    bullets: [
      "Kitchens, bathrooms, bedrooms & living areas",
      "Eco-friendly products available on request",
      "Same crew each visit whenever possible",
    ],
    badge: "Most popular",
  },
  {
    slug: "commercial",
    title: "Commercial Cleaning",
    tagline: "Offices, studios & retail spaces",
    description:
      "Keep your workplace looking sharp without lifting a finger. We work nights, weekends, and early mornings to stay out of your team's way and make every Monday a fresh start.",
    bullets: [
      "After-hours scheduling that fits your team",
      "Restrooms, break rooms, conference spaces",
      "Custom checklists and quarterly walk-throughs",
    ],
    badge: "Bay Area teams",
  },
  {
    slug: "deep",
    title: "Deep Cleaning",
    tagline: "Top-to-bottom reset",
    description:
      "When the routine clean isn't enough. We hand-detail the spots that get missed week to week — baseboards, blinds, inside cabinets, behind appliances, the whole story.",
    bullets: [
      "Inside ovens, fridges, and microwaves",
      "Hand-wiped baseboards, doors, and trim",
      "Recommended seasonally or before guests",
    ],
    badge: "Best for first cleans",
  },
  {
    slug: "move-in-out",
    title: "Move-In / Move-Out",
    tagline: "Empty home? We've got it",
    description:
      "Whether you're handing over the keys or unpacking your first box, we leave the place spotless. Landlord-ready finishes designed to protect your deposit and welcome the next chapter.",
    bullets: [
      "Inside every drawer, cabinet, and closet",
      "Wall spot-cleaning and detailed appliance reset",
      "Walk-through with your photos when needed",
    ],
    badge: "Deposit-friendly",
  },
];
