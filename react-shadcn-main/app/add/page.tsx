import { NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";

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

  const randomId = Math.floor(Math.random() * 1000000);

  const newProduct = { id: randomId, ...body }; // generate a random id
  products.push(newProduct);

  await writeFile(DATA_FILE, JSON.stringify(products, null, 2));
  return NextResponse.json(newProduct, { status: 201 });
}

export async function DELETE(req: Request) {
  try {
    console.log("DELETE request received");
    const body = await req.json();
    if (!body.ids || !Array.isArray(body.ids)) {
      return NextResponse.json({ message: "Invalid request, 'ids' array required" }, { status: 400 });
    }

    const idsToDelete = body.ids.map((id: any) => Number(id));

    const file = await readFile(DATA_FILE, "utf-8");
    let products = JSON.parse(file);

    products = products.filter((p: any) => !idsToDelete.includes(p.id));

    await writeFile(DATA_FILE, JSON.stringify(products, null, 2));

    return NextResponse.json({ message: "Deleted", deletedIds: idsToDelete });
  } catch (err) {
    return NextResponse.json({ message: "Error deleting products", error: (err as any).message }, { status: 500 });
  }
}
