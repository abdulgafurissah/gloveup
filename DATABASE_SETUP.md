# Supabase Database Setup

To fix the "Could not find the table 'public.classes'" error, you need to create the database tables in your Supabase project.

1. **Go to your Supabase Dashboard**: [https://supabase.com/dashboard/project/cmtrpdokxlaoyixwhqmc](https://supabase.com/dashboard/project/cmtrpdokxlaoyixwhqmc)
2. **Open the SQL Editor** (icon on the left sidebar that looks like `>_`).
3. **Click "New Query"**.
4. **Copy and Paste** the following SQL code into the editor:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES (Users)
create table if not exists profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  email text,
  role text check (role in ('member', 'coach', 'admin')) default 'member',
  belt_rank text,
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
  stripe_price_id text,
  active boolean default true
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

-- RLS POLICIES
alter table profiles enable row level security;
alter table bookings enable row level security;
alter table classes enable row level security;
alter table membership_plans enable row level security;

-- POLICIES
create policy "Public classes are viewable by everyone" on classes for select using (true);
create policy "Public membership plans are viewable by everyone" on membership_plans for select using (true);
create policy "Users can see their own profile" on profiles for select using (auth.uid() = id);
create policy "Public can view coaches" on profiles for select using (role = 'coach');
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);
create policy "Users can view own bookings" on bookings for select using (auth.uid() = user_id);
create policy "Users can create bookings" on bookings for insert with check (auth.uid() = user_id);

-- SEED DATA (Classes)
INSERT INTO public.classes (title, description, start_time, end_time, capacity, type)
VALUES
('Morning Muay Thai', 'Wake up and train!', now()::date + time '07:00', now()::date + time '08:00', 20, 'muay_thai'),
('Boxing Fundamentals', 'Learn the basics.', now()::date + time '12:00', now()::date + time '13:00', 20, 'boxing'),
('Evening BJJ', 'Roll with us.', now()::date + time '18:00', now()::date + time '19:30', 20, 'bjj');
```

5. **Click "Run"** (Green button).
6. **Done!** Refresh your local website schedule page.
