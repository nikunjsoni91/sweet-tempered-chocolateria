// ---------------------------------------------------------------------------
// BUSINESS CONFIGURATION
// Single source of truth for all business details used across the site.
// Update values here and they will propagate everywhere automatically.
//
// NOTE: Address, phone and socials below were sourced from the business's
// live Facebook page. The original brief said "Brisbane" as a placeholder,
// but the Facebook page lists the store in Noosa Heads, QLD — that's what
// is used throughout the site. Swap it out any time down here.
// ---------------------------------------------------------------------------

export const business = {
  name: "Sweet Tempered Chocolateria",
  shortName: "Sweet Tempered",
  tagline: "Handcrafted Chocolates, Specialty Coffee & Fresh Pastries",
  descriptor: "Artisan Chocolatier · Specialty Coffee · Bakery",
  founderNote:
    "A purveyor of delicious French pastries, chocolate truffles and much more delights.",

  location: {
    suburb: "Noosa Heads",
    region: "Sunshine Coast",
    state: "QLD",
    country: "Australia",
    shortLabel: "Noosa Heads, QLD",
  },

  contact: {
    addressLine1: "Shop 5, Lanyana Arcade",
    addressLine2: "18 Lanyana Way",
    addressCity: "Noosa Heads, QLD 4567",
    addressCountry: "Australia",
    fullAddress: "Shop 5, Lanyana Arcade, 18 Lanyana Way, Noosa Heads, QLD 4567, Australia",
    phone: "+61 7 5324 0184",
    phoneHref: "tel:+61753240184",
    email: "Coming Soon",
    mapQuery: "Lanyana Arcade, 18 Lanyana Way, Noosa Heads QLD 4567",
  },

  hours: [
    { day: "Monday", time: "7:00am – 3:00pm" },
    { day: "Tuesday", time: "7:00am – 3:00pm" },
    { day: "Wednesday", time: "7:00am – 3:00pm" },
    { day: "Thursday", time: "7:00am – 3:00pm" },
    { day: "Friday", time: "7:00am – 3:00pm" },
    { day: "Saturday", time: "7:00am – 3:00pm" },
    { day: "Sunday", time: "7:00am – 3:00pm" },
  ],
  hoursNote:
    "Trading hours are indicative — please call the store to confirm before visiting on public holidays.",

  social: {
    instagram: "https://www.instagram.com/sweet_tempered_chocolateria",
    instagramHandle: "@sweet_tempered_chocolateria",
    facebook: "https://www.facebook.com/share/14igpvP6wkv",
  },

  rating: {
    label: "100% recommend",
    reviewCount: 31,
  },

  seo: {
    titleDefault: "Sweet Tempered Chocolateria — Artisan Chocolates & Coffee in Noosa Heads",
    titleTemplate: "%s | Sweet Tempered Chocolateria",
    description:
      "Sweet Tempered Chocolateria is a handcrafted chocolate shop, specialty coffee bar and French pastry bakery in Noosa Heads, QLD. Visit us for artisan chocolates, gift boxes, coffee and fresh pastries.",
    keywords: [
      "chocolatier Noosa Heads",
      "handmade chocolate Noosa",
      "specialty coffee Noosa Heads",
      "French pastries Noosa",
      "chocolate gift boxes Sunshine Coast",
      "Sweet Tempered Chocolateria",
    ],
    siteUrl: "https://www.sweettemperedchocolateria.com.au",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;
