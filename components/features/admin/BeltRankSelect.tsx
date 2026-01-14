"use client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { updateBeltRank } from "@/app/actions/members";
import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function BeltRankSelect({ userId, currentRank }: { userId: string, currentRank: string }) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleValueChange = async (val: string) => {
        setLoading(true);
        try {
            const res = await updateBeltRank(userId, val);
            if (res.error) {
                toast.error("Failed to update rank");
            } else {
                toast.success("Rank updated");
                router.refresh();
            }
        } catch (e) {
            toast.error("Error updating rank");
        }
        setLoading(false);
    }

    return (
        <div className="flex items-center gap-2">
            <Select onValueChange={handleValueChange} defaultValue={currentRank || "White Belt"} disabled={loading}>
                <SelectTrigger className="w-[140px] h-8 text-xs font-bold">
                    <SelectValue placeholder="Rank" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="White Belt">White Belt</SelectItem>
                    <SelectItem value="Blue Belt">Blue Belt</SelectItem>
                    <SelectItem value="Purple Belt">Purple Belt</SelectItem>
                    <SelectItem value="Brown Belt">Brown Belt</SelectItem>
                    <SelectItem value="Black Belt">Black Belt</SelectItem>
                    <SelectItem value="None">None</SelectItem>
                </SelectContent>
            </Select>
            {loading && <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />}
        </div>
    )
}
