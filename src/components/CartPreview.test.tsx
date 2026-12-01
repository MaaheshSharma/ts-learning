// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CartPreview from "./CartPreview";
import * as CartContextModule from "../context/CartContext";
import type { CartState } from "../reducers/cartReducer";
import { MemoryRouter } from "react-router-dom";

function renderCartPreview() {
  return render(
    <MemoryRouter>
      <CartPreview />
    </MemoryRouter>,
  );
}

describe("CartPreview", () => {
  it("renders empty cart state correctly", () => {
    const mockDispatch = vi.fn();
    const emptyState: CartState = { items: [] };

    vi.spyOn(CartContextModule, "useCart").mockReturnValue({
      cartState: emptyState,
      dispatch: mockDispatch,
      totalItemCount: 0,
      subtotal: 0,
    });

    renderCartPreview();

    expect(screen.getByRole("heading", { name: "Cart Preview" })).toBeTruthy();
    expect(screen.getByText("Your cart is empty")).toBeTruthy();
    expect(screen.getByText("0 items")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Clear Cart" })).toBeNull();
  });

  it("renders items, handles increase, decrease, remove and clear cart actions", async () => {
    const user = userEvent.setup();
    const mockDispatch = vi.fn();

    const filledState: CartState = {
      items: [
        { id: "1", name: "Wireless Mouse", price: 25, quantity: 2 },
        { id: "2", name: "Keyboard", price: 75, quantity: 1 },
      ],
    };

    vi.spyOn(CartContextModule, "useCart").mockReturnValue({
      cartState: filledState,
      dispatch: mockDispatch,
      totalItemCount: 3,
      subtotal: 125,
    });

    renderCartPreview();

    expect(screen.getByText("3 items")).toBeTruthy();
    expect(screen.getByText("$125.00")).toBeTruthy();

    // Increase quantity of item 1
    const incButton = screen.getByRole("button", {
      name: "Increase Wireless Mouse quantity",
    });
    await user.click(incButton);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: "INCREASE_QUANTITY",
      payload: { id: "1" },
    });

    // Decrease quantity of item 1 (quantity 2, so enabled)
    const decButton = screen.getByRole("button", {
      name: "Decrease Wireless Mouse quantity",
    });
    expect((decButton as HTMLButtonElement).disabled).toBe(false);
    await user.click(decButton);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: "DECREASE_QUANTITY",
      payload: { id: "1" },
    });

    // Item 2 has quantity 1, so decrease should be disabled
    const decItem2 = screen.getByRole("button", {
      name: "Decrease Keyboard quantity",
    });
    expect((decItem2 as HTMLButtonElement).disabled).toBe(true);

    // Remove item
    const removeBtn = screen.getByRole("button", {
      name: "Remove Wireless Mouse from cart",
    });
    await user.click(removeBtn);
    expect(mockDispatch).toHaveBeenCalledWith({
      type: "REMOVE_ITEM",
      payload: { id: "1" },
    });

    // Clear cart
    const clearBtn = screen.getByRole("button", { name: "Clear Cart" });
    await user.click(clearBtn);
    expect(mockDispatch).toHaveBeenCalledWith({ type: "CLEAR_CART" });
  });

  it("displays singular '1 item' badge when totalItemCount is 1", () => {
    const mockDispatch = vi.fn();
    const singleItemState: CartState = {
      items: [{ id: "1", name: "Mouse", price: 25, quantity: 1 }],
    };

    vi.spyOn(CartContextModule, "useCart").mockReturnValue({
      cartState: singleItemState,
      dispatch: mockDispatch,
      totalItemCount: 1,
      subtotal: 25,
    });

    renderCartPreview();

    expect(screen.getByText("1 item")).toBeTruthy();
  });

  it("renders product thumbnail when provided", () => {
    const mockDispatch = vi.fn();
    const itemWithThumb: CartState = {
      items: [
        {
          id: "1",
          name: "Mouse",
          price: 25,
          quantity: 1,
          thumbnail: "https://example.com/mouse.jpg",
        },
      ],
    };

    vi.spyOn(CartContextModule, "useCart").mockReturnValue({
      cartState: itemWithThumb,
      dispatch: mockDispatch,
      totalItemCount: 1,
      subtotal: 25,
    });

    renderCartPreview();

    const img = screen.getByRole("img", { name: "Mouse" });
    expect(img).toBeTruthy();
    expect(img.getAttribute("src")).toBe("https://example.com/mouse.jpg");
  });
});
