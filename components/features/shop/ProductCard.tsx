"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/hooks/useCart";

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
}

export function ProductCard({ id, name, price, category, image }: ProductCardProps) {
    const { addItem } = useCart();
    return (
        <Card className="group overflow-hidden border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
            <CardHeader className="p-0">
                <div className="relative aspect-square overflow-hidden bg-muted">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-2 left-2">
                        <span className="bg-background/80 backdrop-blur-md text-foreground text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                            {category}
                        </span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-4">
                <h3 className="font-heading font-black text-lg uppercase leading-tight group-hover:text-primary transition-colors">
                    {name}
                </h3>
                <p className="text-muted-foreground text-sm mt-1 mb-3 line-clamp-2">
                    Professional grade {category.toLowerCase()} for elite performance.
                </p>
                <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-foreground">${price.toFixed(2)}</span>
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button
                    className="w-full font-bold uppercase gap-2 group-hover:bg-primary group-hover:text-white transition-all"
                    onClick={() => addItem({ id, name, price, image: image })}
                >
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                </Button>
            </CardFooter>
        </Card>
    );
}
