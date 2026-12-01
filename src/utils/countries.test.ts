import { describe, expect, it } from "vitest";
import { COUNTRY_OPTIONS, getCountryLabel } from "./countries";

describe("countries helper", () => {
  it("maps known country codes to display labels and uppercases unknown codes", () => {
    expect(COUNTRY_OPTIONS.length).toBeGreaterThanOrEqual(5);
    expect(getCountryLabel("india")).toBe("India");
    expect(getCountryLabel("uk")).toBe("United Kingdom");
    expect(getCountryLabel("usa")).toBe("USA");
    expect(getCountryLabel("fr")).toBe("FR");
  });
});
