"use client";

import Link from "@/components/Link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { label } from "@/lib/labels";
import type { Performer, Venue } from "@/lib/types";
import { ALL_QUEBEC, GROUP_LABEL, REGIONS, citiesIn, cityFor, inArea, regionFor, type City, type Group, type Region } from "@/lib/regions";

type Filter = "all" | "venues" | "artists";

const copy = {
  fr: {
    eyebrow: "La carte ShowIci", title: "Qui est sur ShowIci près de chez vous",
    lead: "Toutes les salles et tous les artistes inscrits au Québec, sur une seule carte. Choisissez une région ou touchez une épingle pour voir un profil.",
    filter: "Afficher sur la carte", all: "Tous", venues: "Salles", artists: "Artistes", region: "Région", city: "Ville", allOf: "Tout",
    newest: "Nouveaux sur la carte", artist: "Artiste", venue: "Salle", liveNights: "Soirs de spectacle", travels: "Se déplace jusqu’à",
    viewVenue: "Voir la salle", viewProfile: "Voir le profil", join: "Mettez-vous sur la carte", close: "Fermer",
    mapLabel: "Carte des salles et des artistes", failed: "La carte n’a pas pu se charger. Vérifiez votre connexion et actualisez la page.",
  },
  en: {
    eyebrow: "The ShowIci map", title: "Who’s on ShowIci near you",
    lead: "Every registered venue and artist across Québec, on one map. Pick a region or tap a pin to see a profile.",
    filter: "Show on map", all: "All", venues: "Venues", artists: "Artists", region: "Region", city: "City", allOf: "All of",
    newest: "Newest on the map", artist: "Artist", venue: "Venue", liveNights: "Live nights", travels: "Travels up to",
    viewVenue: "View venue", viewProfile: "View profile", join: "Put yourself on the map", close: "Close",
    mapLabel: "Map of venues and artists", failed: "The map couldn’t load. Check your connection and refresh.",
  },
};
type Pick = { kind: "venue"; item: Venue } | { kind: "performer"; item: Performer };

// Leaflet is loaded from cdnjs on demand, so the map adds nothing to the page bundle.
const LEAFLET = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4";
// Rough outline of Québec, used for the "All of Québec" view.
const QUEBEC_BOX: [[number, number], [number, number]] = [[44.99, -79.76], [58.5, -57.1]];
// Same box the old illustrated map used: turns demo-mode x/y percentages back into coordinates.
const BOUNDS = { north: 45.75, south: 45.35, west: -74.05, east: -73.35 };

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window { L?: any }
}

let leafletPromise: Promise<any> | null = null;
function loadLeaflet(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject();
  if (window.L) return Promise.resolve(window.L);
  if (leafletPromise) return leafletPromise;
  leafletPromise = new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = `${LEAFLET}/leaflet.min.css`;
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = `${LEAFLET}/leaflet.min.js`;
    js.async = true;
    js.onload = () => resolve(window.L);
    js.onerror = reject;
    document.head.appendChild(js);
  });
  return leafletPromise;
}

function coords(x: { lat?: number; lng?: number; map: { x: string; y: string } }): [number, number] {
  if (x.lat != null && x.lng != null) return [x.lat, x.lng];
  const px = parseFloat(x.map.x) / 100;
  const py = parseFloat(x.map.y) / 100;
  return [BOUNDS.north - py * (BOUNDS.north - BOUNDS.south), BOUNDS.west + px * (BOUNDS.east - BOUNDS.west)];
}

/** Performers share their city's centre point, so spread them 1.5–3 km apart to keep pins tappable (never an exact address). */
function spread(id: string, [lat, lng]: [number, number]): [number, number] {
  const h = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const angle = (h % 360) * (Math.PI / 180);
  const r = 0.014 + ((h >> 9) % 100) / 7000;
  return [lat + Math.sin(angle) * r, lng + Math.cos(angle) * r * 1.4];
}

const VENUE_ICON = `<span style="display:flex;width:34px;height:34px;align-items:center;justify-content:center;border-radius:10px;border:2px solid #fff;background:#0B0B0D;box-shadow:0 2px 6px rgba(0,0,0,.3)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E3262F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V9l9-5 9 5v12"/><path d="M9 21v-6h6v6"/></svg></span>`;
const PERFORMER_ICON = `<span style="display:flex;width:30px;height:30px;align-items:center;justify-content:center;border-radius:999px;border:2px solid #fff;background:#D7141F;box-shadow:0 2px 6px rgba(0,0,0,.3)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg></span>`;

/** Most recently added first (items without a date keep their order, after the dated ones). */
const newest = <T extends { createdAt?: string }>(items: T[]) =>
  [...items].sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));

