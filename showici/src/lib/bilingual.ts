import type { Lang } from "./lang";

/*
 * Descriptions ShowIci wrote for the venues it listed hold both languages: an English paragraph,
 * a blank line, then the French one (some also end with "Live shows not confirmed. / Spectacles à confirmer.").
 * Pages show only the half in the page's language. Venues that signed up on their own, and any text
 * that isn't one English paragraph followed by one French paragraph, are shown exactly as written.
 */

const UNCONFIRMED = /\s*Live shows not confirmed\.\s*\/\s*Spectacles à confirmer\.\s*$/;
// Common short words; place names ("Théâtre des Grands Bois", "Les Arts de la scène") can appear in both halves,
// so the French half only has to read as more French than the English one.
const FR_WORDS = /\b(le|la|les|de|des|du|une|et|avec|pour|dans|qui|sur|est|aux|au|son|sa|ses|leurs?)\b/gi;
const EN_WORDS = /\b(the|and|with|for|in|of|is|its|on|from|a|an|their)\b/gi;
const ACCENTS = /[éèêàçùâîôÉÈÀ]/g;

const count = (s: string, re: RegExp) => s.match(re)?.length ?? 0;
const frenchness = (s: string) => count(s, FR_WORDS) - count(s, EN_WORDS);

export function textInLanguage(text: string, lang: Lang, listedByShowIci = true): string {
  if (!text || !listedByShowIci) return text;
  const unconfirmed = UNCONFIRMED.test(text);
  const parts = text.replace(UNCONFIRMED, "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  if (parts.length !== 2) return text;
  const [first, second] = parts;
  const a = frenchness(first);
  const b = frenchness(second);
  const secondIsFrench = b > a || (b === a && count(second, ACCENTS) > count(first, ACCENTS));
  if (!secondIsFrench) return text;
  const body = lang === "fr" ? second : first;
  return unconfirmed ? `${body} ${lang === "fr" ? "Spectacles à confirmer." : "Live shows not confirmed."}` : body;
}
