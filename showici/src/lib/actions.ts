"use client";
// Client-side writes. In demo mode (no Supabase keys) they resolve successfully without saving anything.
import { getBrowserSupabase } from "./supabase/client";
import { knownPlace, pointFor } from "./geo";

export type Result = { ok: true; demo?: boolean; id?: string; needsConfirm?: boolean } | { ok: false; error: string };

async function currentUserId() {
  const sb = getBrowserSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user?.id ?? null;
}

/** Creates the account. `nextPath` is where the email confirmation link should land. */
export async function signUp(email: string, password: string, role: "venue" | "performer" | "planner", displayName: string, nextPath = "/"): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: {
      data: { role, display_name: displayName },
      emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
    },
  });
  if (error) return { ok: false, error: error.message };
  // When email confirmation is on, Supabase returns no session until the link is clicked.
  return { ok: true, needsConfirm: !data.session };
}

export async function signIn(email: string, password: string): Promise<Result & { role?: string }> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, error: error.message };
  const { data: profile } = await sb.from("profiles").select("role").eq("id", data.user.id).single();
  return { ok: true, role: profile?.role };
}

/** Sends a fresh sign-up confirmation link (the first one expires after a day). */
export async function resendConfirmation(email: string): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.auth.resend({
    type: "signup",
    email,
    options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent("/")}` },
  });
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function resetPassword(email: string): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/auth/callback?next=/reset-password` });
  return error ? { ok: false, error: error.message } : { ok: true };
}

/** Sets a new password for the signed-in user (after following a reset link). */
export async function updatePassword(password: string): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.auth.updateUser({ password });
  return error ? { ok: false, error: error.message } : { ok: true };
}

const ALLOWED_IMAGES = ["image/jpeg", "image/png", "image/webp"];
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // the media bucket refuses anything bigger
const MAX_EDGE = 2400; // px, plenty for a full-width photo on a large screen

/**
 * Shrinks a photo in the browser before upload: long edge at most 2400 px, re-encoded (JPEG 85%, or PNG
 * when the original is a PNG so logos keep their transparency). Re-encoding also drops hidden data such as
 * GPS location and camera details. Returns the original file if the browser can't decode it.
 */
async function preparePhoto(f: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(f);
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const png = f.type === "image/png";
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, png ? "image/png" : "image/jpeg", 0.85));
    if (!blob) return f;
    const base = f.name.replace(/\.[^.]+$/, "") || "photo";
    return new File([blob], `${base}.${png ? "png" : "jpg"}`, { type: png ? "image/png" : "image/jpeg" });
  } catch {
    return f;
  }
}

/** Uploads photos to the "media" bucket under the user's folder and returns their storage paths. */
export async function uploadPhotos(files: File[]): Promise<string[]> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb || !uid) return [];
  const paths: string[] = [];
  for (const original of files) {
    if (!original.type.startsWith("image/")) continue; // photos only
    const f = await preparePhoto(original);
    if (!ALLOWED_IMAGES.includes(f.type) || f.size > MAX_UPLOAD_BYTES) continue;
    const path = `${uid}/${crypto.randomUUID()}-${f.name.replace(/[^\w.-]/g, "_")}`;
    const { error } = await sb.storage.from("media").upload(path, f, { contentType: f.type });
    if (!error) paths.push(path);
  }
  return paths;
}

export interface PerformerInput {
  name: string;
  act_type: string;
  members: number;
  languages: string[];
  genres: string[];
  repertoire: string;
  bio: string;
  set_length: string;
  fee_range: string;
  own_sound: boolean;
  base_city: string;
  travel_km: number;
  event_types: string[];
  available_days: string[];
  available: boolean;
  contact_name: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  music_url: string;
  website: string;
  /** Banner framing, 0 (top) to 100 (bottom). */
  cover_position?: number;
  videos: { youtube_url: string; title: string; featured: boolean }[];
  photos: File[];
  /** Storage paths of photos already saved that the user removed. */
  removedPhotos?: string[];
  phone: string;
  publish: boolean;
  geo?: Geo | null;
  /** Header banner and logo: keep `path`, or upload `file`; both empty removes it. */
  cover?: { file: File | null; path: string | null };
  logo?: { file: File | null; path: string | null };
}

/** Uploads a newly picked header/logo image, or keeps the saved one. */
async function imageSlot(slot?: { file: File | null; path: string | null }) {
  if (!slot) return undefined;
  if (slot.file) return (await uploadPhotos([slot.file]))[0] ?? slot.path;
  return slot.path;
}

