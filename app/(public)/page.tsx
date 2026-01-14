import { Hero } from "@/components/features/home/Hero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Train Like A Champion",
  description: "Join the best MMA gym in the city. Classes for all levels in Muay Thai, Boxing, and BJJ.",
};

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      {/* Feature Sections will go here */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-black italic uppercase mb-4">Train With <span className="text-primary">Purpose</span></h2>
            <div className="h-1 w-24 bg-primary mx-auto skew-x-[-10deg]" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 hover:border-primary transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-heading font-black uppercase mb-4 group-hover:translate-x-2 transition-transform">Muay Thai</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                The Art of 8 Limbs. Master striking using fists, elbows, knees, and shins. High-intensity conditioning meets technical precision.
              </p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Clinch Work</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Heavy Bag Drills</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Pad Work</li>
              </ul>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 hover:border-primary transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-heading font-black uppercase mb-4 group-hover:translate-x-2 transition-transform">Western Boxing</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                The Sweet Science. Focus on footwork, head movement, and powerful combinations. Improve your hand speed and defense.
              </p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Fundamentals</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Mitt Work</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Sparring Drills</li>
              </ul>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 hover:border-primary transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-heading font-black uppercase mb-4 group-hover:translate-x-2 transition-transform">BJJ (Gi & No-Gi)</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Brazilian Jiu-Jitsu. The gentle art of grappling and submission holds. Learn tailored self-defense and competition techniques.
              </p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Takedowns</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Submissions</li>
                <li className="flex items-center gap-2 text-sm font-bold"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Positional Control</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
