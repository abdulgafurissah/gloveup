"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Calendar, Clock, MapPin, User, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { updateBookingStatus } from "@/app/actions/admin-schedule";
import { toast } from "sonner";
import Link from "next/link";

export function MemberScheduleView({ bookings }: { bookings: any[] }) {

    const handleCancel = async (id: string) => {
        if (!confirm("Cancel this booking?")) return;
        const res = await updateBookingStatus(id, 'canceled');
        if (res.error) toast.error(res.error);
        else toast.success("Booking canceled");
    };

    if (!bookings || bookings.length === 0) {
        return (
            <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed">
                <p className="text-muted-foreground">You haven't booked any classes yet.</p>
                <Button asChild variant="link">
                    <Link href="/schedule">Browse Schedule</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="grid gap-4">
            {bookings.map((booking) => {
                const classItem = booking.class;
                return (
                    <Card key={booking.id} className="border-border bg-card/50 hover:bg-card/80 transition-colors">
                        <CardContent className="p-0 flex flex-col md:flex-row items-start md:items-center">
                            {/* Date/Time Box */}
                            <div className="bg-muted/30 p-6 flex flex-col items-center justify-center min-w-[120px] h-full border-b md:border-b-0 md:border-r border-border self-stretch">
                                <span className="text-sm font-bold uppercase text-muted-foreground">{format(new Date(classItem.start_time), "MMM d")}</span>
                                <span className="text-xl font-black">{format(new Date(classItem.start_time), "h:mm a")}</span>
                            </div>

                            {/* Details */}
                            <div className="p-6 flex-1 space-y-2">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-heading font-black text-xl uppercase">{classItem.title}</h3>
                                    <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'} className="uppercase">
                                        {booking.status}
                                    </Badge>
                                </div>

                                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1">
                                        <User className="w-4 h-4" />
                                        <span>{classItem.instructor?.full_name || "Staff Coach"}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin className="w-4 h-4" />
                                        <span>Main Mat</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        <span>60 min</span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="p-6 pt-0 md:pt-6">
                                {booking.status !== 'canceled' && (
                                    <Button variant="ghost" onClick={() => handleCancel(booking.id)} className="text-muted-foreground hover:text-destructive gap-2 font-bold uppercase">
                                        <XCircle className="w-4 h-4" /> Cancel
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
