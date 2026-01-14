import { getProfile } from "@/app/actions/profile"; // assuming this gets the profile with role
import { getMyBookings } from "@/app/actions/schedule";
import { getAdminClasses } from "@/app/actions/admin-schedule";
import { AdminScheduleManager } from "@/components/features/dashboard/AdminScheduleManager";
import { MemberScheduleView } from "@/components/features/dashboard/MemberScheduleView";

export default async function MySchedulePage() {
    const profile = await getProfile();
    const isAdmin = profile?.role === 'admin';

    // Fetch Data based on role
    // We can do this in parallel but we only need one set really
    const bookings = !isAdmin ? await getMyBookings() : [];
    const classes = isAdmin ? await getAdminClasses() : [];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-heading font-black italic uppercase">
                    {isAdmin ? "Manage" : "My"} <span className="text-primary">Schedule</span>
                </h1>
                <p className="text-muted-foreground">{isAdmin ? "Plan and Organize Classes" : "Manage your upcoming sessions."}</p>
            </div>

            {isAdmin ? (
                <AdminScheduleManager classes={classes || []} />
            ) : (
                <MemberScheduleView bookings={bookings || []} />
            )}
        </div>
    );
}
