// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Order } from "../types/order";
import { loadOrders, saveOrders } from "./orderStorage";

const ORDER_STORAGE_KEY = "react-ts-learning-orders";

function makeValidOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: "ORD-1001",
    date: "27 Nov 2026",
    items: [{ id: "1", name: "Mouse", price: 25, quantity: 2 }],
    totalAmount: 50,
    status: "Pending",
    customer: {
      name: "Mahesh",
      email: "mahesh@example.com",
      phone: "9876543210",
      country: "india",
    },
    ...overrides,
  };
}

describe("orderStorage", () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("returns empty array when nothing is saved, JSON is invalid, or payload is not an array", () => {
    expect(loadOrders()).toEqual([]);

    localStorage.setItem(ORDER_STORAGE_KEY, "{not-valid-json");
    expect(loadOrders()).toEqual([]);

    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify({ broken: true }));
    expect(loadOrders()).toEqual([]);
  });

  it("filters out invalid orders and deduplicates repeated order IDs", () => {
    const valid = makeValidOrder();
    const duplicate = makeValidOrder({ totalAmount: 99 });

    const payload = [
      valid,
      duplicate,
      null,
      "not-an-order",
      makeValidOrder({ id: "   " }),
      makeValidOrder({ id: "ORD-EMPTY-DATE", date: "   " }),
      makeValidOrder({ id: "ORD-EMPTY-ITEMS", items: [] }),
      makeValidOrder({ id: "ORD-BAD-STATUS", status: "Unknown" as Order["status"] }),
      makeValidOrder({ id: "ORD-BAD-TOTAL", totalAmount: -10 }),
      makeValidOrder({
        id: "ORD-BAD-CUSTOMER",
        customer: null as unknown as Order["customer"],
      }),
      makeValidOrder({
        id: "ORD-BLANK-CUSTOMER",
        customer: {
          name: "  ",
          email: "a@b.com",
          phone: "9876543210",
          country: "india",
        },
      }),
      makeValidOrder({
        id: "ORD-BAD-ITEMS",
        items: [{ id: "", name: "", price: -1, quantity: 0 }],
      }),
    ];

    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(payload));
    expect(loadOrders()).toEqual([valid]);
  });

  it("saves orders and handles storage read/write failures gracefully", () => {
    const valid = makeValidOrder();
    saveOrders([valid]);
    expect(loadOrders()).toEqual([valid]);

    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Blocked");
    });
    expect(loadOrders()).toEqual([]);

    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("QuotaExceeded");
    });
    expect(() => saveOrders([valid])).not.toThrow();
  });
});