/** Saves the private phone number (never shown publicly). */
async function savePhone(phone: string) {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb || !uid) return;
  await sb.from("private_contacts").upsert({ profile_id: uid, phone: phone || null });
}

/**
 * Where to put the map pin. `geo` is set when someone picked an address suggestion (exact point);
 * null means they typed the place by hand (approximate city centre); undefined means the place
 * wasn't touched while editing, so the saved pin is kept.
 */
function locationFor(place: string, geo: Geo | null | undefined, isNew: boolean): { location?: string } {
  if (geo && Number.isFinite(geo.lat) && Number.isFinite(geo.lng)) return { location: `SRID=4326;POINT(${geo.lng} ${geo.lat})` };
  if (geo === null || isNew) return { location: pointFor(place) };
  return {};
}

export type Geo = { lat: number; lng: number };

/** A home base in another province ("Ottawa, ON"). Artists register from Québec only; ShowIci lists border acts itself. */
const outsideQuebec = (place?: string | null) =>
  /,\s*(ON|NB|NS|PE|NL|MB|SK|AB|BC|YT|NT|NU|Ontario|New Brunswick|Nouveau-Brunswick)\b/i.test(place ?? "");

/** Creates the performer profile, or updates it when `existingId` is given (no duplicates). */
/** Public artist, venue and show pages are cached: ask for a fresh copy after a save (fire and forget). */
function refreshPage(kind: "performer" | "venue" | "show", id: string) {
  fetch("/api/refresh", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, id }), keepalive: true }).catch(() => {});
}

export async function savePerformer(input: PerformerInput, existingId?: string): Promise<Result> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb) return { ok: true, demo: true };
  if (!uid) return { ok: false, error: "Please create an account or log in first." };
  const { videos, photos, removedPhotos = [], phone, publish, geo, cover, logo, ...fields } = input;
  if (outsideQuebec(fields.base_city)) return { ok: false, error: "ShowIci is for artists based in Québec. Pick a city in Québec." };
  const [cover_path, logo_path] = await Promise.all([imageSlot(cover), imageSlot(logo)]);
  const row = {
    ...fields,
    published: publish,
    ...locationFor(fields.base_city, geo, !existingId),
    ...(cover ? { cover_path: cover_path ?? null } : {}),
    ...(logo ? { logo_path: logo_path ?? null } : {}),
  };

  let id = existingId;
  if (id) {
    const { error } = await sb.from("performers").update(row).eq("id", id);
    if (error) return { ok: false, error: error.message };
    await sb.from("performer_videos").delete().eq("performer_id", id);
  } else {
    const { data, error } = await sb.from("performers").insert({ ...row, owner: uid }).select("id").single();
    if (error) return { ok: false, error: error.message };
    id = data.id as string;
  }
  if (videos.length) await sb.from("performer_videos").insert(videos.map((v, i) => ({ ...v, performer_id: id, position: i })));
  if (removedPhotos.length) {
    await sb.from("performer_photos").delete().eq("performer_id", id).in("storage_path", removedPhotos);
    await sb.storage.from("media").remove(removedPhotos);
  }
  const paths = await uploadPhotos(photos);
  if (paths.length) {
    const { count } = await sb.from("performer_photos").select("id", { count: "exact", head: true }).eq("performer_id", id);
    const start = count ?? 0;
    await sb.from("performer_photos").insert(paths.map((p, i) => ({ performer_id: id, storage_path: p, is_cover: start + i === 0, position: start + i })));
  }
  await savePhone(phone);
  refreshPage("performer", id);
  return { ok: true, id };
}

export interface VenueInput {
  name: string;
  /** Framing of the main photo in the page header, 0 (top) to 100 (bottom). */
  cover_position?: number;
  type: string;
  street: string;
  city: string;
  postal_code: string;
  description: string;
  capacity: string;
  stage: string;
  setting: string;
  equipment: string[];
  books: string[];
  genres: string[];
  nights: string;
  fee_range: string;
  lead_time: string;
  open_to_new_acts: boolean;
  website: string;
  instagram: string;
  facebook: string;
  contact_name: string;
  contact_role: string;
  phone: string;
  /** YouTube links of the room; the featured one also goes in `youtube_url` for older readers. */
  videos: { youtube_url: string; title: string; featured: boolean }[];
  photos: File[];
  removedPhotos?: string[];
  publish: boolean;
  geo?: Geo | null;
  /** Logo: keep `path`, or upload `file`; both empty removes it. */
  logo?: { file: File | null; path: string | null };
}

