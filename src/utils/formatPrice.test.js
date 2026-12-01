import { describe, it, expect } from "vitest";
import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("integer price ko two decimal places ke saath format karta hai", () => {
    expect(formatPrice(10)).toBe("$10.00");
  });

  it("decimal price ko correctly format karta hai", () => {
    expect(formatPrice(9.99)).toBe("$9.99");
  });

  it("bade numbers mein comma separator lagata hai", () => {
    expect(formatPrice(1299)).toBe("$1,299.00");
  });

  it("zero ko $0.00 format karta hai", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });

  it("subtotal jaisi computed value ko bhi sahi format karta hai", () => {
    // 3 items × $29.99 = $89.97
    const subtotal = 3 * 29.99;
    expect(formatPrice(subtotal)).toBe("$89.97");
  });
});

