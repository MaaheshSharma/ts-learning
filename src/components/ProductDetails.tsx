import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getProductById } from "../api/products";
import { useCartDispatch } from "../context/CartContext";
import type { ProductDetail } from "../types/product";
import { formatPrice } from "../utils/formatPrice";
import ProductImage from "./ProductImage";

type FetchState =
  | { status: "idle" }
  | { status: "success"; loadedId: string; product: ProductDetail }
  | { status: "error"; loadedId: string; error: string };

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useCartDispatch();
  const navigate = useNavigate();
  const [fetchState, setFetchState] = useState<FetchState>({ status: "idle" });
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const added = Boolean(id && addedProductId === id);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!id) {
      return;
    }

    const controller = new AbortController();

    getProductById(id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setFetchState({ status: "success", loadedId: id, product: data });
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        const message =
          err instanceof Error ? err.message : "Product not found";
        setFetchState({ status: "error", loadedId: id, error: message });
      });

    return () => {
      controller.abort();
    };
  }, [id]);

  useEffect(() => {
    if (!addedProductId) return;
    const timer = setTimeout(() => setAddedProductId(null), 1500);
    return () => clearTimeout(timer);
  }, [addedProductId]);

  const addProductToCart = (item: ProductDetail) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: String(item.id),
        name: item.title,
        price: item.price,
        thumbnail: item.thumbnail,
      },
    });
  };

  if (!id) {
    return (
      <div className="p-8 text-center">
        <p className="mb-3 text-sm font-semibold text-rose-600">
          Product not found
        </p>
        <Link to="/" className="text-xs text-indigo-600 underline">
          ← Back to Catalogue
        </Link>
      </div>
    );
  }

  if (fetchState.status === "idle" || fetchState.loadedId !== id) {
    return (
      <div
        role="status"
        aria-atomic="true"
        className="p-8 text-center text-sm text-slate-500"
      >
        Loading product details...
      </div>
    );
  }

  if (fetchState.status === "error") {
    return (
      <div className="p-8 text-center">
        <p role="alert" className="mb-3 text-sm font-semibold text-rose-600">
          {fetchState.error}
        </p>
        <Link to="/" className="text-xs text-indigo-600 underline">
          ← Back to Catalogue
        </Link>
      </div>
    );
  }

  const { product } = fetchState;

  return (
    <div className="mx-auto max-w-4xl p-6 sm:p-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center text-xs font-semibold text-indigo-600 hover:text-indigo-800"
      >
        ← Back to Catalogue
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Left: Product Image */}
        <div className="aspect-square w-full overflow-hidden rounded-xl bg-slate-100">
          <ProductImage
            key={product.thumbnail}
            src={product.thumbnail}
            alt={product.title}
          />
        </div>

        {/* Right: Info & Actions */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold uppercase text-indigo-700">
              {product.category}
            </span>

            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {product.title}
            </h1>

            <div className="mt-3 flex items-center gap-4 text-xs font-medium text-slate-500">
              {product.rating !== undefined && (
                <span className="font-semibold text-amber-500">
                  ★ {product.rating}
                </span>
              )}
              {product.stock !== undefined && (
                <span>Stock: {product.stock} units</span>
              )}
            </div>

            {product.description && (
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>
            )}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4">
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-xs text-slate-500">Price</span>
              <span className="text-2xl font-extrabold text-slate-900">
                {formatPrice(product.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                addProductToCart(product);
                setAddedProductId(id);
              }}
              className={`w-full rounded-xl py-3 text-sm font-semibold text-white transition ${
                added
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>

            <button
              type="button"
              onClick={() => {
                addProductToCart(product);
                navigate("/playground");
              }}
              className="mt-3 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ⚡ Buy Now (Proceed to Checkout)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
