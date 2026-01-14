import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import path from "path";

// Load env
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    console.error("Missing Environment Variables");
    process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY);

async function seedMember() {
    console.log("Checking for Test Member user...");

    const email = "member@example.com";
    const password = "memberPassword123!";

    // 1. Check if user exists in Auth
    const { data: { users } } = await supabase.auth.admin.listUsers();
    const existingUser = users.find(u => u.email === email);

    let userId: string;

    if (existingUser) {
        console.log("✅ Member user already exists:", email);
        userId = existingUser.id;

        // Update password to be sure
        await supabase.auth.admin.updateUserById(userId, {
            password: password,
            email_confirm: true
        });
        console.log("   Password verified.");
    } else {
        console.log(`Creating new Member user: ${email} ...`);
        const { data: authData, error: authError } = await supabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            user_metadata: { full_name: "Test Fighter" }
        });

        if (authError || !authData.user) {
            console.error("Error creating user:", authError?.message);
            return;
        }
        userId = authData.user.id;
    }

    // 2. Upsert Profile
    console.log("Updating Member Profile...");
    const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
            id: userId,
            email: email,
            full_name: "Test Fighter",
            role: "member",
            avatar_url: "https://i.pravatar.cc/150?u=member",
            belt_rank: "White Belt"
        });

    if (profileError) {
        console.error("Error updating profile:", profileError.message);
    } else {
        console.log("\n🎉 Test Member Ready!");
        console.log("-------------------------------------");
        console.log(`Email:    ${email}`);
        console.log(`Password: ${password}`);
        console.log("-------------------------------------");
    }
}

seedMember();
