# Sanaza Online (demo)

A mobile-first shop demo for Sanaza Global Venture, Uyo, built by Mindbyte Technologies with Next.js (App Router) and TypeScript.

Buyers can:
- **Buy now** by bank transfer and upload the payment receipt
- **Reserve and pick up** (free 24h hold, or a deposit for 3 days)
- **Make an offer** against a hidden lowest price set by the owner
- **Pre-order supermarket items** with pickup or delivery and pay on pickup or by transfer

Staff use the **Owner view** to see orders, open receipts, confirm payments and set offer floors.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

**Option A: through GitHub (recommended)**
1. Create a new GitHub repository and push this folder to it.
2. Go to https://vercel.com/new, sign in with GitHub and import the repository.
3. Leave the defaults (Framework: Next.js) and click **Deploy**.

**Option B: from your computer**
```bash
npm i -g vercel
vercel        # first time: answer the prompts
vercel --prod
```

## Make it Sanaza's own

| What | Where |
| --- | --- |
| Shop name, phone, delivery fee, deposit, bank account | `lib/config.ts` |
| Products, prices, sizes, offer floors | `lib/data.ts` |
| Colours and fonts | `app/globals.css` |
| Page title and description | `app/layout.tsx` |

The bank account in `lib/config.ts` is a placeholder. Replace it before showing the demo with real details.

## What this demo does not do yet

This is a front-end demo. Orders, receipts and settings live in the browser's memory and reset when the page reloads. A production version adds:
- a database for products and orders (for example PostgreSQL or Supabase)
- file storage for receipts and product photos
- staff sign-in for the Owner view
- WhatsApp or SMS notifications, and card payments through Paystack or Flutterwave
