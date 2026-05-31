# LensCraft - Adjustable-Lens Glasses Store

A simple, professional e-commerce storefront for adjustable-lens eyewear built with Next.js 14, TypeScript, Tailwind CSS, Zustand cart state, and Stripe Checkout.

## Stack

- Next.js 14 App Router
- TypeScript (strict mode)
- Tailwind CSS
- Zustand for cart state
- Stripe Checkout (hosted)

## Pages

- `/` - Home (hero, featured products, adjustable-lens brand story)
- `/shop` - Product grid
- `/shop/[slug]` - Product detail with gallery and lens-adjustment explainer
- `/cart` - Cart with quantity controls and checkout action
- `/checkout` - Checkout guidance page
- `/success` - Post-payment success page
- `/about` - Brand and technology story
- `/contact` - Contact form UI (static demo)
- `/api/checkout` - Creates Stripe Checkout Session

## Product Data

Static product data lives in:

- `src/data/products.ts`

No database is required.

## Environment Variables

Create `C:/Users/J&M/projects/eyewear-store/.env.local`:

```bash
STRIPE_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

- `STRIPE_SECRET_KEY` is required for real Stripe checkout.
- If `STRIPE_SECRET_KEY` is missing, checkout gracefully returns a clear error and the app still runs.
- `NEXT_PUBLIC_BASE_URL` is used to generate Stripe success/cancel URLs.

## Local Development

From `C:/Users/J&M/projects/eyewear-store`:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Build Verification

```bash
npm run build
```

## Deploy to Vercel

1. Push project to a Git provider connected to Vercel.
2. Create a new Vercel project and select this repository.
3. Set environment variables in Vercel project settings:
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_BASE_URL` (set to your production URL, e.g. `https://your-store.vercel.app`)
4. Deploy.

## Notes

- Placeholder product imagery uses Unsplash.
- Payment is handled by hosted Stripe Checkout.
- This project is intentionally lightweight and ready for iterative enhancements.