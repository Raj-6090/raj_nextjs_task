import db from "@/lib/db";
import { validateProduct } from "@/lib/validate";

function parseId(id) {
  const productId = Number(id);
  return Number.isInteger(productId) && productId >= 1 ? productId : null;
}

export async function PUT(request, { params }) {
  const productId = parseId((await params).id);
  if (productId === null) {
    return Response.json({ error: "Invalid product id" }, { status: 400 });
  }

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
    .prepare("UPDATE products SET name = ?, category = ?, price = ? WHERE id = ?")
    .run(value.name, value.category, value.price, productId);

  if (result.changes === 0) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  const updated = db.prepare("SELECT * FROM products WHERE id = ?").get(productId);
  return Response.json(updated);
}

export async function DELETE(_request, { params }) {
  const productId = parseId((await params).id);
  if (productId === null) {
    return Response.json({ error: "Invalid product id" }, { status: 400 });
  }

  const result = db.prepare("DELETE FROM products WHERE id = ?").run(productId);

  if (result.changes === 0) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}
