"use client";

import { useState } from "react";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { createProduct, deleteProduct, updateProduct } from "@/app/actions/shop";
import { ProductCard } from "@/components/features/shop/ProductCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function AdminShopManager({ products }: { products: any[] }) {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const res = await createProduct(formData);
        if (res.error) toast.error(res.error);
        else {
            toast.success("Product added");
            setIsCreateOpen(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this product?")) return;
        const res = await deleteProduct(id);
        if (res.error) toast.error(res.error);
        else toast.success("Product deleted");
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-heading font-black italic uppercase">Manage <span className="text-primary">Shop</span></h2>
                    <p className="text-muted-foreground">Add, edit, or remove gear.</p>
                </div>

                <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 font-bold uppercase"><Plus className="w-4 h-4" /> Add Product</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader><DialogTitle>Add New Product</DialogTitle></DialogHeader>
                        <form onSubmit={handleCreate} className="space-y-4 py-4">
                            <div className="grid gap-2">
                                <Label>Name</Label>
                                <Input name="name" required placeholder="Product Name" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label>Price ($)</Label>
                                    <Input name="price" type="number" step="0.01" required placeholder="0.00" />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Category</Label>
                                    <Select name="category" defaultValue="Gear">
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Gloves">Gloves</SelectItem>
                                            <SelectItem value="Equipment">Equipment</SelectItem>
                                            <SelectItem value="Apparel">Apparel</SelectItem>
                                            <SelectItem value="Protection">Protection</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Product Image</Label>
                                <Input name="file" type="file" accept="image/*" required />
                            </div>
                            <Button type="submit" className="w-full font-bold uppercase">Add Product</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <div key={product.id} className="relative group">
                        <ProductCard
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            category={product.category}
                            image={product.images ? product.images[0] : product.image}
                        />

                        {/* Admin Overlays */}
                        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <Button size="icon" variant="destructive" onClick={() => handleDelete(product.id)}>
                                <Trash2 className="w-4 h-4" />
                            </Button>
                            {/* Edit could be a dialog too, omitting for brevity but structure is similar */}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