export function HomeMap({ venues, performers }: { venues: Venue[]; performers: Performer[] }) {
  const { lang } = useLang();
  const c = copy[lang];
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Pick | null>(null);
  const [region, setRegion] = useState<Region>(regionFor(ALL_QUEBEC)); // the whole province is the landing view
  const [city, setCity] = useState<City | null>(null); // optional drill-down, e.g. Greater Montréal → Laval
  const [failed, setFailed] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const provinceView = useRef<any>(QUEBEC_BOX);
  const layers = useRef<{ venues?: any; performers?: any }>({});

  const venuePts = useMemo(() => venues.map((v) => ({ v, at: coords(v) })), [venues]);
  const perfPts = useMemo(() => performers.map((p) => ({ p, at: spread(p.id, coords(p)) })), [performers]);
  const inRegion = (cityName: string, at: [number, number], km: number) => inArea(region, city, region.radiusKm, { city: cityName, lat: at[0], lng: at[1], distanceKm: km });
  const venueCount = venuePts.filter((x) => inRegion(x.v.city, x.at, x.v.distanceKm)).length;
  const perfCount = perfPts.filter((x) => inRegion(x.p.base, x.at, x.p.distanceKm)).length;
  const cities = citiesIn(region);

  // Build the map once.
  useEffect(() => {
    let cancelled = false;
    loadLeaflet()
      .then((L) => {
        if (cancelled || !box.current || mapRef.current) return;
        const start = regionFor(ALL_QUEBEC);
        const map = L.map(box.current, { center: [start.lat, start.lng], zoom: start.zoom, scrollWheelZoom: false, zoomControl: true, attributionControl: true });
        // Start on the whole province, framed around the pins (falls back to the Québec box).
        const pts = [...venuePts.map((x) => x.at), ...perfPts.map((x) => x.at)];
        provinceView.current = pts.length ? L.latLngBounds(pts).pad(0.05) : QUEBEC_BOX;
        map.fitBounds(provinceView.current);
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);
        // Scroll-zoom only after the visitor clicks the map, so the page still scrolls normally.
        map.on("click", () => map.scrollWheelZoom.enable());
        map.on("mouseout", () => map.scrollWheelZoom.disable());

        const venueIcon = L.divIcon({ html: VENUE_ICON, className: "", iconSize: [34, 34], iconAnchor: [17, 17] });
        const perfIcon = L.divIcon({ html: PERFORMER_ICON, className: "", iconSize: [30, 30], iconAnchor: [15, 15] });
        layers.current.venues = L.layerGroup(
          venuePts.map(({ v, at }) => L.marker(at, { icon: venueIcon, title: v.name, keyboard: true }).on("click", () => setSelected({ kind: "venue", item: v }))),
        ).addTo(map);
        layers.current.performers = L.layerGroup(
          perfPts.map(({ p, at }) => L.marker(at, { icon: perfIcon, title: p.name, keyboard: true }).on("click", () => setSelected({ kind: "performer", item: p }))),
        ).addTo(map);

        mapRef.current = map;
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, [venuePts, perfPts]);

  // Region picker moves the map.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (city) map.flyTo([city.lat, city.lng], city.zoom ?? 12, { duration: 0.8 });
    else if (region.key === ALL_QUEBEC) map.fitBounds(provinceView.current);
    else map.flyTo([region.lat, region.lng], region.zoom, { duration: 0.8 });
  }, [region, city]);

  // Venues / Performers filter.
  useEffect(() => {
    const map = mapRef.current;
    const { venues: vl, performers: pl } = layers.current;
    if (!map || !vl || !pl) return;
    if (filter === "artists") map.removeLayer(vl); else vl.addTo(map);
    if (filter === "venues") map.removeLayer(pl); else pl.addTo(map);
    if (selected && ((filter === "artists" && selected.kind === "venue") || (filter === "venues" && selected.kind === "performer"))) setSelected(null);
  }, [filter, selected]);

  return (
    <section id="map" className="border-y border-line bg-sand">
      <div className="wrap py-14">
      <style>{`.showici-map .leaflet-tile-pane{filter:grayscale(.7) sepia(.08) brightness(1.03) contrast(.94)}.showici-map .leaflet-container{font:inherit;background:#E9EDE6}.showici-map .leaflet-control-attribution{font-size:10px}`}</style>
      <div className="mb-[22px] flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="h-display text-[28px] sm:text-[34px]">{c.title}</h2>
          <p className="max-w-[620px] text-base text-slate sm:text-[17px]">{c.lead}</p>
        </div>
        <div role="group" aria-label={c.filter} className="flex gap-1 rounded-full border border-line bg-white p-1">
          {([["all", c.all], ["venues", c.venues], ["artists", c.artists]] as const).map(([id, text]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`min-h-11 rounded-full px-4 font-display text-sm font-bold ${filter === id ? "bg-ink text-white" : "text-ink"}`}
            >
              {text}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-stretch gap-5">
        <div className="showici-map relative h-[420px] min-w-0 flex-[999_1_640px] overflow-hidden rounded-[20px] border border-line bg-[#E9EDE6] sm:h-[560px]">
          <div ref={box} className="absolute inset-0 z-0" aria-label={c.mapLabel} role="region" />
          {failed && <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-slate">{c.failed}</p>}

          {selected && (
            <div className="absolute right-3 top-3 z-[500] w-[240px] overflow-hidden rounded-[14px] bg-white shadow-xl">
              <button type="button" aria-label={c.close} onClick={() => setSelected(null)} className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ink shadow">×</button>
              {selected.kind === "venue" ? (
                <>
                  {selected.item.photos?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={selected.item.photos[0]} alt="" className="h-24 w-full object-cover" />
                  ) : <div className="h-20 bg-ph-2" />}
                  <div className="flex flex-col gap-1 p-3.5">
                    <strong className="text-[15px]">{selected.item.name}</strong>
                    <span className="text-[13px] text-muted">{[label(selected.item.type, lang), selected.item.area || selected.item.city, selected.item.capacity].filter(Boolean).join(" · ")}</span>
                    {selected.item.nights && <span className="text-[13px] text-graphite">{c.liveNights} : {selected.item.nights}</span>}
                    <Link href={`/venues/${selected.item.id}`} className="mt-1 text-sm font-bold no-underline">{c.viewVenue} →</Link>
                  </div>
                </>
              ) : (
                <>
                  {(selected.item.cover ?? selected.item.photos?.[0]) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={selected.item.cover ?? selected.item.photos?.[0]} alt="" className="h-24 w-full object-cover" />
                  ) : <div className="h-20 bg-accent-tint" />}
                  <div className="flex flex-col gap-1 p-3.5">
                    <strong className="text-[15px]">{selected.item.name}</strong>
                    <span className="text-[13px] text-muted">{[label(selected.item.actType, lang), selected.item.genres.slice(0, 2).map((g) => label(g, lang)).join(", "), selected.item.base].filter(Boolean).join(" · ")}</span>
                    <span className="text-[13px] text-graphite">{c.travels} {selected.item.travelKm} km</span>
                    <Link href={`/performers/${selected.item.id}`} className="mt-1 text-sm font-bold no-underline">{c.viewProfile} →</Link>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="pointer-events-none absolute bottom-6 left-3 z-[500] flex gap-4 rounded-xl bg-white px-3.5 py-2.5 text-[13px] shadow">
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded bg-ink" />{c.venues}</span>
            <span className="flex items-center gap-1.5"><span className="h-3.5 w-3.5 rounded-full bg-accent" />{c.artists}</span>
          </div>
        </div>

        <aside className="flex max-w-[360px] flex-[1_1_280px] flex-col gap-3.5">
          <label className="label">
            {c.region}
            <select className="input" value={region.key} onChange={(e) => { setRegion(regionFor(e.target.value)); setCity(null); }}>
              {REGIONS.map((r) => <option key={r.key} value={r.key}>{r[lang]}</option>)}
            </select>
          </label>
          {cities.length > 0 && (
            <label className="label">
              {c.city}
              <select className="input" value={city?.key ?? ""} onChange={(e) => setCity(cityFor(region, e.target.value))}>
                <option value="">{lang === "fr" ? `${c.allOf} ${region.fr}` : `${c.allOf} ${region.en}`}</option>
                {region.key === "montreal"
                  ? (Object.keys(GROUP_LABEL) as Group[]).map((g) => (
                      <optgroup key={g} label={GROUP_LABEL[g][lang]}>
                        {cities.filter((x) => x.group === g).map((x) => <option key={x.key} value={x.key}>{x.name}</option>)}
                      </optgroup>
                    ))
                  : cities.map((x) => <option key={x.key} value={x.key}>{x.name}</option>)}
              </select>
            </label>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="card p-4"><span className="text-[13px] text-muted">{c.venues}</span><div className="h-display text-[32px]">{venueCount}</div></div>
            <div className="card p-4"><span className="text-[13px] text-muted">{c.artists}</span><div className="h-display text-[32px]">{perfCount}</div></div>
          </div>
          <div className="card flex flex-col gap-2.5 p-4">
            <strong className="text-[15px]">{c.newest}</strong>
            {newest(performers).slice(0, 2).map((p) => (
              <Link key={p.id} href={`/performers/${p.id}`} className="flex items-center gap-2.5 text-ink no-underline">
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logo} alt="" className="h-8 w-8 flex-none rounded-full object-cover" />
                ) : <span className="h-8 w-8 flex-none rounded-full bg-accent" />}
                <span><strong className="text-sm">{p.name}</strong><br /><span className="text-[13px] text-muted">{c.artist} · {p.base}</span></span>
              </Link>
            ))}
            {newest(venues).slice(0, 1).map((v) => (
              <Link key={v.id} href={`/venues/${v.id}`} className="flex items-center gap-2.5 text-ink no-underline">
                <span className="h-8 w-8 flex-none rounded-lg bg-ink" />
                <span><strong className="text-sm">{v.name}</strong><br /><span className="text-[13px] text-muted">{c.venue} · {v.area || v.city}</span></span>
              </Link>
            ))}
          </div>
          <Link href="/signup" className="rounded-xl bg-accent py-3.5 text-center font-display font-bold text-white no-underline hover:bg-accent-dark hover:text-white">{c.join}</Link>
        </aside>
      </div>
      </div>
    </section>
  );
}
