import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminSectionLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    // Check Profile Role
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single();

    if (!profile || profile.role !== 'admin') {
        // Redirect unauthorized users to main dashboard
        redirect("/dashboard");
    }

    return (
        <div className="h-full flex flex-col">
            {/* Optional: Add an Admin Header or similar if distinct from Dashboard */}
            {children}
        </div>
    );
}
