import { useCallback, useMemo, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { useCartDispatch } from "../context/CartContext";
import CatalogProductCard from "./CatalogProductCard";
import CartPreview from "./CartPreview";
import type { ApiProduct } from "../types/product";

type SortOrder = "default" | "price-asc" | "price-desc";

function shuffleArray<T>(items: T[]): T[] {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }
  return shuffled;
}

function ApiProducts() {
  const { products, loading, error, retry } = useProducts();
  const [shuffledIds, setShuffledIds] = useState<number[] | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");
  const dispatch = useCartDispatch();
  const handleAddToCart = useCallback(
    (product: ApiProduct) => {
      dispatch({
        type: "ADD_ITEM",
        payload: {
          thumbnail: product.thumbnail,
          id: String(product.id),
          name: product.title,
          price: product.price,
        },
      });
    },
    [dispatch],
  );

  const displayedProducts = useMemo(() => {
    if (!shuffledIds || shuffledIds.length !== products.length) {
      return products;
    }

    const byId = new Map(products.map((p) => [p.id, p]));
    const ordered: ApiProduct[] = [];
    for (const id of shuffledIds) {
      const match = byId.get(id);
      if (!match) {
        return products;
      }
      ordered.push(match);
    }
    return ordered;
  }, [products, shuffledIds]);

  const handleRefresh = () => {
    setShuffledIds(shuffleArray(displayedProducts.map((product) => product.id)));
    retry();
  };

  const categories = useMemo(() => {
    return Array.from(
      new Set(displayedProducts.map((product) => product.category)),
    );
  }, [displayedProducts]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    const matchingProducts = displayedProducts.filter((product) => {
      const matchesSearch =
        normalizedQuery === "" ||
        product.title.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    return sortOrder === "default"
      ? matchingProducts
      : [...matchingProducts].sort((a, b) =>
          sortOrder === "price-asc" ? a.price - b.price : b.price - a.price,
        );
  }, [displayedProducts, normalizedQuery, selectedCategory, sortOrder]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortOrder("default");
  };

  // 1. Loading State UI
  if (loading && products.length === 0) {
    return (
      <div
        role="status"
        aria-atomic="true"
        className="flex min-h-75 flex-col items-center justify-center py-16"
      >
        <div
          aria-hidden="true"
          className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"
        />

        <p className="mt-4 text-sm font-medium text-slate-600">
          Loading products...
        </p>
      </div>
    );
  }

  // 2. Error State UI
  if (error && products.length === 0) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <p className="font-semibold text-rose-700">Error loading products</p>

        <p role="alert" className="mt-1 text-sm text-rose-600">
          {error}
        </p>

        <button
          type="button"
          onClick={retry}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Try Again
        </button>
      </div>
    );
  }

  // 3. Products Catalogue UI
  return (
    <section className="mx-auto p-4 sm:p-6 lg:p-8">
      {/* 2-Column Layout: Left (Catalogue) & Right (Cart Preview) */}
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Left Column: Catalogue (3 of 4 columns on desktop) */}
        <div className="lg:col-span-3">
          <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Product Catalogue
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Browse our collection fetched live from DummyJSON API.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-[0.98]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <path d="M20 11a8.1 8.1 0 0 0-14.5-4L4 9" />
                <path d="M4 4v5h5" />
                <path d="M4 13a8.1 8.1 0 0 0 14.5 4L20 15" />
                <path d="M20 20v-5h-5" />
              </svg>
              Refresh products
            </button>
          </header>

          {loading && (
            <p role="status" className="mb-4 text-sm text-indigo-600">
              Refreshing products...
            </p>
          )}

          {error && products.length > 0 && (
            <p
              role="alert"
              className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800"
            >
              We couldn't refresh products. Showing previously loaded products.
            </p>
          )}

          {displayedProducts.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              No products available right now.
            </p>
          ) : (
            <>
              <div className="mb-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="product-search"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    Search products
                  </label>
                  <input
                    id="product-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search by title..."
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="category-filter"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    Category
                  </label>
                  <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(event) =>
                      setSelectedCategory(event.target.value)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm capitalize text-slate-800 focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="all">All categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sort-order"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    Sort by price
                  </label>
                  <select
                    id="sort-order"
                    value={sortOrder}
                    onChange={(event) =>
                      setSortOrder(event.target.value as SortOrder)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="default">Default order</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-slate-50 py-8 text-center">
                  <p className="text-sm text-slate-600">
                    No products match your search or filter.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <CatalogProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Column: Cart Preview (1 of 4 columns on large screens, sticky on scroll) */}
        <aside className="lg:col-span-1">
          <CartPreview className="lg:sticky lg:top-8" />
        </aside>
      </div>
    </section>
  );
}

export default ApiProducts;
