/**
 * Ek reusable formatter jo US-dollar prices ko consistent
 * tarike se display karta hai — jaise "$9.99" ya "$1,299.00".
 *
 * Intl.NumberFormat ko module scope par banaya gaya hai taaki
 * har function call mein naya instance na bane (performance).
 */
const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/**
 * Kisi bhi numeric price ko "$X.XX" format mein return karta hai.
 *
 * @example
 * formatPrice(9.99)     // "$9.99"
 * formatPrice(1299)     // "$1,299.00"
 * formatPrice(0)        // "$0.00"
 */
export function formatPrice(amount: number): string {
  return usdFormatter.format(amount);
}

