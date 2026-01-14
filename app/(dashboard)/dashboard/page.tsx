import { createClient } from "@/lib/supabase/server";
import { AdminOverview } from "@/components/features/dashboard/AdminOverview";
import { getAdminStats } from "@/app/actions/admin-dashboard";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Calendar, Trophy, Zap } from "lucide-react";

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Fetch user profile
    let profile = null;
    if (user) {
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        profile = data;
    }

    const isAdmin = profile?.role === 'admin';

    // Redirect Admin to Admin Dashboard
    if (isAdmin) {
        redirect("/dashboard/admin");
    }

    // --- MEMBER VIEW ---

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-heading font-black italic uppercase text-foreground">
                    Welcome Back, <span className="text-primary">{profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || "Fighter"}</span>
                </h1>
                <p className="text-muted-foreground">Ready to crush your goals today?</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Classes Attended</CardTitle>
                        <Activity className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">12</div>
                        <p className="text-xs text-muted-foreground">+2 from last week</p>
                    </CardContent>
                </Card>
                {/* More Member Cards... */}
                <Card className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Next Class</CardTitle>
                        <Calendar className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">Muay Thai</div>
                        <p className="text-xs text-muted-foreground">Today at 6:00 PM</p>
                    </CardContent>
                </Card>
                <Card className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Current Level</CardTitle>
                        <Trophy className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">{profile?.belt_rank || "White Belt"}</div>
                        <p className="text-xs text-muted-foreground">2 stripes pending</p>
                    </CardContent>
                </Card>
                <Card className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Membership</CardTitle>
                        <Zap className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">Active</div>
                        <p className="text-xs text-muted-foreground">Renews in 15 days</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity / Schedule - Placeholders */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-muted/10 border-border/50">
                    <CardHeader>
                        <CardTitle className="font-heading font-bold uppercase">Upcoming Schedule</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {/* Mock Items */}
                            <div className="flex items-center justify-between border-b border-border/50 pb-4">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-primary/10 rounded-md text-primary font-bold w-14 text-center">
                                        18:00
                                    </div>
                                    <div>
                                        <p className="font-bold">Muay Thai Fundamentals</p>
                                        <p className="text-sm text-muted-foreground">Coach: Kru Sam</p>
                                    </div>
                                </div>
                                <div className="text-sm font-bold text-primary">Today</div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3 bg-muted/10 border-border/50">
                    <CardHeader>
                        <CardTitle className="font-heading font-bold uppercase">Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                            Chart Placeholder
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
