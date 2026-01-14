'use server'

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user && process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return { error: "Unauthorized" };
    }

    const fullName = formData.get('fullName') as string;
    const email = formData.get('email') as string;
    const avatarUrl = formData.get('avatarUrl') as string;

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log("Mock Update Profile:", fullName, email, avatarUrl);
        return { success: true };
    }

    // 1. Update Auth Email if changed
    if (user && email && email !== user.email) {
        const { error: authError } = await supabase.auth.updateUser({ email });
        if (authError) return { error: authError.message };
        // Note: Supabase sends a confirmation email to both old and new addresses.
    }

    // 2. Update Profile Data
    const updates: any = { full_name: fullName };
    if (avatarUrl) updates.avatar_url = avatarUrl;

    const { error } = await supabase
        .from('profiles')
        .update(updates) // We don't update email in profiles manually, triggers should handle sync or we rely on auth.user email
        .eq('id', user!.id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/settings');
    return { success: true };
}

export async function getProfile() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user && process.env.NEXT_PUBLIC_SUPABASE_URL) return null;

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return {
            id: 'mock_user_id',
            full_name: 'Mock Fighter',
            email: 'fighter@example.com',
            role: 'member',
            belt_rank: 'White Belt',
            avatar_url: null
        };
    }

    const { data } = await supabase.from('profiles').select('*').eq('id', user!.id).single();
    return data;
}

export async function updatePassword(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { error: "Unauthorized" };

    const password = formData.get('password') as string;

    if (!password || password.length < 6) {
        return { error: "Password must be at least 6 characters" };
    }

    // Mock Mode Check
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log("Mock Check Password Update:", password);
        await new Promise(resolve => setTimeout(resolve, 500));
        return { success: true };
    }

    const { error } = await supabase.auth.updateUser({
        password: password
    });

    if (error) {
        return { error: error.message };
    }

    return { success: true };
}
