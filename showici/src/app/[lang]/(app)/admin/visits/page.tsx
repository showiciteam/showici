import Link from "@/components/Link";
import { getVisitStats } from "@/lib/dashboard";

export const metadata = { title: "Visits · Admin · ShowIci" };
export const dynamic = "force-dynamic";

const n = (x: number) => x.toLocaleString("en-CA");
const weekLabel = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-CA", { month: "short", day: "numeric" });

function Table({ title, head, rows, empty = "Nothing yet." }: { title: string; head: string[]; rows: React.ReactNode[][]; empty?: string }) {
  return (
    <section className="card p-5">
      <h2 className="h-display mb-3 text-xl">{title}</h2>
      {rows.length === 0 ? <p className="text-slate">{empty}</p> : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="text-muted">{head.map((h, i) => <th key={h} className={`pb-2 font-semibold ${i ? "text-right" : ""}`}>{h}</th>)}</tr></thead>
            <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-line">{r.map((c, j) => <td key={j} className={`py-2 ${j ? "text-right tabular-nums" : ""}`}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function AdminVisits() {
  const s = await getVisitStats(12);
  if (!s) return <><h1 className="h-display text-[34px]">Visits</h1><p className="text-slate">The visit counter isn&apos;t available yet.</p></>;
  const max = Math.max(1, ...s.weeks.map((w) => w.views));
  return (
    <>
      <h1 className="h-display text-[34px]">Visits</h1>
      <p className="-mt-3 text-slate">
        ShowIci&apos;s own counter, without cookies: every visit counts, including visitors who decline the Google Analytics banner.
        A visitor counts once per day. Bots and signed-in pages (dashboard, admin, messages) are left out. Started December 2026.
      </p>
      <div className="flex flex-wrap gap-4">
        {[["Views today", s.today.views], ["Visitors today", s.today.visitors], ["Views this week", s.weeks[0]?.views ?? 0], ["Visitors this week", s.weeks[0]?.visitors ?? 0]].map(([k, v]) => (
          <div key={k} className="card flex-[1_1_160px] p-5"><div className="text-sm text-muted">{k}</div><div className="h-display text-[32px]">{n(Number(v))}</div></div>
        ))}
      </div>
      <Table
        title="Week by week"
        head={["Week of", "Views", "Visitors", "Artist profile views", "Venue page views", ""]}
        rows={s.weeks.map((w) => [weekLabel(w.week), n(w.views), n(w.visitors), n(w.artist_views), n(w.venue_views),
          <span key="b" className="inline-block h-2.5 rounded-full bg-accent align-middle" style={{ width: `${Math.max(4, (w.views / max) * 160)}px` }} />])}
      />
      <div className="grid gap-[22px] lg:grid-cols-2">
        <Table title="Most viewed artists" head={["Artist", "Views", "Visitors"]}
          rows={s.performers.map((p) => [<Link key={p.id} href={`/performers/${p.id}`}>{p.name}</Link>, n(p.views), n(p.visitors)])} />
        <Table title="Most viewed venues" head={["Venue", "Views", "Visitors"]}
          rows={s.venues.map((v) => [<Link key={v.id} href={`/venues/${v.id}`}>{v.name}{v.city ? ` · ${v.city}` : ""}</Link>, n(v.views), n(v.visitors)])} />
        <Table title="Top pages" head={["Page", "Views"]} rows={s.pages.map((p) => [p.path, n(p.views)])} />
        <Table title="Coming from" head={["Website", "Views"]} rows={s.referrers.map((r) => [r.referrer, n(r.views)])} empty="No outside websites yet (direct visits and searches without a referrer aren't listed)." />
        <Table title="Countries" head={["Country", "Views"]} rows={s.countries.map((c) => [c.country, n(c.views)])} />
        <Table title="Devices" head={["Device", "Views"]} rows={s.devices.map((d) => [d.device, n(d.views)])} />
      </div>
    </>
  );
}
