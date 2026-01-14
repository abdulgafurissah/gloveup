"use client";

import { usePathname } from "next/navigation";
import { DashboardSidebar } from "./DashboardSidebar";
import { AdminSidebar } from "./AdminSidebar";

export function UnifiedSidebar() {
    const pathname = usePathname();
    const isAdminRoute = pathname?.startsWith("/dashboard/admin");

    if (isAdminRoute) {
        return <AdminSidebar />;
    }

    return <DashboardSidebar />;
}
