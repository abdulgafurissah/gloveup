"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Loader2 } from "lucide-react";
import { useState } from "react";
import { createPlan } from "@/app/actions/plans";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function AddPlanDialog() {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);

        const formData = new FormData(event.currentTarget);
        const result = await createPlan(formData);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Plan added successfully");
            setOpen(false);
            router.refresh();
        }
        setLoading(false);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="font-bold uppercase gap-2">
                    <Plus className="w-4 h-4" /> Add Plan
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="font-heading uppercase">Add New Plan</DialogTitle>
                    <DialogDescription>
                        Create a new membership plan option.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={onSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" name="name" className="col-span-3" required placeholder="e.g. Unlimited Monthly" />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="price" className="text-right">
                            Price ($)
                        </Label>
                        <Input id="price" name="price" type="number" step="0.01" className="col-span-3" required />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="interval" className="text-right">
                            Interval
                        </Label>
                        <div className="col-span-3">
                            <Select name="interval" required defaultValue="month">
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Interval" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="month">Monthly</SelectItem>
                                    <SelectItem value="year">Yearly</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="stripe_price_id" className="text-right">
                            Stripe ID
                        </Label>
                        <Input id="stripe_price_id" name="stripe_price_id" className="col-span-3" placeholder="Optional (price_...)" />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">
                            Description
                        </Label>
                        <Textarea id="description" name="description" className="col-span-3" placeholder="Plan details..." />
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={loading} className="font-bold uppercase">
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Plan"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
