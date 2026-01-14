"use client";

import { Button } from "@/components/ui/button";
import { Loader2, Trash2 } from "lucide-react";
import { useState } from "react";
import { deleteProduct } from "@/app/actions/products";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function DeleteProductButton({ productId }: { productId: string }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this product?")) return;
        setLoading(true);
        try {
            const res = await deleteProduct(productId);
            if (res.error) {
                toast.error(res.error);
            } else {
                toast.success("Product deleted");
                router.refresh();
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
