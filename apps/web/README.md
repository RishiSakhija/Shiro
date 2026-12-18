# Storefront & Admin Panel (apps/web)

**Status**: Phase 1 Foundation — **70% Complete**

This Next.js application contains:
- **Storefront**: Customer-facing toy store (violet/off-white theme)
- **Admin Panel**: Owner's control room (login required, role-based access)

## Completed (Phase 1)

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

## In Progress / Next Steps

- [ ] Supabase project creation & environment variables setup
- [ ] CI pipeline (lint, typecheck, test)
- [ ] Vercel preview deployments
- [ ] Product listing & detail pages
- [ ] Cart & checkout flow
- [ ] Order management in admin
- [ ] Products CRUD in admin
- [ ] Stock management in admin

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
# Fill in Supabase credentials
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