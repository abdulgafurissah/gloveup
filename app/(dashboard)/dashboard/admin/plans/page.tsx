import { createClient } from "@/lib/supabase/server";
import { AddPlanDialog } from "@/components/features/admin/AddPlanDialog";
import { PlansTable } from "@/components/features/admin/PlansTable";

export default async function AdminPlansPage() {
    const supabase = await createClient();
    const { data: plans } = await supabase
        .from("membership_plans")
        .select("*")
        .order("price", { ascending: true });

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-black italic uppercase">Membership <span className="text-primary">Plans</span></h1>
                    <p className="text-muted-foreground">Manage your gym's membership options.</p>
                </div>
                <AddPlanDialog />
            </div>

            <PlansTable plans={plans || []} />
        </div>
    );
}
