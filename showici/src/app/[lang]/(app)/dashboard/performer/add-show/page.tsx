"use client";

import { useTr } from "@/lib/i18n";
import Link from "@/components/Link";
import { useRouter } from "@/lib/navigation";
import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/Header";
import { ChipGroup, Notice } from "@/components/form";
import { Button } from "@/components/ui";
import { addPerformerShow } from "@/lib/actions";
import { getBrowserSupabase, supabaseEnabled } from "@/lib/supabase/client";
import { montrealToISO } from "@/lib/time";

type Me = { name: string; performerId: string | null; actName: string };
type VenueOption = { id: string; label: string };

const GENRES = ["Rock", "Pop", "Punk", "Metal", "Blues", "Jazz", "Folk / trad", "Country", "Hip-hop", "Latin", "Comedy", "DJ night", "Magic", "Other"];

/** An act adds one of its own upcoming shows. It goes on the public listings and the act's page right away. */
export default function AddShow() {
  const tr = useTr();
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(supabaseEnabled ? null : { name: "[Band name]", performerId: null, actName: "[Band name]" });
  const [venues, setVenues] = useState<VenueOption[]>([]);
  const [venue, setVenue] = useState("");
  const [newCity, setNewCity] = useState("");
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("Rock");
  const [date, setDate] = useState("");
  const [doors, setDoors] = useState("");
  const [time, setTime] = useState("20:00");
  const [entry, setEntry] = useState(["Tickets"]);
  const [price, setPrice] = useState("");
  const [ticketUrl, setTicketUrl] = useState("");
  const [descFr, setDescFr] = useState("");
  const [descEn, setDescEn] = useState("");
  const [lang, setLang] = useState(["Français"]);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; msg: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const sb = getBrowserSupabase();
      if (!sb) return;
      const { data: auth } = await sb.auth.getUser();
      const uid = auth.user?.id;
      if (!uid) return router.push("/login?next=/dashboard/performer/add-show");
      const [{ data: profile }, { data: perf }, { data: vs }] = await Promise.all([
        sb.from("profiles").select("display_name").eq("id", uid).maybeSingle(),
        sb.from("performers").select("id, name").eq("owner", uid).order("created_at").limit(1).maybeSingle(),
        sb.from("venues").select("id, name, city").eq("published", true).order("name").limit(3000),
      ]);
      setMe({ name: profile?.display_name ?? "", performerId: perf?.id ?? null, actName: perf?.name ?? "" });
      setVenues((vs ?? []).map((v) => ({ id: v.id, label: v.city ? `${v.name} — ${v.city}` : v.name })));
    })();
  }, [router]);

  const picked = useMemo(() => venues.find((v) => v.label.toLowerCase() === venue.trim().toLowerCase()), [venues, venue]);
  const typedNew = venue.trim().length > 1 && !picked;

  async function save() {
    if (!me?.performerId && supabaseEnabled) return setStatus({ kind: "error", msg: tr("Create your performer profile first, then add your shows.") });
    if (!venue.trim() || !date) return setStatus({ kind: "error", msg: tr("Add the venue and the date first.") });
    if (typedNew && !newCity.trim()) return setStatus({ kind: "error", msg: tr("Add the city where the venue is.") });
    if (entry[0] === "Tickets" && ticketUrl && !/^https?:\/\//i.test(ticketUrl.trim())) return setStatus({ kind: "error", msg: tr("The ticket link must start with https://") });
    setBusy(true);
    setStatus(null);
    const res = await addPerformerShow({
      performerId: me?.performerId ?? "",
      venueId: picked?.id ?? null,
      venueName: picked ? "" : venue.trim(),
      venueCity: picked ? "" : newCity.trim(),
      title: title.trim(),
      genre,
      startsAt: montrealToISO(date, time),
      doorsAt: doors ? montrealToISO(date, doors) : null,
      entry: entry[0] === "Free" ? "Free entry" : price.trim() || (entry[0] === "Tickets" ? "Tickets" : "Cover charge"),
      ticketUrl: entry[0] === "Tickets" ? ticketUrl.trim() : "",
      descriptionFr: descFr,
      descriptionEn: descEn,
    });
    setBusy(false);
    if (!res.ok) return setStatus({ kind: "error", msg: tr(res.error) });
    if (res.demo) return setStatus({ kind: "ok", msg: tr("Demo mode: the show looks good. Connect Supabase to publish it for real.") });
    router.push("/dashboard/performer");
    router.refresh();
  }

  if (!me) return <><AppHeader role="performer" name="…" /><main className="wrap py-16 text-slate">{tr("Loading…")}</main></>;

  return (
    <>
      <AppHeader role="performer" name={me.name} live={supabaseEnabled} />
      <main className="min-h-screen bg-sand">
        <div className="wrap pb-[72px] pt-9">
          <Link href="/dashboard/performer" className="font-bold no-underline">{tr("← My dashboard")}</Link>
          <h1 className="h-display mt-2.5 text-[40px]">{tr("Add a show")}</h1>
          <p className="mb-7 mt-2 max-w-[680px] text-[17px] text-slate">{tr("Your show appears right away on your artist page and in ShowIci’s show listings. Times are Québec time (Eastern).")}</p>
          {supabaseEnabled && !me.performerId && (
            <div className="mb-6"><Notice kind="info">{tr("Create your performer profile first, then add your shows.")} <Link href="/register/performer" className="font-bold">{tr("Create my profile")} →</Link></Notice></div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); save(); }} className="card flex max-w-[760px] flex-col gap-5 p-7">
            <label className="label">{tr("Venue")} <span className="hint">{tr("Start typing and pick the venue from the list. If it’s not on ShowIci yet, type its name and add the city.")}</span>
              <input required value={venue} onChange={(e) => setVenue(e.target.value)} className="input" placeholder={tr("Venue name")} list="venues" autoComplete="off" />
              <datalist id="venues">{venues.map((v) => <option key={v.id} value={v.label} />)}</datalist>
            </label>
            {picked && <p className="hint -mt-2.5 text-sm">✓ {tr("This venue is on ShowIci. The show will also appear on its page.")}</p>}
            {typedNew && (
              <label className="label -mt-1">{tr("City")} <span className="hint">{tr("This venue isn’t on ShowIci yet. We’ll add it with your show.")}</span>
                <input required value={newCity} onChange={(e) => setNewCity(e.target.value)} className="input" placeholder={tr("e.g. Victoriaville")} />
              </label>
            )}
            <label className="label">{tr("Show title")} <span className="hint">{tr("Optional. Leave empty to use your act’s name.")}</span><input value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder={me.actName || tr("e.g. Album launch")} /></label>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] items-start gap-3.5">
              <label className="label">{tr("Date")}<input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="input" /></label>
              <label className="label">{tr("Doors")} <span className="hint">{tr("Optional")}</span><input type="time" value={doors} onChange={(e) => setDoors(e.target.value)} className="input" /></label>
              <label className="label">{tr("Show starts")}<input type="time" required value={time} onChange={(e) => setTime(e.target.value)} className="input" /></label>
            </div>
            <ChipGroup legend={tr("Entry")} single options={["Free", "Cover charge", "Tickets"]} value={entry} onChange={setEntry} />
            {entry[0] !== "Free" && <label className="label">{tr("Price")} <span className="hint">{tr("Optional")}</span><input value={price} onChange={(e) => setPrice(e.target.value)} className="input" placeholder={tr("e.g. $15 in advance, $20 at the door")} /></label>}
            {entry[0] === "Tickets" && <label className="label">{tr("Ticket link")} <span className="hint">{tr("Eventbrite, Le Point de vente or any other ticketing page")}</span><input type="url" value={ticketUrl} onChange={(e) => setTicketUrl(e.target.value)} className="input" placeholder="https://lepointdevente.com/billets/…" /></label>}
            <label className="label">{tr("Genre")}<select value={genre} onChange={(e) => setGenre(e.target.value)} className="input">{GENRES.map((g) => <option key={g} value={g}>{tr(g)}</option>)}</select></label>
            <div className="flex flex-col gap-2">
              <ChipGroup legend={tr("Description")} hint={tr("Optional. Write it in French, English or both.")} single options={["Français", "English"]} value={lang} onChange={setLang} />
              <textarea rows={3} value={descFr} onChange={(e) => setDescFr(e.target.value)} className={`input ${lang[0] === "Français" ? "" : "hidden"}`} placeholder={tr("Description du spectacle en français.")} />
              <textarea rows={3} value={descEn} onChange={(e) => setDescEn(e.target.value)} className={`input ${lang[0] === "English" ? "" : "hidden"}`} placeholder={tr("Show description in English.")} />
            </div>
            {status && <Notice kind={status.kind}>{status.msg}</Notice>}
            <div className="flex flex-wrap items-center justify-end gap-2.5">
              <Button href="/dashboard/performer" variant="secondary">{tr("Cancel")}</Button>
              <Button type="submit" disabled={busy || (supabaseEnabled && !me.performerId)} className="px-7">{busy ? tr("Saving…") : tr("Publish show")}</Button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
