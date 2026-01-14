"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { updateProfile } from "@/app/actions/profile";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function SettingsForm({ user }: { user: any }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);

        const formData = new FormData(event.currentTarget);
        const result = await updateProfile(formData);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Profile updated");
            router.refresh();
        }
        setLoading(false);
    }

    return (
        <div className="grid gap-6">
            <Card>
                <CardHeader>
                    <CardTitle>Profile Details</CardTitle>
                    <CardDescription>
                        Update your personal information.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={onSubmit}>
                    <CardContent className="space-y-4">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" defaultValue={user?.email || ''} className="bg-background" />
                            <p className="text-[0.8rem] text-muted-foreground">Changing email will require confirmation sent to both addresses.</p>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input id="fullName" name="fullName" defaultValue={user?.full_name || ''} placeholder="John Doe" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="rank">Belt Rank</Label>
                            <Input id="rank" value={user?.belt_rank || 'N/A'} disabled className="bg-muted" />
                            <p className="text-[0.8rem] text-muted-foreground">Rank is managed by instructors.</p>
                        </div>
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button type="submit" disabled={loading} className="font-bold uppercase">
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
                        </Button>
                    </CardFooter>
                </form>
            </Card>

            <PasswordForm />

        </div>
    );
}

function PasswordForm() {
    const [loading, setLoading] = useState(false);

    async function onPasswordSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        const formData = new FormData(event.currentTarget);

        // Dynamic import to avoid server action issues if not set up yet
        const { updatePassword } = await import("@/app/actions/profile");
        const result = await updatePassword(formData);

        if (result?.error) {
            toast.error(result.error);
        } else {
            toast.success("Password updated successfully");
            (event.target as HTMLFormElement).reset();
        }
        setLoading(false);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>
                    Manage your account security.
                </CardDescription>
            </CardHeader>
            <form onSubmit={onPasswordSubmit}>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="password">New Password</Label>
                        <Input id="password" name="password" type="password" placeholder="Min. 6 characters" required minLength={6} />
                    </div>
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button type="submit" variant="destructive" disabled={loading} className="font-bold uppercase">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Password"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
