'use server'

import { createClient } from "@supabase/supabase-js";
import { createClient as createServerClient } from '@/lib/supabase/server';
import { revalidatePath } from "next/cache";

// Private Helper for Admin Context (Service Role)
const getServiceSupabase = () => {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

export async function getCoaches() {
    const supabase = await createServerClient();
    const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'coach')
        .order('full_name');

    return data || [];
}

export async function createCoach(formData: FormData) {
    const supabaseAdmin = getServiceSupabase();
    const supabaseUser = await createServerClient();

    // Auth Check
    const { data: { user } } = await supabaseUser.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    const email = formData.get('email') as string;
    const fullName = formData.get('fullName') as string;
    const password = formData.get('password') as string;
    const specialization = formData.get('specialization') as string; // Mapped to belt_rank
    const avatarUrl = formData.get('avatarUrl') as string;

    // 1. Create Auth User
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: fullName }
    });

    if (authError) return { error: authError.message };
    if (!authData.user) return { error: "Failed to create user" };

    // 2. Create Profile
    const { error: profileError } = await supabaseAdmin
        .from('profiles')
        .upsert({
            id: authData.user.id,
            email,
            full_name: fullName,
            role: 'coach',
            belt_rank: specialization, // Using belt_rank as "Title/Specialization"
            avatar_url: avatarUrl
        });

    if (profileError) return { error: profileError.message };

    revalidatePath('/dashboard/admin/coaches');
    revalidatePath('/about'); // Update public about page too?
    return { success: true };
}

export async function deleteCoach(userId: string) {
    const supabaseAdmin = getServiceSupabase();
    const supabaseUser = await createServerClient();

    // Auth Check
    const { data: { user } } = await supabaseUser.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    // Delete from Auth (cascades to profile usually if set up, but we'll see)
    // If not cascading, we delete profile first.

    // Delete profile first to be safe
    await supabaseAdmin.from('profiles').delete().eq('id', userId);

    const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);
    if (error) return { error: error.message };

    revalidatePath('/dashboard/admin/coaches');
    return { success: true };
}

export async function updateCoach(userId: string, formData: FormData) {
    const supabaseAdmin = getServiceSupabase();
    const supabaseUser = await createServerClient();

    // Check Auth
    const { data: { user } } = await supabaseUser.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    const fullName = formData.get('fullName') as string;
    const specialization = formData.get('specialization') as string;
    const avatarUrl = formData.get('avatarUrl') as string;

    const { error } = await supabaseAdmin
        .from('profiles')
        .update({
            full_name: fullName,
            belt_rank: specialization,
            avatar_url: avatarUrl
        })
        .eq('id', userId);

    if (error) return { error: error.message };
    revalidatePath('/dashboard/admin/coaches');
    return { success: true };
}
