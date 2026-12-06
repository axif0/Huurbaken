const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // unambiguous

/** Human-friendly lead reference, e.g. HB-2026-K7M3NQ */
export function generateLeadReference(year = new Date().getUTCFullYear()): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let body = "";
  for (const b of bytes) body += ALPHABET[b % ALPHABET.length];
  return `HB-${year}-${body}`;
}

export function fakeLeadReference(): string {
  return generateLeadReference();
}
