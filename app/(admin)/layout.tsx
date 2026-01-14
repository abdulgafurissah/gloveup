import { DashboardSidebar } from "@/components/features/dashboard/DashboardSidebar";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Admin Portal",
    robots: {
        index: false,
        follow: false,
    },
};

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Basic role check (In real app, check profile.role === 'admin')
    if (!user && process.env.NEXT_PUBLIC_SUPABASE_URL) {
        // Allow bypass if mocked
        // redirect("/login"); 
    }

    // For now, we reuse the dashboard layout structure, but maybe different sidebar items
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <aside className="hidden h-full md:flex border-r border-border bg-sidebar">
                {/* Placeholder for Admin Sidebar */}
                <div className="p-4 w-64">
                    <div className="font-heading font-black uppercase text-xl mb-8 text-primary">Admin Control</div>
                    <nav className="space-y-2">
                        <Link href="/admin">
                            <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer font-bold transition-colors">Overview</div>
                        </Link>
                        <Link href="/admin/members">
                            <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Members</div>
                        </Link>
                        <Link href="/admin/plans">
                            <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Plans</div>
                        </Link>
                        <Link href="/admin/classes">
                            <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Classes</div>
                        </Link>
                        <Link href="/admin/products">
                            <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Inventory</div>
                        </Link>
                        <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground transition-colors">Orders</div>
                    </nav>
                </div>
            </aside>
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="md:hidden pb-4">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon">
                                <Menu className="w-5 h-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-64 p-0">
                            <div className="p-4 h-full bg-sidebar border-r border-border">
                                <div className="font-heading font-black uppercase text-xl mb-8 text-primary">Admin Control</div>
                                <nav className="space-y-2">
                                    <Link href="/admin">
                                        <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer font-bold transition-colors">Overview</div>
                                    </Link>
                                    <Link href="/admin/members">
                                        <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Members</div>
                                    </Link>
                                    <Link href="/admin/plans">
                                        <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Plans</div>
                                    </Link>
                                    <Link href="/admin/classes">
                                        <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Classes</div>
                                    </Link>
                                    <Link href="/admin/products">
                                        <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground font-bold transition-colors">Inventory</div>
                                    </Link>
                                    <div className="px-4 py-2 hover:bg-sidebar-accent/50 rounded cursor-pointer text-muted-foreground transition-colors">Orders</div>
                                </nav>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
                {children}
            </main>
        </div>
    );
}
