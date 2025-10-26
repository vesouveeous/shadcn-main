import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Product } from "../lib/types";

export function EditProductDialog({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: product.name, price: product.price, category: product.category });

  const queryClient = useQueryClient();
  console.log("Editing product:", product);

  const mutation = useMutation({
    mutationFn: async (updatedProduct: typeof form & { id: number }) => {
      const response = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });
      if (!response.ok) throw new Error("Failed to update product");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setOpen(false);
      toast.success("Product updated");
    },
    onError: () => {
      toast.error("Failed to update product");
    },
  });
  function handleSubmit() {
    mutation.mutate({ ...form, id: product.id });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">✏️</Button>
      </DialogTrigger>
      <DialogContent className="bg-gray-100">
        <DialogHeader>
          <DialogTitle>Editing</DialogTitle>
          <Input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          />
          <Input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <div className="flex gap-2 mt-2">
            <Button onClick={handleSubmit} className="border">Save</Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>Cancel</Button>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

