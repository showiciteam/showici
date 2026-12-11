import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

export const dynamic = "force-dynamic";

const KINDS = { performer: "performers", venue: "venues", show: "shows" } as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * Artist, venue and show pages are served from cache. After someone saves one of them, the form calls
 * this so the public page shows the change right away instead of within 5 minutes. It only clears
 * the cached copy (no data is read or changed), so it is safe to call without signing in.
 */
export async function POST(request: NextRequest) {
  let body: { kind?: string; id?: string } = {};
  try { body = await request.json(); } catch { /* ignore */ }
  const folder = KINDS[body.kind as keyof typeof KINDS];
  if (!folder || !body.id || !UUID.test(body.id)) return new NextResponse(null, { status: 400 });
  for (const lang of ["fr", "en"]) revalidatePath(`/${lang}/${folder}/${body.id}`);
  if (body.kind === "show") revalidateTag("shows"); // the home and Shows lists too
  return new NextResponse(null, { status: 204 });
}
