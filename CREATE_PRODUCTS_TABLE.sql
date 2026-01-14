-- Run this in your Supabase SQL Editor to create the Products table
-- if you haven't already.

create table if not exists public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price decimal(10,2) not null,
  category text not null,
  images text[] default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.products enable row level security;

-- Policies
create policy "Products are viewable by everyone" 
on public.products for select 
using ( true );

create policy "Products are editable by admins only" 
on public.products for all 
using ( 
  auth.uid() in ( select id from public.profiles where role = 'admin' ) 
);
