import type { Config } from "@netlify/functions";
import { verifyAdminPassword } from "./lib/auth.ts";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  let bodyPassword = "";
  try {
    const body = (await req.json()) as { password?: string };
    bodyPassword = typeof body?.password === "string" ? body.password : "";
  } catch {
    bodyPassword = "";
  }

  const candidate = bodyPassword || req.headers.get("x-admin-password") || "";
  if (!verifyAdminPassword(candidate)) {
    return Response.json(
      { ok: false, error: "Invalid admin password." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  return Response.json(
    { ok: true },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
};

export const config: Config = {
  path: "/api/admin-verify",
  method: ["POST"],
};
