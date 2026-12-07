import { NextResponse, type NextRequest } from "next/server";
import { getPublicSupabase } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

// Crawlers, link previews and monitors: not people.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|monitor|curl|wget|python|axios|node-fetch/i;
// Signed-in and private pages aren't counted.
const PRIVATE = /^\/(en\/)?(admin|dashboard|messages|requests|review|register|login|signup|reset-password|auth|api)(\/|$)/;

function device(ua: string) {
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/mobi|iphone|android/i.test(ua)) return "mobile";
  return "desktop";
}

/**
 * Records one page view in ShowIci's own counter (see migration 014). No cookies: the database turns the
 * IP address and browser into a code that changes every day, and stores neither.
 */
export async function POST(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  let body: { path?: unknown; referrer?: unknown } = {};
  try { body = await request.json(); } catch { /* sendBeacon text */ }
  const path = typeof body.path === "string" ? body.path.split(/[?#]/)[0] : "";
  if (!path.startsWith("/") || PRIVATE.test(path) || !ua || BOT.test(ua)) return new NextResponse(null, { status: 204 });

  let referrer = "";
  if (typeof body.referrer === "string" && body.referrer) {
    try {
      const host = new URL(body.referrer).hostname.replace(/^www\./, "");
      if (!/(^|\.)showici\.com$/.test(host)) referrer = host;
    } catch { /* not a URL */ }
  }

  const sb = getPublicSupabase();
  if (sb) {
    await sb.rpc("record_view", {
      p_path: path,
      p_ip: (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim(),
      p_ua: ua,
      p_lang: path === "/en" || path.startsWith("/en/") ? "en" : "fr",
      p_referrer: referrer,
      p_country: request.headers.get("x-vercel-ip-country") ?? "",
      p_device: device(ua),
    });
  }
  return new NextResponse(null, { status: 204 });
}
