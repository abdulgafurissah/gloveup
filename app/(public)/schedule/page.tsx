import { ScheduleView } from "@/components/features/booking/ScheduleView";
import { getClasses } from "@/app/actions/schedule";

export const revalidate = 0; // Ensure fresh data on every request

export default async function SchedulePage() {
    const initialClasses = await getClasses(new Date());

    return (
        <div className="min-h-screen bg-background pt-24 pb-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-7xl font-heading font-black italic uppercase tracking-tighter mb-4">
                        Class <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">Schedule</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Find your fight. Book your next session below.
                    </p>
                </div>

                <ScheduleView initialClasses={initialClasses} />
            </div>
        </div>
    );
}
