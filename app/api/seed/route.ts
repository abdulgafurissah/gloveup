import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
    const supabase = await createClient();

    // 1. Create Instructor Profiles (if not exist)
    // Note: specific IDs would usually be linked to real users, but we'll mock them linked to random UUIDs for display
    // In a real app, these would be created via Auth Sign Up

    const instructors = [
        {
            id: 'd0c43105-063a-4467-8526-0e9729837965', // Mock UUID
            full_name: 'Kru Sam',
            role: 'coach',
            bio: 'Former Stadium Champion in Bangkok. 15 years teaching experience.',
            email: 'sam@gloveup.com'
        },
        {
            id: 'e1d54206-174b-5578-9637-1f0830948076',
            full_name: 'Coach Mike',
            role: 'coach',
            bio: 'Golden Gloves winner and professional boxing coach.',
            email: 'mike@gloveup.com'
        }
    ];

    // We can't easily insert into profiles if it references auth.users which we don't control from here without admin service key.
    // However, for the sake of the demo, let's assume valid UUIDs or just insert into classes with raw data if we relax FKs, 
    // OR we just use the mocked data in the component for now if we can't seed Auth users.

    // Actually, standard Supabase pattern: Profiles trigger from Auth. 
    // I will skip creating profiles and just insert Classes with *random* instructor IDs for now, 
    // or I'll assume the user will create them.
    // Better approach for a demo: Just insert classes.

    // Clear existing (optional)
    // await supabase.from('classes').delete().neq('id', '00000000-0000-0000-0000-000000000000');

    const today = new Date();
    const classes = [];

    // Generate for next 7 days
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        // Morning Muay Thai (7 AM)
        const start1 = new Date(date); start1.setHours(7, 0, 0, 0);
        const end1 = new Date(date); end1.setHours(8, 0, 0, 0);

        // Noon Boxing (12 PM)
        const start2 = new Date(date); start2.setHours(12, 0, 0, 0);
        const end2 = new Date(date); end2.setHours(13, 0, 0, 0);

        // Evening BJJ (6 PM)
        const start3 = new Date(date); start3.setHours(18, 0, 0, 0);
        const end3 = new Date(date); end3.setHours(19, 30, 0, 0);

        classes.push(
            {
                title: 'Morning Muay Thai',
                description: 'Wake up and train.',
                start_time: start1.toISOString(),
                end_time: end1.toISOString(),
                capacity: 20,
                type: 'muay_thai',
                // instructor_id: ... left null or need a valid one
            },
            {
                title: 'Boxing Fundamentals',
                description: 'Learn the sweet science.',
                start_time: start2.toISOString(),
                end_time: end2.toISOString(),
                capacity: 20,
                type: 'boxing',
            },
            {
                title: 'Advanced BJJ',
                description: 'Gi required.',
                start_time: start3.toISOString(),
                end_time: end3.toISOString(),
                capacity: 20,
                type: 'bjj',
            }
        );
    }

    const { error } = await supabase.from('classes').insert(classes);

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Seeded classes successfully' });
}
