import type { Order, OrderStatus } from "../types/order";
import { isCartItem } from "./cartStorage";
import { isRecord } from "./validation";

export const ORDER_STORAGE_KEY = "react-ts-learning-orders";

const VALID_STATUSES: ReadonlySet<OrderStatus> = new Set([
  "Pending",
  "Shipped",
  "Delivered",
  "Cancelled",
]);

function isOrderCustomer(value: unknown): value is Order["customer"] {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    typeof value.email === "string" &&
    value.email.trim().length > 0 &&
    typeof value.phone === "string" &&
    value.phone.trim().length > 0 &&
    typeof value.country === "string" &&
    value.country.trim().length > 0
  );
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    typeof value.date === "string" &&
    value.date.trim().length > 0 &&
    Array.isArray(value.items) &&
    value.items.length > 0 &&
    value.items.every(isCartItem) &&
    typeof value.totalAmount === "number" &&
    Number.isFinite(value.totalAmount) &&
    value.totalAmount >= 0 &&
    typeof value.status === "string" &&
    VALID_STATUSES.has(value.status as OrderStatus) &&
    isOrderCustomer(value.customer)
  );
}

/** Loads and validates persisted orders from localStorage, dropping corrupted entries. */
export function loadOrders(): Order[] {
  try {
    const saved = localStorage.getItem(ORDER_STORAGE_KEY);
    if (!saved) {
      return [];
    }

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const seenIds = new Set<string>();
    return parsed.filter(isOrder).filter((order) => {
      if (seenIds.has(order.id)) {
        return false;
      }
      seenIds.add(order.id);
      return true;
    });
  } catch {
    return [];
  }
}

/** Persists order history to localStorage without crashing if storage is unavailable. */
export function saveOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Keep session usable if storage is full or disabled.
  }
}
