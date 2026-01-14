"use server";

import { createClient } from "@/lib/supabase/server";
import { createClient as createServiceClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

// Helper for Service Role (Bypasses RLS)
const getServiceSupabase = () => {
    return createServiceClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )
}

async function checkAdmin() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;

    // Check role
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    return profile?.role === 'admin';
}

export async function createPlan(formData: FormData) {
    if (!await checkAdmin()) {
        return { error: "Unauthorized" };
    }

    const supabaseAdmin = getServiceSupabase();

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);
    const interval = formData.get("interval") as string;
    const stripe_price_id = formData.get("stripe_price_id") as string;

    const { error } = await supabaseAdmin.from("membership_plans").insert({
        name,
        description,
        price,
        interval,
        stripe_price_id: stripe_price_id || null,
        active: true,
    });

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/dashboard/admin/plans");
    revalidatePath("/membership");
    return { success: true };
}

export async function updatePlan(id: string, formData: FormData) {
    if (!await checkAdmin()) {
        return { error: "Unauthorized" };
    }

    const supabaseAdmin = getServiceSupabase();

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);
    const interval = formData.get("interval") as string;
    const stripe_price_id = formData.get("stripe_price_id") as string;
    const active = formData.get("active") === "true";

    const { error } = await supabaseAdmin.from("membership_plans").update({
        name,
        description,
        price,
        interval,
        stripe_price_id: stripe_price_id || null,
        active
    }).eq("id", id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/dashboard/admin/plans");
    revalidatePath("/membership");
    return { success: true };
}

export async function deletePlan(id: string) {
    if (!await checkAdmin()) {
        return { error: "Unauthorized" };
    }

    const supabaseAdmin = getServiceSupabase();

    const { error } = await supabaseAdmin.from("membership_plans").delete().eq("id", id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/dashboard/admin/plans");
    revalidatePath("/membership");
    return { success: true };
}
