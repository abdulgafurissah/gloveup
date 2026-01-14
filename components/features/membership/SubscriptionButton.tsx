"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function SubscriptionButton({ planName }: { planName: string }) {
    const [loading, setLoading] = useState(false);

    const handleInterest = async () => {
        setLoading(true);
        // Simulate a delay or potentially submit a "Lead" form
        await new Promise(resolve => setTimeout(resolve, 800));

        // Redirect to Contact or Open a specialized modal?
        // For now, redirect to contact with pre-filled subject (via query param if supported)
        // Or simply alert user. "Proceed to Contact Admin"

        // Let's use toast for now to guide them, or window.location
        toast.success(`Great choice! Please contact us to finalize your ${planName} membership.`);
        window.location.href = `/contact?plan=${encodeURIComponent(planName)}`;

        setLoading(false);
    };

    return (
        <Button
            className="w-full font-bold uppercase h-12 text-md transition-all group-hover:bg-primary group-hover:text-white"
            onClick={handleInterest}
            disabled={loading}
        >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "I'm Interested"}
        </Button>
    );
}
