import db from "@/lib/db";

export async function DELETE(_request, { params }) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId < 1) {
    return Response.json({ error: "Invalid product id" }, { status: 400 });
  }

  const result = db.prepare("DELETE FROM products WHERE id = ?").run(productId);

  if (result.changes === 0) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  return new Response(null, { status: 204 });
}
