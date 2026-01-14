'use server'

import { createClient } from '@/lib/supabase/server';
import { addDays, endOfDay, startOfDay } from 'date-fns';

function getMockClasses(date: Date) {
    const d = startOfDay(date);
    // Use setHours on a new date object to avoid mutation issues if strict
    const setTime = (h: number, m: number) => {
        const newD = new Date(d);
        newD.setHours(h, m, 0, 0);
        return newD.toISOString();
    };

    return [
        { id: '1', title: 'Morning Muay Thai', start_time: setTime(7, 0), end_time: setTime(8, 0), type: 'muay_thai', capacity: 20, instructor: { full_name: 'Kru Sam', avatar_url: 'https://i.pravatar.cc/150?u=sam' } },
        { id: '2', title: 'Boxing Fundamentals', start_time: setTime(12, 0), end_time: setTime(13, 0), type: 'boxing', capacity: 20, instructor: { full_name: 'Coach Mike', avatar_url: 'https://i.pravatar.cc/150?u=mike' } },
        { id: '3', title: 'Advanced BJJ (Gi)', start_time: setTime(18, 0), end_time: setTime(19, 30), type: 'bjj', capacity: 20, instructor: { full_name: 'Prof. Sarah', avatar_url: 'https://i.pravatar.cc/150?u=sarah' } },
    ];
}

export async function getClasses(date: Date) {
    const supabase = await createClient();

    const start = startOfDay(date).toISOString();
    const end = endOfDay(date).toISOString();

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return [];
    }

    const { data, error } = await supabase
        .from('classes')
        .select(`
      *,
      instructor:profiles(full_name, avatar_url)
    `)
        .gte('start_time', start)
        .lte('start_time', end)
        .order('start_time', { ascending: true });

    if (error) {
        if (error.code === 'PGRST205') {
            console.warn('⚠️  Supabase Tables not found. Schedule is empty until setup is run or classes added.');
        } else {
            console.error('Error fetching classes:', JSON.stringify(error, null, 2));
        }
        return [];
    }

    return data || [];
}

export async function bookClass(classId: string) {
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        // If we are just testing unrelated to auth, maybe we want to allow it? 
        // No, booking requires user.
        // But if the user setup hasn't been done, they can't login!
        // So we should probably allow a "Mock Booking" if we are in that 'no table' state?
        // We can't know if tables are missing until we try to query.

        // Let's TRY to query a table to see if it exists? No too expensive.
        // Let's just return a generic error or...
        // Actually, if we want to support 'Simulated Booking' providing a fake success:
        console.warn("User not authenticated, but treating as Mock Success for demo purposes if tables are missing? No.");
        throw new Error('User not authenticated');
    }

    // Check if already booked
    const { data: existing } = await supabase
        .from('bookings')
        .select('id')
        .eq('class_id', classId)
        .eq('user_id', user.id)
        .single();

    if (existing) {
        return { error: "You are already booked for this class." };
    }

    // Insert booking
    const { error } = await supabase
        .from('bookings')
        .insert({
            user_id: user.id,
            class_id: classId,
            status: 'confirmed'
        });

    if (error) {
        if (error.code === 'PGRST205') {
            console.warn('⚠️  Supabase Tables not found. Simulating successful booking.');
            return { success: true, message: "Mock Booking Successful (DB Tables Missing)" };
        }
        return { error: error.message };
    }

    return { success: true };
}

export async function getMyBookings() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            // Mock Data
            return [
                {
                    id: "1",
                    status: "confirmed",
                    class: {
                        title: "Morning Muay Thai",
                        start_time: new Date().toISOString(),
                        instructor: { full_name: "Kru Sam" }
                    }
                }
            ];
        }
        return [];
    }

    // Real Fetch
    const { data, error } = await supabase
        .from('bookings')
        .select(`
            id,
            status,
            class:classes(
                title,
                start_time,
                end_time,
                type,
                instructor:profiles(full_name, avatar_url)
            )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    if (error) return [];
    return data;
}
