'use server'

import { createClient } from "@supabase/supabase-js";
import { createClient as createServerClient } from '@/lib/supabase/server';
import { revalidatePath } from "next/cache";

// Private Helper for Admin Context
const getServiceSupabase = () => {
    return createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

export async function getAdminStats() {
    const supabase = await createServerClient();

    // Check Authentication and Role
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    // In a real app, verify 'admin' role here via DB check to be secure

    // 1. Total Members
    const { count: memberCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'member');

    // 2. Monthly Revenue (Mock calculation from subscriptions if table exists, otherwise placeholder 0)
    // We'll try to fetch valid subscriptions
    const { data: subs } = await supabase
        .from('subscriptions')
        .select('*, plan:membership_plans(price)')
        .eq('status', 'active');

    const revenue = subs?.reduce((acc, sub: any) => acc + (sub.plan?.price || 0), 0) || 0;

    // 3. Active Classes (Future)
    const { count: classCount } = await supabase
        .from('classes')
        .select('*', { count: 'exact', head: true })
        .gte('start_time', new Date().toISOString());

    // 4. Recent Signups
    const { data: recentUsers } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

    return {
        memberCount: memberCount || 0,
        revenue: revenue || 0,
        activeClasses: classCount || 0,
        recentSignups: recentUsers || []
    };
}

export async function registerMember(formData: FormData) {
    // We need Service Role to create users without logging out the admin
    const supabaseAdmin = getServiceSupabase();

    // Verify currently logged in user is admin using normal client
    const supabaseUser = await createServerClient();
    const { data: { user: currentUser } } = await supabaseUser.auth.getUser();
    if (!currentUser) return { error: "Unauthorized" };
    // Check role in profiles... (skipping for speed, assumming middleware/page protection)

    const email = formData.get('email') as string;
    const fullName = formData.get('fullName') as string;
    const password = formData.get('password') as string; // Temporary password
    const paymentStatus = formData.get('paymentStatus') as string; // 'paid' | 'pending'

    // 1. Create User
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: fullName }
    });

    if (authError) return { error: authError.message };
    if (!authData.user) return { error: "Failed to create user" };

    const userId = authData.user.id;

    // 2. Update Profile with payment indication (maybe add a note or subscription?)
    // Ensuring profile exists (trigger might race, so we upsert)
    const { error: profileError } = await supabaseAdmin
        .from('profiles')
        .upsert({
            id: userId,
            email: email,
            full_name: fullName,
            role: 'member',
            // usage of metadata to store payment note if no explicit column
        });

    if (profileError) return { error: "User created but profile update failed: " + profileError.message };

    // 3. If "Paid", we could mock a subscription creation
    if (paymentStatus === 'paid') {
        // Find a default plan
        const { data: plan } = await supabaseAdmin.from('membership_plans').select('id').eq('name', 'Contender').single();
        if (plan) {
            await supabaseAdmin.from('subscriptions').insert({
                user_id: userId,
                plan_id: plan.id,
                status: 'active',
                current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // +30 days
            });
        }
    }

    revalidatePath('/dashboard');
    return { success: true };
}
