import type { Config } from "@netlify/functions";
import { getDatabase, type DatabaseConnection } from "@netlify/database";
import { normalizePhone, sanitizeText } from "./lib/sanitize.ts";

let cachedDb: DatabaseConnection | null = null;
function getDb(): DatabaseConnection {
  if (!cachedDb) {
    cachedDb = getDatabase();
  }
  return cachedDb;
}

const ALLOWED_SERVICES = new Set(["esevai", "barter", "pattasu", "general"]);

interface InquiryPayload {
  name?: string;
  phone?: string;
  serviceType?: string;
  message?: string | null;
}

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let body: InquiryPayload;
  try {
    body = (await req.json()) as InquiryPayload;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = sanitizeText(body.name, 120);
  const phone = normalizePhone(body.phone);
  const phoneDigits = phone.replace(/\D/g, "");
  const rawService = sanitizeText(body.serviceType ?? "general", 40);
  const serviceType = ALLOWED_SERVICES.has(rawService) ? rawService : "general";
  const message = sanitizeText(body.message, 1000) || null;

  if (!name || phoneDigits.length < 8 || phoneDigits.length > 15) {
    return Response.json(
      { error: "Please provide a valid name and phone number." },
      { status: 400 }
    );
  }

  try {
    const db = getDb();
    const [created] = await db.sql`
      INSERT INTO inquiries (name, phone, service_type, message)
      VALUES (${name}, ${phone}, ${serviceType}, ${message})
      RETURNING id, service_type, created_at
    `;

    return Response.json({ inquiry: created }, { status: 201 });
  } catch (err) {
    console.error("Failed to save inquiry:", err);
    return Response.json({ error: "Failed to save inquiry." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/inquiries",
  method: ["POST"],
};
