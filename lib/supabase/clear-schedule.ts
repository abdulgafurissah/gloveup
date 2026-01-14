import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing Supabase environment variables');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function clearSchedule() {
    console.log('Initializing Schedule Wipe...');

    // 1. Delete Bookings First (to be safe, though Cascade might handle it)
    console.log('Clearing all bookings...');
    // Using a "not equal to logic" to match all valid UUIDs
    const { error: bookingError, count: bookingCount } = await supabase
        .from('bookings')
        .delete({ count: 'exact' })
        .neq('id', '00000000-0000-0000-0000-000000000000');

    if (bookingError) {
        console.error('Error clearing bookings:', bookingError.message);
    } else {
        console.log(`Deleted ${bookingCount} bookings.`);
    }

    // 2. Delete Classes
    console.log('Clearing all classes...');
    const { error: classesError, count: classesCount } = await supabase
        .from('classes')
        .delete({ count: 'exact' })
        .neq('id', '00000000-0000-0000-0000-000000000000');

    if (classesError) {
        console.error('Error clearing classes:', classesError.message);
    } else {
        console.log(`Deleted ${classesCount} classes.`);
        console.log('✅ Schedule cleared successfully.');
    }
}

clearSchedule();
