// @vitest-environment jsdom
import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ProductDetails from "./ProductDetails";
import { CartProvider } from "../context/CartContext";
import { getProductById } from "../api/products";
import type { ProductDetail } from "../types/product";

vi.mock("../api/products", () => ({
  getProductById: vi.fn(),
  getProducts: vi.fn(),
}));

const sampleProduct: ProductDetail = {
  id: 5,
  title: "Noise Cancelling Headphones",
  price: 199,
  category: "audio",
  thumbnail: "https://example.com/headphones.jpg",
  description: "Crisp sound quality",
  rating: 0,
  stock: 12,
};

function renderAtRoute(initialPath: string) {
  return render(
    <CartProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <nav>
          <Link to="/product/8">Next Product</Link>
        </nav>
        <Routes>
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/product" element={<ProductDetails />} />
          <Route path="/playground" element={<h1>Checkout Wizard Page</h1>} />
        </Routes>
      </MemoryRouter>
    </CartProvider>,
  );
}

describe("ProductDetails", () => {
  let scrollToSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    scrollToSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.useRealTimers();
    vi.resetAllMocks();
  });

  it("shows loading state and aborts pending request on unmount", () => {
    let capturedSignal: AbortSignal | undefined;
    vi.mocked(getProductById).mockImplementation((_id, signal) => {
      capturedSignal = signal;
      return new Promise<ProductDetail>(() => {});
    });

    const { unmount } = renderAtRoute("/product/5");
    expect(screen.getByRole("status").textContent).toContain(
      "Loading product details...",
    );
    expect(capturedSignal?.aborted).toBe(false);

    unmount();
    expect(capturedSignal?.aborted).toBe(true);
  });

  it("ignores late resolve or rejection after unmount", async () => {
    let resolveDeferred!: (value: ProductDetail) => void;
    vi.mocked(getProductById).mockImplementationOnce(
      () =>
        new Promise<ProductDetail>((resolve) => {
          resolveDeferred = resolve;
        }),
    );

    const first = renderAtRoute("/product/5");
    first.unmount();
    await act(async () => {
      resolveDeferred(sampleProduct);
    });

    let rejectDeferred!: (reason?: unknown) => void;
    vi.mocked(getProductById).mockImplementationOnce(
      () =>
        new Promise<ProductDetail>((_resolve, reject) => {
          rejectDeferred = reject;
        }),
    );

    const second = renderAtRoute("/product/5");
    second.unmount();
    await act(async () => {
      rejectDeferred(new DOMException("Aborted", "AbortError"));
    });
  });

  it("renders error UI for Error/non-Error rejections, missing id, or omitted optional fields", async () => {
    vi.mocked(getProductById).mockRejectedValueOnce(new Error("Server error 500"));

    renderAtRoute("/product/999");

    expect((await screen.findByRole("alert")).textContent).toBe(
      "Server error 500",
    );

    cleanup();
    vi.mocked(getProductById).mockRejectedValueOnce("Unexpected failure");

    renderAtRoute("/product/998");

    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toBe("Product not found");

    cleanup();
    vi.mocked(getProductById).mockResolvedValueOnce({
      id: 8,
      title: "Minimal Product",
      price: 49,
      category: "misc",
      thumbnail: "https://example.com/min.jpg",
    });
    renderAtRoute("/product/8");
    expect(
      await screen.findByRole("heading", { name: "Minimal Product" }),
    ).toBeTruthy();
    expect(screen.queryByText(/Stock:/i)).toBeNull();

    cleanup();
    renderAtRoute("/product");
    expect(screen.getByText("Product not found")).toBeTruthy();
  });

  it("renders product details, supports Add to Cart feedback, and navigates on Buy Now", async () => {
    const user = userEvent.setup();
    vi.mocked(getProductById).mockResolvedValue(sampleProduct);

    renderAtRoute("/product/5");

    expect(
      await screen.findByRole("heading", {
        name: "Noise Cancelling Headphones",
      }),
    ).toBeTruthy();
    expect(screen.getByText("★ 0")).toBeTruthy();
    expect(screen.getByText("Stock: 12 units")).toBeTruthy();
    expect(screen.getByText("$199.00")).toBeTruthy();

    vi.useFakeTimers({ shouldAdvanceTime: true });
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(screen.getByRole("button", { name: /Added to Cart/i })).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeTruthy();
    vi.useRealTimers();

    // Verify added feedback resets immediately when navigating to another product
    await user.click(screen.getByRole("button", { name: "Add to Cart" }));
    expect(screen.getByRole("button", { name: /Added to Cart/i })).toBeTruthy();

    vi.mocked(getProductById).mockResolvedValueOnce({
      ...sampleProduct,
      id: 8,
      title: "Second Product",
    });
    scrollToSpy.mockClear();
    await user.click(screen.getByRole("link", { name: "Next Product" }));
    expect(
      await screen.findByRole("heading", { name: "Second Product" }),
    ).toBeTruthy();
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
    expect(screen.getByRole("button", { name: "Add to Cart" })).toBeTruthy();

    await user.click(
      screen.getByRole("button", { name: /Buy Now/i }),
    );
    expect(
      await screen.findByRole("heading", { name: "Checkout Wizard Page" }),
    ).toBeTruthy();
  });
});
