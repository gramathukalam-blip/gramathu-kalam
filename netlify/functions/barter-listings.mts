import type { Config } from "@netlify/functions";
import { getDatabase } from "@netlify/database";
import { normalizePhone, sanitizeText } from "./lib/sanitize.ts";

const db = getDatabase();

const ALLOWED_CATEGORIES = new Set([
  "தானியங்கள்",
  "பருப்பு & எண்ணெய்",
  "காய்கறி & பழங்கள்",
  "தேன் & இயற்கை பொருட்கள்",
  "கைவினைப் பொருட்கள்",
  "மற்றவை",
]);

const ALLOWED_TRADE_MODES = new Set([
  "பண விற்பனை",
  "பண்டமாற்று",
  "இரண்டும்",
]);

interface BarterListingPayload {
  memberName?: string;
  memberPhone?: string;
  memberLocation?: string;
  village?: string;
  district?: string;
  productName?: string;
  productDescription?: string | null;
  category?: string;
  quality?: string;
  quantity?: number | string;
  unit?: string;
  rate?: number | string | null;
  exchangeItem?: string | null;
  tradeMode?: string;
  sharePhoneConsent?: boolean;
}

export default async (req: Request) => {
  if (req.method === "GET") {
    try {
      const url = new URL(req.url);
      const q = sanitizeText(url.searchParams.get("q") ?? "", 100).toLowerCase();
      const categoryFilter = sanitizeText(url.searchParams.get("category") ?? "", 80);
      const districtFilter = sanitizeText(url.searchParams.get("district") ?? "", 80);
      const limitParam = Number(url.searchParams.get("limit") ?? 50);
      const limit = Number.isFinite(limitParam) && limitParam > 0
        ? Math.min(Math.floor(limitParam), 100)
        : 50;

      const rows = await db.sql`
        SELECT
          id,
          member_name,
          member_location,
          COALESCE(NULLIF(village, ''), NULLIF(TRIM(SPLIT_PART(member_location, ',', 1)), '')) AS village,
          COALESCE(
            NULLIF(district, ''),
            NULLIF(TRIM(SPLIT_PART(member_location, ',', 2)), ''),
            member_location
          ) AS district,
          product_name,
          product_description,
          category,
          quality,
          quantity,
          unit,
          rate,
          exchange_item,
          trade_mode,
          status,
          share_phone_consent,
          CASE
            WHEN share_phone_consent = TRUE THEN member_phone
            ELSE NULL
          END AS public_phone,
          created_at
        FROM barter_listings
        WHERE status IN ('active', 'approved')
        ORDER BY created_at DESC
        LIMIT ${limit}
      `;

      const filtered = rows.filter((row: Record<string, unknown>) => {
        if (categoryFilter && categoryFilter !== "all" && row.category !== categoryFilter) {
          return false;
        }
        if (
          districtFilter &&
          districtFilter !== "all" &&
          String(row.district ?? "").toLowerCase() !== districtFilter.toLowerCase()
        ) {
          return false;
        }
        if (q) {
          const haystack = [
            row.product_name,
            row.product_description,
            row.category,
            row.village,
            row.district,
            row.member_location,
            row.exchange_item,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return haystack.includes(q);
        }
        return true;
      });

      return Response.json(
        { listings: filtered },
        { headers: { "Cache-Control": "no-store" } }
      );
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

    const memberName = sanitizeText(body.memberName, 120);
    const memberPhone = normalizePhone(body.memberPhone);
    const phoneDigits = memberPhone.replace(/\D/g, "");
    const village = sanitizeText(body.village, 80);
    const district = sanitizeText(body.district, 80);
    const fallbackLocation = sanitizeText(body.memberLocation, 140);
    const memberLocation =
      [village, district].filter(Boolean).join(", ") || fallbackLocation;

    const productName = sanitizeText(body.productName, 160);
    const productDescription = sanitizeText(body.productDescription, 500) || null;
    const rawCategory = sanitizeText(body.category, 80);
    const category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : "தானியங்கள்";
    const quality = sanitizeText(body.quality || "முதல் தரம்", 80) || "முதல் தரம்";
    const unit = sanitizeText(body.unit || "கிலோ", 40) || "கிலோ";
    const rawTradeMode = sanitizeText(body.tradeMode || "பண்டமாற்று", 60);
    const tradeMode = ALLOWED_TRADE_MODES.has(rawTradeMode) ? rawTradeMode : "பண்டமாற்று";
    const exchangeItem = sanitizeText(body.exchangeItem, 240) || null;
    const sharePhoneConsent = body.sharePhoneConsent === true;

    const qtyNum = Number(body.quantity);
    const rateRaw =
      body.rate === "" || body.rate === null || body.rate === undefined
        ? null
        : Number(body.rate);

    if (
      !memberName ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15 ||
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
      return Response.json(
        { error: "Rate must be a valid non-negative number." },
        { status: 400 }
      );
    }

    try {
      const [created] = await db.sql`
        INSERT INTO barter_listings (
          member_name,
          member_phone,
          member_location,
          village,
          district,
          product_name,
          product_description,
          category,
          quality,
          quantity,
          unit,
          rate,
          exchange_item,
          trade_mode,
          status,
          share_phone_consent
        )
        VALUES (
          ${memberName},
          ${memberPhone},
          ${memberLocation},
          ${village || null},
          ${district || null},
          ${productName},
          ${productDescription},
          ${category},
          ${quality},
          ${qtyNum},
          ${unit},
          ${rateRaw},
          ${exchangeItem},
          ${tradeMode},
          'active',
          ${sharePhoneConsent}
        )
        RETURNING
          id,
          member_name,
          member_location,
          village,
          district,
          product_name,
          product_description,
          category,
          quality,
          quantity,
          unit,
          rate,
          exchange_item,
          trade_mode,
          status,
          share_phone_consent,
          CASE
            WHEN share_phone_consent = TRUE THEN member_phone
            ELSE NULL
          END AS public_phone,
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
