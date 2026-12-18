# The Leather Point — Luxury Storefront

Premium redesign of [theleatherpoint.pk](https://theleatherpoint.pk/2024/) — cinematic hero, editorial product discovery, cart/wishlist, and honest checkout (COD / WhatsApp confirmation). Prices and images are sourced from the live catalog.

## Run locally

```bash
cd storefront
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Framer Motion + Lucide icons
- Local cart/wishlist persistence (`localStorage`)
- Product data layer ready to swap for a real API later

## Key routes

| Route | Purpose |
|---|---|
| `/` | Cinematic homepage |
| `/shop`, `/shop/[slug]` | Collections & filters |
| `/product/[slug]` | Luxury PDP with tilt gallery |
| `/sale` | Flash sale catalog |
| `/cart`, `/checkout` | Cart + COD/WhatsApp checkout |
| `/wishlist`, `/search`, `/account` | Wishlist, search, account |

## Notes

- Payment gateway is **not** faked — checkout submits an order intent and directs confirmation via phone/WhatsApp.
- Product images load from `theleatherpoint.pk` (see `next.config.ts` remote patterns).
