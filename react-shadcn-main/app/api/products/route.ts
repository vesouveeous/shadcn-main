// app/api/products/route.ts
import { NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { Product } from "@/app/lib/types";

// data mocked di server side
const DATA_FILE = path.join(process.cwd(), "app/lib/mockdata.json");

export async function GET() {
  const file = await readFile(DATA_FILE, "utf-8");
  const products = JSON.parse(file);
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const body = await req.json();
  const file = await readFile(DATA_FILE, "utf-8");
  const products = JSON.parse(file);

  const newProduct = { id: Date.now(), ...body }; 
  products.push(newProduct);

  await writeFile(DATA_FILE, JSON.stringify(products, null, 2));
  return NextResponse.json(newProduct, { status: 201 });
}

export async function DELETE(req: Request) {
  try {
    console.log("DELETE request received");
    const body = await req.json(); // Expect { ids: [1, 5, 7] }
    console.log("body ids", body.ids);
    if (!body.ids || !Array.isArray(body.ids)) {
      return NextResponse.json(
        { message: "Invalid request, 'ids' array required" },
        { status: 400 }
      );
    }

    const idsToDelete = body.ids.map((id: number) => Number(id));

    const file = await readFile(DATA_FILE, "utf-8");
    let products = JSON.parse(file);

    products = products.filter((p: Product) => !idsToDelete.includes(p.id));

    await writeFile(DATA_FILE, JSON.stringify(products, null, 2));

    return NextResponse.json({ message: "Deleted", deletedIds: idsToDelete });
  } catch (err) {
    return NextResponse.json(
      { message: "Error deleting products", error: (err as any).message },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json(); // { id, name, price, category }
    if (!body.id) {
      return NextResponse.json({ message: "Product id is required" }, { status: 400 });
    }

    const file = await readFile(DATA_FILE, "utf-8");
    const products: Product[] = JSON.parse(file);

    const index = products.findIndex((p) => p.id === body.id);
    if (index === -1) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    products[index] = { ...products[index], ...body };
    await writeFile(DATA_FILE, JSON.stringify(products, null, 2));

    return NextResponse.json(products[index]);
  } catch (err) {
    return NextResponse.json({ message: "Error updating product", error: (err as any).message }, { status: 500 });
  }
}
