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

function IconButton({ label, onClick, hoverClass, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 ${hoverClass}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-[18px] w-[18px]"
      >
        {children}
      </svg>
    </button>
  );
}

// Icon-only Edit and Delete buttons shown on every product.
export function RowActions({ product, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-1">
      <IconButton
        label={`Edit ${product.name}`}
        onClick={() => onEdit(product)}
        hoverClass="hover:bg-indigo-50 hover:text-indigo-600"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z" />
      </IconButton>
      <IconButton
        label={`Delete ${product.name}`}
        onClick={() => onDelete(product)}
        hoverClass="hover:bg-red-50 hover:text-red-600"
      >
        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
      </IconButton>
    </div>
  );
}
