"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    Users,
    CreditCard,
    Package,
    Calendar,
    Settings,
    LogOut,
    Shield,
    Dumbbell,
    ClipboardList,
    TrendingUp,
    ArrowLeft
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const adminGroups = [
    {
        label: "Management",
        items: [
            { name: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
            { name: "Members", href: "/dashboard/admin/members", icon: Users },
            { name: "Coaches", href: "/dashboard/admin/coaches", icon: Dumbbell },
        ]
    },
    {
        label: "Operations",
        items: [
            { name: "Schedule", href: "/dashboard/admin/classes", icon: Calendar },
            { name: "Inventory", href: "/dashboard/admin/products", icon: Package },
        ]
    },
    {
        label: "Finance",
        items: [
            { name: "Plans", href: "/dashboard/admin/plans", icon: ClipboardList },
        ]
    },
    {
        label: "System",
        items: [
            { name: "Settings", href: "/dashboard/admin/settings", icon: Settings },
        ]
    }
];

export function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push("/login");
    };

    return (
        <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800 w-64 text-slate-300">
            {/* Admin Brand */}
            <div className="p-6 border-b border-slate-800 mb-2">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-red-600 flex items-center justify-center text-white font-black italic">
                        A
                    </div>
                    <div>
                        <h2 className="font-bold text-white uppercase tracking-wider text-sm">Admin Panel</h2>
                        <p className="text-[10px] text-slate-500 font-mono">v2.0.0</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 scrollbar-none">
                {adminGroups.map((group, i) => (
                    <div key={i}>
                        <h3 className="px-3 text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2">{group.label}</h3>
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link key={item.href} href={item.href}>
                                        <Button
                                            variant="ghost"
                                            className={cn(
                                                "w-full justify-start gap-3 h-9 font-medium transition-all",
                                                isActive
                                                    ? "bg-slate-800 text-white shadow-sm"
                                                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                                            )}
                                        >
                                            <item.icon className="w-4 h-4" />
                                            {item.name}
                                        </Button>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/50 space-y-2">
                <Link href="/">
                    <Button variant="outline" className="w-full justify-start gap-2 border-slate-700 bg-transparent text-slate-400 hover:text-white hover:bg-slate-800 text-xs">
                        <ArrowLeft className="w-3 h-3" />
                        Back to Member View
                    </Button>
                </Link>
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-2 text-red-500 hover:text-red-400 hover:bg-red-950/20 text-xs"
                    onClick={handleSignOut}
                >
                    <LogOut className="w-3 h-3" />
                    Sign Out
                </Button>
            </div>
        </div>
    );
}
