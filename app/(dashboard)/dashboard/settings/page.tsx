import { getProfile } from "@/app/actions/profile";
import { SettingsForm } from "@/components/features/dashboard/SettingsForm";

export default async function SettingsPage() {
    const user = await getProfile();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-heading font-black italic uppercase">Account <span className="text-primary">Settings</span></h1>
                <p className="text-muted-foreground">Manage your profile and preferences.</p>
            </div>
            <SettingsForm user={user} />
        </div>
    );
}
