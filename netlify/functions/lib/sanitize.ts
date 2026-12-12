/** Strip ASCII control chars, angle brackets, and collapse whitespace. */
export function sanitizeText(value: unknown, maxLength: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/** Keep only valid phone characters and cap length. */
export function normalizePhone(value: unknown): string {
  return String(value ?? "")
    .replace(/[^\d+\-\s()]/g, "")
    .trim()
    .slice(0, 24);
}
