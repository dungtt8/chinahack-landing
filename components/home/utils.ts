const NAMED_ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…",
  ndash: "–", mdash: "—", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
};

/** Decodes the HTML entities WordPress emits in rendered titles/excerpts (&#038;, &#8211;, &amp;...). */
export function decodeEntities(input: string): string {
  return input.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : match;
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

export function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
}

/** Static homepage images live under /public/chinahack. */
export const HOME_IMG = "/chinahack";

/** Splits WordPress multi-line text fields (newline or <br>) into clean list items. */
export function splitLines(value: string): string[] {
  return value
    .split(/\r?\n|<br\s*\/?>/i)
    .map((l) => decodeEntities(l.replace(/<[^>]+>/g, "")).replace(/^\s*[-–•*]\s+/, "").trim())
    .filter(Boolean);
}

/** Names entered in ALL CAPS in WordPress are shown in Title Case ("LI JIAPENG" -> "Li Jiapeng"). */
export function normalizeName(name: string, locale?: string): string {
  const trimmed = name.trim();
  if (!trimmed || trimmed !== trimmed.toLocaleUpperCase(locale) || trimmed === trimmed.toLocaleLowerCase(locale)) {
    return trimmed;
  }
  return trimmed
    .toLocaleLowerCase(locale)
    .replace(/(^|\s)(\S)/gu, (_, sp: string, ch: string) => sp + ch.toLocaleUpperCase(locale));
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
