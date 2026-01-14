"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MembershipPlan } from "@/types";
import { DeletePlanButton } from "./DeletePlanButton";
import { EditPlanDialog } from "./EditPlanDialog";

export function PlansTable({ plans }: { plans: MembershipPlan[] }) {
    if (plans.length === 0) {
        return (
            <div className="text-center py-12 border border-dashed rounded-lg">
                <p className="text-muted-foreground">No membership plans found.</p>
            </div>
        );
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Interval</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Stripe ID</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {plans.map((plan) => (
                        <TableRow key={plan.id}>
                            <TableCell className="font-bold">{plan.name}</TableCell>
                            <TableCell>${plan.price}</TableCell>
                            <TableCell className="capitalize">{plan.interval}</TableCell>
                            <TableCell>
                                <Badge variant={plan.active ? "default" : "secondary"}>
                                    {plan.active ? "Active" : "Inactive"}
                                </Badge>
                            </TableCell>
                            <TableCell className="font-mono text-xs text-muted-foreground">
                                {plan.stripe_price_id || "-"}
                            </TableCell>
                            <TableCell className="text-right flex items-center justify-end gap-1">
                                <EditPlanDialog plan={plan} />
                                <DeletePlanButton id={plan.id} />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
