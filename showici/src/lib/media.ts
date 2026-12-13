import { SITE_URL } from "./site";

/**
 * Public URL of a file in the Supabase "media" bucket.
 * Photos go through Vercel's image service: resized, compressed and cached on Vercel's CDN,
 * so each photo is fetched from Supabase about once instead of at full size on every visit.
 * Uploads always get a new file name, so a long cache never shows an outdated photo.
 */
export function mediaUrl(path: string, width = 1200) {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("/")) return path; // files hosted on the site itself (e.g. /spotlight/…)
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return "";
  const original = `${base}/storage/v1/object/public/media/${path}`;
  return `${SITE_URL}/_next/image?url=${encodeURIComponent(original)}&w=${width}&q=75`;
}
