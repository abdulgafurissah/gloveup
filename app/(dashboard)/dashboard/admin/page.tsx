import { Card, CardContent, CardHeader, CardTitle as CardTitleUI } from "@/components/ui/card";
import { Users, DollarSign, Activity, CalendarDays, TrendingUp } from "lucide-react";

function KPICard({ title, value, subtext, icon: Icon, trend }: any) {
    return (
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitleUI className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    {title}
                </CardTitleUI>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-black">{value}</div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    {trend && <TrendingUp className="w-3 h-3 text-green-500" />}
                    {subtext}
                </p>
            </CardContent>
        </Card>
    );
}

export default function AdminDashboard() {
    return (
        <div className="p-8 space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-1">Dashboard</h1>
                <p className="text-slate-500">Welcome back, Admin. Here is what's happening today.</p>
            </div>

            {/* KPI Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <KPICard
                    title="Total Revenue"
                    value="$45,231.89"
                    subtext="+20.1% from last month"
                    icon={DollarSign}
                    trend
                />
                <KPICard
                    title="Active Members"
                    value="+2350"
                    subtext="+180 new this month"
                    icon={Users}
                    trend
                />
                <KPICard
                    title="Classes Today"
                    value="12"
                    subtext="4 fully booked"
                    icon={CalendarDays}
                />
                <KPICard
                    title="Gym Capacity"
                    value="85%"
                    subtext="Peak hours (6pm-8pm)"
                    icon={Activity}
                />
            </div>

            {/* Recent Activity / Charts Placeholder */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                    <CardHeader>
                        <CardTitleUI>Overview</CardTitleUI>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[200px] flex items-center justify-center text-muted-foreground border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-lg">
                            Chart Placeholder (Revenue)
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                    <CardHeader>
                        <CardTitleUI>Recent Sales</CardTitleUI>
                        <div className="text-sm text-muted-foreground">You made 265 sales this month.</div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="flex items-center">
                                    <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-xs">
                                        JD
                                    </div>
                                    <div className="ml-4 space-y-1">
                                        <p className="text-sm font-medium leading-none">John Doe</p>
                                        <p className="text-xs text-muted-foreground">john.doe@example.com</p>
                                    </div>
                                    <div className="ml-auto font-medium text-sm">+$199.00</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
