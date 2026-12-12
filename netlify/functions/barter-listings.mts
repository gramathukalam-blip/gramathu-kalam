import type { Config } from "@netlify/functions";
import { getDatabase, type DatabaseConnection } from "@netlify/database";
import { isAdminRequest } from "./lib/auth.ts";
import { normalizePhone, sanitizeText } from "./lib/sanitize.ts";

let cachedDb: DatabaseConnection | null = null;
function getDb(): DatabaseConnection {
  if (!cachedDb) {
    cachedDb = getDatabase();
  }
  return cachedDb;
}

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

const ALLOWED_STATUSES = new Set(["active", "approved", "pending", "archived"]);

interface BarterListingPayload {
  id?: number | string;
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
  status?: string;
}

function parseAndValidatePayload(body: BarterListingPayload) {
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
  const rawStatus = sanitizeText(body.status || "active", 32).toLowerCase();
  const status = ALLOWED_STATUSES.has(rawStatus) ? rawStatus : "active";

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
    return { error: "Please provide valid required member and product details." };
  }

  if (rateRaw !== null && (!Number.isFinite(rateRaw) || rateRaw < 0)) {
    return { error: "Rate must be a valid non-negative number." };
  }

  return {
    data: {
      memberName,
      memberPhone,
      memberLocation,
      village,
      district,
      productName,
      productDescription,
      category,
      quality,
      qtyNum,
      unit,
      rateRaw,
      exchangeItem,
      tradeMode,
      sharePhoneConsent,
      status,
    },
  };
}

export default async (req: Request) => {
  const isAdmin = isAdminRequest(req);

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

      const db = getDb();
      const rows = await db.sql`
        SELECT
          id,
          member_name,
          member_phone,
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

      const filtered = rows
        .filter((row: Record<string, unknown>) => {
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
        })
        .map((row: Record<string, unknown>) => {
          const { member_phone, ...publicFields } = row;
          return {
            ...publicFields,
            admin_phone: isAdmin ? member_phone : null,
          };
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

    const parsed = parseAndValidatePayload(body);
    if ("error" in parsed) {
      return Response.json({ error: parsed.error }, { status: 400 });
    }

    const d = parsed.data;
    try {
      const db = getDb();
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
          ${d.memberName},
          ${d.memberPhone},
          ${d.memberLocation},
          ${d.village || null},
          ${d.district || null},
          ${d.productName},
          ${d.productDescription},
          ${d.category},
          ${d.quality},
          ${d.qtyNum},
          ${d.unit},
          ${d.rateRaw},
          ${d.exchangeItem},
          ${d.tradeMode},
          'active',
          ${d.sharePhoneConsent}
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

  if (req.method === "PUT" || req.method === "PATCH") {
    if (!isAdmin) {
      return Response.json({ error: "Unauthorized: Admin login required." }, { status: 401 });
    }

    let body: BarterListingPayload;
    try {
      body = (await req.json()) as BarterListingPayload;
    } catch {
      return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const url = new URL(req.url);
    const id = Number(body.id ?? url.searchParams.get("id"));
    if (!Number.isInteger(id) || id <= 0) {
      return Response.json({ error: "Valid listing ID is required." }, { status: 400 });
    }

    const parsed = parseAndValidatePayload(body);
    if ("error" in parsed) {
      return Response.json({ error: parsed.error }, { status: 400 });
    }

    const d = parsed.data;
    try {
      const db = getDb();
      const [updated] = await db.sql`
        UPDATE barter_listings
        SET
          member_name = ${d.memberName},
          member_phone = ${d.memberPhone},
          member_location = ${d.memberLocation},
          village = ${d.village || null},
          district = ${d.district || null},
          product_name = ${d.productName},
          product_description = ${d.productDescription},
          category = ${d.category},
          quality = ${d.quality},
          quantity = ${d.qtyNum},
          unit = ${d.unit},
          rate = ${d.rateRaw},
          exchange_item = ${d.exchangeItem},
          trade_mode = ${d.tradeMode},
          status = ${d.status},
          share_phone_consent = ${d.sharePhoneConsent}
        WHERE id = ${id}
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
          member_phone AS admin_phone,
          created_at
      `;

      if (!updated) {
        return Response.json({ error: "Listing not found." }, { status: 404 });
      }

      return Response.json(
        { listing: updated },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    } catch (err) {
      console.error("Failed to update barter listing:", err);
      return Response.json({ error: "Failed to update barter listing." }, { status: 500 });
    }
  }

  if (req.method === "DELETE") {
    if (!isAdmin) {
      return Response.json({ error: "Unauthorized: Admin login required." }, { status: 401 });
    }

    const url = new URL(req.url);
    let bodyId: unknown = url.searchParams.get("id");
    if (!bodyId) {
      try {
        const body = (await req.json()) as { id?: number | string };
        bodyId = body?.id;
      } catch {
        bodyId = null;
      }
    }

    const id = Number(bodyId);
    if (!Number.isInteger(id) || id <= 0) {
      return Response.json({ error: "Valid listing ID is required." }, { status: 400 });
    }

    try {
      const db = getDb();
      const [deleted] = await db.sql`
        DELETE FROM barter_listings
        WHERE id = ${id}
        RETURNING id
      `;

      if (!deleted) {
        return Response.json({ error: "Listing not found." }, { status: 404 });
      }

      return Response.json(
        { deletedId: deleted.id },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    } catch (err) {
      console.error("Failed to delete barter listing:", err);
      return Response.json({ error: "Failed to delete barter listing." }, { status: 500 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/barter-listings",
  method: ["GET", "POST", "PUT", "PATCH", "DELETE"],
};
