-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Users)
create table profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  email text,
  role text check (role in ('member', 'coach', 'admin')) default 'member',
  belt_rank text, -- e.g. "White Belt", "Blue Belt"
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- MEMBERSHIP PLANS
create table membership_plans (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price decimal(10,2) not null,
  interval text check (interval in ('month', 'year')) default 'month',
  stripe_price_id text, -- Link to Stripe
  active boolean default true
);

-- SUBSCRIPTIONS
create table subscriptions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  plan_id uuid references membership_plans(id) not null,
  status text check (status in ('active', 'past_due', 'canceled', 'trialing')) default 'active',
  current_period_end timestamp with time zone,
  stripe_subscription_id text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- CLASSES
create table classes (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  instructor_id uuid references profiles(id),
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  capacity int default 20,
  type text check (type in ('boxing', 'muay_thai', 'bjj', 'conditioning')),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- BOOKINGS
create table bookings (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  class_id uuid references classes(id) not null,
  status text check (status in ('confirmed', 'canceled', 'waitlist')) default 'confirmed',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- PRODUCTS (Store)
create table products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price decimal(10,2) not null,
  stock int default 0,
  category text, -- 'gloves', 'apparel', 'gear'
  images text[],
  active boolean default true,
  stripe_product_id text
);

-- ORDERS
create table orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id),
  total decimal(10,2) not null,
  status text check (status in ('pending', 'paid', 'shipped', 'completed', 'canceled')) default 'pending',
  stripe_session_id text,
  address jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ORDER ITEMS
create table order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references orders(id) not null,
  product_id uuid references products(id) not null,
  quantity int not null,
  price_at_purchase decimal(10,2) not null
);

-- RLS POLICIES (Examples)
alter table profiles enable row level security;
alter table bookings enable row level security;
-- ... add policies for select/insert/update
