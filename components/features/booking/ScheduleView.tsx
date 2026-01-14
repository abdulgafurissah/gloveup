"use client";

import * as React from "react";
import { format, addDays, isSameDay } from "date-fns";
import { Calendar as CalendarIcon, User, MapPin, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { getClasses, bookClass } from "@/app/actions/schedule";

// Types matching DB response joined with profiles
type ClassSession = {
    id: string;
    title: string;
    start_time: string;
    end_time: string;
    type: string; //'boxing' | 'muay_thai' | 'bjj' | 'conditioning';
    capacity: number;
    instructor?: {
        full_name: string | null;
        avatar_url: string | null;
    } | null;
    // We would also need to know enrolled count, but let's assume we can add that later
    // For now, simple mock or extra query needed for capacity check
};

export function ScheduleView({ initialClasses }: { initialClasses?: any[] }) {
    const [date, setDate] = React.useState<Date>(new Date());
    const [classes, setClasses] = React.useState<ClassSession[]>(initialClasses || []);
    const [loading, setLoading] = React.useState(false);

    const [selectedClass, setSelectedClass] = React.useState<ClassSession | null>(null);
    const [isBooking, setIsBooking] = React.useState(false);

    // Fetch when date changes
    React.useEffect(() => {
        // Skip initial load if we have initialClasses and date is Today (simplified check)
        if (initialClasses && isSameDay(date, new Date()) && !loading) return;

        const fetchClasses = async () => {
            setLoading(true);
            try {
                const data = await getClasses(date);
                setClasses(data);
            } catch (error) {
                toast.error("Failed to load schedule");
            } finally {
                setLoading(false);
            }
        };
        fetchClasses();
    }, [date]); // eslint-disable-next-line react-hooks/exhaustive-deps

    const handleBook = async () => {
        if (!selectedClass) return;
        setIsBooking(true);

        try {
            const result = await bookClass(selectedClass.id);
            if (result.error) {
                toast.error(result.error); // "User not authenticated" or "Already booked"
            } else {
                toast.success("Class Booked Successfully!");
                setSelectedClass(null);
            }
        } catch (e) {
            toast.error("Something went wrong. Please login first.");
        } finally {
            setIsBooking(false);
        }
    };

    const getDuration = (start: string, end: string) => {
        return (new Date(end).getTime() - new Date(start).getTime()) / 60000;
    };

    return (
        <div className="w-full max-w-5xl mx-auto space-y-8">
            {/* Date Navigation */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-card/50 backdrop-blur-md p-4 rounded-xl border border-border">
                <div className="flex items-center gap-2">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                    "w-[240px] justify-start text-left font-bold uppercase tracking-wide",
                                    !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "EEEE, MMMM do") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={(d) => d && setDate(d)}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                    <Button variant="ghost" onClick={() => setDate(new Date())}>
                        Today
                    </Button>
                </div>

                {/* Quick Day Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                    {[0, 1, 2, 3, 4].map((offset) => {
                        const d = addDays(new Date(), offset);
                        const isSelected = isSameDay(d, date);
                        return (
                            <button
                                key={offset}
                                onClick={() => setDate(d)}
                                className={cn(
                                    "flex flex-col items-center justify-center p-2 min-w-[60px] rounded-lg transition-all border",
                                    isSelected
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-background border-border hover:bg-muted"
                                )}
                            >
                                <span className="text-xs font-bold uppercase">{format(d, "EEE")}</span>
                                <span className="text-xl font-black">{format(d, "d")}</span>
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Class List */}
            <div className="space-y-4 min-h-[400px]">
                {loading ? (
                    <div className="flex items-center justify-center h-40">
                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    </div>
                ) : classes.length === 0 ? (
                    <div className="text-center py-20 text-muted-foreground">
                        <p className="text-xl font-bold">No classes scheduled for this day.</p>
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={date.toISOString()}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="grid gap-4"
                        >
                            {classes.map((session) => (
                                <div
                                    key={session.id}
                                    className="group relative flex flex-col md:flex-row items-center gap-6 p-6 rounded-xl border border-border bg-card/40 hover:bg-card/80 hover:border-primary/50 transition-all duration-300"
                                >
                                    {/* Time */}
                                    <div className="flex flex-col items-center md:items-start min-w-[100px]">
                                        <span className="text-2xl font-black font-heading text-primary">
                                            {format(new Date(session.start_time), "HH:mm")}
                                        </span>
                                        <span className="text-sm font-bold text-muted-foreground">
                                            {getDuration(session.start_time, session.end_time)} min
                                        </span>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 text-center md:text-left space-y-2">
                                        <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                                            <span className={cn(
                                                "text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider text-white",
                                                session.type === 'muay_thai' ? "bg-red-600" :
                                                    session.type === 'boxing' ? "bg-blue-600" :
                                                        session.type === 'bjj' ? "bg-purple-600" :
                                                            "bg-orange-500"
                                            )}>
                                                {session.type?.replace('_', ' ') || 'Class'}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-black uppercase tracking-tight">{session.title}</h3>
                                        <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                <User className="w-4 h-4" />
                                                <span>{session.instructor?.full_name || "Staff Coach"}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4" />
                                                <span>Main Mat</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Instructor Avatar (Desktop) */}
                                    <div className="hidden md:block">
                                        <Avatar className="h-12 w-12 border-2 border-border group-hover:border-primary transition-colors">
                                            <AvatarImage src={session.instructor?.avatar_url || ""} />
                                            <AvatarFallback>{session.instructor?.full_name?.[0] || "S"}</AvatarFallback>
                                        </Avatar>
                                    </div>

                                    {/* Action */}
                                    <div className="w-full md:w-auto mt-4 md:mt-0">
                                        <Dialog open={selectedClass?.id === session.id} onOpenChange={(open) => !open && setSelectedClass(null)}>
                                            <DialogTrigger asChild>
                                                <Button
                                                    className="w-full font-bold uppercase group-hover:bg-primary group-hover:text-white"
                                                    onClick={() => setSelectedClass(session)}
                                                >
                                                    Book Now
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                                <DialogHeader>
                                                    <DialogTitle className="font-heading uppercase">Confirm Booking</DialogTitle>
                                                    <DialogDescription>
                                                        You are about to book <strong>{session.title}</strong>.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <div className="py-4 space-y-2">
                                                    <div className="flex justify-between items-center text-sm">
                                                        <span className="text-muted-foreground">Date</span>
                                                        <span className="font-bold">{format(new Date(session.start_time), "PPP")}</span>
                                                    </div>
                                                    <div className="flex justify-between items-center text-sm">
                                                        <span className="text-muted-foreground">Time</span>
                                                        <span className="font-bold">{format(new Date(session.start_time), "p")}</span>
                                                    </div>
                                                </div>
                                                <DialogFooter>
                                                    <Button variant="outline" onClick={() => setSelectedClass(null)}>Cancel</Button>
                                                    <Button onClick={handleBook} disabled={isBooking} className="font-bold uppercase">
                                                        {isBooking ? <Loader2 className="w-4 h-4 animate-spin" /> : "Confirm Spot"}
                                                    </Button>
                                                </DialogFooter>
                                            </DialogContent>
                                        </Dialog>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                )}
            </div>
        </div>
    );
}