/** Creates the venue, or updates it when `existingId` is given. */
export async function saveVenue(input: VenueInput, existingId?: string): Promise<Result> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb) return { ok: true, demo: true };
  if (!uid) return { ok: false, error: "Please create an account or log in first." };
  const { videos, photos, removedPhotos = [], phone, publish, geo, logo, ...fields } = input;
  const logo_path = await imageSlot(logo);
  const featured = videos.find((v) => v.featured) ?? videos[0];
  const row = {
    ...fields,
    youtube_url: featured?.youtube_url ?? null,
    published: publish,
    ...locationFor(fields.city, geo, !existingId),
    ...(logo ? { logo_path: logo_path ?? null } : {}),
  };

  let id = existingId;
  if (id) {
    const { error } = await sb.from("venues").update(row).eq("id", id);
    if (error) return { ok: false, error: error.message };
    await sb.from("venue_videos").delete().eq("venue_id", id);
  } else {
    const { data, error } = await sb.from("venues").insert({ ...row, owner: uid }).select("id").single();
    if (error) return { ok: false, error: error.message };
    id = data.id as string;
  }
  if (videos.length) {
    const { error } = await sb.from("venue_videos").insert(videos.map((v, i) => ({ ...v, venue_id: id, position: i })));
    if (error) return { ok: false, error: error.message };
  }
  if (removedPhotos.length) {
    await sb.from("venue_photos").delete().eq("venue_id", id).in("storage_path", removedPhotos);
    await sb.storage.from("media").remove(removedPhotos);
  }
  const paths = await uploadPhotos(photos);
  if (paths.length) {
    const { count } = await sb.from("venue_photos").select("id", { count: "exact", head: true }).eq("venue_id", id);
    const start = count ?? 0;
    await sb.from("venue_photos").insert(paths.map((p, i) => ({ venue_id: id, storage_path: p, is_cover: start + i === 0, position: start + i })));
  }
  await savePhone(phone);
  refreshPage("venue", id);
  return { ok: true, id };
}

export interface ShowInput {
  venue_id: string;
  performer_id: string | null;
  performer_name: string;
  title: string;
  genre: string;
  starts_at: string;
  doors_at: string | null;
  entry: string;
  ticket_url: string | null;
  description_fr: string;
  description_en: string;
  status: "draft" | "live" | "cancelled";
}

/** Posts a show, or updates it when `existingId` is given. */
export async function saveShow(input: ShowInput, existingId?: string): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  if (existingId) {
    const { error } = await sb.from("shows").update(input).eq("id", existingId);
    if (!error) refreshPage("show", existingId);
    return error ? { ok: false, error: error.message } : { ok: true, id: existingId };
  }
  const { data, error } = await sb.from("shows").insert(input).select("id").single();
  if (!error) refreshPage("show", data.id);
  return error ? { ok: false, error: error.message } : { ok: true, id: data.id };
}

export interface ArtistShowInput {
  performerId: string;
  venueId: string | null; // picked from ShowIci's venues
  venueName: string; // typed in when the venue isn't on ShowIci
  venueCity: string;
  title: string;
  genre: string;
  startsAt: string;
  doorsAt: string | null;
  entry: string;
  ticketUrl: string;
  descriptionFr: string;
  descriptionEn: string;
}

/** An act lists one of its own upcoming shows. It's public right away, with no booking request. */
export async function addPerformerShow(input: ArtistShowInput): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const point = input.venueId ? null : knownPlace(input.venueCity);
  const { data, error } = await sb.rpc("add_performer_show", {
    p_performer: input.performerId,
    p_venue: input.venueId,
    p_venue_name: input.venueName,
    p_venue_city: input.venueCity,
    p_lat: point?.[0] ?? null,
    p_lng: point?.[1] ?? null,
    p_title: input.title,
    p_genre: input.genre,
    p_starts_at: input.startsAt,
    p_doors_at: input.doorsAt,
    p_entry: input.entry,
    p_ticket_url: input.ticketUrl,
    p_description_fr: input.descriptionFr,
    p_description_en: input.descriptionEn,
  });
  if (error) return { ok: false, error: error.message };
  await refreshAfterShowChange(data as string, input.performerId);
  return { ok: true, id: data as string };
}

/** Takes one of the act's own shows off the listings. */
export async function removePerformerShow(showId: string, performerId: string): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.rpc("remove_performer_show", { p_show: showId });
  if (error) return { ok: false, error: error.message };
  await refreshAfterShowChange(showId, performerId);
  return { ok: true };
}

