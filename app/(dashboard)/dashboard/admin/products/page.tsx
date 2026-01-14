import { getProductsAdmin } from "@/app/actions/products";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus } from "lucide-react";
import Image from "next/image";
import { AddProductDialog } from "@/components/features/admin/AddProductDialog";
import { DeleteProductButton } from "@/components/features/admin/DeleteProductButton";

export default async function AdminProductsPage() {
    const products = await getProductsAdmin();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-black italic uppercase">Manage <span className="text-primary">Inventory</span></h1>
                    <p className="text-muted-foreground">Track stock and add new gear.</p>
                </div>
                <AddProductDialog />
            </div>

            <div className="border border-border rounded-lg overflow-hidden bg-card/50">
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-muted/50">
                            <TableHead className="w-[100px] font-bold uppercase">Image</TableHead>
                            <TableHead className="font-bold uppercase">Product</TableHead>
                            <TableHead className="font-bold uppercase">Category</TableHead>
                            <TableHead className="font-bold uppercase">Price</TableHead>
                            <TableHead className="text-center font-bold uppercase">Stock</TableHead>
                            <TableHead className="text-right font-bold uppercase">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    No products found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            products.map((product: any) => (
                                <TableRow key={product.id} className="hover:bg-muted/50">
                                    <TableCell>
                                        <div className="relative w-12 h-12 bg-muted rounded overflow-hidden">
                                            {/* Handle array of images or single string fallback */}
                                            <Image
                                                src={Array.isArray(product.images) ? product.images[0] : (product.image || product.images || '/placeholder.jpg')}
                                                alt={product.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="font-bold uppercase">{product.name}</span>
                                    </TableCell>
                                    <TableCell>
                                        <span className="text-xs uppercase font-bold text-muted-foreground">{product.category}</span>
                                    </TableCell>
                                    <TableCell>
                                        <span className="font-mono font-medium">${product.price}</span>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <span className={product.stock < 10 ? "text-red-500 font-bold" : ""}>{product.stock}</span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DeleteProductButton productId={product.id} />
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
