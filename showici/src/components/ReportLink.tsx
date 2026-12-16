"use client";

import { ContactButton } from "./ContactDialog";
import { useLang } from "@/lib/i18n";

/** Small "report this page" link: opens the contact form set to "Report a problem or a user". */
export function ReportLink({ what }: { what: "show" | "performer" | "venue" }) {
  const { lang } = useLang();
  const label = lang === "fr"
    ? { show: "Signaler ce spectacle", performer: "Signaler ce profil", venue: "Signaler cette salle" }[what]
    : { show: "Report this show", performer: "Report this profile", venue: "Report this venue" }[what];
  const message = typeof window === "undefined" ? "" : (lang === "fr" ? "Page signalée: " : "Reported page: ") + window.location.href + "\n\n";
  return (
    <ContactButton
      label={`⚑ ${label}`}
      className="self-start text-sm text-muted underline hover:text-accent-dark"
      preset={{ role: "other", topic: "Report a problem or a user", message }}
    />
  );
}
