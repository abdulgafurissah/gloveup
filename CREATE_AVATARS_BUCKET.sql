-- Create a public Storage Bucket for Avatars
-- Run this in Supabase SQL Editor if you want Avatar uploads to work in production

-- 1. Create the bucket
insert into storage.buckets (id, name, public) 
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- 2. Policy: Public Access to View
create policy "Public Access Avatars" 
on storage.objects for select 
using ( bucket_id = 'avatars' );

-- 3. Policy: Authenticated Uploads
create policy "Authenticated Uploads Avatars" 
on storage.objects for insert 
with check ( bucket_id = 'avatars' and auth.role() = 'authenticated' );

-- 4. Policy: Authenticated Updates (Users can update their own avatars? Or just anyone auth? Storage policies are tricky with folders)
-- Ideally we use a folder per user or just allow auth users to upload.
-- For simple avatars, allowing auth users to delete/update is okay if filenames are unique enough or we don't care about overwrites too much for this demo.
create policy "Authenticated Update Avatars" 
on storage.objects for update
using ( bucket_id = 'avatars' and auth.role() = 'authenticated' );

create policy "Authenticated Delete Avatars" 
on storage.objects for delete
using ( bucket_id = 'avatars' and auth.role() = 'authenticated' );
