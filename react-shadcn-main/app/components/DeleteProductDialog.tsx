import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { IdProduct } from "../lib/types"
import { Button } from "@/components/ui/button"
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function DeleteProductDialog({ ids }: { ids: IdProduct[] }) {
  const [open, setOpen] = useState(false);

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (ids: IdProduct[]) => {
      const response = await fetch('/api/products', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids }),
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setOpen(false);
      toast.success("Product(s) deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete product(s)");
      setOpen(false);
    }
  })

  function handleDelete() {
    mutation.mutate(ids);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="border rounded p-1">🗑️</DialogTrigger>
      <DialogContent className="bg-gray-100">
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone.
          </DialogDescription>
          <Button className="mt-4 border" onClick={handleDelete}> Yes </Button>
          <Button className="mt-4 bg-red-600 hover:bg-red-700 text-white"> No </Button>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
