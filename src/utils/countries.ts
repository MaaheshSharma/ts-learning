export const COUNTRY_OPTIONS: { value: string; label: string }[] = [
  { value: "india", label: "India" },
  { value: "usa", label: "USA" },
  { value: "uk", label: "United Kingdom" },
  { value: "canada", label: "Canada" },
  { value: "australia", label: "Australia" },
];

const COUNTRY_LABEL_MAP: Record<string, string> = Object.fromEntries(
  COUNTRY_OPTIONS.map((option) => [option.value, option.label]),
);

/** Returns a human-readable country name for a stored country code. */
export function getCountryLabel(code: string): string {
  return COUNTRY_LABEL_MAP[code] ?? code.toUpperCase();
}
