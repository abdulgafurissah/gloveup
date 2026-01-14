"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/hooks/useCart";
import { useEffect } from "react";

function SuccessContent() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get("session_id");

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-lg"
        >
            <div className="flex justify-center mb-6">
                <UserPlus className="w-24 h-24 text-primary" />
            </div>
            <h1 className="text-4xl font-heading font-black uppercase italic mb-4">Welcome to the Team!</h1>
            <p className="text-muted-foreground text-lg mb-8">
                Your membership is active. You can now book classes and access the facility.
            </p>

            <div className="flex gap-4 justify-center">
                <Link href="/dashboard/schedule">
                    <Button className="font-bold uppercase w-full">Book Your First Class</Button>
                </Link>
            </div>
        </motion.div>
    );
}

export default function MembershipSuccessPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <Suspense fallback={<div>Loading...</div>}>
                <SuccessContent />
            </Suspense>
        </div>
    );
}
