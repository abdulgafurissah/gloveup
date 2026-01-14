"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Calendar,
    ShoppingBag,
    User,
    LogOut,
    Dumbbell,
    Shield
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Schedule", href: "/dashboard/schedule", icon: Calendar },
    { name: "Shop Gear", href: "/shop", icon: ShoppingBag },
    { name: "Settings", href: "/dashboard/settings", icon: User },
];

export function DashboardSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();
    const [profile, setProfile] = useState<any>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
                setProfile(data);
            }
        }
        fetchProfile();
    }, []);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push("/login");
    };

    const isAdmin = profile?.role === 'admin';

    return (
        <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border w-64 p-4">
            {/* Header */}
            <div className="flex items-center gap-3 px-2 mb-10">
                <div className="w-10 h-10 bg-primary skew-x-[-10deg] flex items-center justify-center shadow-lg shadow-primary/20">
                    <span className="text-white font-heading font-black text-xl italic skew-x-[10deg]">GU</span>
                </div>
                <div className="flex flex-col">
                    <span className="font-heading font-black italic uppercase text-lg tracking-tight leading-none">
                        Glove<span className="text-primary">Up</span>
                    </span>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
                        Member
                    </span>
                </div>
            </div>

            {/* Profile Snippet */}
            {profile && (
                <div className="mb-8 px-2 flex items-center gap-3">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                        <AvatarImage src={profile.avatar_url} />
                        <AvatarFallback className="font-bold">{profile.full_name?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col overflow-hidden">
                        <span className="font-bold text-sm truncate">{profile.full_name}</span>
                        <span className="text-xs text-muted-foreground truncate capitalize">{profile.belt_rank || "White Belt"}</span>
                    </div>
                </div>
            )}

            {/* Nav */}
            <nav className="flex-1 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant="ghost"
                                className={cn(
                                    "w-full justify-start gap-3 h-12 font-bold uppercase transition-all tracking-wide",
                                    isActive
                                        ? "bg-sidebar-accent text-primary border-r-4 border-primary"
                                        : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                                )}
                            >
                                <item.icon className={cn("w-5 h-5", isActive && "stroke-[2.5px]")} />
                                {item.name}
                            </Button>
                        </Link>
                    );
                })}
            </nav>

            {/* Admin Toggle (If Admin) */}
            {isAdmin && (
                <div className="mt-auto px-2 pb-4">
                    <Link href="/dashboard/admin">
                        <Button variant="outline" className="w-full justify-start gap-2 mb-2 font-bold uppercase text-xs border-dashed border-primary/50 text-primary hover:bg-primary/10">
                            <Shield className="w-4 h-4" />
                            Switch to Admin
                        </Button>
                    </Link>
                </div>
            )}

            {/* Logout */}
            <div className="pt-4 border-t border-border">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    onClick={handleSignOut}
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </Button>
            </div>
        </div>
    );
}
