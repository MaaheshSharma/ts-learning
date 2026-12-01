// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import Playground from "./Playground";
import { CartProvider } from "../context/CartContext";
import { OrderProvider } from "../context/OrderContext";
import Orders from "./Orders";

function renderPlayground() {
  return render(
    <CartProvider>
      <OrderProvider>
        <MemoryRouter initialEntries={["/playground"]}>
          <Routes>
            <Route path="/playground" element={<Playground />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/" element={<p>Catalogue Home</p>} />
          </Routes>
        </MemoryRouter>
      </OrderProvider>
    </CartProvider>,
  );
}

async function fillStep1AndStep2(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Your Name"), "Mahesh Sharma");
  await user.type(screen.getByLabelText("Email Address"), "mahesh@example.com");
  await user.type(screen.getByLabelText("Phone Number"), "9876543210");
  await user.click(
    screen.getByRole("button", { name: /Next Step: Profile Details/i }),
  );

  await user.selectOptions(screen.getByLabelText("Select Country"), "india");
  await user.click(screen.getByLabelText("Male"));
  await user.click(screen.getByLabelText("React"));
  await user.type(
    screen.getByLabelText("Bio"),
    "Building strictly typed React applications.",
  );
  await user.click(screen.getByRole("button", { name: /Review Details/i }));
}

describe("Playground", () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("validates step 1/2 errors, clamps pasted phone digits, preserves draft on remount, and guards empty cart", async () => {
    const user = userEvent.setup();
    const { unmount } = renderPlayground();

    // Prevent native form submit refresh
    const form = document.querySelector("form");
    expect(form).toBeTruthy();
    fireEvent.submit(form!);

    // Validation autofocus check on Step 1
    await user.click(
      screen.getByRole("button", { name: /Next Step: Profile Details/i }),
    );
    expect(document.activeElement).toBe(screen.getByLabelText("Your Name"));
    expect(screen.getAllByRole("alert")).toHaveLength(3);
    expect(screen.getByLabelText("Your Name").getAttribute("aria-invalid")).toBe(
      "true",
    );

    // Fill name & email valid, paste formatted phone > 10 digits clamps cleanly
    await user.type(screen.getByLabelText("Your Name"), "Mahesh Sharma");
    await user.type(screen.getByLabelText("Email Address"), "mahesh@example.com");
    await user.click(screen.getByLabelText("Phone Number"));
    await user.paste("+91 98765-4321");
    expect((screen.getByLabelText("Phone Number") as HTMLInputElement).value).toBe(
      "9198765432",
    );

    // Remounting preserves draft form data
    unmount();
    const secondRender = renderPlayground();
    expect((screen.getByLabelText("Your Name") as HTMLInputElement).value).toBe(
      "Mahesh Sharma",
    );

    // Advance to Step 2 and verify remount restores both draft fields and step 2
    await user.click(
      screen.getByRole("button", { name: /Next Step: Profile Details/i }),
    );
    secondRender.unmount();
    renderPlayground();
    expect(screen.getByLabelText("Select Country")).toBeTruthy();

    // Step 2 validation + Back button + restored fields on Step 1
    await user.click(screen.getByRole("button", { name: /Review Details/i }));
    expect(document.activeElement).toBe(screen.getByLabelText("Select Country"));

    await user.click(screen.getByRole("button", { name: /Back/i }));
    expect((screen.getByLabelText("Your Name") as HTMLInputElement).value).toBe(
      "Mahesh Sharma",
    );
    await user.click(
      screen.getByRole("button", { name: /Next Step: Profile Details/i }),
    );

    await user.selectOptions(screen.getByLabelText("Select Country"), "india");
    await user.click(screen.getByLabelText("Male"));
    await user.click(screen.getByLabelText("React"));
    await user.type(
      screen.getByLabelText("Bio"),
      "Building strictly typed React applications.",
    );
    await user.click(screen.getByRole("button", { name: /Review Details/i }));

    expect(screen.getByText("India")).toBeTruthy();
    expect(screen.getByText("Your cart is currently empty.")).toBeTruthy();
    const submitBtn = screen.getByRole("button", {
      name: /Confirm & Place Order/i,
    }) as HTMLButtonElement;
    expect(submitBtn.disabled).toBe(true);
  });

  it("creates an order, supports singular item label, resets wizard, and navigates to Orders history", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "react-ts-learning-cart",
      JSON.stringify({
        items: [{ id: "1", name: "Mechanical Keyboard", price: 90, quantity: 1 }],
      }),
    );

    renderPlayground();
    await fillStep1AndStep2(user);

    expect(screen.getByText("Order Summary (1 item)")).toBeTruthy();
    expect(screen.getByText("Mechanical Keyboard × 1")).toBeTruthy();
    expect(screen.getAllByText("$90.00").length).toBeGreaterThanOrEqual(1);

    await user.click(
      screen.getByRole("button", { name: /Edit Details/i }),
    );
    await user.click(screen.getByRole("button", { name: /Review Details/i }));

    await user.click(
      screen.getByRole("button", { name: /Confirm & Place Order/i }),
    );

    expect(screen.getByText("Order Placed Successfully!")).toBeTruthy();
    expect(localStorage.getItem("react-ts-learning-cart")).toContain('"items":[]');

    await user.click(
      screen.getByRole("button", { name: /Place another order/i }),
    );
    expect(screen.getByLabelText("Your Name")).toBeTruthy();

    // Place a second order (2 items) and navigate to Orders history
    localStorage.setItem(
      "react-ts-learning-cart",
      JSON.stringify({
        items: [{ id: "1", name: "Mechanical Keyboard", price: 90, quantity: 2 }],
      }),
    );
    cleanup();
    renderPlayground();
    await fillStep1AndStep2(user);
    expect(screen.getByText("Order Summary (2 items)")).toBeTruthy();
    await user.click(
      screen.getByRole("button", { name: /Confirm & Place Order/i }),
    );
    await user.click(
      screen.getByRole("link", { name: /View Order in History/i }),
    );

    expect(
      await screen.findByRole("heading", { name: "Order History" }),
    ).toBeTruthy();
    expect(screen.getAllByText("Mechanical Keyboard")).toHaveLength(2);
  });
});
