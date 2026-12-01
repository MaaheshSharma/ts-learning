// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { OrderProvider, useOrders } from "./OrderContext";
import type { Order } from "../types/order";
import { ORDER_STORAGE_KEY } from "../utils/orderStorage";

const sampleOrder: Order = {
  id: "ORD-A1B2",
  date: "27 Nov 2026",
  items: [{ id: "1", name: "Keyboard", price: 75, quantity: 1 }],
  totalAmount: 75,
  status: "Pending",
  customer: {
    name: "Mahesh",
    email: "mahesh@example.com",
    phone: "9876543210",
    country: "india",
  },
};

function wrapper({ children }: { children: ReactNode }) {
  return <OrderProvider>{children}</OrderProvider>;
}

describe("OrderContext", () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("throws when useOrders is called outside OrderProvider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useOrders())).toThrow(
      "useOrders must be used within an OrderProvider",
    );
  });

  it("places, cancels, and persists orders", () => {
    const secondOrder: Order = {
      ...sampleOrder,
      id: "ORD-C3D4",
    };

    const { result, unmount } = renderHook(() => useOrders(), { wrapper });

    expect(result.current.orders).toEqual([]);

    act(() => {
      result.current.placeOrder(sampleOrder);
      result.current.placeOrder(secondOrder);
    });
    expect(result.current.orders).toEqual([secondOrder, sampleOrder]);

    act(() => {
      result.current.cancelOrder("ORD-A1B2");
    });
    expect(
      result.current.orders.find((o) => o.id === "ORD-A1B2")?.status,
    ).toBe("Cancelled");
    expect(
      result.current.orders.find((o) => o.id === "ORD-C3D4")?.status,
    ).toBe("Pending");

    unmount();

    const remounted = renderHook(() => useOrders(), { wrapper });
    expect(
      remounted.result.current.orders.find((o) => o.id === "ORD-A1B2")?.status,
    ).toBe("Cancelled");
  });

  it("syncs orders across browser tabs via storage events", () => {
    const { result } = renderHook(() => useOrders(), { wrapper });

    // Ignore unrelated storage key
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: "other-key" }));
    });
    expect(result.current.orders).toEqual([]);

    // Sync matching orders storage key
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify([sampleOrder]));
    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", { key: ORDER_STORAGE_KEY }),
      );
    });

    expect(result.current.orders).toEqual([sampleOrder]);
  });
});
