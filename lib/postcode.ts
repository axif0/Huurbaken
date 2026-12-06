const RE = /^(\d{4})\s?([A-Za-z]{2})$/;

/** Dutch postcode → "1234 AB". Returns null if invalid. */
export function normalizeDutchPostcode(input: string): string | null {
  const m = input.trim().match(RE);
  if (!m) return null;
  return `${m[1]} ${m[2].toUpperCase()}`;
}
