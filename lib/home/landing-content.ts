import { cache } from "react";
import { getLandingSections } from "@/lib/wordpress";
import { DEFAULT_LOCALE, isValidLocale } from "@/lib/i18n";
import { getLandingCopy, mergeLandingCopy, type LandingCopy } from "./landing-copy";

/**
 * Homepage copy for a locale: the bundled defaults overridden by whatever the WordPress
 * `landing_section` posts provide. Memoized per request so Nav, Footer and the page share one fetch.
 */
export const getLandingCopyFromWp = cache(async (locale: string): Promise<LandingCopy> => {
  const lang = isValidLocale(locale) ? locale : DEFAULT_LOCALE;
  const overrides = await getLandingSections();
  return mergeLandingCopy(getLandingCopy(lang), overrides, lang, (m) => console.warn(`[landing] ${m}`));
});
