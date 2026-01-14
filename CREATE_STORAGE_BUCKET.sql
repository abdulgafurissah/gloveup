-- Create a public Storage Bucket for Products
-- Run this in Supabase SQL Editor

-- 1. Create the bucket
insert into storage.buckets (id, name, public) 
values ('products', 'products', true)
on conflict (id) do nothing;

-- 2. Policy: Public Access to View
create policy "Public Access" 
on storage.objects for select 
using ( bucket_id = 'products' );

-- 3. Policy: Authenticated Uploads (or Admin only if you prefer)
create policy "Authenticated Uploads" 
on storage.objects for insert 
with check ( bucket_id = 'products' and auth.role() = 'authenticated' );

-- 4. Policy: Authenticated Updates/Deletes
create policy "Authenticated Delete" 
on storage.objects for delete
using ( bucket_id = 'products' and auth.role() = 'authenticated' );
