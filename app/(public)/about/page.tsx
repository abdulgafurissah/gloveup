import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, Trophy, Target } from "lucide-react";
import { getCoaches } from "@/app/actions/admin-coaches";

export const metadata = {
    title: "About Us | GloveUp",
    description: "Meet the team behind the region's premier MMA and fitness facility.",
};

export default async function AboutPage() {
    const coaches = await getCoaches();

    const values = [
        {
            icon: <ShieldCheck className="w-10 h-10 text-red-500" />,
            title: "Safety First",
            description: "We train hard but smart. Mutual respect and control are paramount on our mats."
        },
        {
            icon: <Users className="w-10 h-10 text-orange-500" />,
            title: "Community",
            description: "We are more than a gym; we are a family. Egos are checked at the door."
        },
        {
            icon: <Trophy className="w-10 h-10 text-yellow-500" />,
            title: "Excellence",
            description: "We strive for 1% improvement every day, whether you are a hobbyist or a pro."
        },
        {
            icon: <Target className="w-10 h-10 text-blue-500" />,
            title: "Goal Oriented",
            description: "Whether it's weight loss, self-defense, or competition, we help you hit your mark."
        }
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-24 md:py-32 overflow-hidden bg-muted/20">
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-heading font-black italic uppercase tracking-tighter mb-6">
                        We Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">GloveUp</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
                        Forging champions in life and on the mats. We believe that martial arts is the ultimate vehicle for human potential.
                    </p>
                </div>
                {/* Abstract bg element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-3xl -z-0" />
            </section>

            {/* Values Section */}
            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, i) => (
                            <div key={i} className="flex flex-col items-center text-center p-6 border border-border rounded-xl bg-card/50 hover:bg-card transition-colors">
                                <div className="mb-4 bg-background p-4 rounded-full shadow-sm border border-border/50">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold uppercase mb-2">{value.title}</h3>
                                <p className="text-muted-foreground">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Coaches Section */}
            <section className="py-20 bg-muted/10 border-y border-border">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-heading font-black italic uppercase text-center mb-16">
                        Meet Certain <span className="text-primary">Defeat</span> (Just Kidding, Meet the Team)
                    </h2>

                    {coaches.length > 0 ? (
                        <div className="grid md:grid-cols-3 gap-10">
                            {coaches.map((coach: any, i: number) => (
                                <div key={i} className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                                    <div className="aspect-[4/3] bg-muted relative overflow-hidden group">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                                        {coach.avatar_url ? (
                                            <img
                                                src={coach.avatar_url}
                                                alt={coach.full_name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
                                                <Users className="w-20 h-20 text-neutral-600" />
                                            </div>
                                        )}
                                        <div className="absolute bottom-4 left-4 z-20">
                                            <h3 className="text-2xl font-black text-white uppercase italic">{coach.full_name}</h3>
                                            <p className="text-primary font-bold text-sm uppercase tracking-wider">{coach.belt_rank || "Instructor"}</p>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <p className="text-muted-foreground leading-relaxed">
                                            {/* Placeholder Bio since we don't store bio yet */}
                                            Dedicated instructor with a passion for sharing knowledge and building strong fighters.
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12 text-muted-foreground bg-muted/5 rounded-xl border border-dashed">
                            <p className="text-xl font-bold uppercase mb-2">Our team is growing</p>
                            <p>Check back soon to meet our new world-class instructors.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl md:text-6xl font-heading font-black uppercase mb-6">
                        Ready to Step on the Mats?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                        Your first class is on us. Come see why GloveUp is the fastest growing fight family in the city.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/schedule">
                            <Button size="lg" className="w-full sm:w-auto text-lg px-8 py-6 font-black uppercase bg-red-600 hover:bg-red-700 text-white">
                                View Schedule
                            </Button>
                        </Link>
                        <Link href="/membership">
                            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 font-bold uppercase">
                                View Plans
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
