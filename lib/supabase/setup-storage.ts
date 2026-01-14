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

async function setupStorage() {
    console.log("Setting up Storage Bucket 'products'...");

    const { data, error } = await supabase.storage.createBucket('products', {
        public: true,
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
        fileSizeLimit: 5242880 // 5MB
    });

    if (error) {
        if (error.message.includes("already exists")) {
            console.log("✅ Bucket 'products' already exists.");
            // Try to update public
            await supabase.storage.updateBucket('products', { public: true });
        } else {
            console.error("❌ Error creating bucket:", error.message);
        }
    } else {
        console.log("✅ Bucket 'products' created successfully.");
    }
}

setupStorage();
