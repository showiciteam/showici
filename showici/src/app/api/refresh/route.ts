import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { getServerSupabase } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const KINDS = { performer: "performers", venue: "venues", show: "shows" } as const;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/**
 * Artist, venue and show pages are served from cache. After someone saves one of them, the form calls
 * this so the public page shows the change right away instead of within 5 minutes.
 * Only the signed-in owner (or an admin) can refresh a page, so outsiders can't force rebuilds.
 */
export async function POST(request: NextRequest) {
  let body: { kind?: string; id?: string } = {};
  try { body = await request.json(); } catch { /* ignore */ }
  const kind = body.kind as keyof typeof KINDS;
  const folder = KINDS[kind];
  if (!folder || !body.id || !UUID.test(body.id)) return new NextResponse(null, { status: 400 });

  const sb = await getServerSupabase();
  if (!sb) return new NextResponse(null, { status: 204 }); // demo mode
  const { data: auth } = await sb.auth.getUser();
  const uid = auth.user?.id;
  if (!uid) return new NextResponse(null, { status: 401 });
  if (!(await canRefresh(sb, uid, kind, body.id))) return new NextResponse(null, { status: 403 });

  for (const lang of ["fr", "en"]) revalidatePath(`/${lang}/${folder}/${body.id}`);
  if (kind === "show") revalidateTag("shows"); // the home and Shows lists too
  return new NextResponse(null, { status: 204 });
}

type Sb = NonNullable<Awaited<ReturnType<typeof getServerSupabase>>>;

async function canRefresh(sb: Sb, uid: string, kind: keyof typeof KINDS, id: string) {
  const { data: admin } = await sb.rpc("is_admin");
  if (admin === true) return true;
  if (kind === "performer") {
    const { data } = await sb.from("performers").select("owner").eq("id", id).maybeSingle();
    return data?.owner === uid;
  }
  if (kind === "venue") {
    const { data } = await sb.from("venues").select("owner").eq("id", id).maybeSingle();
    return data?.owner === uid;
  }
  // A show: its venue's owner, the act on it, or the act that added it. Cancelled shows count too
  // (removing a show must refresh the lists), so read it without the "live" filter.
  const { data: s } = await sb.from("shows").select("added_by, venue_id, performer_id").eq("id", id).maybeSingle();
  if (!s) return false;
  if (s.added_by === uid) return true;
  const [{ data: v }, { data: p }] = await Promise.all([
    sb.from("venues").select("owner").eq("id", s.venue_id).maybeSingle(),
    s.performer_id ? sb.from("performers").select("owner").eq("id", s.performer_id).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  return v?.owner === uid || p?.owner === uid;
}
