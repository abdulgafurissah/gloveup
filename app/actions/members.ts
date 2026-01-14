'use server'

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

const MOCK_MEMBERS = [
    { id: '1', full_name: 'John Doe', email: 'john@example.com', role: 'member', belt_rank: 'White Belt', subscription: { status: 'active', plan: 'Champion' } },
    { id: '2', full_name: 'Jane Smith', email: 'jane@example.com', role: 'coach', belt_rank: 'Black Belt', subscription: null },
    { id: '3', full_name: 'Mike Tyson', email: 'mike@example.com', role: 'member', belt_rank: 'Blue Belt', subscription: { status: 'past_due', plan: 'Contender' } },
];

export async function getMembersAdmin() {
    const supabase = await createClient();

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return MOCK_MEMBERS;
    }

    // Join profiles(id, full_name, role, belt_rank, email)
    // Note: email is in profiles based on schema
    // Join with subscriptions to see status

    // Supabase join syntax:
    const { data, error } = await supabase
        .from('profiles')
        .select(`
            *,
            subscriptions(status, plan_id)
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.warn("Supabase Fetch Failed, falling back to mock:", error.message);
        return MOCK_MEMBERS;
    }

    // Map data to flatter structure if needed, or handle in component
    return data || [];
}

export async function updateBeltRank(userId: string, newRank: string) {
    const supabase = await createClient();

    // Auth Check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user && process.env.NEXT_PUBLIC_SUPABASE_URL) return { error: "Unauthorized" };

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log(`Mock Update Rank: ${userId} -> ${newRank}`);
        revalidatePath('/dashboard/admin/members');
        return { success: true };
    }

    const { error } = await supabase
        .from('profiles')
        .update({ belt_rank: newRank })
        .eq('id', userId);

    if (error) return { error: error.message };

    revalidatePath('/dashboard/admin/members');
    return { success: true };
}
