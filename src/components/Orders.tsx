import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useOrders } from "../context/OrderContext";
import type { OrderStatus } from "../types/order";
import { getCountryLabel } from "../utils/countries";
import { formatPrice } from "../utils/formatPrice";
import ProductImage from "./ProductImage";

function getStatusBadgeClass(status: OrderStatus) {
  switch (status) {
    case "Pending":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "Shipped":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "Delivered":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "Cancelled":
      return "bg-rose-100 text-rose-800 border-rose-200";
  }
}

const FILTER_TABS: ("All" | OrderStatus)[] = [
  "All",
  "Pending",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export default function Orders() {
  const { orders, cancelOrder } = useOrders();
  const [activeFilter, setActiveFilter] = useState<"All" | OrderStatus>("All");
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  // Filtered orders memoize karo taaki performance top-notch rahe
  const filteredOrders = useMemo(() => {
    if (activeFilter === "All") return orders;
    return orders.filter((order) => order.status === activeFilter);
  }, [orders, activeFilter]);

  return (
    <div className="mx-auto max-w-4xl p-6 sm:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Order History
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Track and manage your past purchases
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={activeFilter === tab}
              onClick={() => {
                setActiveFilter(tab);
                setConfirmCancelId(null);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                activeFilter === tab
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Empty State (Jab koi order na ho) */}
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600"
          >
            📦
          </div>
          <h2 className="text-base font-bold text-slate-900">No orders yet</h2>
          <p className="mt-1 text-xs text-slate-500">
            You haven't placed any orders so far.
          </p>
          <Link
            to="/"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            ← Browse Catalogue
          </Link>
        </div>
      ) : filteredOrders.length === 0 ? (
        /* 2. Filter Empty State */
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
          No orders with status <strong>"{activeFilter}"</strong> found.
        </div>
      ) : (
        /* 3. Orders List */
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const isConfirming = confirmCancelId === order.id;

            return (
              <article
                key={order.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:shadow-sm"
              >
                {/* Order Card Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/60 px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-slate-900">
                      {order.id}
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500">{order.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClass(
                        order.status,
                      )}`}
                    >
                      {order.status}
                    </span>

                    {/* Inline 2-step Cancel Confirmation */}
                    {order.status !== "Cancelled" &&
                      order.status !== "Delivered" &&
                      (isConfirming ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={`Confirm cancel order ${order.id}`}
                            onClick={() => {
                              cancelOrder(order.id);
                              setConfirmCancelId(null);
                            }}
                            className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-rose-700"
                          >
                            Confirm Cancel
                          </button>
                          <button
                            type="button"
                            aria-label={`Keep order ${order.id}`}
                            onClick={() => setConfirmCancelId(null)}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          >
                            Keep
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          aria-label={`Cancel order ${order.id}`}
                          onClick={() => setConfirmCancelId(order.id)}
                          className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                        >
                          Cancel Order
                        </button>
                      ))}
                  </div>
                </div>

                {/* Order Items */}
                <div className="divide-y divide-slate-100 p-5">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {item.thumbnail && (
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                            <ProductImage alt={item.name} src={item.thumbnail} />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {formatPrice(item.price)} × {item.quantity}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 text-xs font-bold text-slate-900">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Order Card Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/40 px-5 py-3 text-xs">
                  <span className="min-w-0 wrap-break-word text-slate-500">
                    Deliver to:{" "}
                    <strong className="text-slate-700">
                      {order.customer.name} (
                      {getCountryLabel(order.customer.country)})
                    </strong>
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">Total:</span>
                    <span className="text-sm font-extrabold text-slate-900">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
