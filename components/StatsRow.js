import { formatPrice } from "@/lib/format";

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
        {label}
      </p>
      <p className="mt-1 truncate text-xl font-bold tabular-nums text-zinc-900 sm:text-2xl">
        {value}
      </p>
    </div>
  );
}

// Summary of the whole list (not affected by the filters).
export default function StatsRow({ products }) {
  const total = products.length;
  const categories = new Set(products.map((p) => p.category)).size;
  const average = total
    ? products.reduce((sum, p) => sum + Number(p.price), 0) / total
    : 0;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
      <Stat label="Products" value={total} />
      <Stat label="Categories" value={categories} />
      <div className="col-span-2 sm:col-span-1">
        <Stat label="Average price" value={formatPrice(average)} />
      </div>
    </div>
  );
}
