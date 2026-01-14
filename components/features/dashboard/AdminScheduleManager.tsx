"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Plus, Trash2, Users, Edit, MoreVertical, CheckCircle, XCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { createClass, deleteClass, getClassBookings, updateBookingStatus } from "@/app/actions/admin-schedule";
import { Loader2 } from "lucide-react";

export function AdminScheduleManager({ classes }: { classes: any[] }) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [selectedClass, setSelectedClass] = useState<any>(null); // For managing bookings
    const [viewingBookings, setViewingBookings] = useState<any[] | null>(null);
    const [loadingBookings, setLoadingBookings] = useState(false);

    const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const res = await createClass(formData);
        if (res.error) toast.error(res.error);
        else {
            toast.success("Class created");
            setIsCreateOpen(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this class?")) return;
        const res = await deleteClass(id);
        if (res.error) toast.error(res.error);
        else toast.success("Class deleted");
    };

    const handleViewBookings = async (classItem: any) => {
        setSelectedClass(classItem);
        setLoadingBookings(true);
        const res = await getClassBookings(classItem.id);
        if (res.error) toast.error(res.error);
        else setViewingBookings(res.data || null);
        setLoadingBookings(false);
    };

    const handleStatusUpdate = async (bookingId: string, status: any) => {
        const res = await updateBookingStatus(bookingId, status);
        if (res.error) toast.error(res.error);
        else {
            toast.success("Status updated");
            // Refresh local state ideally, or just re-fetch
            handleViewBookings(selectedClass);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold uppercase">Manage Schedule</h2>
                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 font-bold uppercase"><Plus className="w-4 h-4" /> Add Class</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader><DialogTitle>Create New Class</DialogTitle></DialogHeader>
                        <form onSubmit={handleCreate} className="space-y-4 py-4">
                            <div className="grid gap-2">
                                <Label>Title</Label>
                                <Input name="title" required placeholder="e.g. Morning Muay Thai" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Type</Label>
                                    <Select name="type" required>
                                        <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="muay_thai">Muay Thai</SelectItem>
                                            <SelectItem value="boxing">Boxing</SelectItem>
                                            <SelectItem value="bjj">BJJ</SelectItem>
                                            <SelectItem value="conditioning">Conditioning</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Capacity</Label>
                                    <Input name="capacity" type="number" defaultValue="20" required />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Start Time</Label>
                                    <Input name="start_time" type="datetime-local" required />
                                </div>
                                <div className="grid gap-2">
                                    <Label>End Time</Label>
                                    <Input name="end_time" type="datetime-local" required />
                                </div>
                            </div>
                            <Button type="submit" className="w-full font-bold uppercase">Create Class</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4">
                {classes.map((c) => (
                    <Card key={c.id} className="bg-card/50">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-lg">{c.title}</h3>
                                <div className="text-sm text-muted-foreground flex gap-4">
                                    <span>{format(new Date(c.start_time), "PPP p")}</span>
                                    <span>•</span>
                                    <span className="capitalize">{c.type?.replace("_", " ")}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button size="sm" variant="outline" onClick={() => handleViewBookings(c)}>
                                    <Users className="w-4 h-4 mr-2" /> Bookings
                                </Button>
                                <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(c.id)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Bookings Management Dialog */}
            <Dialog open={!!selectedClass} onOpenChange={(o) => !o && setSelectedClass(null)}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Manage Bookings: <span className="text-primary">{selectedClass?.title}</span></DialogTitle>
                    </DialogHeader>

                    {loadingBookings ? (
                        <div className="py-10 flex justify-center"><Loader2 className="animate-spin" /></div>
                    ) : (
                        <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                            {viewingBookings?.length === 0 ? (
                                <p className="text-center text-muted-foreground py-4">No bookings yet.</p>
                            ) : (
                                viewingBookings?.map((booking) => (
                                    <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg bg-background">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                                {booking.user?.full_name?.[0] || "U"}
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm">{booking.user?.full_name || "Unknown User"}</p>
                                                <p className="text-xs text-muted-foreground">{booking.user?.email}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant={booking.status === 'confirmed' ? 'default' : booking.status === 'waitlist' ? 'secondary' : 'destructive'} className="uppercase text-xs mr-2">
                                                {booking.status}
                                            </Badge>

                                            {/* Actions */}
                                            {booking.status !== 'confirmed' && (
                                                <Button size="icon" variant="ghost" className="h-8 w-8 text-green-500 hover:bg-green-500/10" onClick={() => handleStatusUpdate(booking.id, 'confirmed')} title="Confirm">
                                                    <CheckCircle className="w-4 h-4" />
                                                </Button>
                                            )}
                                            {booking.status !== 'waitlist' && (
                                                <Button size="icon" variant="ghost" className="h-8 w-8 text-orange-500 hover:bg-orange-500/10" onClick={() => handleStatusUpdate(booking.id, 'waitlist')} title="Waitlist">
                                                    <Clock className="w-4 h-4" />
                                                </Button>
                                            )}
                                            {booking.status !== 'canceled' && (
                                                <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500 hover:bg-red-500/10" onClick={() => handleStatusUpdate(booking.id, 'canceled')} title="Cancel">
                                                    <XCircle className="w-4 h-4" />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
