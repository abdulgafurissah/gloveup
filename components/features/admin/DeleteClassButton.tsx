"use client";

import { Button } from "@/components/ui/button";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { deleteClass } from "@/app/actions/admin";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function DeleteClassButton({ classId }: { classId: string }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this class?")) return;
        setLoading(true);
        try {
            const res = await deleteClass(classId);
            if (res.error) {
                toast.error(res.error);
            } else {
                toast.success("Class deleted");
                router.refresh(); // Refresh list
            }
        } catch (e) {
            console.error(e);
            toast.error("Failed to delete");
        }
        setLoading(false);
    };

    return (
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={handleDelete} disabled={loading}>
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
        </Button>
    )
}
