import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config({ path: '.env.local' });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    console.error("Missing Environment Variables. Ensure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.");
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

async function seedAdmin() {
    console.log("Checking for existing Admin user...");

    // 1. Check if admin exists in profiles
    const { data: profiles } = await supabase
        .from('profiles')
        .select('*')
        .eq('email', 'admin@example.com') // Look for specific email
        .single();

    if (profiles) {
        console.log("Admin profile found. Updating password to ensure access...");
        const { error } = await supabase.auth.admin.updateUserById(
            profiles.id,
            { password: 'adminPassword123!', email_confirm: true }
        );
        if (error) console.error("Failed to reset password:", error.message);
        else console.log("✅ Password reset to: adminPassword123!");
        return;
    }

    const email = "admin@example.com";
    const password = "adminPassword123!";

    console.log(`Creating new Admin user: ${email} ...`);

    // 2. Create User in Auth
    // Use admin.createUser to bypass confirmation if needed, but standard link is fine.
    // However, with service_role we can auto-confirm.
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: "Admin User", role: "admin" } // Metadata isn't the same as profiles table
    });

    if (authError) {
        console.error("Error creating user:", authError.message);
        return;
    }

    const userId = authData.user.id;

    // 3. Create/Update Profile with Admin Role
    // The Trigger usually handles profile creation on insert, but we need to ensure role is 'admin'.
    // We update it explicitly.
    // Trigger is "on auth.users insert -> insert into public.profiles"
    // So we wait a moment or just upsert.

    // Upsert directly to be safe
    const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
            id: userId,
            email: email,
            full_name: "System Admin",
            role: "admin",
            avatar_url: "https://i.pravatar.cc/150?u=admin",
            belt_rank: "Black Belt"
        });

    if (profileError) {
        console.error("Error updating profile role:", profileError.message);
    } else {
        console.log("\n🎉 Admin User Created Successfully!");
        console.log("-------------------------------------");
        console.log(`Email:    ${email}`);
        console.log(`Password: ${password}`);
        console.log("-------------------------------------");
        console.log("Please login and change your password immediately in Dashboard > Settings.");
    }
}

seedAdmin();
