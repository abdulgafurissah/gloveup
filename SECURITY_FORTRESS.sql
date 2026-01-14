-- SECURITY FORTRESS SCRIPT
-- Run this to enforce strict RLS across the entire application.

-- 1. Enable RLS on all tables (Idempotent)
alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.classes enable row level security;
alter table public.products enable row level security;
alter table public.membership_plans enable row level security;

-- 2. Drop existing policies to ensure clean state (Optional, but safer for a "Fortress" reset)
-- Be careful if you have custom policies not managed here.
-- For now, we assume standard policies.

-- 3. PROFILES POLICIES
-- Public Read for Coaches (but only needed fields usually, here we allow all read for simplicity or restrict?)
-- Better: Authenticated users can read basic profile info.
create policy "Public profiles are viewable by everyone" 
on public.profiles for select 
using ( true );

-- Users can insert their own profile
create policy "Users can insert their own profile" 
on public.profiles for insert 
with check ( auth.uid() = id );

-- Users can update own profile
create policy "Users can update own profile" 
on public.profiles for update 
using ( auth.uid() = id );

-- Admins can update any profile (Fortress Mode: Explicit Check)
create policy "Admins can update any profile" 
on public.profiles for update 
using ( 
  exists (
    select 1 from public.profiles 
    where id = auth.uid() and role = 'admin'
  )
);

-- 4. BOOKINGS POLICIES
-- Users view own
create policy "Users view own bookings" 
on public.bookings for select 
using ( auth.uid() = user_id );

-- Admins view all
create policy "Admins view all bookings" 
on public.bookings for select 
using ( 
  exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
);

-- Users create own
create policy "Users create own bookings" 
on public.bookings for insert 
with check ( auth.uid() = user_id );

-- Admins manage bookings
create policy "Admins manage bookings" 
on public.bookings for all 
using ( 
  exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
);

-- 5. PRODUCTS POLICIES
-- Public view
create policy "Public view products" 
on public.products for select 
using ( true );

-- Admin manage products
create policy "Admins manage products" 
on public.products for all 
using ( 
  exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
);

-- 6. CLASSES POLICIES
-- Public view
create policy "Public view classes" 
on public.classes for select 
using ( true );

-- Admin manage classes
create policy "Admins manage classes" 
on public.classes for all 
using ( 
  exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
);

-- 7. STORAGE POLICIES (If utilizing storage schema directly via RLS, usually separate)
-- This usually requires SQL on `storage.objects` which we did in setup-storage.

-- 8. AUDIT LOG (Advanced Fortress Feature)
-- Create a table to track admin actions? for now, just comments.

notify pgrst, 'reload schema';
