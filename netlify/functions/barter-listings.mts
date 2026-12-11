import type { Config } from "@netlify/functions";
import { getDatabase } from "@netlify/database";

const db = getDatabase();

interface BarterListingPayload {
  memberName?: string;
  memberPhone?: string;
  memberLocation?: string;
  productName?: string;
  quality?: string;
  quantity?: number | string;
  unit?: string;
  rate?: number | string | null;
  exchangeItem?: string | null;
  tradeMode?: string;
}

export default async (req: Request) => {
  if (req.method === "GET") {
    try {
      const listings = await db.sql`
        SELECT
          id,
          member_name,
          member_location,
          product_name,
          quality,
          quantity,
          unit,
          rate,
          exchange_item,
          trade_mode,
          created_at
        FROM barter_listings
        ORDER BY created_at DESC
        LIMIT 24
      `;
      return Response.json({ listings });
    } catch (err) {
      console.error("Failed to fetch barter_listings:", err);
      return Response.json({ error: "Failed to load barter listings." }, { status: 500 });
    }
  }

  if (req.method === "POST") {
    let body: BarterListingPayload;
    try {
      body = (await req.json()) as BarterListingPayload;
    } catch {
      return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const memberName = String(body.memberName ?? "").trim().slice(0, 120);
    const memberPhone = String(body.memberPhone ?? "").trim().slice(0, 24);
    const memberLocation = String(body.memberLocation ?? "").trim().slice(0, 140);
    const productName = String(body.productName ?? "").trim().slice(0, 160);
    const quality = String(body.quality ?? "முதல் தரம்").trim().slice(0, 80);
    const unit = String(body.unit ?? "கிலோ").trim().slice(0, 40);
    const tradeMode = String(body.tradeMode ?? "பண்டமாற்று").trim().slice(0, 60);
    const exchangeItem = String(body.exchangeItem ?? "").trim().slice(0, 240) || null;

    const qtyNum = Number(body.quantity);
    const rateRaw = body.rate === "" || body.rate === null || body.rate === undefined
      ? null
      : Number(body.rate);

    if (
      !memberName ||
      memberPhone.length < 8 ||
      !memberLocation ||
      !productName ||
      !Number.isFinite(qtyNum) ||
      qtyNum <= 0
    ) {
      return Response.json(
        { error: "Please provide valid required member and product details." },
        { status: 400 }
      );
    }

    if (rateRaw !== null && (!Number.isFinite(rateRaw) || rateRaw < 0)) {
      return Response.json({ error: "Rate must be a valid non-negative number." }, { status: 400 });
    }

    try {
      const [created] = await db.sql`
        INSERT INTO barter_listings (
          member_name,
          member_phone,
          member_location,
          product_name,
          quality,
          quantity,
          unit,
          rate,
          exchange_item,
          trade_mode
        )
        VALUES (
          ${memberName},
          ${memberPhone},
          ${memberLocation},
          ${productName},
          ${quality},
          ${qtyNum},
          ${unit},
          ${rateRaw},
          ${exchangeItem},
          ${tradeMode}
        )
        RETURNING
          id,
          member_name,
          member_location,
          product_name,
          quality,
          quantity,
          unit,
          rate,
          exchange_item,
          trade_mode,
          created_at
      `;

      return Response.json({ listing: created }, { status: 201 });
    } catch (err) {
      console.error("Failed to insert barter listing:", err);
      return Response.json({ error: "Failed to save barter listing." }, { status: 500 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/barter-listings",
  method: ["GET", "POST"],
};
