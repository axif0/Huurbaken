/** Dutch phone → E.164 (+31…). Returns null if invalid. */
export function normalizeDutchPhone(input: string): string | null {
  let s = input.trim().replace(/[\s().-]/g, "");
  if (!s) return null;

  if (s.startsWith("0031")) s = `+31${s.slice(4)}`;
  else if (s.startsWith("31") && s.length >= 10 && !s.startsWith("+")) s = `+${s}`;
  else if (s.startsWith("0")) s = `+31${s.slice(1)}`;
  else if (!s.startsWith("+")) return null;

  if (!/^\+31[1-9]\d{8}$/.test(s)) return null;
  return s;
}
