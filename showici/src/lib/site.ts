import type { Lang } from "./lang";

/** Public address of the site, used for link previews, the sitemap and robots.txt. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.showici.com").replace(/\/$/, "");

export const SITE_NAME = "ShowIci";

export const SITE_TITLE: Record<Lang, string> = {
  fr: "ShowIci · Artistes, salles et spectacles d’ici au Québec",
  en: "ShowIci · Local artists, venues and shows in Québec",
};

export const SITE_DESCRIPTION: Record<Lang, string> = {
  fr: "Trouvez des artistes, groupes, DJ et humoristes d’ici, et les salles qui les accueillent. Partout au Québec, à commencer par Montréal.",
  en: "Find local bands, DJs, comedians and performers, and the venues that book them. Across Québec, starting with Montréal.",
};
