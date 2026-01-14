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
import { Edit, Loader2 } from "lucide-react";
import { useState } from "react";
import { updatePlan } from "@/app/actions/plans";
import { toast } from "sonner";
import { MembershipPlan } from "@/types";

export function EditPlanDialog({ plan }: { plan: MembershipPlan }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setLoading(true);

        const formData = new FormData(event.currentTarget);
        // Manually handle active switch if not included in form data correctly by default form behavior? 
        // Actually checkboxes/switches usually need value.
        // Let's ensure active is handled.

        const result = await updatePlan(plan.id, formData);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Plan updated successfully");
            setOpen(false);
        }
        setLoading(false);
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-muted">
                    <Edit className="w-5 h-5" />
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="font-heading uppercase">Edit Plan</DialogTitle>
                    <DialogDescription>
                        Modify membership plan details.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={onSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Name
                        </Label>
                        <Input id="name" name="name" defaultValue={plan.name} className="col-span-3" required />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="price" className="text-right">
                            Price ($)
                        </Label>
                        <Input id="price" name="price" type="number" step="0.01" defaultValue={plan.price} className="col-span-3" required />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="interval" className="text-right">
                            Interval
                        </Label>
                        <div className="col-span-3">
                            <Select name="interval" required defaultValue={plan.interval}>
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
                        <Input id="stripe_price_id" name="stripe_price_id" defaultValue={plan.stripe_price_id || ""} className="col-span-3" placeholder="Optional" />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">
                            Description
                        </Label>
                        <Textarea id="description" name="description" defaultValue={plan.description || ""} className="col-span-3" />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="active" className="text-right">
                            Active
                        </Label>
                        <div className="col-span-3 flex items-center space-x-2">
                            {/* Hidden input to ensure value is sent if using shadcn switch which might not be a real input */}
                            {/* Simplest way for form submission is to use a named input with type checkbox, or controlled component + hidden input */}
                            <input type="hidden" name="active" value="true" disabled={!plan.active && false /* this logic is tricky with FormData. Let's just use a select or standard checkbox for form simplicity */} />
                            {/* Actually, let's just use a standard checkbox with custom class or Select for Active/Inactive */}
                            <Select name="active" defaultValue={plan.active ? "true" : "false"}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="true">Active</SelectItem>
                                    <SelectItem value="false">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="submit" disabled={loading} className="font-bold uppercase">
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Changes"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
