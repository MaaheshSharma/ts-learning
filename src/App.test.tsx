// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";

vi.mock("./components/ApiProducts", () => ({
  default: function BrokenApiProducts() {
    throw new Error("Forced render error for the test.");
  },
}));

afterEach(() => {
  cleanup();
  window.history.pushState({}, "", "/");
  vi.restoreAllMocks();
});

it("shows a fallback when a route crashes and allows recovering by navigating to another route", async () => {
  const user = userEvent.setup();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  // React jaanbujhkar throw kiye gaye test error ko console mein log karega.
  vi.spyOn(console, "error").mockImplementation(() => {});

  render(<App />);

  expect(await screen.findByRole("alert")).toBeTruthy();

  expect(
    screen.getByRole("heading", {
      name: "Something went wrong",
    }),
  ).toBeTruthy();

  const ordersLink = screen.getByRole("link", { name: /Orders/i });
  const cartLink = screen.getByRole("link", { name: /Shopping Cart/i });
  expect(cartLink.getAttribute("aria-current")).toBe("page");

  // Header navigation remains usable to escape a broken route
  await user.click(ordersLink);
  expect(
    await screen.findByRole("heading", { name: "Order History" }),
  ).toBeTruthy();
  expect(ordersLink.getAttribute("aria-current")).toBe("page");
  expect(cartLink.getAttribute("aria-current")).toBeNull();
});

it("renders children when no error occurs", () => {
  render(
    <ErrorBoundary>
      <p>Catalog is ready</p>
    </ErrorBoundary>,
  );

  expect(screen.getByText("Catalog is ready")).toBeTruthy();
});
