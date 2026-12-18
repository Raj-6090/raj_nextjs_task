import db from "@/lib/db";

export async function GET() {
  const products = db.prepare("SELECT * FROM products ORDER BY id DESC").all();
  return Response.json(products);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON" }, { status: 400 });
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const category = typeof body?.category === "string" ? body.category.trim() : "";
  const rawPrice = body?.price;
  const price =
    rawPrice === null || rawPrice === undefined || String(rawPrice).trim() === ""
      ? NaN
      : Number(rawPrice);

  if (!name) {
    return Response.json({ error: "Name is required" }, { status: 400 });
  }
  if (name.length > 100) {
    return Response.json({ error: "Name must be 100 characters or fewer" }, { status: 400 });
  }
  if (!category) {
    return Response.json({ error: "Category is required" }, { status: 400 });
  }
  if (category.length > 50) {
    return Response.json({ error: "Category must be 50 characters or fewer" }, { status: 400 });
  }
  if (!Number.isFinite(price)) {
    return Response.json({ error: "Price is required and must be a number" }, { status: 400 });
  }
  if (price < 0) {
    return Response.json({ error: "Price cannot be negative" }, { status: 400 });
  }

  const result = db
    .prepare("INSERT INTO products (name, category, price) VALUES (?, ?, ?)")
    .run(name, category, price);

  const created = db
    .prepare("SELECT * FROM products WHERE id = ?")
    .get(result.lastInsertRowid);

  return Response.json(created, { status: 201 });
}
