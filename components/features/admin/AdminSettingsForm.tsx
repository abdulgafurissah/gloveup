"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Upload, User } from "lucide-react";
import { useState } from "react";
import { updateProfile } from "@/app/actions/profile";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { createClient } from "@/lib/supabase/client";

export function AdminSettingsForm({ user }: { user: any }) {
    const [loading, setLoading] = useState(false);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(user?.avatar_url || null);
    const router = useRouter();
    const supabase = createClient();

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setAvatarFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData(event.currentTarget);

            // Handle Avatar Upload if new file selected
            if (avatarFile) {
                // Mock Mode Check
                if (process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('placeholder')) {
                    console.log("Mock Avatar Upload:", avatarFile.name);
                    // Simulate a delay
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    // Use the local preview blob as the "url" for immediate visual feedback in mock
                    formData.set('avatarUrl', previewUrl || "");
                } else {
                    const fileExt = avatarFile.name.split('.').pop();
                    const fileName = `${Math.random()}.${fileExt}`;
                    const filePath = `avatars/${fileName}`;

                    // Try uploading to 'avatars' bucket (assuming it exists, or 'products' if we must reuse)
                    const { error: uploadError } = await supabase.storage
                        .from('avatars')
                        .upload(filePath, avatarFile);

                    if (uploadError) {
                        console.error("Upload error:", uploadError);
                        if (uploadError.message.includes("Bucket not found") || uploadError.message.includes("row-level security")) {
                            toast.error("Avatar upload failed: Bucket missing or permissions denied.");
                        } else {
                            toast.error("Failed to upload avatar");
                        }
                    } else {
                        const { data: { publicUrl } } = supabase.storage
                            .from('avatars')
                            .getPublicUrl(filePath);

                        formData.set('avatarUrl', publicUrl);
                    }
                }
            }

            const result = await updateProfile(formData);

            if (result.error) {
                toast.error(result.error);
            } else {
                toast.success("Profile updated");
                router.refresh();
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="grid gap-6">
            <Card className="bg-slate-900 border-slate-800 text-slate-200">
                <CardHeader>
                    <CardTitle className="text-white">Admin Profile</CardTitle>
                    <CardDescription className="text-slate-400">
                        Update your administrator details.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={onSubmit}>
                    <CardContent className="space-y-6">
                        {/* Avatar Section */}
                        <div className="flex flex-col items-center sm:flex-row gap-6">
                            <Avatar className="w-24 h-24 border-4 border-slate-800 shadow-xl">
                                <AvatarImage src={previewUrl || ""} className="object-cover" />
                                <AvatarFallback className="bg-slate-800 text-2xl font-bold text-slate-500">
                                    {user?.full_name?.[0] || "A"}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-2">
                                <Label htmlFor="avatar" className="cursor-pointer">
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                                        <Upload className="w-4 h-4" />
                                        Upload New Avatar
                                    </div>
                                    <Input
                                        id="avatar"
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handleAvatarChange}
                                    />
                                </Label>
                                <p className="text-[10px] text-slate-500 uppercase tracking-widest">
                                    Recommended: 500x500px JPG/PNG
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    defaultValue={user?.email || ''}
                                    className="bg-slate-950 border-slate-800 text-slate-200 focus:border-slate-600"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="fullName">Display Name</Label>
                                <Input
                                    id="fullName"
                                    name="fullName"
                                    defaultValue={user?.full_name || ''}
                                    placeholder="Admin Name"
                                    required
                                    className="bg-slate-950 border-slate-800 text-slate-200 focus:border-slate-600"
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="border-t border-slate-800 px-6 py-4 bg-slate-900/50">
                        <Button type="submit" disabled={loading} className="ml-auto font-bold uppercase bg-white text-black hover:bg-slate-200">
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
                        </Button>
                    </CardFooter>
                </form>
            </Card>

            <AdminPasswordForm />

        </div>
    );
}

function AdminPasswordForm() {
    const [loading, setLoading] = useState(false);

    async function onPasswordSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);
        const formData = new FormData(event.currentTarget);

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
        <Card className="bg-slate-900 border-slate-800 text-slate-200">
            <CardHeader>
                <CardTitle className="text-white">Security</CardTitle>
                <CardDescription className="text-slate-400">
                    Update your login credentials.
                </CardDescription>
            </CardHeader>
            <form onSubmit={onPasswordSubmit}>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="password">New Password</Label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Min. 6 characters"
                            required
                            minLength={6}
                            className="bg-slate-950 border-slate-800 text-slate-200 focus:border-slate-600"
                        />
                    </div>
                </CardContent>
                <CardFooter className="border-t border-slate-800 px-6 py-4 bg-slate-900/50">
                    <Button type="submit" variant="destructive" disabled={loading} className="ml-auto font-bold uppercase">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Password"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}
