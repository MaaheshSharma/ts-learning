import { useCart } from "../context/CartContext";
import ProductImage from "./ProductImage";
import { formatPrice } from "../utils/formatPrice";
import { Link } from "react-router-dom";

type CartPreviewProps = {
  className?: string;
};

export default function CartPreview({ className = "" }: CartPreviewProps) {
  const { cartState, dispatch, totalItemCount, subtotal } = useCart();

  return (
    <section
      className={`flex max-h-[calc(100vh-4rem)] flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}
    >
      <div className="flex shrink-0 items-center justify-between gap-3">
        <div className="flex gap-3 items-center">
          <h2 className="text-xl font-bold text-slate-900">Cart Preview</h2>
          <span
            className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs text-indigo-700"
            aria-live="polite"
            aria-atomic="true"
          >
            {totalItemCount} {totalItemCount === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {cartState.items.length > 0 && (
            <button
              type="button"
              onClick={() => dispatch({ type: "CLEAR_CART" })}
              className="rounded-lg border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
              Clear Cart
            </button>
          )}
        </div>
      </div>

      {cartState.items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Your cart is empty</p>
      ) : (
        <ul className="mt-4 flex-1 min-h-0 divide-y divide-slate-100 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {cartState.items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3 min-w-0">
                {item.thumbnail ? (
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                    <ProductImage alt={item.name} src={item.thumbnail} />
                  </div>
                ) : null}

                <div className="min-w-0">
                  <p className="text-sm text-slate-800">{item.name}</p>

                  <p className="mt-1 text-xs text-slate-500">
                    {formatPrice(item.price)} each
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3">
                <div className="flex items-center rounded-lg border border-slate-200">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name} quantity`}
                    disabled={item.quantity <= 1}
                    onClick={() =>
                      dispatch({
                        type: "DECREASE_QUANTITY",
                        payload: { id: item.id },
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-l-lg text-lg hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    −
                  </button>

                  <span className="min-w-9 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    aria-label={`Increase ${item.name} quantity`}
                    onClick={() =>
                      dispatch({
                        type: "INCREASE_QUANTITY",
                        payload: { id: item.id },
                      })
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-r-lg text-lg hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${item.name} from cart`}
                  onClick={() =>
                    dispatch({
                      type: "REMOVE_ITEM",
                      payload: { id: item.id },
                    })
                  }
                  className="text-xs text-rose-600 hover:text-rose-700 hover:underline"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {cartState.items.length > 0 && (
        <div className="mt-auto shrink-0 border-t border-slate-200 pt-4 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold text-slate-700">
              Subtotal
            </span>

            <span className="text-xl font-bold text-slate-900">
              {formatPrice(subtotal)}
            </span>
          </div>

          <p className="mt-1 text-xs text-slate-500">
            Taxes and shipping are not included.
          </p>
          <Link
            to="/playground"
            className="mt-4 block w-full rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            Proceed to Checkout →
          </Link>
        </div>
      )}
    </section>
  );
}

export { CartPreview };
