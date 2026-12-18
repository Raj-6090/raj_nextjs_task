import { formatDate, formatPrice } from "@/lib/format";
import { Avatar, CategoryBadge, RowActions } from "./ProductParts";

// Laptop layout: a table with one row per product.
export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="bg-zinc-50 text-xs font-semibold uppercase tracking-wide text-zinc-500">
          <tr>
            <th scope="col" className="px-5 py-3">Product</th>
            <th scope="col" className="px-5 py-3">Category</th>
            <th scope="col" className="px-5 py-3 text-right">Price</th>
            <th scope="col" className="px-5 py-3">Added</th>
            <th scope="col" className="px-5 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {products.map((p) => (
            <tr key={p.id} className="transition hover:bg-zinc-50">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <Avatar product={p} />
                  <span className="max-w-xs break-words font-medium text-zinc-900">
                    {p.name}
                  </span>
                </div>
              </td>
              <td className="px-5 py-3">
                <CategoryBadge category={p.category} />
              </td>
              <td className="whitespace-nowrap px-5 py-3 text-right font-semibold tabular-nums text-zinc-900">
                {formatPrice(p.price)}
              </td>
              <td className="whitespace-nowrap px-5 py-3 text-zinc-500">
                {formatDate(p.created_at)}
              </td>
              <td className="px-3 py-3">
                <div className="flex justify-end">
                  <RowActions product={p} onEdit={onEdit} onDelete={onDelete} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
