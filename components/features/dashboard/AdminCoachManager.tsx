"use client";

import { useState } from "react";
import { Plus, Trash2, Edit, User, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { createCoach, deleteCoach, updateCoach } from "@/app/actions/admin-coaches";
import { Loader2 } from "lucide-react";

export function AdminCoachManager({ coaches }: { coaches: any[] }) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const res = await createCoach(formData);
        if (res.error) toast.error(res.error);
        else {
            toast.success("Coach registered successfully");
            setIsCreateOpen(false);
        }
        setLoading(false);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Remove this coach? This will delete their account.")) return;
        const res = await deleteCoach(id);
        if (res.error) toast.error(res.error);
        else toast.success("Coach removed");
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-heading font-black italic uppercase">Team <span className="text-primary">Coaches</span></h2>
                    <p className="text-muted-foreground">Manage instructors and staff.</p>
                </div>

                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 font-bold uppercase"><Plus className="w-4 h-4" /> Add Coach</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader><DialogTitle>Register New Coach</DialogTitle></DialogHeader>
                        <form onSubmit={handleCreate} className="space-y-4 py-4">
                            <div className="grid gap-2">
                                <Label>Full Name</Label>
                                <Input name="fullName" required placeholder="e.g. Kru Sam" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Email</Label>
                                <Input name="email" type="email" required placeholder="coach@gloveup.com" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Temporary Password</Label>
                                <Input name="password" type="password" required minLength={6} placeholder="******" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Specialization (Title)</Label>
                                <Input name="specialization" placeholder="e.g. Muay Thai Head Coach" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Avatar URL</Label>
                                <Input name="avatarUrl" placeholder="https://..." />
                            </div>
                            <Button type="submit" className="w-full font-bold uppercase" disabled={loading}>
                                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "Register Coach"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coaches.map((coach) => (
                    <Card key={coach.id} className="overflow-hidden bg-card/50 border-border">
                        <CardContent className="p-0">
                            <div className="flex items-center p-6 gap-4">
                                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden shrink-0">
                                    {coach.avatar_url ? (
                                        <img src={coach.avatar_url} alt={coach.full_name} className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-8 h-8 text-primary" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-lg truncate">{coach.full_name}</h3>
                                    <p className="text-primary text-sm font-medium truncate">{coach.belt_rank || "Coach"}</p>
                                    <p className="text-xs text-muted-foreground truncate">{coach.email}</p>
                                </div>
                            </div>
                            <div className="border-t border-border p-4 bg-muted/20 flex justify-end gap-2">
                                {/* Edit Button Placeholder - Could implement dialog similar to create */}
                                <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">
                                    <Edit className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(coach.id)}>
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}

                {coaches.length === 0 && (
                    <div className="col-span-full text-center py-12 text-muted-foreground bg-muted/10 rounded-xl border border-dashed">
                        No coaches found. Add one to get started.
                    </div>
                )}
            </div>
        </div>
    );
}
