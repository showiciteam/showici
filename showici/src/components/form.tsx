"use client";

import { useRef } from "react";
import { useTr } from "@/lib/i18n";
import { Chip } from "./ui";

/** Multi-select chips bound to a string array. */
export function ChipGroup({ legend, hint, options, value, onChange, single }: {
  legend: string;
  hint?: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  single?: boolean;
}) {
  const tr = useTr();
  const toggle = (o: string) =>
    single ? onChange([o]) : onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o]);
  return (
    <fieldset>
      <legend className="mb-2.5 text-sm font-bold">{legend} {hint && <span className="hint">{hint}</span>}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => <Chip key={o} on={value.includes(o)} onClick={() => toggle(o)}>{tr(o)}</Chip>)}
      </div>
    </fieldset>
  );
}

export function FormCard({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  const tr = useTr();
  return (
    <section id={id} className="card flex scroll-mt-6 flex-col gap-[18px] p-7">
      <h2 className="h-display text-[26px]">{tr(title)}</h2>
      {children}
    </section>
  );
}

export function Notice({ kind, children }: { kind: "ok" | "error" | "info"; children: React.ReactNode }) {
  const tr = useTr();
  const cls = kind === "ok" ? "bg-success text-success-ink" : kind === "error" ? "bg-accent-tint text-accent-dark" : "bg-accent-tint text-ink";
  return <div role="status" className={`rounded-xl px-4 py-3 text-sm font-medium ${cls}`}>{typeof children === "string" ? tr(children) : children}</div>;
}

export function Dropzone({ files, onFiles, hint }: { files: File[]; onFiles: (f: File[]) => void; hint: string }) {
  const tr = useTr();
  return (
    <div className="flex flex-col gap-3">
      <label
        className="flex cursor-pointer flex-col items-center gap-2.5 rounded-2xl border-2 border-dashed border-line-strong bg-paper p-8 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          onFiles([...files, ...Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"))].slice(0, 12));
        }}
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#D7141F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4" /><path d="M7 9l5-5 5 5" /><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg>
        <span className="text-[17px] font-bold">{tr("Drag photos here, or")} <span className="text-accent-dark underline">{tr("browse your files")}</span></span>
        <span className="hint">{hint}</span>
        <input
          type="file"
          accept="image/jpeg,image/png"
          multiple
          className="sr-only"
          onChange={(e) => onFiles([...files, ...Array.from(e.target.files ?? [])].slice(0, 12))}
        />
      </label>
      {files.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
          {files.map((f, i) => (
            <div key={f.name + i} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ph-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={URL.createObjectURL(f)} alt={f.name} className="h-full w-full object-cover" />
              {i === 0 && <span className="absolute left-2 top-2 rounded-md bg-ink px-2 py-1 text-[11px] font-bold text-white">{tr("COVER")}</span>}
              <button type="button" aria-label={`Remove ${f.name}`} onClick={() => onFiles(files.filter((_, j) => j !== i))} className="absolute right-1.5 top-1.5 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white text-ink">✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** One image slot (header photo or logo): shows the current image, lets you pick a new one or remove it. */
export function SingleImage({ label, hint, url, onFile, onRemove, shape = "wide", position, onPosition }: {
  label: string;
  hint: string;
  url?: string;
  onFile: (f: File) => void;
  onRemove: () => void;
  shape?: "wide" | "round";
  /** Wide banners: vertical framing (0 top, 100 bottom) and its setter, to show the framing control. */
  position?: number;
  onPosition?: (p: number) => void;
}) {
  const tr = useTr();
  const box = shape === "round" ? "h-[120px] w-[120px] rounded-full" : "aspect-[3/1] w-full rounded-xl";
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-bold text-ink">{label}</span>
      <div className={`flex flex-wrap items-center gap-4 ${shape === "wide" ? "flex-col items-stretch" : ""}`}>
        <label className={`relative flex flex-none cursor-pointer items-center justify-center overflow-hidden border-2 border-dashed border-line-strong bg-paper text-center ${box}`}>
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" className="absolute inset-0 h-full w-full object-cover" style={shape === "wide" && position != null ? { objectPosition: `center ${position}%` } : undefined} />
          ) : (
            <span className="px-3 text-sm font-bold text-accent-dark underline">{tr("Choose image")}</span>
          )}
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }} />
        </label>
        <div className="flex flex-col gap-1.5">
          <span className="hint">{hint}</span>
          {url && (
            <span className="flex gap-3 text-sm font-bold">
              <label className="cursor-pointer text-accent-dark underline">{tr("Replace")}<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }} /></label>
              <button type="button" onClick={onRemove} className="text-red-700 underline">{tr("Remove")}</button>
            </span>
          )}
        </div>
      </div>
      {shape === "wide" && url && onPosition && <BannerFraming url={url} position={position ?? 35} onPosition={onPosition} />}
    </div>
  );
}

/** Default framing of banner photos: a little above centre, where faces usually are. */
export const DEFAULT_BANNER_POSITION = 35;

/**
 * Lets an artist or venue choose which part of their photo shows in the page banner:
 * drag the preview up or down, or pick Top / Centre / Bottom. The preview has the banner's 3:1 shape.
 */
export function BannerFraming({ url, position, onPosition }: { url: string; position: number; onPosition: (p: number) => void }) {
  const tr = useTr();
  const drag = useRef<{ y: number; start: number; h: number } | null>(null);
  const clamp = (n: number) => Math.round(Math.min(100, Math.max(0, n)));
  const presets: [string, number][] = [[tr("Top"), 0], [tr("Centre"), 50], [tr("Bottom"), 100]];
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-bold text-ink">{tr("Banner framing")}</span>
      <span className="hint">{tr("Drag the photo up or down to choose what shows at the top of your page.")}</span>
      <div
        className="relative aspect-[3/1] w-full cursor-grab touch-none select-none overflow-hidden rounded-xl bg-ink active:cursor-grabbing"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { y: e.clientY, start: position, h: e.currentTarget.clientHeight }; }}
        onPointerMove={(e) => { const d = drag.current; if (d) onPosition(clamp(d.start - ((e.clientY - d.y) / d.h) * 100)); }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="" draggable={false} className="pointer-events-none h-full w-full object-cover" style={{ objectPosition: `center ${position}%` }} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {presets.map(([name, p]) => (
          <button key={p} type="button" onClick={() => onPosition(p)} aria-pressed={position === p} className={`min-h-9 rounded-full border px-3.5 text-sm font-bold ${position === p ? "border-ink bg-ink text-white" : "border-line-strong bg-white text-ink"}`}>{name}</button>
        ))}
        <label className="flex flex-1 items-center gap-2 text-sm text-ink-2">
          <span className="sr-only">{tr("Banner framing")}</span>
          <input type="range" min={0} max={100} value={position} onChange={(e) => onPosition(Number(e.target.value))} className="w-full min-w-[140px] accent-accent" />
        </label>
      </div>
    </div>
  );
}
