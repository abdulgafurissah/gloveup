import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { SubscriptionButton } from "@/components/features/membership/SubscriptionButton";
import { createClient } from "@/lib/supabase/server";

export default async function MembershipPage() {
    const supabase = await createClient();
    const { data: plans } = await supabase
        .from("membership_plans")
        .select("*")
        .eq("active", true)
        .order("price", { ascending: true });

    return (
        <div className="min-h-screen bg-background pt-24 pb-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-7xl font-heading font-black italic uppercase tracking-tighter mb-4">
                        Join The <span className="text-primary">Ranks</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Select a plan that fits your goals. No hidden fees.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans?.map((plan) => (
                        <Card
                            key={plan.id}
                            className={cn(
                                "relative flex flex-col border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/50",
                                // Highlight logic could be based on a flag or price. For now, let's highlight the middle one or specific name? 
                                // Let's highlight if description contains "Popular" or similar? 
                                // Or we can rely on a metadata column which we don't have yet.
                                // For now, no highlight or maybe highlighted if price is approx 179?
                                plan.price === 179 ? "border-primary shadow-2xl shadow-primary/10 scale-105 z-10" : ""
                            )}
                        >
                            {plan.price === 179 && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white font-bold uppercase text-xs py-1 px-3 rounded-full tracking-wider shadow-lg">
                                    Most Popular
                                </div>
                            )}
                            <CardHeader className="text-center pt-10">
                                <h3 className="font-heading font-black text-2xl uppercase">{plan.name}</h3>
                                <p className="text-muted-foreground text-sm h-10 line-clamp-2">{plan.description?.split('\n')[0]}</p>
                            </CardHeader>
                            <CardContent className="flex-1 text-center">
                                <div className="flex items-baseline justify-center gap-1 mb-8">
                                    <span className="text-5xl font-black tracking-tighter">${plan.price}</span>
                                    <span className="text-muted-foreground font-bold">/{plan.interval}</span>
                                </div>
                                <ul className="space-y-4 text-left p-4">
                                    {/* Split description by newline to simulate features list */}
                                    {plan.description?.split('\n').map((feature: string, i: number) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="p-1 rounded-full bg-primary/20 text-primary mt-0.5">
                                                <Check className="w-3 h-3 stroke-[3]" />
                                            </div>
                                            <span className="font-medium text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <SubscriptionButton planName={plan.name} />
                            </CardFooter>
                        </Card>
                    ))}

                    {(!plans || plans.length === 0) && (
                        <div className="col-span-3 text-center py-12">
                            <p className="text-muted-foreground">No membership plans available at the moment.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
