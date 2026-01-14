import { createClient } from "@/lib/supabase/server";
import { startOfDay, endOfDay, addDays, format } from "date-fns";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2 } from "lucide-react";
import Image from "next/image";

// import { AdminClassList } from "@/components/features/admin/AdminClassList";
import { AddClassDialog } from "@/components/features/admin/AddClassDialog";
import { DeleteClassButton } from "@/components/features/admin/DeleteClassButton";

export default async function AdminClassesPage() {
    // Check Admin (simplified)
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // In real app:
    // if (!user || user.role !== 'admin') redirect('/login');

    // Fetch classes for next 30 days or so, or pagination
    // For now, let's just fetch "All Future Classes"
    const today = new Date().toISOString();

    // Mock Data if no DB
    let classes = [];
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        classes = [
            { id: '1', title: 'Morning Muay Thai', start_time: new Date().toISOString(), type: 'muay_thai', capacity: 20, enrolled: 5, instructor: { full_name: 'Kru Sam' } },
            { id: '2', title: 'Boxing 101', start_time: new Date().toISOString(), type: 'boxing', capacity: 20, enrolled: 15, instructor: { full_name: 'Coach Mike' } },
        ]
    } else {
        const { data } = await supabase
            .from('classes')
            .select(`
                *,
                instructor:profiles(full_name),
                bookings:bookings(count)
            `)
            .gte('start_time', today)
            .order('start_time', { ascending: true })
            .limit(50);

        classes = data || [];
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-black italic uppercase">Manage <span className="text-primary">Classes</span></h1>
                    <p className="text-muted-foreground">Schedule upcoming sessions.</p>
                </div>
                <AddClassDialog />
            </div>

            <div className="border border-border rounded-lg overflow-hidden bg-card/50">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-muted/50">
                            <TableHead className="font-bold uppercase">Date & Time</TableHead>
                            <TableHead className="font-bold uppercase">Class</TableHead>
                            <TableHead className="font-bold uppercase">Instructor</TableHead>
                            <TableHead className="text-center font-bold uppercase">Capacity</TableHead>
                            <TableHead className="text-right font-bold uppercase">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {classes.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    No classes scheduled.
                                </TableCell>
                            </TableRow>
                        ) : (
                            classes.map((cls: any) => (
                                <TableRow key={cls.id} className="hover:bg-muted/50">
                                    <TableCell className="font-medium font-mono text-xs">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-foreground text-sm">{format(new Date(cls.start_time), 'MMM d, yyyy')}</span>
                                            <span className="text-muted-foreground">{format(new Date(cls.start_time), 'h:mm a')}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="font-bold uppercase">{cls.title}</span>
                                            <span className="text-xs text-muted-foreground capitalize">{cls.type?.replace('_', ' ')}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {/* <div className="w-6 h-6 rounded-full bg-muted overflow-hidden relative">
                                                <Image src={cls.instructor?.avatar_url || '/placeholder-user.jpg'} alt="av" fill className="object-cover" /> 
                                            </div> */}
                                            <span className="text-sm">{cls.instructor?.full_name || "Unassigned"}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span className={cls.bookings?.[0]?.count >= cls.capacity ? "text-destructive font-bold" : ""}>
                                            {cls.bookings?.[0]?.count || 0} / {cls.capacity}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DeleteClassButton classId={cls.id} />
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
