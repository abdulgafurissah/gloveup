'use server'

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createProduct(formData: FormData) {
    const supabase = await createClient();

    // Auth check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user && process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return { error: 'Unauthorized' };
    }

    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const category = formData.get('category') as string;
    const image = formData.get('image') as string; // Ideally file upload, but URL for now
    const stock = parseInt(formData.get('stock') as string);
    const description = formData.get('description') as string;

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log("Mock Create Product:", { name, price });
        revalidatePath('/dashboard/admin/products');
        revalidatePath('/shop');
        return { success: true };
    }

    const { error } = await supabase.from('products').insert({
        name,
        price,
        category,
        images: [image], // Schema uses text[]
        stock,
        description
    });

    if (error) {
        // Fallback if column name mismatch during dev
        console.error("Supabase Error", error);
        return { error: error.message };
    }

    revalidatePath('/dashboard/admin/products');
    revalidatePath('/shop');
    return { success: true };
}

export async function deleteProduct(productId: string) {
    const supabase = await createClient();

    // Auth check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user && process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return { error: 'Unauthorized' };
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log("Mock Delete Product:", productId);
        revalidatePath('/dashboard/admin/products');
        revalidatePath('/shop');
        return { success: true };
    }

    const { error } = await supabase.from('products').delete().eq('id', productId);

    if (error) return { error: error.message };

    revalidatePath('/dashboard/admin/products');
    revalidatePath('/shop');
    return { success: true };
}

// Helper for Mock Data
const MOCK_PRODUCTS = [
    { id: '1', name: 'Elite Boxing Gloves', price: 89.99, category: 'gloves', stock: 15, image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=500' },
    { id: '2', name: 'Pro Hand Wraps', price: 15.00, category: 'accessories', stock: 50, image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=500' },
];

// Fetch products for admin (server side)
export async function getProductsAdmin() {
    const supabase = await createClient();

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return MOCK_PRODUCTS;
    }

    const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });

    if (error) {
        console.warn("Supabase Fetch Failed, falling back to mock:", error.message);
        return MOCK_PRODUCTS;
    }

    return data || [];
}
