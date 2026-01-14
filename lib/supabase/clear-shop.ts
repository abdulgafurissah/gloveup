import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing Supabase environment variables');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function clearShop() {
    console.log('Initializing Shop Wipe...');

    // Delete All Products
    console.log('Clearing all procucts...');
    // Using a "not equal to logic" to match all valid UUIDs
    const { error: productsError, count: productsCount } = await supabase
        .from('products')
        .delete({ count: 'exact' })
        .neq('id', '00000000-0000-0000-0000-000000000000');

    if (productsError) {
        console.error('Error clearing products:', productsError.message);
    } else {
        console.log(`Deleted ${productsCount} products.`);
        console.log('✅ Shop cleared successfully.');
    }
}

clearShop();
