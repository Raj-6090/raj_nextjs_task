import { categoryStyle } from "@/lib/format";

export function CategoryBadge({ category }) {
  return (
    <span
      className={`inline-block max-w-full truncate rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${categoryStyle(
        category
      ).badge}`}
    >
      {category}
    </span>
  );
}

export function Avatar({ product }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-bold uppercase ${categoryStyle(
        product.category
      ).avatar}`}
    >
      {product.name.trim().charAt(0)}
    </span>
  );
}

export function DeleteButton({ product, onDelete, compact = false }) {
  return (
    <button
      type="button"
      onClick={() => onDelete(product)}
      aria-label={`Delete ${product.name}`}
      title="Delete"
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-medium text-zinc-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 ${
        compact ? "p-2" : "px-2.5 py-1.5"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
      </svg>
      {!compact && "Delete"}
    </button>
  );
}
