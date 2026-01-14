import { ProductCard } from "@/components/features/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { getProducts } from "@/app/actions/shop";
import { createClient } from "@/lib/supabase/server";
import { AdminShopManager } from "@/components/features/shop/AdminShopManager";

interface ShopPageProps {
    searchParams?: { [key: string]: string | string[] | undefined };
}

// Next.js 15+: searchParams is a promise
export default async function ShopPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const params = await searchParams;
    const category = typeof params?.category === 'string' ? params.category : undefined;
    const products = await getProducts(category);
    const supabase = await createClient();

    const { data: { user } } = await supabase.auth.getUser();
    let isAdmin = false;

    if (user) {
        const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
        isAdmin = profile?.role === 'admin';
    }
    // Mock check
    else if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        // isAdmin = true; // Uncomment to test mock admin
    }

    if (isAdmin) {
        return (
            <div className="container mx-auto px-4 py-8">
                <AdminShopManager products={products} />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-4xl font-heading font-black italic uppercase">Official <span className="text-primary">{category || "Gear"}</span></h1>
                    <p className="text-muted-foreground">Premium equipment for the dedicated fighter.</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="gap-2 font-bold uppercase">
                        <Filter className="w-4 h-4" /> Filter
                    </Button>
                    <Button variant="outline" className="font-bold uppercase">
                        Sort By
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product: any) => (
                    <ProductCard
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        price={product.price}
                        category={product.category}
                        image={product.images ? product.images[0] : product.image}
                    />
                ))}
            </div>
        </div>
    );
}
