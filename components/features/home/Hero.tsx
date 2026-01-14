"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Trophy, Users, Timer } from "lucide-react";

export function Hero() {
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop')",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            <div className="container relative z-10 px-4 pt-20">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            <span className="text-xs font-bold uppercase tracking-widest">Now Enrolling New Fighters</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-8xl font-black font-heading italic tracking-tighter text-white mb-6 uppercase leading-[0.9]"
                    >
                        Forged in <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">
                            The Fire
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl text-muted-foreground max-w-xl mb-10 font-medium leading-relaxed"
                    >
                        Elite Muay Thai, Boxing, and BJJ training for all levels.
                        Join a community of champions and unlock your true potential today.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link href="/membership">
                            <Button size="lg" className="h-14 px-8 text-lg font-black uppercase text-white bg-red-600 hover:bg-red-700 border-0 rounded-none skew-x-[-10deg]">
                                <span className="skew-x-[10deg] flex items-center gap-2">
                                    Start Free Trial <ArrowRight className="w-5 h-5" />
                                </span>
                            </Button>
                        </Link>
                        <Link href="/schedule">
                            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-black uppercase rounded-none skew-x-[-10deg] border-2 hover:bg-white hover:text-black hover:border-white transition-all">
                                <span className="skew-x-[10deg]">View Schedule</span>
                            </Button>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-8"
                    >
                        <div>
                            <div className="flex items-center gap-2 text-white mb-1">
                                <Trophy className="w-5 h-5 text-red-500" />
                                <span className="font-heading font-bold text-2xl">15+</span>
                            </div>
                            <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Pro Champions</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-2 text-white mb-1">
                                <Users className="w-5 h-5 text-red-500" />
                                <span className="font-heading font-bold text-2xl">500+</span>
                            </div>
                            <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Active Members</p>
                        </div>
                        <div>
                            <div className="flex items-center gap-2 text-white mb-1">
                                <Timer className="w-5 h-5 text-red-500" />
                                <span className="font-heading font-bold text-2xl">50+</span>
                            </div>
                            <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">Weekly Classes</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
