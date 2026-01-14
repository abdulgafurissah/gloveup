"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { deletePlan } from "@/app/actions/plans";
import { toast } from "sonner";

export function DeletePlanButton({ id }: { id: string }) {
    const [loading, setLoading] = useState(false);

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this plan?")) return;

        setLoading(true);
        const result = await deletePlan(id);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Plan deleted successfully");
        }
        setLoading(false);
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
            onClick={handleDelete}
            disabled={loading}
        >
            <Trash2 className="w-5 h-5" />
        </Button>
    );
}
