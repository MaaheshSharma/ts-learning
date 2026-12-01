import type { CartItem } from "../reducers/cartReducer";
import { formatPrice } from "../utils/formatPrice";

type CartPreviewProps = {
  items: CartItem[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

// totalItemCount aur subtotal yahan compute hote hain — ApiProducts ko
// alag se calculate nahi karna padta.
function CartPreview({ items, onIncrease, onDecrease, onRemove }: CartPreviewProps) {
  const totalItemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Cart Preview</h2>

        <span
          className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700"
          aria-live="polite"
          aria-atomic="true"
        >
          {totalItemCount} {totalItemCount === 1 ? "item" : "items"}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Your cart is empty</p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="font-medium text-slate-800">{item.name}</p>

                <p className="mt-1 text-xs text-slate-500">
                  {formatPrice(item.price)} each
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-lg border border-slate-200">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.name} quantity`}
                    disabled={item.quantity <= 1}
                    onClick={() => onDecrease(item.id)}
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
                    onClick={() => onIncrease(item.id)}
                    className="flex h-9 w-9 items-center justify-center rounded-r-lg text-lg hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${item.name} from cart`}
                  onClick={() => onRemove(item.id)}
                  className="text-sm font-medium text-rose-600 hover:text-rose-700 hover:underline"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <div className="mt-5 border-t border-slate-200 pt-4">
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
        </div>
      )}
    </section>
  );
}

export default CartPreview;

