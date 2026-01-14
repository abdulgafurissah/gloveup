import { UnifiedSidebar } from "@/components/features/dashboard/UnifiedSidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <aside className="hidden h-full md:flex">
                <UnifiedSidebar />
            </aside>
            <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/20">
                {children}
            </main>
        </div>
    );
}
