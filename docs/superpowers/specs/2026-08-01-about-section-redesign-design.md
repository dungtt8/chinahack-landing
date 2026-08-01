# About Section ("Giới thiệu về ChinaHack") Redesign

## Goal

Redesign the homepage About section (`components/home/home-about.tsx`) to better present
the new 4-paragraph content and give it a more premium visual treatment, replacing the
current simple image-left/text-right layout.

## Current state

- `HomeAbout` renders: left column = eyebrow + heading + small image; right column = one
  long text block (all paragraphs concatenated) + a static quote card.
- Content comes from `content.about` in `app/[locale]/page.tsx`, sourced from
  `getSiteSettings()` (WordPress ACF, with hardcoded fallback defaults in
  `lib/wordpress.ts`'s `mapWPSiteSettings`). Shape: `{ heading, body, highlightQuote, image }`.
- `data.body` is a single localized string containing 4 paragraphs joined by `\n\n`.

## New layout

```
┌─────────────────────────────────────────────────────────┐
│  Wide banner (rounded-[32px], image or gradient bg)      │
│  dark scrim overlay for text legibility                  │
│  eyebrow (poster-badge) + heading (poster-title, white)   │
│  mission paragraph (paragraph 1), white/90                │
└─────────────────────────────────────────────────────────┘

┌───────────────────────┐  ┌───────────────────────┐
│ icon + "Mô hình         │  │ icon + "Vận hành        │
│ mentoring" (title)      │  │ chuyên nghiệp" (title)  │
│ paragraph 3 (body)       │  │ paragraph 4 (body)      │
└───────────────────────┘  └───────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Quote card: paragraph 2, italic pull-quote               │
└─────────────────────────────────────────────────────────┘
```

Mobile: banner text stacks and stays legible over the scrim; fact cards collapse to a
single column; quote stays full width.

## Content mapping

`data.body` is split on `"\n\n"` into a `paragraphs` array:

| Index | Content | Destination |
|-------|---------|-------------|
| 0 | Mission statement | Banner overlay text |
| 1 | Philosophy ("no one-size-fits-all") | Quote card (replaces old `highlightQuote` display) |
| 2 | Mentor model description | Fact card A body |
| 3 | Company operation description | Fact card B body |

Fact card **titles** are static i18n strings (new keys), not derived from the paragraph
text:
- `about.mentoringModelTitle` — "Mô hình mentoring" / "Mentoring Model" / "导师模式"
- `about.operationsTitle` — "Vận hành chuyên nghiệp" / "Professional Operations" / "专业运营"

This keeps card titles stable and avoids brittle string-parsing of free-form paragraph
text if a WordPress editor rephrases the body later.

### Graceful degradation

If `data.body` has fewer than 4 paragraphs (e.g. edited down in WordPress to just 1 or 2
paragraphs), the component must not crash or render empty boxes:
- Banner always shows `paragraphs[0]` (or the whole body if there's only one paragraph).
- The quote card only renders if `paragraphs[1]` exists.
- Each fact card only renders if its corresponding paragraph (`paragraphs[2]` /
  `paragraphs[3]`) exists.

`data.highlightQuote` remains in the type/data plumbing (still fetched from WordPress /
fallback) but is no longer rendered by this section — paragraph 2 takes its place as the
quote. No changes to `lib/wordpress.ts`, `lib/home/types.ts`, or `lib/home/content.ts` are
needed since the `{heading, body, highlightQuote, image}` shape is unchanged; only how
`home-about.tsx` consumes `body` changes.

## Visual style

- **Banner**: reuses the `UploadReadyImage`-style gradient/image background pattern
  (image via `next/image fill object-cover` if `data.image` present, else the existing
  violet radial-gradient placeholder), with a dark linear-gradient scrim so overlaid text
  stays legible. Heading uses `poster-title` (serif, white). Eyebrow uses `poster-badge`
  styling.
- **Fact cards**: same `poster-card` treatment used by `HomeWhyChoose` (rounded-[24px],
  gradient border/shadow, `hover:-translate-y-1`), each with a Phosphor icon:
  - Card A (mentoring model): `UsersThree`
  - Card B (operations): `Buildings`
- **Quote card**: reuses existing `.poster-quote-card` styling, italicized text, with a
  decorative `Quotes` icon (Phosphor) for visual accent.
- **Animations**: reuse the existing `useScrollAnimation` hook — banner fades/slides in,
  fact cards stagger in, quote fades in — consistent with the rest of the homepage.

## Files touched

- `components/home/home-about.tsx` — full rewrite of markup/structure (same `AboutData`
  props interface, no signature change).
- `public/messages/en.json`, `public/messages/vi.json`, `public/messages/zh.json` — add
  `about.mentoringModelTitle` and `about.operationsTitle` keys.

No other files change. `AboutData` type, `getSiteSettings()`, and fallback content in
`lib/wordpress.ts` / `lib/home/content.ts` are untouched.

## Testing / verification

- Run `pnpm dev`, view `/vi`, `/en`, `/zh` homepages, confirm:
  - Banner renders with mission text legible over background.
  - Both fact cards render with correct titles/bodies.
  - Quote card shows paragraph 2 text, italicized.
  - Layout collapses correctly on mobile viewport (single column, cards stacked).
  - Degrades gracefully if `body` has fewer paragraphs (spot-check by temporarily
    shortening the fallback string, or just visually confirm no crash on the reduced
    English fallback string, which is currently only 1 paragraph).
- No new tests needed (per project convention, skip test files); this is a presentational
  component with no business logic beyond paragraph-array indexing.