/** Refreshes the show lists first, then the act's page, so the page is rebuilt with the new list. */
async function refreshAfterShowChange(showId: string, performerId: string) {
  const post = (kind: string, id: string) =>
    fetch("/api/refresh", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, id }) }).catch(() => {});
  await post("show", showId);
  await post("performer", performerId);
}

export async function insertRow(table: "venues" | "event_requests" | "shows" | "reviews", row: Record<string, unknown>): Promise<Result> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb) return { ok: true, demo: true };
  if (!uid) return { ok: false, error: "Please create an account or log in first." };
  const ownerField = table === "venues" ? { owner: uid } : table === "event_requests" ? { planner_id: uid } : table === "reviews" ? { reviewer_id: uid } : {};
  if ((table === "venues" || table === "event_requests") && typeof row.city === "string") row = { ...row, location: pointFor(row.city) };
  const { data, error } = await sb.from(table).insert({ ...row, ...ownerField }).select("id").single();
  return error ? { ok: false, error: error.message } : { ok: true, id: data.id };
}

export async function startConversation(recipientProfileId: string, firstMessage: string, eventRequestId?: string): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { data, error } = await sb.rpc("start_conversation", { p_recipient: recipientProfileId, p_first_message: firstMessage, p_event_request: eventRequestId ?? null });
  return error ? { ok: false, error: error.message } : { ok: true, id: data as string };
}

/** Sends a message and returns the saved message's id (the database masks phone numbers and emails). */
export async function sendMessage(conversationId: string, body: string, kind: "text" | "proposal" = "text"): Promise<Result> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb) return { ok: true, demo: true };
  if (!uid) return { ok: false, error: "Please log in." };
  const { data, error } = await sb.from("messages").insert({ conversation_id: conversationId, sender_id: uid, body, kind }).select("id").single();
  return error ? { ok: false, error: error.message } : { ok: true, id: data.id };
}

/** Marks a conversation as read for the signed-in person (stops "new message" emails while it is open). */
export async function markConversationRead(conversationId: string): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.rpc("mark_conversation_read", { p_conversation: conversationId });
  return error ? { ok: false, error: error.message } : { ok: true };
}

/** Turns the "you have a new message" emails on or off for the signed-in person. */
export async function setEmailOnMessage(on: boolean): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.rpc("set_email_on_message", { p_on: on });
  return error ? { ok: false, error: error.message } : { ok: true };
}

/** Updates one row by id. Row-level security decides who may change what. */
async function updateById(table: "performers" | "reports" | "shows" | "event_requests" | "profiles" | "venues" | "contact_requests", id: string, values: Record<string, unknown>): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.from(table).update(values).eq("id", id);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export const setPerformerAvailable = (performerId: string, available: boolean) => updateById("performers", performerId, { available });
export const setPerformerVerified = (performerId: string, verified: boolean) => updateById("performers", performerId, { verified });
export const unpublishPerformer = (performerId: string) => updateById("performers", performerId, { published: false });
export const setReportStatus = (reportId: string, status: "open" | "dismissed" | "resolved") => updateById("reports", reportId, { status });

export const setShowStatus = (showId: string, status: "draft" | "live" | "cancelled") => updateById("shows", showId, { status });
export const setRequestStatus = (requestId: string, status: "open" | "booked" | "closed") => updateById("event_requests", requestId, { status });
export const setBlockedDates = (performerId: string, dates: string[]) => updateById("performers", performerId, { blocked_dates: dates });
/** Admin only (enforced by the database). */
export const setUserRole = (profileId: string, role: "venue" | "performer" | "planner" | "admin") => updateById("profiles", profileId, { role });
export const setVenuePublished = (venueId: string, published: boolean) => updateById("venues", venueId, { published });

/** Save a performer or follow a venue. Returns the new saved state. */
export async function toggleSaved(kind: "performer" | "venue", targetId: string, save: boolean): Promise<Result> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb) return { ok: true, demo: true };
  if (!uid) return { ok: false, error: "Log in to save." };
  const { error } = save
    ? await sb.from("saved").upsert({ profile_id: uid, kind, target_id: targetId })
    : await sb.from("saved").delete().eq("profile_id", uid).eq("kind", kind).eq("target_id", targetId);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function submitReview(input: { conversation_id: string; subject_id: string; rating: number; tags: string[]; body: string; would_rebook: boolean }): Promise<Result> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb) return { ok: true, demo: true };
  if (!uid) return { ok: false, error: "Please log in." };
  const { error } = await sb.from("reviews").insert({ ...input, reviewer_id: uid });
  if (error?.code === "23505") return { ok: false, error: "You already reviewed this booking." };
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function reportConversation(input: { subject_id: string | null; conversation_id: string | null; kind: "message" | "profile" | "no_show" | "other"; reason: string }): Promise<Result> {
  const sb = getBrowserSupabase();
  const uid = await currentUserId();
  if (!sb) return { ok: true, demo: true };
  if (!uid) return { ok: false, error: "Please log in." };
  const { error } = await sb.from("reports").insert({ ...input, reporter_id: uid });
  return error ? { ok: false, error: error.message } : { ok: true };
}

