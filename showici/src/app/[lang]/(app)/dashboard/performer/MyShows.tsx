"use client";

import { useState } from "react";
import { useLang, useTr } from "@/lib/i18n";
import { useRouter } from "@/lib/navigation";
import { Notice } from "@/components/form";
import { Button, DateBadge } from "@/components/ui";
import { dayLabel } from "@/lib/labels";
import { removePerformerShow } from "@/lib/actions";

export type Gig = { id: string; day: string; date: string; title: string; sub: string; removable?: boolean };

/** The act's upcoming shows, with a button to add one and a way to remove the ones it controls. */
export function MyShows({ gigs, performerId }: { gigs: Gig[]; performerId?: string }) {
  const tr = useTr();
  const { lang } = useLang();
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [removed, setRemoved] = useState<string[]>([]);
  const [error, setError] = useState("");

  async function remove(id: string) {
    if (!performerId) return;
    if (!window.confirm(tr("Remove this show from ShowIci?"))) return;
    setBusy(id);
    setError("");
    const res = await removePerformerShow(id, performerId);
    setBusy(null);
    if (!res.ok) return setError(res.error);
    setRemoved((r) => [...r, id]);
    router.refresh();
  }

  const list = gigs.filter((g) => !removed.includes(g.id));
  return (
    <section className="card flex flex-col gap-3 p-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="h-display text-[22px]">{tr("Upcoming gigs")}</h2>
        {performerId && <Button href="/dashboard/performer/add-show" className="text-sm">{tr("+ Add a show")}</Button>}
      </div>
      {error && <Notice kind="error">{error}</Notice>}
      {list.length === 0 && <p className="text-slate">{tr("No gigs booked yet.")} {performerId && tr("Add your upcoming shows so fans and venues can see them.")}</p>}
      {list.map((g) => (
        <div key={g.id} className="flex items-center gap-3">
          <DateBadge day={dayLabel(g.day, lang)} date={g.date} />
          <span className="flex-1"><strong>{tr(g.title)}</strong><br /><span className="text-sm text-muted">{tr(g.sub)}</span></span>
          {g.removable && performerId && (
            <button type="button" disabled={busy === g.id} onClick={() => remove(g.id)} className="text-sm font-bold text-red-700 underline">
              {busy === g.id ? tr("Removing…") : tr("Remove")}
            </button>
          )}
        </div>
      ))}
    </section>
  );
}
