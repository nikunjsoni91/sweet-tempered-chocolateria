# Sweet Tempered Chocolateria — Website

A premium, informational Next.js website for Sweet Tempered Chocolateria —
an artisan chocolatier, specialty coffee bar and bakery in Noosa Heads, QLD.

This is a **brochure site**: no cart, no checkout, no login. Its job is
brand awareness, SEO and driving people into the store.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Editing content

Everything content-related lives in `/data`, so you rarely need to touch a
component to update copy, prices or images:

- `data/business.ts` — name, tagline, address, phone, email, hours, social
  links and SEO metadata. **This is the single source of truth** — the
  navbar, footer, contact page and structured data all read from here.
- `data/menu.ts` — every menu category and item (chocolates, gift boxes,
  coffee, tea, pastries, cakes, bakery). Add or remove items freely; the
  Menu page renders whatever is in this array.
- `data/gallery.ts` — the gallery images, their alt text and category tags
  used for filtering on `/gallery`.

## Replacing images

All images live in `public/images`. To swap a photo, drop a new file in
that folder and update the matching `src` path in `data/gallery.ts` or the
relevant component in `components/home/*`.

## Notes on the business data used

- The brief's placeholder said "Brisbane" — the store's real Facebook page
  lists **Noosa Heads, QLD**, so that's what's used throughout the site.
  If Brisbane was intentional, update `data/business.ts` → `location` and
  `contact`.
- Phone (`+61 7 5324 0184`) and address were taken from the live Facebook
  page. Email wasn't listed anywhere, so it's left as "Coming Soon".
- Opening hours weren't published on Facebook or the menu, so placeholder
  hours (7am–3pm daily) are shown with a note asking customers to confirm
  by phone. Update `data/business.ts` → `hours` with real trading hours
  before launch.
- The Google Map on Home and Contact is a styled placeholder that links out
  to Google Maps search — swap `components/contact/MapPlaceholder.tsx` for
  a real embedded iframe once you have a Maps API key, if desired.

## Extending to e-commerce later

The brief explicitly excludes cart/checkout/login for this version. When
ready to add ordering, the cleanest path is:

1. Add a `price` → `productId` mapping in `data/menu.ts`.
2. Introduce a cart context/provider and a `/cart` route.
3. Wire up a payment provider (Stripe, etc.) in a new `/api` route.

Nothing in the current structure needs to be torn out to support this —
the data files and card components are already product-shaped.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom design tokens in `tailwind.config.ts`)
- `next/font` (Fraunces + Inter)
- Fully responsive, mobile-first
- SEO: per-page metadata, `sitemap.ts`, `robots.ts`, LocalBusiness JSON-LD
