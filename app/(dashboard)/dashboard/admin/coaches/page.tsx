import { createClient } from "@/lib/supabase/server";
import { AdminCoachManager } from "@/components/features/dashboard/AdminCoachManager";
import { getCoaches } from "@/app/actions/admin-coaches";
import { redirect } from "next/navigation";

export default async function CoachesManagementPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Secure access
    if (!user) return redirect("/login");
    const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();

    // Allow mock admin in dev if env missing
    const isMockAdmin = !process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (profile?.role !== 'admin' && !isMockAdmin) {
        return redirect("/dashboard");
    }

    const coaches = await getCoaches();

    return (
        <div className="container px-4 py-8">
            <AdminCoachManager coaches={coaches} />
        </div>
    );
}
