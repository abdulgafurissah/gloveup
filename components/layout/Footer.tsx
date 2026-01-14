import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border bg-background/50 backdrop-blur-lg">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-primary skew-x-[-10deg] flex items-center justify-center group-hover:bg-red-600 transition-colors">
                                <span className="text-white font-heading font-black text-lg italic skew-x-[10deg]">
                                    GU
                                </span>
                            </div>
                            <span className="text-xl font-heading font-black tracking-tighter italic uppercase text-foreground">
                                Glove<span className="text-primary">Up</span>
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            Elite training facility for Boxing, Muay Thai, and BJJ.
                            Forging champions since 2010.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading font-bold uppercase mb-4 text-foreground">Gym</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/schedule" className="hover:text-primary transition-colors">Schedule</Link></li>
                            <li><Link href="/membership" className="hover:text-primary transition-colors">Membership</Link></li>
                            <li><Link href="/coaches" className="hover:text-primary transition-colors">Coaches</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="font-heading font-bold uppercase mb-4 text-foreground">Shop</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/shop" className="hover:text-primary transition-colors">All Products</Link></li>
                            <li><Link href="/shop/gloves" className="hover:text-primary transition-colors">Gloves</Link></li>
                            <li><Link href="/shop/apparel" className="hover:text-primary transition-colors">Apparel</Link></li>
                            <li><Link href="/shop/gear" className="hover:text-primary transition-colors">Gear</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading font-bold uppercase mb-4 text-foreground">Contact</h3>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>123 Fighter's Way<br />Los Angeles, CA 90001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span>info@gloveup.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} GloveUp MMA. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
