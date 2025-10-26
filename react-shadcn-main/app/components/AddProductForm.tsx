import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { Product } from "../lib/types"
import { toast } from "sonner"

export function AddProductForm() {
  const [formData, setFormData] = useState<Omit<Product, "id">>({
    name: "",
    category: "",
    price: 0,
    created_at: new Date().toISOString()
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
      created_at: new Date().toISOString(),
    }))
    console.log(formData);
  }

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (product: Omit<Product, "id">) => {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });
    },
    onSuccess: () => {
      toast.success("Product added successfully");
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setOpen(false);
    },
    onError: () => {
      toast.error("Failed to add product");
    }
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate(formData);
  }


  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="border rounded p-1">Add Product</DialogTrigger>
      <DialogContent className="bg-gray-100">
        <DialogHeader>
          <DialogTitle>Add new product</DialogTitle>
        </DialogHeader>

        <Input placeholder="Product Name" className="mb-4" onChange={handleChange} name="name" />
        <Input placeholder="Category" className="mb-4" onChange={handleChange} name="category" />
        <Input placeholder="Price" className="mb-4 no-spin" onChange={handleChange} type="number" name="price" />

        <Button className="mt-4 border" onClick={handleSubmit}> Add Product </Button>
      </DialogContent>
    </Dialog>
  )
}
