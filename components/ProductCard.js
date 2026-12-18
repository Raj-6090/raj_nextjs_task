import { formatPrice } from "@/lib/format";
import { Avatar, CategoryBadge, RowActions } from "./ProductParts";

// Phone layout: one compact card per product.
export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm">
      <Avatar product={product} />
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-zinc-900">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center gap-2">
          <CategoryBadge category={product.category} />
        </div>
      </div>
      <div className="text-right">
        <p className="text-base font-bold tabular-nums text-zinc-900">
          {formatPrice(product.price)}
        </p>
      </div>
      <RowActions product={product} onEdit={onEdit} onDelete={onDelete} />
    </li>
  );
}

export function ProductListSkeleton() {
  return (
    <ul aria-hidden="true" className="space-y-3">
      {[0, 1, 2, 3].map((n) => (
        <li
          key={n}
          className="flex animate-pulse items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm"
        >
          <div className="h-10 w-10 rounded-xl bg-zinc-200" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/2 rounded bg-zinc-200" />
            <div className="h-4 w-20 rounded-full bg-zinc-200" />
          </div>
          <div className="h-5 w-20 rounded bg-zinc-200" />
        </li>
      ))}
    </ul>
  );
}
