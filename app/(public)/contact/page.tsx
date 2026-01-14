"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function ContactForm() {
    const searchParams = useSearchParams();
    const plan = searchParams.get('plan');

    return (
        <div className="bg-card border border-border p-8 rounded-xl shadow-lg">
            <form className="space-y-6">
                <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" required />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                        id="subject"
                        defaultValue={plan ? `Inquiry about ${plan} Membership` : ""}
                        placeholder="General Inquiry"
                    />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                        id="message"
                        placeholder="How can we help you?"
                        className="min-h-[150px]"
                        defaultValue={plan ? `I'm interested in joining the ${plan} plan. When can I come in for a query?` : ""}
                    />
                </div>

                        <Button size="lg" className="w-full font-bold uppercase text-lg">
                            Send Message
                        </Button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
                        <p className="font-bold text-foreground mb-2">Visit Us</p>
                        <p>123 Fighter's Way</p>
                        <p>Los Angeles, CA 90012</p>
                        <p className="mt-2">(555) 123-4567</p>
                    </div>
                </div>
    );
}

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-background pt-24 pb-20">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-6xl font-heading font-black italic uppercase tracking-tighter mb-4">
                        Contact <span className="text-primary">Us</span>
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Ready to start? Send us a message or visit the gym.
                    </p>
                </div>
                <Suspense fallback={<div>Loading...</div>}>
                    <ContactForm />
                </Suspense>
            </div>
        </div>
    );
}
