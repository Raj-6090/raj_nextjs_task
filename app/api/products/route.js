import db from "@/lib/db";
import { validateProduct } from "@/lib/validate";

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

  const { error, value } = validateProduct(body);
  if (error) {
    return Response.json({ error }, { status: 400 });
  }

  const result = db
    .prepare("INSERT INTO products (name, category, price) VALUES (?, ?, ?)")
    .run(value.name, value.category, value.price);

  const created = db
    .prepare("SELECT * FROM products WHERE id = ?")
    .get(result.lastInsertRowid);

  return Response.json(created, { status: 201 });
}
