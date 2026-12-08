# DELUXE FOODS — Premium Restaurant & E-Commerce Website

A production-ready restaurant, online food market and delivery-logistics website for **Deluxe Foods**, built with Next.js (App Router), React 19, TypeScript and Tailwind CSS v4.

The visual system is an original interpretation of the Caverta fine-dining theme language: dark charcoal hero bands, flanking-dash eyebrows, Playfair Display serif headings with Jost sans body, sharp corners, dashed menu rules, ghost buttons and generous editorial whitespace — applied to the DELUXE FOODS brand palette (`#20201D`, `#A98770`, `#E7D7C7`, `#F8F6F1`, `#292622`).

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (passes cleanly)
npm start            # serve the production build
```

The SQLite database (`data/deluxe-foods.db`) is created and **seeded automatically** on first run: 15 categories, 71 products (restaurant menu + shop catalogue), 6 promotions, an admin account, a demo customer and two real demo orders for tracking.

### Demo data

| What | Value |
| --- | --- |
| Admin login | `admin@deluxefoods.ng` / `DeluxeAdmin2026!` (override with `ADMIN_PASSWORD` before first run) |
| Demo customer | `customer@deluxefoods.ng` / `Customer2026!` |
| Demo order (delivered) | `DF-102348` — enter on `/track-order` |
| Demo order (in preparation) | `DF-102351` |

---

## The nine primary pages

| Route | Page |
| --- | --- |
| `/` | Home — 12-section Caverta-style homepage |
| `/about` | About Us — story, mission/vision, values, quality, sourcing, team |
| `/menu` | Our Menu — 9 categories, three layout variations, add-to-cart |
| `/shop` | Online Shop — search, category filters, sorting, featured/bestsellers |
| `/corporate-orders` | Corporate & Catering — services, packages, quote form |
| `/delivery-logistics` | Delivery & Logistics — process, coverage, quote form |
| `/track-order` | Track Your Order — live DB-backed status timeline |
| `/offers` | Special Offers — seasonal promos, bundles, family & corporate packs |
| `/contact` | Contact Us — info, form, hours, WhatsApp |

Supporting routes: `/cart`, `/checkout`, `/login`, `/register`, `/account`, `/product/[slug]`, `/order-confirmation/[orderId]`, plus a role-protected admin at `/admin` (dashboard, orders pipeline, product editing, enquiries).

---

## Commerce & backend

- **Cart** — React context persisted to `localStorage`; survives refresh; quantity stepping, removal, live totals, free-delivery threshold.
- **Checkout** — server-validated (zod). Client cart prices are never trusted: the server recomputes every line from the database, checks stock, decrements inventory atomically and records the order + a timestamped `confirmed` event.
- **Order tracking** — `/track-order?number=DF-…` reads real order records and their real event history. The admin pipeline can only move orders forward, writing events the customer sees. No simulated statuses.
- **Payments** — real integration points for **Paystack** and **Flutterwave** (`src/lib/payments.ts`). With keys configured, checkout redirects to the provider's hosted page and every callback is **verified server-side** (amount + currency + status) before an order is marked paid. Card data never touches this server. Without keys, orders are recorded honestly as `pending` — no fake success screens.
- **Auth** — scrypt-hashed passwords, DB-backed sessions in `httpOnly` cookies, 30-day expiry. Account page shows profile + order history.
- **Admin** — `/admin` requires `role = admin`; dashboard stats, order pipeline controls, inline product price/stock/visibility editing, enquiry inbox.

## Database

SQLite via `better-sqlite3` (file: `data/deluxe-foods.db`, git-ignored; override the location with `SQLITE_PATH`). `supabase.sql` contains the identical **Postgres/Supabase** schema — for a Vercel deployment, provision Postgres, run that schema and swap the query layer to `pg`/Supabase (table and column names match).

## Deploy to GitHub → Vercel

1. **Push to GitHub** (from the project root):

   ```bash
   cd deluxe-foods
   git init                          # already done if a .git folder exists
   git add .
   git commit -m "Deluxe Foods — restaurant & e-commerce website"
   git remote add origin https://github.com/<your-username>/deluxe-foods.git
   git push -u origin main
   ```

   (Create the empty repo first at github.com/new — Private is recommended. No credentials or database files are committed: `.env*`, `data/`, `node_modules/`, `.next/` are all git-ignored.)

2. **Import on Vercel**: vercel.com/new → *Add New… → Project* → select the `deluxe-foods` repo. Vercel auto-detects Next.js — leave build settings as they are.

3. **Environment variables** (Project → Settings → Environment Variables):

   | Variable | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SITE_URL` | `https://<your-project>.vercel.app` (or your domain) |
   | `SQLITE_PATH` | `/tmp/deluxe-foods.db` |
   | `ADMIN_PASSWORD` | a strong password |
   | `PAYSTACK_SECRET_KEY` | your Paystack secret key (optional) |
   | `FLW_SECRET_KEY` | your Flutterwave secret key (optional) |

4. **Deploy** → done. Payment callback URLs to register with the providers: `https://<your-domain>/api/payments/paystack/callback` and `…/flutterwave/callback`.

> **Important — database persistence on Vercel:** Vercel's serverless filesystem is ephemeral, so with `SQLITE_PATH=/tmp/…` the seeded catalogue renders everywhere (it re-seeds when empty), but **orders, tracking events, admin edits and accounts do not persist reliably**. That setup is perfect for a live demo or a client preview. For production orders & payments, provision a Supabase/Neon Postgres database, run `supabase.sql`, and swap the query layer in `src/lib/db.ts` + `src/lib/queries.ts` to `pg` — the schema and function names already match 1:1. Alternatively host on a platform with a persistent disk (Railway, Render, a small VPS) where SQLite works unchanged.

## Payments configuration

Copy `.env.example` → `.env.local` and set:

```
PAYSTACK_SECRET_KEY=sk_…       # https://dashboard.paystack.com
FLW_SECRET_KEY=…               # https://dashboard.flutterwave.com
NEXT_PUBLIC_SITE_URL=https://your-domain
ADMIN_PASSWORD=…               # seeded admin password (first run only)
```

Callback URLs registered with the providers: `{NEXT_PUBLIC_SITE_URL}/api/payments/paystack/callback` and `…/flutterwave/callback`.

## SEO & performance

Per-page metadata + Open Graph, JSON-LD (WebSite, Restaurant, Product), `sitemap.xml` + `robots.txt` routes, semantic HTML, `next/image` with AVIF/WebP and lazy loading, skip-to-content link, focus-visible states, labelled controls, 375px-safe responsive layout throughout.

## Project structure

```
src/
  app/                  # routes (9 primary + commerce + admin + api)
  components/
    layout/             # header, footer, page hero
    product/            # cards, menu rows, purchase controls
    shop/               # catalogue browser (search/filter/sort)
    forms/              # enquiry + auth forms (useActionState)
    admin/              # pipeline + product editors
    order/              # shared status timeline
    ui/                 # headings, testimonial slider
  lib/                  # db, seed, queries, auth, orders, payments, actions, format
  types/                # shared TypeScript interfaces
public/images/          # 72 optimised food photographs (all clean, unbranded)
```

## Content notes (placeholders to replace before launch)

- Phone `+234 000 000 0000`, email `hello@deluxefoods.ng` and WhatsApp `wa.me/2340000000000` are placeholders — set the client's real details in `src/lib/format.ts` (`SITE`).
- The dining-room street address is intentionally not published (per brief: no invented coverage/location); the contact page explains this honestly.
- Menu items, prices, promotions and demo orders are realistic seed content, not live business data — manage them from `/admin` once launched.
