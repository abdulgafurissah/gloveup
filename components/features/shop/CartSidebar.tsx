"use client";

import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter
} from "@/components/ui/sheet";
import { ShoppingBag, X, Plus, Minus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

import { createCheckoutSession } from "@/app/actions/checkout";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export function CartSidebar() {
    const cart = useCart();
    const [loading, setLoading] = useState(false);

    const handleCheckout = async () => {
        setLoading(true);
        try {
            await createCheckoutSession(cart.items);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative hover:text-primary">
                    <ShoppingBag className="w-5 h-5" />
                    {cart.count() > 0 && (
                        <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-primary text-[10px]">
                            {cart.count()}
                        </Badge>
                    )}
                </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col w-full sm:max-w-md bg-background/95 backdrop-blur-xl border-l border-border">
                <SheetHeader>
                    <SheetTitle className="font-heading font-black uppercase text-2xl italic">Your Gear</SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto py-6 space-y-6">
                    {cart.items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                            <ShoppingBag className="w-16 h-16 text-muted-foreground" />
                            <p className="text-muted-foreground font-medium">Your bag is empty.</p>
                            <Button variant="outline" className="uppercase font-bold">Start Shopping</Button>
                        </div>
                    ) : (
                        cart.items.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="relative w-20 h-20 bg-muted rounded-md overflow-hidden shrink-0">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <h4 className="font-bold uppercase leading-tight">{item.name}</h4>
                                    <p className="text-sm font-bold text-primary">${item.price}</p>
                                    <div className="flex items-center gap-3 pt-2">
                                        <button
                                            className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
                                            onClick={() => item.quantity > 1 ? cart.updateQuantity(item.id, item.quantity - 1) : cart.removeItem(item.id)}
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                                        <button
                                            className="p-1 hover:bg-muted rounded text-muted-foreground hover:text-foreground"
                                            onClick={() => cart.updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>

                                        <button
                                            onClick={() => cart.removeItem(item.id)}
                                            className="ml-auto text-xs text-muted-foreground hover:text-destructive uppercase font-bold"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.items.length > 0 && (
                    <SheetFooter className="sm:flex-col gap-4 border-t border-border pt-6">
                        <div className="flex items-center justify-between text-lg font-black uppercase">
                            <span>Total</span>
                            <span>${cart.total().toFixed(2)}</span>
                        </div>
                        <Button
                            className="w-full font-bold uppercase h-12 text-md"
                            onClick={handleCheckout}
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Checkout Now"}
                        </Button>
                    </SheetFooter>
                )}
            </SheetContent>
        </Sheet>
    );
}
