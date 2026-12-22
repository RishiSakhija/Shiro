# Storefront & Admin Panel (apps/web)

**Status**: Phase 2 Storefront — **~60% Complete**

This Next.js application contains:
- **Storefront**: Customer-facing toy store (violet/off-white theme)
- **Admin Panel**: Owner's control room (login required, role-based access)

## Completed (Phase 1 - Foundation)

- [x] Next.js 14 + TypeScript + Tailwind CSS setup
- [x] Theme configuration (violet primary, off-white background, Figtree/Inter fonts)
- [x] Supabase client (browser & server) with environment variables
- [x] Database schema migrations (`database/migrations/001_initial_schema.sql`)
- [x] Row Level Security policies (`database/migrations/002_rls_policies.sql`)
- [x] Database functions & triggers (`database/migrations/003_functions_triggers.sql`)
  - Atomic stock reservation (`reserve_stock`)
  - Order creation with stock check (`create_order_with_stock`)
  - Order status updates with history & audit log (`update_order_status`)
  - Audit triggers on key tables
- [x] Seed script with 8 categories, 40 products, 100 orders (`scripts/seed.ts`)
- [x] Home page with hero, categories, featured products
- [x] Admin dashboard with stats, recent orders, quick actions
- [x] Email/password authentication (signup, login, logout)
- [x] Admin route protection (403 for non-admins)
- [x] Health check endpoint (`/api/health`)

## Completed (Phase 2 - Storefront)

- [x] **Product Listing** (`/shop`) — Grid layout, category sidebar filters, price/age filters, sorting, pagination
- [x] **Category Pages** (`/category/[slug]`) — Filtered product grid with same sidebar
- [x] **Product Detail** (`/product/[slug]`) — Image gallery, variant selector, quantity picker, stock status, add to cart / buy now
- [x] **Shopping Cart** (`/cart`) — Sidebar drawer + full page, quantity updates, remove items, order summary
- [x] **Checkout** (`/checkout`) — 3-step flow: Address → Payment (COD/Online) → Review, form validation, order summary sidebar
- [x] **Order Confirmation** (`/order/[id]`) — Status timeline, items, shipping address, payment method, estimated delivery
- [x] **Cart Context** — Persistent localStorage cart, item count badge, open/close drawer
- [x] **Header & Navigation** — Categories dropdown, mobile responsive, cart button with badge
- [x] **Mock Data Layer** — 8 categories, 40 products, variants, stock (swapable for Supabase later)

## In Progress / Next Steps

- [ ] Supabase project creation & environment variables setup
- [ ] CI pipeline (lint, typecheck, test)
- [ ] Vercel preview deployments
- [ ] Connect mock data to Supabase (replace mock-data.ts with API calls)
- [ ] Order management in admin
- [ ] Products CRUD in admin
- [ ] Stock management in admin
- [ ] User account pages (orders history, addresses, profile)
- [ ] Search functionality
- [ ] Wishlist / Save for later

## Planned Stack

- Next.js 14+ (App Router)
- TypeScript (strict mode)
- Tailwind CSS 3+
- Supabase (PostgreSQL + Auth)
- Jest + React Testing Library

## Getting Started

```bash
cd apps/web
cp .env.example .env.local
# Fill in Supabase credentials (optional for mock mode)
pnpm install
pnpm dev
```

## Environment Variables

See `.env.example` for required variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server only)
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`

## Database

Migrations are in `../../database/migrations/`:
1. `001_initial_schema.sql` — Core tables
2. `002_rls_policies.sql` — Row Level Security
3. `003_functions_triggers.sql` — Functions & audit triggers

Run migrations in Supabase SQL Editor or via CLI.

## Seed Data

```bash
cd ../scripts
pnpm install
pnpm seed
```

Creates:
- 8 toy categories
- ~40 products with realistic INR prices
- 30 fake customers
- 100 orders with mixed statuses
- Tricky test cases for agents (high-value COD, late shipment, paid-no-shipment, stock mismatch)

## Testing

```bash
cd apps/web
pnpm test
```

Tests cover:
- Database schema existence
- RLS policies
- Stock reservation (race condition prevention)
- Order status history & audit logging
- Authorization (customers can't read other customers' orders)

## Project Structure

```
apps/web/
├── src/
│   ├── app/
│   │   ├── (storefront)/
│   │   │   ├── page.tsx              # Home page
│   │   │   ├── shop/page.tsx         # Product listing
│   │   │   ├── category/[slug]/      # Category pages
│   │   │   ├── product/[slug]/       # Product detail
│   │   │   ├── cart/page.tsx         # Cart page
│   │   │   ├── checkout/page.tsx     # 3-step checkout
│   │   │   └── order/[id]/page.tsx   # Order confirmation
│   │   ├── admin/                    # Admin panel
│   │   ├── auth/                     # Auth pages
│   │   └── api/health/               # Health check
│   ├── components/
│   │   ├── storefront/               # Storefront components
│   │   └── ui/                       # Reusable UI components
│   ├── context/
│   │   └── CartContext.tsx           # Cart state management
│   ├── lib/
│   │   ├── theme.ts                  # Theme configuration
│   │   ├── supabase.ts               # Supabase clients
│   │   └── mock-data.ts              # Mock data (replaceable)
│   ├── hooks/
│   ├── types/
│   └── utils/
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```