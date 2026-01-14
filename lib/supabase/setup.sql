-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Users)
create table if not exists profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  email text,
  role text check (role in ('member', 'coach', 'admin')) default 'member',
  belt_rank text, -- e.g. "White Belt", "Blue Belt"
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- MEMBERSHIP PLANS
create table if not exists membership_plans (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price decimal(10,2) not null,
  interval text check (interval in ('month', 'year')) default 'month',
  stripe_price_id text, -- Link to Stripe
  active boolean default true
);

-- SUBSCRIPTIONS
create table if not exists subscriptions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  plan_id uuid references membership_plans(id) not null,
  status text check (status in ('active', 'past_due', 'canceled', 'trialing')) default 'active',
  current_period_end timestamp with time zone,
  stripe_subscription_id text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- CLASSES
create table if not exists classes (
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
create table if not exists bookings (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) not null,
  class_id uuid references classes(id) not null,
  status text check (status in ('confirmed', 'canceled', 'waitlist')) default 'confirmed',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- PRODUCTS (Store)
create table if not exists products (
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
create table if not exists orders (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id),
  total decimal(10,2) not null,
  status text check (status in ('pending', 'paid', 'shipped', 'completed', 'canceled')) default 'pending',
  stripe_session_id text,
  address jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ORDER ITEMS
create table if not exists order_items (
  id uuid default uuid_generate_v4() primary key,
  order_id uuid references orders(id) not null,
  product_id uuid references products(id) not null,
  quantity int not null,
  price_at_purchase decimal(10,2) not null
);

-- RLS POLICIES
alter table profiles enable row level security;
alter table bookings enable row level security;
alter table classes enable row level security;
alter table membership_plans enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

-- Allow public read access to classes and products (Store & Schedule are usually public)
create policy "Public classes are viewable by everyone" on classes for select using (true);
create policy "Public products are viewable by everyone" on products for select using (true);
create policy "Public membership plans are viewable by everyone" on membership_plans for select using (true);

-- Profiles: Users can see their own profile. Public can see instructors (coaches).
create policy "Users can see their own profile" on profiles for select using (auth.uid() = id);
create policy "Public can view coaches" on profiles for select using (role = 'coach');
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);

-- Bookings: Users can see their own bookings.
create policy "Users can view own bookings" on bookings for select using (auth.uid() = user_id);
create policy "Users can create bookings" on bookings for insert with check (auth.uid() = user_id);

-- SEED DATA ---------------------------------------------------------

-- 1. Classes (Without Instructors for safety, will appear as "Staff Coach")
-- We use dynamic dates (today/tomorrow) so the schedule always looks active.
INSERT INTO public.classes (title, description, start_time, end_time, capacity, type, instructor_id)
VALUES
('Morning Muay Thai', 'Wake up and train!', now()::date + time '07:00', now()::date + time '08:00', 20, 'muay_thai', NULL),
('Boxing Fundamentals', 'Learn the basics.', now()::date + time '12:00', now()::date + time '13:00', 20, 'boxing', NULL),
('Evening BJJ', 'Roll with us.', now()::date + time '18:00', now()::date + time '19:30', 20, 'bjj', NULL),
('Conditioning Circuit', 'High intensity cardio.', now()::date + interval '1 day' + time '06:00', now()::date + interval '1 day' + time '07:00', 20, 'conditioning', NULL),
('Striking 101', 'Technique focused.', now()::date + interval '1 day' + time '17:00', now()::date + interval '1 day' + time '18:00', 20, 'boxing', NULL);

-- NOTE: To add instructors, you must first create Users in the Supabase Authentication tab,
-- then insert corresponding entries into the 'profiles' table with the same UUID.
