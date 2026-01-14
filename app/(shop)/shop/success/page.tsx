"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/hooks/useCart";
import { motion } from "framer-motion";

function SuccessContent() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get("session_id");
    const clearCart = useCart((state) => state.clearCart);

    useEffect(() => {
        if (sessionId) {
            clearCart();
        }
    }, [sessionId, clearCart]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-lg"
        >
            <div className="flex justify-center mb-6">
                <CheckCircle2 className="w-24 h-24 text-primary animate-pulse" />
            </div>
            <h1 className="text-4xl font-heading font-black uppercase italic mb-4">Order Confirmed!</h1>
            <p className="text-muted-foreground text-lg mb-8">
                Thank you for gearing up with GloveUp. Your order has been received and is being processed.
            </p>
            <div className="bg-muted/20 p-4 rounded-lg mb-8 font-mono text-sm border border-border">
                Session ID: <br />{sessionId || "Mock_Session"}
            </div>

            <div className="flex gap-4 justify-center">
                <Link href="/dashboard">
                    <Button variant="outline" className="font-bold uppercase">Go to Dashboard</Button>
                </Link>
                <Link href="/shop">
                    <Button className="font-bold uppercase">Continue Shopping</Button>
                </Link>
            </div>
        </motion.div>
    );
}

export default function SuccessPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <Suspense fallback={<div>Loading...</div>}>
                <SuccessContent />
            </Suspense>
        </div>
    );
}
