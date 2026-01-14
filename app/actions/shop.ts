'use server'

import { createClient } from '@/lib/supabase/server';
import { createClient as createServiceClient } from '@supabase/supabase-js';
import { revalidatePath } from 'next/cache';

export async function getProducts(category?: string) {
    const supabase = await createClient();

    // Check if table exists (quick cheap check or just try select)
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return [];
    }

    let query = supabase.from('products').select('*');

    if (category) {
        query = query.ilike('category', category);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
        // If table doesn't exist, just return empty array silently (first run experience)
        if (error.code === 'PGRST205' || error.code === '42P01') {
            return [];
        }
        console.error("Shop Load Error:", error.message);
        return [];
    }

    return data;
}

export async function createProduct(formData: FormData) {
    const supabase = await createClient();

    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;
    const file = formData.get('file') as File;

    let imageUrl = '';

    if (file && file.size > 0) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        // Upload (Use Service Role to ensure permission)
        const serviceClient = createServiceClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        );

        const { error: uploadError } = await serviceClient.storage
            .from('products')
            .upload(fileName, file, {
                contentType: file.type || 'image/jpeg',
                upsert: false
            });

        if (uploadError) {
            // Friendly error for missing bucket
            if (uploadError.message.includes("Bucket not found")) {
                return { error: "Storage Bucket 'products' not found. Please create a public bucket named 'products' in Supabase." };
            }
            return { error: `Upload Failed: ${uploadError.message}` };
        }

        // Get URL
        const { data: { publicUrl } } = supabase.storage
            .from('products')
            .getPublicUrl(fileName);

        imageUrl = publicUrl;
    }

    const { error } = await supabase
        .from('products')
        .insert({
            name,
            price,
            category,
            images: imageUrl ? [imageUrl] : [],
            description
        });

    if (error) {
        if (error.code === 'PGRST205' || error.code === '42P01') {
            return { error: "Setup Required: 'products' table is missing. Run the SQL from CREATE_PRODUCTS_TABLE.sql in Supabase." };
        }
        return { error: error.message };
    }
    revalidatePath('/shop');
    return { success: true };
}

export async function updateProduct(id: string, formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const image = formData.get('image') as string;

    const { error } = await supabase
        .from('products')
        .update({
            name,
            price,
            category,
            images: [image]
        })
        .eq('id', id);

    if (error) return { error: error.message };
    revalidatePath('/shop');
    return { success: true };
}

export async function deleteProduct(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) return { error: error.message };
    revalidatePath('/shop');
    return { success: true };
}
