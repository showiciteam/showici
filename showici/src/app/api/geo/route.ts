import { NextResponse, type NextRequest } from "next/server";

export const dynamic = "force-dynamic";

/**
 * The visitor's approximate position (city level), from the IP lookup Vercel adds to each request.
 * Only used in the browser to list nearby artists first; nothing is stored. Empty when unknown (local dev, some networks).
 */
export function GET(request: NextRequest) {
  const lat = Number(request.headers.get("x-vercel-ip-latitude"));
  const lng = Number(request.headers.get("x-vercel-ip-longitude"));
  const known = Number.isFinite(lat) && Number.isFinite(lng) && !(lat === 0 && lng === 0) && request.headers.has("x-vercel-ip-latitude");
  return NextResponse.json(known ? { lat, lng } : {}, { headers: { "Cache-Control": "private, no-store" } });
}
