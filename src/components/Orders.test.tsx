// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import Orders from "./Orders";
import * as OrderContextModule from "../context/OrderContext";
import type { Order } from "../types/order";

function renderOrders() {
  return render(
    <MemoryRouter>
      <Orders />
    </MemoryRouter>,
  );
}

const sampleOrders: Order[] = [
  {
    id: "ORD-101",
    date: "27 Nov 2026",
    items: [
      {
        id: "1",
        name: "Wireless Mouse",
        price: 25,
        quantity: 2,
        thumbnail: "https://example.com/mouse.jpg",
      },
    ],
    totalAmount: 50,
    status: "Pending",
    customer: {
      name: "Mahesh",
      email: "mahesh@example.com",
      phone: "9876543210",
      country: "india",
    },
  },
  {
    id: "ORD-102",
    date: "26 Nov 2026",
    items: [{ id: "2", name: "USB Hub", price: 30, quantity: 1 }],
    totalAmount: 30,
    status: "Delivered",
    customer: {
      name: "Asha",
      email: "asha@example.com",
      phone: "9999999999",
      country: "usa",
    },
  },
  {
    id: "ORD-103",
    date: "25 Nov 2026",
    items: [{ id: "3", name: "Stand", price: 40, quantity: 1 }],
    totalAmount: 40,
    status: "Shipped",
    customer: {
      name: "Raj",
      email: "raj@example.com",
      phone: "8888888888",
      country: "uk",
    },
  },
  {
    id: "ORD-104",
    date: "24 Nov 2026",
    items: [{ id: "4", name: "Cable", price: 10, quantity: 1 }],
    totalAmount: 10,
    status: "Cancelled",
    customer: {
      name: "Riya",
      email: "riya@example.com",
      phone: "7777777777",
      country: "canada",
    },
  },
];

describe("Orders", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders empty state when no orders exist and hides Cancel Order button", () => {
    vi.spyOn(OrderContextModule, "useOrders").mockReturnValue({
      orders: [],
      placeOrder: vi.fn(),
      cancelOrder: vi.fn(),
    });

    renderOrders();

    expect(screen.getByText("No orders yet")).toBeTruthy();
    expect(screen.getByRole("link", { name: /Browse Catalogue/i })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Cancel Order" })).toBeNull();
  });

  it("filters orders by status, shows empty filter state, and cancels active orders", async () => {
    const user = userEvent.setup();
    const cancelOrder = vi.fn();

    vi.spyOn(OrderContextModule, "useOrders").mockReturnValue({
      orders: sampleOrders,
      placeOrder: vi.fn(),
      cancelOrder,
    });

    renderOrders();

    expect(screen.getByText("ORD-101")).toBeTruthy();
    expect(screen.getByText("$25.00 × 2")).toBeTruthy();
    expect(screen.getAllByText("$50.00")).toHaveLength(2);
    expect(screen.getByText("Mahesh (India)")).toBeTruthy();
    expect(screen.getByText("Raj (United Kingdom)")).toBeTruthy();

    // Pending & Shipped show Cancel Order, Delivered & Cancelled do not
    expect(
      screen.getAllByRole("button", { name: /Cancel order ORD-/i }),
    ).toHaveLength(2);

    // Clicking Cancel Order shows 2-step confirmation; switching tabs dismisses pending confirmation
    await user.click(
      screen.getByRole("button", { name: "Cancel order ORD-101" }),
    );
    expect(
      screen.getByRole("button", { name: "Confirm cancel order ORD-101" }),
    ).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Pending" }));
    expect(
      screen.queryByRole("button", { name: "Confirm cancel order ORD-101" }),
    ).toBeNull();
    await user.click(screen.getByRole("button", { name: "All" }));

    // Clicking Cancel Order shows 2-step confirmation; Keep dismisses without cancelling
    await user.click(
      screen.getByRole("button", { name: "Cancel order ORD-101" }),
    );
    await user.click(screen.getByRole("button", { name: "Keep order ORD-101" }));
    expect(cancelOrder).not.toHaveBeenCalled();

    // Confirming Cancel Order executes cancellation
    await user.click(
      screen.getByRole("button", { name: "Cancel order ORD-101" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Confirm cancel order ORD-101" }),
    );
    expect(cancelOrder).toHaveBeenCalledWith("ORD-101");

    const deliveredTab = screen.getByRole("button", { name: "Delivered" });
    await user.click(deliveredTab);
    expect(deliveredTab.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("ORD-102")).toBeTruthy();
    expect(screen.queryByText("ORD-101")).toBeNull();
  });

  it("displays filter empty message when selected status has no orders", async () => {
    const user = userEvent.setup();
    vi.spyOn(OrderContextModule, "useOrders").mockReturnValue({
      orders: [sampleOrders[0]],
      placeOrder: vi.fn(),
      cancelOrder: vi.fn(),
    });

    renderOrders();

    await user.click(screen.getByRole("button", { name: "Cancelled" }));
    expect(
      screen.getByText(/No orders with status/i).textContent,
    ).toContain("Cancelled");
  });
});
