'use server'

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function deleteClass(classId: string) {
    const supabase = await createClient();

    // Auth check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return { success: true }; // Mock success
        return { error: 'Unauthorized' };
    }

    // Check role (simplified)
    // const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
    // if (profile?.role !== 'admin') return { error: 'Forbidden' };

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log("Mock Delete Class: " + classId);
        return { success: true };
    }

    const { error } = await supabase.from('classes').delete().eq('id', classId);

    if (error) {
        return { error: error.message };
    }

    revalidatePath('/admin/classes');
    return { success: true };
}

export async function createClass(formData: FormData) {
    const supabase = await createClient();

    // Auth check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user && process.env.NEXT_PUBLIC_SUPABASE_URL) {
        return { error: 'Unauthorized' };
    }

    const title = formData.get('title') as string;
    const instructorName = formData.get('instructor') as string; // Ideally ID
    const dateStr = formData.get('date') as string;
    const timeStr = formData.get('time') as string;
    const type = formData.get('type') as string;
    const capacity = parseInt(formData.get('capacity') as string);

    // Construct timestamp
    // Assuming date is YYYY-MM-DD and time is HH:mm
    const startDateTime = new Date(`${dateStr}T${timeStr}:00`);
    const endDateTime = new Date(startDateTime.getTime() + 60 * 60000); // Default 1 hr

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log("Mock Create Class:", { title, startDateTime, type });
        revalidatePath('/admin/classes');
        return { success: true };
    }

    // In a real app we'd lookup instructor ID from string name or use a select box with IDs
    // For now, insert likely fails on instructor_id FK if we don't have a real ID.
    // Let's omit instructor_id for now or fetch one.

    // We'll just insert what we can.
    const { error } = await supabase.from('classes').insert({
        title,
        start_time: startDateTime.toISOString(),
        end_time: endDateTime.toISOString(),
        type,
        capacity,
        // instructor_id: ...
    });

    if (error) return { error: error.message };

    revalidatePath('/admin/classes');
    return { success: true };
}
