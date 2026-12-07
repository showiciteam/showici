"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Sends each page view to ShowIci's own counter (/api/view). No cookies, nothing stored in the browser. */
export function PageViews() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (!path || (typeof navigator !== "undefined" && navigator.webdriver)) return;
    // The other website only matters for the first page of a visit.
    const referrer = first.current ? document.referrer : "";
    first.current = false;
    const body = JSON.stringify({ path, referrer });
    try {
      if (navigator.sendBeacon?.("/api/view", new Blob([body], { type: "application/json" }))) return;
    } catch { /* fall back to fetch */ }
    fetch("/api/view", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
  }, [path]);
  return null;
}
