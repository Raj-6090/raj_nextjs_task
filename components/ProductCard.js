// Full class strings (not built dynamically) so Tailwind can find them.
const badgeColors = [
  "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
  "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "bg-amber-50 text-amber-800 ring-amber-600/20",
  "bg-rose-50 text-rose-700 ring-rose-600/20",
  "bg-sky-50 text-sky-700 ring-sky-600/20",
  "bg-violet-50 text-violet-700 ring-violet-600/20",
];

// The same category always gets the same color.
function badgeClass(category) {
  let hash = 0;
  for (const ch of category.toLowerCase()) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return badgeColors[hash % badgeColors.length];
}

export function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function ProductCardSkeleton() {
  return (
    <li
      aria-hidden="true"
      className="animate-pulse rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
    >
      <div className="h-5 w-20 rounded-full bg-zinc-200" />
      <div className="mt-4 h-5 w-3/4 rounded bg-zinc-200" />
      <div className="mt-8 flex items-end justify-between border-t border-zinc-100 pt-4">
        <div className="h-7 w-24 rounded bg-zinc-200" />
        <div className="h-8 w-16 rounded-lg bg-zinc-200" />
      </div>
    </li>
  );
}

export default function ProductCard({ product, onDelete }) {
  return (
    <li className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <span
          className={`inline-block max-w-full truncate rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${badgeClass(
            product.category
          )}`}
        >
          {product.category}
        </span>
        <h3 className="mt-3 break-words text-base font-semibold leading-snug text-zinc-900">
          {product.name}
        </h3>
      </div>

      <div className="mt-6 flex items-end justify-between gap-3 border-t border-zinc-100 pt-4">
        <div>
          <p className="text-xs text-zinc-500">Price</p>
          <p className="text-xl font-bold text-zinc-900">
            {formatPrice(product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onDelete(product)}
          aria-label={`Delete ${product.name}`}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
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
          Delete
        </button>
      </div>
    </li>
  );
}
