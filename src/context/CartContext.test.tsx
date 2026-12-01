// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { CartProvider, useCart, useCartDispatch } from "./CartContext";
import { CART_STORAGE_KEY } from "../utils/cartStorage";

function wrapper({ children }: { children: ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}

describe("CartContext", () => {
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("throws when useCart or useCartDispatch is called outside CartProvider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useCart())).toThrow(
      "useCart must be used within a CartProvider",
    );
    expect(() => renderHook(() => useCartDispatch())).toThrow(
      "useCartDispatch must be used within a CartProvider",
    );
  });

  it("exposes dispatch via useCartDispatch without needing cart state", () => {
    const { result } = renderHook(
      () => ({ cart: useCart(), dispatch: useCartDispatch() }),
      { wrapper },
    );

    act(() => {
      result.current.dispatch({
        type: "ADD_ITEM",
        payload: { id: "10", name: "Dispatch Item", price: 12 },
      });
    });

    expect(result.current.cart.totalItemCount).toBe(1);
    expect(result.current.cart.subtotal).toBe(12);
  });

  it("rounds floating-point subtotals to 2 decimal places and syncs cross-tab storage events", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.dispatch({
        type: "ADD_ITEM",
        payload: { id: "1", name: "Item A", price: 0.1 },
      });
      result.current.dispatch({
        type: "ADD_ITEM",
        payload: { id: "2", name: "Item B", price: 0.2 },
      });
    });

    expect(result.current.subtotal).toBe(0.3);
    expect(result.current.totalItemCount).toBe(2);

    // Ignore unrelated storage key updates
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: "other-key" }));
    });
    expect(result.current.totalItemCount).toBe(2);

    // Sync matching cart key update from another tab
    localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify({
        items: [{ id: "9", name: "Tab 2 Item", price: 40, quantity: 3 }],
      }),
    );

    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", { key: CART_STORAGE_KEY }),
      );
    });

    expect(result.current.totalItemCount).toBe(3);
    expect(result.current.subtotal).toBe(120);
  });
});
