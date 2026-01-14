# GloveUp - System Architecture & Design

## 1. Technology Stack
- **Framework**: Next.js 15 (App Router, Server Components)
- **Language**: TypeScript
- **Database**: PostgreSQL (via Supabase)
- **Auth**: Supabase Auth
- **Styling**: Tailwind CSS, Shadcn UI, Framer Motion (for "high-energy" feel)
- **Payments**: Stripe
- **State Management**:
  - Server: React Server Components (RSC) -> Direct DB access
  - Client: Zustand (for cart/store), React Query (for dashboard interactive data if needed)

## 2. Database Schema (ERD)

### Users & Auth
- **profiles**
  - `id` (uuid, PK, ref `auth.users`)
  - `full_name` (text)
  - `email` (text)
  - `role` (enum: 'member', 'coach', 'admin')
  - `belt_rank` (text, nullable - e.g., 'Blue Belt')
  - `avatar_url` (text)
  - `created_at` (timestamp)

### Membership System
- **membership_plans**
  - `id` (uuid, PK)
  - `name` (text) - e.g., "Unlimited Muay Thai"
  - `description` (text)
  - `price` (decimal)
  - `stripe_price_id` (text)
  - `interval` (text) - 'month', 'year'

- **subscriptions**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK `profiles.id`)
  - `plan_id` (uuid, FK `membership_plans.id`)
  - `status` (text) - 'active', 'past_due', 'canceled'
  - `current_period_end` (timestamp)
  - `stripe_subscription_id` (text)

### Gym Management (Booking)
- **classes**
  - `id` (uuid, PK)
  - `title` (text) - e.g., "Advanced BJJ"
  - `description` (text)
  - `instructor_id` (uuid, FK `profiles.id`)
  - `start_time` (timestamp)
  - `end_time` (timestamp)
  - `capacity` (int)
  - `type` (enum: 'boxing', 'muay_thai', 'bjj', 'conditioning')

- **bookings**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK `profiles.id`)
  - `class_id` (uuid, FK `classes.id`)
  - `status` (text) - 'confirmed', 'canceled', 'waitlist'
  - `created_at` (timestamp, default now())

### E-commerce
- **products**
  - `id` (uuid, PK)
  - `name` (text)
  - `description` (text)
  - `price` (decimal)
  - `stock` (int)
  - `category` (text)
  - `images` (text[])

- **orders**
  - `id` (uuid, PK)
  - `user_id` (uuid, FK `profiles.id`)
  - `total` (decimal)
  - `status` (text) - 'pending', 'paid', 'shipped'
  - `stripe_session_id` (text)
  - `created_at` (timestamp)

- **order_items**
  - `id` (uuid, PK)
  - `order_id` (uuid, FK `orders.id`)
  - `product_id` (uuid, FK `products.id`)
  - `quantity` (int)
  - `price_at_purchase` (decimal)

---

## 3. Project Folder Structure (Next.js 15)

```
/
├── app/
│   ├── (public)/              # Marketing/Landing pages (SSR)
│   │   ├── page.tsx           # Hero/Landing
│   │   ├── schedule/          # Public schedule view
│   │   └── about/
│   ├── (shop)/                # E-commerce Layout
│   │   ├── shop/
│   │   │   ├── page.tsx       # Product grid
│   │   │   └── [slug]/        # Product details
│   │   └── cart/
│   ├── (dashboard)/           # Protected specific layout
│   │   ├── dashboard/         # Member stats, upcoming classes
│   │   └── bookings/          # Manage my bookings
│   ├── (admin)/               # Admin only layout
│   │   ├── admin/
│   │   │   ├── users/
│   │   │   ├── classes/       # Schedule management
│   │   │   └── orders/
│   ├── api/                   # Route Handlers (Stripe webhooks, etc)
│   ├── globals.css            # Tailwind + CSS Variables
│   └── layout.tsx             # Root Layout (Providers)
├── components/
│   ├── ui/                    # Shadcn UI primitives (Button, Card, etc)
│   ├── features/              # Complex domain components
│   │   ├── auth/              # LoginForm, RegisterForm
│   │   ├── booking/           # Calendar, BookingModal
│   │   ├── shop/              # ProductCard, CartDrawer
│   │   └── dashboard/         # StatsChart, MembershipCard
│   ├── layout/                # Navbar, Footer, Sidebar
│   └── shared/                # Reusable generic components
├── lib/
│   ├── supabase/              # Client/Server creation
│   ├── stripe/                # Stripe SDK setup
│   ├── utils.ts               # cn() and helpers
│   └── db-types.ts            # Generated Supabase types
├── hooks/                     # Custom hooks (useCart, useUser)
└── types/                     # Global TS interfaces
```
