import type { Config } from "@netlify/functions";
import { getDatabase } from "@netlify/database";

const db = getDatabase();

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

  const name = String(body.name ?? "").trim().slice(0, 120);
  const phone = String(body.phone ?? "").trim().slice(0, 24);
  const serviceType = String(body.serviceType ?? "general").trim().slice(0, 80);
  const message = String(body.message ?? "").trim().slice(0, 1000) || null;

  if (!name || phone.length < 8) {
    return Response.json(
      { error: "Please provide a valid name and phone number." },
      { status: 400 }
    );
  }

  try {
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
