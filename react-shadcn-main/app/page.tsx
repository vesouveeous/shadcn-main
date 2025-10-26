"use client"
import { columns, ProductTable } from "./components/ProductTables"
import { useQuery } from "@tanstack/react-query";
import { Toaster } from "sonner";

export default function Home() {

  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    },
    initialData: [
    ]
  })

  return (
    <>
      <div className="w-full p-12 bg-primary">
        <div className="">
          <ProductTable columns={columns} data={data} isLoading={isLoading} />
        </div>
        <Toaster />
      </div>
    </>
  )
}

