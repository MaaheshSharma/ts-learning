// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { CartItem } from "../reducers/cartReducer";
import CartPreview from "./CartPreview";

describe("CartPreview", () => {
  it("shows the empty cart state without a subtotal", () => {
    render(
      <CartPreview
        items={[]}
        onIncrease={vi.fn()}
        onDecrease={vi.fn()}
        onRemove={vi.fn()}
      />,
    );

    expect(screen.getByText("0 items")).toBeTruthy();
    expect(screen.getByText("Your cart is empty")).toBeTruthy();
    expect(screen.queryByText("Subtotal")).toBeNull();
  });

  it("shows cart totals and reports quantity and remove actions", () => {
    const items: CartItem[] = [
      { id: "mouse", name: "Wireless Mouse", price: 25, quantity: 2 },
      { id: "cable", name: "USB Cable", price: 8.5, quantity: 1 },
    ];
    const onIncrease = vi.fn();
    const onDecrease = vi.fn();
    const onRemove = vi.fn();

    render(
      <CartPreview
        items={items}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemove={onRemove}
      />,
    );

    expect(screen.getByText("3 items")).toBeTruthy();
    expect(screen.getByText("$25.00 each")).toBeTruthy();
    expect(screen.getByText("$8.50 each")).toBeTruthy();
    expect(screen.getByText("$58.50")).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: "Increase Wireless Mouse quantity" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Decrease Wireless Mouse quantity" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Remove USB Cable from cart" }),
    );

    expect(onIncrease).toHaveBeenCalledWith("mouse");
    expect(onDecrease).toHaveBeenCalledWith("mouse");
    expect(onRemove).toHaveBeenCalledWith("cable");
    expect(
      (screen.getByRole("button", {
        name: "Decrease USB Cable quantity",
      }) as HTMLButtonElement).disabled,
    ).toBe(true);
  });
});
