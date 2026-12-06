// Bundled copy for the homepage sections, in vi / en / zh. `**text**` marks bold fragments, rendered
// by components/home/rich-text.tsx.
//
// The text lives in ONE place: deploy/wp-landing/wp/content/landing-sections.json (the same content
// that is synced to WordPress as `landing_section` posts). It is bundled here as the default, and the
// copy fetched from WordPress is merged on top (see mergeLandingCopy). Only the "empty collection"
// fallbacks (mentors, testimonials, universities) are kept in landing-fallbacks.ts.
//
// The `LandingCopy` type is generated from that data: run `pnpm gen:landing-types` after adding or
// removing a key in landing-sections.json or landing-fallbacks.ts.
import type { Locale } from "@/lib/i18n";
import sectionsFile from "@/deploy/wp-landing/wp/content/landing-sections.json";
import { landingFallbacks } from "./landing-fallbacks";
import type { LandingCopy } from "./landing-copy.types";

export type { LandingCopy };

/** An ACF JSON field: an object, or JSON text of one (the export writes objects, wp-admin stores text). */
function asObject(value: unknown): Record<string, unknown> {
  if (typeof value === "string") {
    if (!value.trim()) return {};
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as Record<string, unknown>) : {};
  }
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

function buildCopy(locale: Locale): LandingCopy {
  const out: Record<string, unknown> = {};
  for (const item of sectionsFile.items) {
    const fields = item.fields as Record<string, unknown>;
    // copy_all is language-independent (e.g. the "site" section), copy_<locale> goes on top.
    out[item.key] = { ...asObject(fields.copy_all), ...asObject(fields[`copy_${locale}`]) };
  }
  for (const [key, value] of Object.entries(landingFallbacks[locale])) {
    out[key] = { ...(out[key] as object), ...value };
  }
  return out as unknown as LandingCopy;
}

export const landingCopy: Record<Locale, LandingCopy> = {
  vi: buildCopy("vi"),
  en: buildCopy("en"),
  zh: buildCopy("zh"),
};

export function getLandingCopy(locale: string): LandingCopy {
  return landingCopy[(locale in landingCopy ? locale : "vi") as Locale];
}

export const GALLERY_FILES = [
  "thanh-nhan.jpg", "quynh-phuong.jpg", "my-linh.jpg", "thu-trang.jpg",
  "story-8.jpg", "story-9.jpg", "story-10.jpg", "story-11.jpg", "story-12.jpg", "story-13.jpg", "story-14.jpg", "story-15.jpg", "story-16.jpg", "story-17.jpg", "story-18.jpg",
];

/* ------------------------------------------------------------------------------------------
 * WordPress overrides. Sections live in the `landing_section` post type; each post's slug is the
 * section key (hero, about, ...) and its ACF fields hold JSON: copy_all (every language), then
 * copy_vi / copy_en / copy_zh on top. The bundled copy above is always the fallback.
 * ---------------------------------------------------------------------------------------- */

export type LandingOverrides = Record<"all" | Locale, Record<string, unknown>>;

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** True when `value` has every key of `shape` (same JS type, checked recursively for objects). */
function matchesShape(shape: unknown, value: unknown): boolean {
  if (Array.isArray(shape)) {
    return Array.isArray(value) && value.every((item) => shape.length === 0 || shape.some((s) => matchesShape(s, item)));
  }
  if (isObject(shape)) {
    return isObject(value) && Object.keys(shape).every((k) => k in value && matchesShape(shape[k], value[k]));
  }
  return typeof value === typeof shape;
}

function mergeValue(base: unknown, over: unknown, path: string, warn: (m: string) => void): unknown {
  if (over === undefined || over === null) return base;

  if (Array.isArray(base)) {
    if (!Array.isArray(over) || over.length === 0) return base;
    if (!matchesShape(base, over)) {
      warn(`${path}: array items do not match the expected structure, using the default`);
      return base;
    }
    return over;
  }
  if (isObject(base)) {
    if (!isObject(over)) {
      warn(`${path}: expected an object, using the default`);
      return base;
    }
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(base)) {
      out[key] = mergeValue(base[key], over[key], `${path}.${key}`, warn);
    }
    return out;
  }
  if (typeof over === typeof base) return over;
  warn(`${path}: expected ${typeof base}, using the default`);
  return base;
}

/**
 * Merges WordPress overrides onto the bundled copy. Only keys that already exist are taken, with
 * the same type; arrays are replaced as a whole and only when every item has the expected shape.
 * Anything malformed is ignored (and reported through `warn`), so bad JSON can never break the page.
 */
export function mergeLandingCopy(
  base: LandingCopy,
  overrides: LandingOverrides | undefined,
  locale: Locale,
  warn: (m: string) => void = () => {}
): LandingCopy {
  if (!overrides) return base;
  let result: unknown = base;
  for (const layer of [overrides.all, overrides[locale]]) {
    if (isObject(layer) && Object.keys(layer).length > 0) {
      result = mergeValue(result, layer, "copy", warn);
    }
  }
  return result as LandingCopy;
}
