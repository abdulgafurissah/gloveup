"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DollarSign, Calendar, UserPlus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useState } from "react";
import { registerMember } from "@/app/actions/admin-dashboard";
import { useRouter } from "next/navigation";
import { format } from "date-fns";

export function AdminOverview({ stats }: { stats: any }) {
    const router = useRouter();
    const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleAddMember = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        const res = await registerMember(formData);

        if (res.error) {
            toast.error(res.error);
        } else {
            toast.success("Member registered successfully");
            setIsAddMemberOpen(false);
            router.refresh();
        }
        setLoading(false);
    };

    return (
        <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Total Members</CardTitle>
                        <Users className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">{stats.memberCount}</div>
                        <p className="text-xs text-muted-foreground">Registered fighters</p>
                    </CardContent>
                </Card>
                <Card className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Monthly Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">${stats.revenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">Active subscriptions</p>
                    </CardContent>
                </Card>
                <Card className="bg-card border-border">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Active Classes</CardTitle>
                        <Calendar className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-black">{stats.activeClasses}</div>
                        <p className="text-xs text-muted-foreground">Scheduled upcoming</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-muted/10 border-border/50">
                    <CardHeader>
                        <CardTitle className="font-heading font-bold uppercase">Recent Signups</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {stats.recentSignups?.length === 0 ? (
                                <p className="text-muted-foreground text-sm">No recent signups.</p>
                            ) : stats.recentSignups?.map((user: any, i: number) => (
                                <div key={user.id} className="flex items-center justify-between border-b border-border/50 pb-4 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                            {user.full_name?.[0] || 'U'}
                                        </div>
                                        <div>
                                            <p className="font-bold">{user.full_name || 'Unknown'}</p>
                                            <p className="text-sm text-muted-foreground">{user.email}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-primary capitalize">{user.role}</p>
                                        <p className="text-xs text-muted-foreground">{format(new Date(user.created_at), 'MMM d, yyyy')}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3 bg-muted/10 border-border/50">
                    <CardHeader>
                        <CardTitle className="font-heading font-bold uppercase">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
                            <DialogTrigger asChild>
                                <div className="p-4 border border-border bg-background rounded-lg flex items-center justify-between hover:border-primary transition-colors cursor-pointer group">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-primary/10 rounded-md text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                            <UserPlus className="w-5 h-5" />
                                        </div>
                                        <span className="font-bold">Add New Member</span>
                                    </div>
                                </div>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Register New Member</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handleAddMember} className="space-y-4 py-4">
                                    <div className="grid gap-2">
                                        <Label>Full Name</Label>
                                        <Input name="fullName" required placeholder="John Doe" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Email</Label>
                                        <Input name="email" type="email" required placeholder="john@example.com" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Temporary Password</Label>
                                        <Input name="password" type="password" required minLength={6} placeholder="******" />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Payment Status</Label>
                                        <Select name="paymentStatus" defaultValue="paid">
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="paid">Paid (Activate Default Plan)</SelectItem>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="trial">Free Trial</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <Button type="submit" className="w-full font-bold uppercase" disabled={loading}>
                                        {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Register Member"}
                                    </Button>
                                </form>
                            </DialogContent>
                        </Dialog>

                        <div onClick={() => router.push('/dashboard/schedule')} className="p-4 border border-border bg-background rounded-lg flex items-center justify-between hover:border-primary transition-colors cursor-pointer group">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-md text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                <span className="font-bold">Schedule Class</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
