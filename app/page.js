import ProductsView from "@/components/ProductsView";

export default function Home() {
  return (
    <>
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-5">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
              <path d="M3 8l9 5 9-5M12 13v8" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight text-zinc-900 sm:text-2xl">
              Product Listing
            </h1>
            <p className="text-sm text-zinc-500">
              Browse, search, sort, add and delete products.
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-zinc-50 text-zinc-900">
        <ProductsView />
      </main>
    </>
  );
}
