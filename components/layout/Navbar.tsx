"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { CartSidebar } from "@/components/features/shop/CartSidebar";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Schedule", href: "/schedule" },
    { name: "Shop", href: "/shop" },
    { name: "Membership", href: "/membership" },
    { name: "About", href: "/about" },
];

import { useSession } from "@/components/providers/SessionProvider";

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const pathname = usePathname();
    const [scrolled, setScrolled] = React.useState(false);
    const { user } = useSession();

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    React.useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    return (
        <header
            className={cn(
                "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
                scrolled
                    ? "bg-background/80 backdrop-blur-md border-border/40 py-2"
                    : "bg-transparent py-4"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-primary skew-x-[-10deg] flex items-center justify-center group-hover:bg-red-600 transition-colors">
                        <span className="text-white font-heading font-black text-xl italic skew-x-[10deg] tracking-tighter">
                            GU
                        </span>
                    </div>
                    <span className="text-2xl font-heading font-black tracking-tighter italic uppercase text-foreground">
                        Glove<span className="text-primary">Up</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "text-sm font-bold uppercase tracking-wide transition-colors hover:text-primary",
                                pathname === item.href ? "text-primary" : "text-muted-foreground"
                            )}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <CartSidebar />
                    {user ? (
                        <Link href="/dashboard">
                            <Button variant="outline" className="font-bold border-2 hover:bg-primary hover:text-white hover:border-primary transition-all uppercase gap-2">
                                <User className="w-4 h-4" /> Dashboard
                            </Button>
                        </Link>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="outline" className="font-bold border-2 hover:bg-primary hover:text-white hover:border-primary transition-all uppercase">
                                    Member Login
                                </Button>
                            </Link>
                            <Link href="/membership">
                                <Button className="font-bold uppercase bg-primary text-white hover:bg-red-700">
                                    Join Now
                                </Button>
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-background border-b border-border shadow-2xl md:hidden"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "text-lg font-bold uppercase tracking-tight py-2 border-b border-border/50",
                                        pathname === item.href ? "text-primary" : "text-foreground"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="flex gap-4 pt-4">
                                {user ? (
                                    <Link href="/dashboard" className="w-full">
                                        <Button className="w-full font-bold uppercase gap-2" variant="outline">
                                            <User className="w-4 h-4" /> Dashboard
                                        </Button>
                                    </Link>
                                ) : (
                                    <>
                                        <Link href="/membership" className="flex-1">
                                            <Button className="w-full font-bold uppercase" variant="default">
                                                Join Now
                                            </Button>
                                        </Link>
                                        <Link href="/login" className="flex-1">
                                            <Button className="w-full font-bold uppercase" variant="outline">
                                                Login
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