/** Admin only: free-plan daily contact cap. */
export async function setFreeDailyContacts(n: number): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.from("app_settings").update({ value: n }).eq("key", "free_daily_contacts");
  return error ? { ok: false, error: error.message } : { ok: true };
}

/** Admin only: turns the free-plan contact cap on or off. */
export async function setPlanLimits(enabled: boolean): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.from("app_settings").update({ value: enabled }).eq("key", "plan_limits_enabled");
  return error ? { ok: false, error: error.message } : { ok: true };
}

/** Same masking the database applies, so the sender sees it immediately. */
export function maskContactInfo(text: string) {
  return text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email hidden]")
    .replace(/(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g, "[phone hidden]");
}

/** A performer accepts or declines a show a venue added them to. */
export async function respondBooking(showId: string, accept: boolean): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.rpc("respond_booking", { p_show: showId, p_accept: accept });
  return error ? { ok: false, error: error.message } : { ok: true };
}

export interface ContactInput {
  role: string;
  topic: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  details: Record<string, string>;
  page: string;
  lang: string;
}

/** Saves a message for the ShowIci team (main menu → Contact). Works signed in or not. */
export async function sendContactRequest(input: ContactInput): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return { ok: false, error: "Please check the email address." };
  const { error } = await sb.from("contact_requests").insert(input);
  if (!error) return { ok: true };
  if (/too many/i.test(error.message)) return { ok: false, error: "You've sent several messages already. Please wait a little before sending another." };
  return { ok: false, error: "Your message couldn't be sent. Please try again in a moment." };
}

export const setContactStatus = (id: string, status: "new" | "answered" | "closed") => updateById("contact_requests", id, { status });

// ───────────── Venue claims ─────────────

/** "Claim this venue": 'approved' when the email matches the venue's website, otherwise 'pending' for admin review. */
export async function claimVenue(venueId: string, name: string, role: string, phone: string, message: string): Promise<{ ok: true; status: "approved" | "pending" } | { ok: false; error: string }> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, status: "pending" };
  if (!name.trim() || !role.trim()) return { ok: false, error: "Please fill in your name and role." };
  const { data, error } = await sb.rpc("claim_venue", { p_venue: venueId, p_name: name, p_role: role, p_phone: phone, p_message: message });
  if (error) {
    const known = /(sign in|already|not found|waiting)/i.test(error.message);
    return { ok: false, error: known ? error.message : "Your claim couldn't be sent. Please try again in a moment." };
  }
  return { ok: true, status: data === "approved" ? "approved" : "pending" };
}

// ───────────── Performer claims ─────────────

/** "Claim this profile": 'approved' when the email matches the artist's website, otherwise 'pending' for admin review. */
export async function claimPerformer(performerId: string, name: string, role: string, phone: string, message: string): Promise<{ ok: true; status: "approved" | "pending" } | { ok: false; error: string }> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, status: "pending" };
  if (!name.trim() || !role.trim()) return { ok: false, error: "Please fill in your name and role." };
  const { data, error } = await sb.rpc("claim_performer", { p_performer: performerId, p_name: name, p_role: role, p_phone: phone, p_message: message });
  if (error) {
    const known = /(sign in|already|not found|waiting|merge)/i.test(error.message);
    return { ok: false, error: known ? error.message : "Your claim couldn't be sent. Please try again in a moment." };
  }
  return { ok: true, status: data === "approved" ? "approved" : "pending" };
}

/** Admin only: approve (hand the profile over) or reject a performer claim. */
export async function decidePerformerClaim(claimId: string, approve: boolean): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.rpc("decide_performer_claim", { p_claim: claimId, p_approve: approve });
  return error ? { ok: false, error: error.message } : { ok: true };
}

/** Admin only: approve (hand the venue over) or reject a claim. */
export async function decideVenueClaim(claimId: string, approve: boolean): Promise<Result> {
  const sb = getBrowserSupabase();
  if (!sb) return { ok: true, demo: true };
  const { error } = await sb.rpc("decide_venue_claim", { p_claim: claimId, p_approve: approve });
  return error ? { ok: false, error: error.message } : { ok: true };
}
