import 'server-only';
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { cache } from "react";

export const requireAdmin = cache(async () => {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    // Strict Database Check
    // We do NOT rely on metadata here as it could be stale.
    // We query the profiles table directly.
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    if (!profile || profile.role !== 'admin') {
        console.warn(`Unauthorized Access Attempt: User ${user.id} tried to access admin area.`);
        redirect("/dashboard"); // Kick to member dashboard
    }

    return { user, supabase };
});
