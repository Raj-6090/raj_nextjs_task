export function formatPrice(price) {
  return `₹${Number(price).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// SQLite stores created_at as "YYYY-MM-DD HH:MM:SS" in UTC.
export function formatDate(value) {
  if (!value) return "";
  const date = new Date(`${value.replace(" ", "T")}Z`);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Full class strings (not built dynamically) so Tailwind can find them.
const categoryStyles = [
  { badge: "bg-indigo-50 text-indigo-700 ring-indigo-600/20", avatar: "bg-indigo-100 text-indigo-700" },
  { badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/20", avatar: "bg-emerald-100 text-emerald-700" },
  { badge: "bg-amber-50 text-amber-800 ring-amber-600/20", avatar: "bg-amber-100 text-amber-800" },
  { badge: "bg-rose-50 text-rose-700 ring-rose-600/20", avatar: "bg-rose-100 text-rose-700" },
  { badge: "bg-sky-50 text-sky-700 ring-sky-600/20", avatar: "bg-sky-100 text-sky-700" },
  { badge: "bg-violet-50 text-violet-700 ring-violet-600/20", avatar: "bg-violet-100 text-violet-700" },
];

// The same category always gets the same color.
export function categoryStyle(category) {
  let hash = 0;
  for (const ch of category.toLowerCase()) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return categoryStyles[hash % categoryStyles.length];
}
