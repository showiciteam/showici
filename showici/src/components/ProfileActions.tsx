"use client";

import { useRouter } from "@/lib/navigation";
import { useEffect, useState } from "react";
import { toggleSaved } from "@/lib/actions";
import { Button } from "./ui";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { useLang } from "@/lib/i18n";
import { translator } from "@/lib/tr";

/** ♡ Save (performers) or Follow (venues). Sends signed-out visitors to log in. */
export function SaveButton({ kind, id, initial, signedIn }: { kind: "performer" | "venue"; id: string; initial: boolean; signedIn: boolean }) {
  const router = useRouter();
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);
  const tr = translator(useLang().lang);
  const labels = (kind === "performer" ? ["♡ Save", "♥ Saved"] : ["Follow", "✓ Following"]).map(tr);

  async function click() {
    if (!signedIn) return router.push(`/login?next=${encodeURIComponent(window.location.pathname)}`);
    setBusy(true);
    const next = !saved;
    setSaved(next);
    const res = await toggleSaved(kind, id, next);
    setBusy(false);
    if (!res.ok) setSaved(!next);
  }

  return <Button variant="secondary" onClick={click} disabled={busy}>{saved ? labels[1] : labels[0]}</Button>;
}

/** Uses the phone's share sheet when available, otherwise copies the link. */
export function ShareButton({ title, label = "Share" }: { title: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const tr = translator(useLang().lang);
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // cancelled: fall through to copy
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return <Button variant="secondary" onClick={share}>{copied ? tr("Link copied ✓") : label}</Button>;
}

/* ---- Viewer-specific bits for cached public pages --------------------------------------------
 * Artist and venue pages are served from cache (the same HTML for everyone), so anything that
 * depends on who is looking (their own page? already saved? signed in?) is filled in here,
 * in the browser, after the page loads. */

type Viewer = { id: string | null; loaded: boolean };

/** The signed-in visitor's id, looked up in the browser. `loaded` is false until we know. */
export function useViewer(): Viewer {
  const [viewer, setViewer] = useState<Viewer>({ id: null, loaded: false });
  useEffect(() => {
    const sb = getBrowserSupabase();
    if (!sb) return setViewer({ id: null, loaded: true });
    let active = true;
    sb.auth.getSession().then(({ data }) => active && setViewer({ id: data.session?.user?.id ?? null, loaded: true }));
    return () => { active = false; };
  }, []);
  return viewer;
}

/** "Edit" for the page's owner, otherwise Save/Follow with the visitor's saved state. */
export function OwnerOrSave({ kind, id, ownerId, editHref, editLabel }: { kind: "performer" | "venue"; id: string; ownerId?: string; editHref: string; editLabel: string }) {
  const viewer = useViewer();
  const [saved, setSaved] = useState<boolean | null>(null);
  useEffect(() => {
    if (!viewer.loaded) return;
    if (!viewer.id) return setSaved(false);
    const sb = getBrowserSupabase();
    if (!sb) return setSaved(false);
    sb.from("saved").select("target_id").eq("profile_id", viewer.id).eq("kind", kind).eq("target_id", id).maybeSingle()
      .then(({ data }) => setSaved(Boolean(data)));
  }, [viewer.loaded, viewer.id, kind, id]);
  if (viewer.id && ownerId && viewer.id === ownerId) return <Button href={editHref} variant="secondary">{editLabel}</Button>;
  if (saved === null) return <SaveButton key="loading" kind={kind} id={id} initial={false} signedIn={false} />;
  return <SaveButton key={`saved-${saved}`} kind={kind} id={id} initial={saved} signedIn={Boolean(viewer.id)} />;
}

/** Shows its children unless the visitor owns the page (e.g. "Send a message"). */
export function NotOwner({ ownerId, children }: { ownerId?: string; children: React.ReactNode }) {
  const viewer = useViewer();
  if (viewer.id && ownerId && viewer.id === ownerId) return null;
  return <>{children}</>;
}

/** Picks what to show depending on whether the visitor is signed in. */
export function SignedInSwitch({ signedIn, signedOut }: { signedIn: React.ReactNode; signedOut: React.ReactNode }) {
  const viewer = useViewer();
  return <>{viewer.id ? signedIn : signedOut}</>;
}
