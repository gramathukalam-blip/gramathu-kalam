import { createHash, timingSafeEqual } from "node:crypto";

type NetlifyGlobal = {
  env?: {
    get?: (name: string) => string | undefined;
  };
};

/** Read configured ADMIN_PASSWORD from Netlify/Node env with fallback. */
export function getExpectedAdminPassword(): string {
  const netlifyGlobal = (globalThis as { Netlify?: NetlifyGlobal }).Netlify;
  const fromNetlify = netlifyGlobal?.env?.get?.("ADMIN_PASSWORD");
  return (fromNetlify || process.env.ADMIN_PASSWORD || "Gramathu@2026").trim();
}

/** Constant-time password comparison using SHA-256 digests. */
export function verifyAdminPassword(candidate: unknown): boolean {
  const input = typeof candidate === "string" ? candidate.trim() : "";
  if (!input) return false;
  const expected = getExpectedAdminPassword();
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

/** Validate the x-admin-password request header. */
export function isAdminRequest(req: Request): boolean {
  const headerPassword = req.headers.get("x-admin-password");
  return verifyAdminPassword(headerPassword);
}
