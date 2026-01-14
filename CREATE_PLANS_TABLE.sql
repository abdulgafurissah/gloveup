-- MEMBERSHIP PLANS TABLE
create table if not exists membership_plans (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  price decimal(10,2) not null,
  interval text check (interval in ('month', 'year')) default 'month',
  stripe_price_id text,
  active boolean default true
);

-- ENABLE RLS
alter table membership_plans enable row level security;

-- POLICIES
-- 1. Public can view plans
create policy "Public membership plans are viewable by everyone" 
on membership_plans for select 
using (true);

-- 2. Admins can insert
create policy "Admins can insert membership plans" 
on membership_plans for insert 
with check ( 
  exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
);

-- 3. Admins can update
create policy "Admins can update membership plans" 
on membership_plans for update 
using ( 
  exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
);

-- 4. Admins can delete
create policy "Admins can delete membership plans" 
on membership_plans for delete 
using ( 
  exists ( select 1 from public.profiles where id = auth.uid() and role = 'admin' )
);
