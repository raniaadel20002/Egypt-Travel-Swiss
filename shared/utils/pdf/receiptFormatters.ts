export function formatDateDisplay(raw?: string): string {
  if (!raw || !raw.trim()) return "To be confirmed";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function computeCheckOutDate(checkIn: string, nights: number): string {
  if (!checkIn) return "To be confirmed";
  const parsed = new Date(checkIn);
  if (Number.isNaN(parsed.getTime())) return "To be confirmed";
  parsed.setDate(parsed.getDate() + Math.max(1, nights));
  return formatDateDisplay(parsed.toISOString());
}

export function formatMoney(amount: number, currency = "EUR"): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${safe.toFixed(2)} ${currency.toUpperCase()}`;
}

export function formatGuestsBreakdown(
  adults: number,
  children: number,
  infants: number
): string {
  const parts: string[] = [];
  if (adults > 0) parts.push(`${adults} Adult${adults === 1 ? "" : "s"}`);
  if (children > 0) parts.push(`${children} Child${children === 1 ? "" : "ren"}`);
  if (infants > 0) parts.push(`${infants} Infant${infants === 1 ? "" : "s"}`);
  return parts.length > 0 ? parts.join(", ") : "1 Guest";
}

export function sanitizeRefForFilename(ref: string): string {
  return ref.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32) || "Voucher";
}

export function pairKeyValueRows(
  rows: [string, string][]
): [string, string, string, string][] {
  const paired: [string, string, string, string][] = [];
  for (let i = 0; i < rows.length; i += 2) {
    const left = rows[i];
    const right = rows[i + 1];
    paired.push([left[0], left[1], right ? right[0] : "", right ? right[1] : ""]);
  }
  return paired;
}
