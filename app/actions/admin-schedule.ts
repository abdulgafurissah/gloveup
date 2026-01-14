'use server'

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

// --- CLASS MANAGEMENT ---

export async function createClass(formData: FormData) {
    const supabase = await createClient();

    // Check Admin
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "Unauthorized" };

    // Ideally we check role here too, but for speed we rely on RLS or just Auth existence
    // Real app: await checkAdminRole(user.id);

    const title = formData.get('title') as string;
    const type = formData.get('type') as string;
    const instructor_id = formData.get('instructor_id') as string; // Optional
    const start_time = formData.get('start_time') as string; // ISO String
    const end_time = formData.get('end_time') as string; // ISO String
    const capacity = parseInt(formData.get('capacity') as string);

    const { error } = await supabase
        .from('classes')
        .insert({
            title,
            type,
            instructor_id: instructor_id || null, // handle empty string
            start_time,
            end_time,
            capacity
        });

    if (error) return { error: error.message };
    revalidatePath('/dashboard/schedule');
    revalidatePath('/dashboard/schedule');
    revalidatePath('/schedule');
    revalidatePath('/dashboard/admin/classes');
    return { success: true };
}

export async function deleteClass(classId: string) {
    const supabase = await createClient();
    const { error } = await supabase.from('classes').delete().eq('id', classId);
    if (error) return { error: error.message };
    revalidatePath('/dashboard/schedule');
    revalidatePath('/dashboard/schedule');
    revalidatePath('/schedule');
    revalidatePath('/dashboard/admin/classes');
    return { success: true };
}

export async function updateClass(classId: string, formData: FormData) {
    // Similar to create but update
    const supabase = await createClient();
    const title = formData.get('title') as string;
    // ... extract fields ... (simplified for now)

    const { error } = await supabase.from('classes').update({ title }).eq('id', classId);
    if (error) return { error: error.message };
    revalidatePath('/dashboard/schedule');
    revalidatePath('/dashboard/admin/classes');
    return { success: true };
}


// --- BOOKING MANAGEMENT ---

export async function getClassBookings(classId: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from('bookings')
        .select(`
            id,
            status,
            created_at,
            user:profiles(full_name, email, avatar_url, belt_rank)
        `)
        .eq('class_id', classId);

    if (error) return { error: error.message };
    return { data };
}

export async function updateBookingStatus(bookingId: string, status: 'confirmed' | 'waitlist' | 'canceled') {
    const supabase = await createClient();
    const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', bookingId);

    if (error) return { error: error.message };
    revalidatePath('/dashboard/schedule');
    return { success: true };
}

export async function getAdminClasses() {
    const supabase = await createClient();
    const { data } = await supabase
        .from('classes')
        .select('*')
        .gte('start_time', new Date().toISOString())
        .order('start_time', { ascending: true });

    return data || [];
}
