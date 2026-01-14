import { getProfile } from "@/app/actions/profile";
import { AdminSettingsForm } from "@/components/features/admin/AdminSettingsForm";
import { createClient } from "@/lib/supabase/server";

export default async function AdminSettingsPage() {
    // We want to ensure we have the latest auth email as well, just in case
    const supabase = await createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();

    let profile = await getProfile();

    // Merge auth email if profile doesn't have it or we want to be sure
    if (authUser && profile) {
        profile = {
            ...profile,
            email: authUser.email
        };
    }

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-1">System Settings</h1>
                <p className="text-slate-500">Manage your admin profile and credentials.</p>
            </div>

            <AdminSettingsForm user={profile} />
        </div>
    );
}
