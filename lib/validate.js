// Shared by POST and PUT. Returns { error } or { value }.
export function validateProduct(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const category = typeof body?.category === "string" ? body.category.trim() : "";
  const rawPrice = body?.price;
  const price =
    rawPrice === null || rawPrice === undefined || String(rawPrice).trim() === ""
      ? NaN
      : Number(rawPrice);

  if (!name) return { error: "Name is required" };
  if (name.length > 100) return { error: "Name must be 100 characters or fewer" };
  if (!category) return { error: "Category is required" };
  if (category.length > 50) return { error: "Category must be 50 characters or fewer" };
  if (!Number.isFinite(price)) return { error: "Price is required and must be a number" };
  if (price < 0) return { error: "Price cannot be negative" };

  return { value: { name, category, price } };
}
