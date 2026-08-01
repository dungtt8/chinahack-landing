# About Section Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the homepage "Giới thiệu về ChinaHack" (About) section from a simple image+text layout into a banner + 2 fact-cards + quote layout that better presents the new 4-paragraph content.

**Architecture:** `data.body` (a single localized string with paragraphs joined by `\n\n`) is split into an array inside `HomeAbout`. Paragraph 0 becomes banner overlay text, paragraph 1 becomes the pull-quote, paragraphs 2 and 3 become the bodies of two static-titled fact cards. No data-layer changes — only `components/home/home-about.tsx` and the three `public/messages/*.json` files change.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, `@phosphor-icons/react`, `next-intl`.

## Global Constraints

- Always skip test files (per project CLAUDE.md) — verification is manual via `pnpm dev` + browser, no automated tests are added.
- `AboutData` prop shape (`{heading, body, highlightQuote, image?, imageCaption?}`) must not change — `HomeAbout`'s props interface stays identical.
- Must degrade gracefully if `data.body` has fewer than 4 paragraphs (no crash, no empty boxes).
- Follow existing design system: `poster-card`, `poster-title`, `poster-badge`, `poster-quote-card` CSS classes from `app/globals.css`; Phosphor icons `weight="thin"` convention as used in `home-why-choose.tsx`.
- New static UI copy (fact card titles) must be added to all three locale files: `public/messages/en.json`, `public/messages/vi.json`, `public/messages/zh.json`.

---

### Task 1: Add fact-card title translations

**Files:**
- Modify: `public/messages/en.json:59-66` (the `about` block)
- Modify: `public/messages/vi.json:59-66` (the `about` block)
- Modify: `public/messages/zh.json:59-66` (the `about` block)

**Interfaces:**
- Consumes: nothing (static JSON edit)
- Produces: translation keys `about.mentoringModelTitle` and `about.operationsTitle`, readable via `useTranslations()` as `t("about.mentoringModelTitle")` / `t("about.operationsTitle")` in Task 2.

- [ ] **Step 1: Add the two new keys to `public/messages/en.json`**

Find this block (currently lines 59-66):

```json
    "about": {
        "eyebrow": "About ChinaHack",
        "heading": "About ChinaHack",
        "body": "ChinaHack is a platform connecting mentees and mentors in the journey to study in China. We provide academic guidance, support for building scholarship profiles, and comprehensive mentoring.",
        "highlightQuote": "Each mentee's journey is unique",
        "imageTitle": "Introduction Image",
        "imagePlaceholder": "Can be replaced with team, workshop, or mentoring activity photos."
    },
```

Replace with:

```json
    "about": {
        "eyebrow": "About ChinaHack",
        "heading": "About ChinaHack",
        "body": "ChinaHack is a platform connecting mentees and mentors in the journey to study in China. We provide academic guidance, support for building scholarship profiles, and comprehensive mentoring.",
        "highlightQuote": "Each mentee's journey is unique",
        "imageTitle": "Introduction Image",
        "imagePlaceholder": "Can be replaced with team, workshop, or mentoring activity photos.",
        "mentoringModelTitle": "Mentoring Model",
        "operationsTitle": "Professional Operations"
    },
```

- [ ] **Step 2: Add the two new keys to `public/messages/vi.json`**

Find this block (currently lines 59-66):

```json
    "about": {
        "eyebrow": "Giới thiệu về ChinaHack",
        "heading": "Giới thiệu về ChinaHack",
        "body": "ChinaHack là một Mentorship & Academic Consulting Organization đồng hành cùng học viên trong việc xây dựng chiến lược học thuật và tối ưu hóa cơ hội ứng tuyển học bổng du học Trung Quốc.\n\nChúng tôi tin rằng không có một bộ hồ sơ mạnh chung cho tất cả mọi người. Mỗi hành trình đều cần một chiến lược phù hợp với năng lực, mục tiêu và định hướng riêng.\n\nTại ChinaHack, mỗi học viên được đồng hành theo mô hình 1 Mentor chính và các Cố vấn học thuật, với những vai trò chuyên môn khác nhau trong suốt quá trình mentoring. Đội ngũ mentor chính hiện đều là Nghiên cứu sinh Tiến sĩ với nền tảng học thuật đa dạng trong các lĩnh vực như Kinh tế, Giáo dục Hán ngữ, Truyền thông, AI, Computer Science và Kỹ thuật.\n\nChinaHack được vận hành ở quy mô công ty với cam kết về sự chuyên nghiệp, minh bạch và một hành trình mentoring bền vững cho cả học viên và mentor.",
        "highlightQuote": "Mỗi mentee là một hành trình độc nhất",
        "imageTitle": "Ảnh giới thiệu",
        "imagePlaceholder": "Có thể thay bằng ảnh đội ngũ, workshop hoặc hoạt động mentoring."
    },
```

> Note: check the actual current content of `body` in your copy of the file before editing — it was updated in a previous session to the 4-paragraph text above. If it differs, keep the existing `body`/`heading`/`highlightQuote`/`eyebrow`/`imageTitle`/`imagePlaceholder` values as-is and only add the two new keys below.

Replace with (adding the two new keys at the end, keeping everything else identical):

```json
    "about": {
        "eyebrow": "Giới thiệu về ChinaHack",
        "heading": "Giới thiệu về ChinaHack",
        "body": "ChinaHack là một Mentorship & Academic Consulting Organization đồng hành cùng học viên trong việc xây dựng chiến lược học thuật và tối ưu hóa cơ hội ứng tuyển học bổng du học Trung Quốc.\n\nChúng tôi tin rằng không có một bộ hồ sơ mạnh chung cho tất cả mọi người. Mỗi hành trình đều cần một chiến lược phù hợp với năng lực, mục tiêu và định hướng riêng.\n\nTại ChinaHack, mỗi học viên được đồng hành theo mô hình 1 Mentor chính và các Cố vấn học thuật, với những vai trò chuyên môn khác nhau trong suốt quá trình mentoring. Đội ngũ mentor chính hiện đều là Nghiên cứu sinh Tiến sĩ với nền tảng học thuật đa dạng trong các lĩnh vực như Kinh tế, Giáo dục Hán ngữ, Truyền thông, AI, Computer Science và Kỹ thuật.\n\nChinaHack được vận hành ở quy mô công ty với cam kết về sự chuyên nghiệp, minh bạch và một hành trình mentoring bền vững cho cả học viên và mentor.",
        "highlightQuote": "Mỗi mentee là một hành trình độc nhất",
        "imageTitle": "Ảnh giới thiệu",
        "imagePlaceholder": "Có thể thay bằng ảnh đội ngũ, workshop hoặc hoạt động mentoring.",
        "mentoringModelTitle": "Mô hình mentoring",
        "operationsTitle": "Vận hành chuyên nghiệp"
    },
```

- [ ] **Step 3: Add the two new keys to `public/messages/zh.json`**

Find this block (currently lines 59-66):

```json
    "about": {
        "eyebrow": "关于 ChinaHack",
        "heading": "关于 ChinaHack",
        "body": "ChinaHack 是连接学生和导师的中国留学平台。我们提供学术指导、奖学金文书支持和全面辅导。",
        "highlightQuote": "每个学生的申请之路都是独特的",
        "imageTitle": "介绍图片",
        "imagePlaceholder": "可以替换为团队、工作坊或指导活动的照片。"
    },
```

Replace with:

```json
    "about": {
        "eyebrow": "关于 ChinaHack",
        "heading": "关于 ChinaHack",
        "body": "ChinaHack 是连接学生和导师的中国留学平台。我们提供学术指导、奖学金文书支持和全面辅导。",
        "highlightQuote": "每个学生的申请之路都是独特的",
        "imageTitle": "介绍图片",
        "imagePlaceholder": "可以替换为团队、工作坊或指导活动的照片。",
        "mentoringModelTitle": "导师模式",
        "operationsTitle": "专业运营"
    },
```

- [ ] **Step 4: Verify JSON validity**

Run: `node -e "JSON.parse(require('fs').readFileSync('public/messages/en.json','utf8')); JSON.parse(require('fs').readFileSync('public/messages/vi.json','utf8')); JSON.parse(require('fs').readFileSync('public/messages/zh.json','utf8')); console.log('OK')"`

Expected: prints `OK` with no errors.

- [ ] **Step 5: Commit**

```bash
git add public/messages/en.json public/messages/vi.json public/messages/zh.json
git commit -m "i18n: add about section fact-card title translations"
```

---

### Task 2: Rewrite `HomeAbout` component with banner + fact cards + quote layout

**Files:**
- Modify: `components/home/home-about.tsx` (full rewrite)

**Interfaces:**
- Consumes:
  - `AboutData` type from `@/lib/home/types` — `{ heading: string; body: string; highlightQuote: string; image?: HomeImageAsset; imageCaption?: string }` (unchanged, no edits to this file).
  - `useScrollAnimation<T>(options?: { threshold?: number; delay?: number })` from `@/lib/hooks/use-scroll-animation` — returns `{ ref: RefObject<T | null>, isVisible: boolean }`.
  - `UploadReadyImage` from `@/components/home/upload-ready-image` — props `{ image?: {src,alt}, title: string, subtitle?: string, className?: string, ratioClassName?: string }`.
  - Translation keys added in Task 1: `about.mentoringModelTitle`, `about.operationsTitle` (plus existing `about.eyebrow`, `about.imageTitle`, `about.imagePlaceholder`).
  - Phosphor icons `UsersThree`, `Buildings`, `Quotes` from `@phosphor-icons/react`.
- Produces: `HomeAbout({ data: AboutData })` component, same export name and prop shape as before — no changes needed in `app/[locale]/page.tsx`.

- [ ] **Step 1: Read the current file to confirm exact content before rewriting**

Run: `cat components/home/home-about.tsx`

(This is just a sanity check — the replacement in Step 2 assumes the file as it exists after the previous session's edits, which added a `.split("\n\n").map(...)` paragraph loop for the body text.)

- [ ] **Step 2: Replace the full contents of `components/home/home-about.tsx`**

```tsx
"use client";

import { Buildings, Quotes, UsersThree } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { UploadReadyImage } from "@/components/home/upload-ready-image";
import { useScrollAnimation } from "@/lib/hooks/use-scroll-animation";
import type { AboutData } from "@/lib/home/types";

interface HomeAboutProps {
    data: AboutData;
}

export function HomeAbout({ data }: HomeAboutProps) {
    const t = useTranslations();

    const paragraphs = data.body.split("\n\n").map((p) => p.trim()).filter(Boolean);
    const missionText = paragraphs[0] ?? data.body;
    const quoteText = paragraphs[1];
    const mentoringModelText = paragraphs[2];
    const operationsText = paragraphs[3];

    const { ref: bannerRef, isVisible: bannerVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });
    const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2, delay: 120 });
    const { ref: quoteRef, isVisible: quoteVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.2, delay: 240 });

    const facts = [
        mentoringModelText
            ? { icon: UsersThree, title: t("about.mentoringModelTitle"), body: mentoringModelText }
            : null,
        operationsText
            ? { icon: Buildings, title: t("about.operationsTitle"), body: operationsText }
            : null,
    ].filter((fact): fact is { icon: typeof UsersThree; title: string; body: string } => fact !== null);

    return (
        <section id="about" className="space-y-6 lg:space-y-8">
            <div
                ref={bannerRef}
                className={`relative overflow-hidden rounded-[32px] border border-violet-200 scroll-hidden ${bannerVisible ? "scroll-visible" : ""}`}
            >
                <div className="relative min-h-[320px] lg:min-h-[380px]">
                    {data.image ? (
                        <UploadReadyImage
                            image={data.image}
                            title={t("about.imageTitle")}
                            subtitle={data.imageCaption ?? t("about.imagePlaceholder")}
                            ratioClassName="aspect-auto h-full"
                            className="absolute inset-0 h-full rounded-none border-0"
                        />
                    ) : (
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(196,181,253,0.45),transparent_45%),linear-gradient(180deg,#ffffff,#f6f2ff)]" />
                    )}
                    <div className="absolute inset-0 bg-linear-to-r from-[#241f4a]/92 via-[#241f4a]/70 to-transparent" />
                    <div className="relative flex h-full min-h-[320px] flex-col justify-center gap-4 p-8 lg:min-h-[380px] lg:w-3/5 lg:p-12">
                        <p className="poster-eyebrow text-white/80">{t("about.eyebrow")}</p>
                        <h2 className="poster-title text-3xl font-semibold leading-tight text-white lg:text-[2.3rem]">
                            {data.heading}
                        </h2>
                        <p className="text-sm leading-8 text-white/90 lg:text-base">{missionText}</p>
                    </div>
                </div>
            </div>

            {facts.length > 0 ? (
                <div
                    ref={cardsRef}
                    className={`grid gap-4 sm:grid-cols-2 scroll-hidden ${cardsVisible ? "scroll-visible" : ""}`}
                >
                    {facts.map(({ icon: Icon, title, body }) => (
                        <article
                            key={title}
                            className="poster-card group space-y-3 rounded-[24px] p-5 transition duration-300 hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-3 border-b border-violet-100/80 pb-3">
                                <Icon weight="thin" className="h-5 w-5 text-violet-700" />
                                <h3 className="text-base font-semibold text-[#1F2937]">{title}</h3>
                            </div>
                            <p className="text-sm leading-7 text-slate-600">{body}</p>
                        </article>
                    ))}
                </div>
            ) : null}

            {quoteText ? (
                <blockquote
                    ref={quoteRef}
                    className={`poster-quote-card flex gap-4 rounded-[24px] border-l-4 border-[#7C3AED] p-6 text-[#1F2937] scroll-hidden ${quoteVisible ? "scroll-visible" : ""}`}
                >
                    <Quotes weight="fill" className="h-6 w-6 shrink-0 text-violet-400" />
                    <p className="text-sm italic leading-7 lg:text-base">{quoteText}</p>
                </blockquote>
            ) : null}
        </section>
    );
}
```

- [ ] **Step 3: Verify `UploadReadyImage`'s `className` prop can override the rounded/border classes**

Run: `grep -n "className" components/home/upload-ready-image.tsx`

Expected: confirms the root `div` is `className={\`relative overflow-hidden rounded-2xl border border-violet-200 ${ratioClassName} ${className}\`}`. Since Tailwind resolves conflicting utility classes by CSS source order (later classes in the same batch don't reliably win), the `rounded-none border-0` passed via `className` in Step 2 may not fully override `rounded-2xl border-violet-200` from the component's own template. Confirm this by inspecting the rendered element in Step 5's browser check — if the banner image still shows rounded corners/border inside the outer rounded banner container, that's fine visually (nested rounding), so no fix is required. If it looks visually broken (double border artifacts), remove the `className` override attempt and instead wrap `UploadReadyImage` in a plain absolutely-positioned `div` with `overflow-hidden` matching the banner's rounding, without passing conflicting classes.

- [ ] **Step 4: Type-check the project**

Run: `pnpm tsc --noEmit`

Expected: no new type errors related to `home-about.tsx`.

- [ ] **Step 5: Manual verification in browser**

Run: `pnpm dev` (or use the project's preview tooling), then open `http://localhost:<port>/vi`, `/en`, `/zh`.

Check:
- Banner renders with the mission paragraph legible over the background scrim, heading and eyebrow visible in white.
- Two fact cards render below the banner (vi: "Mô hình mentoring" / "Vận hành chuyên nghiệp") with the correct paragraph text in each.
- Quote card renders below the cards with paragraph 2 text, italicized, with a quote icon.
- On `/en` and `/zh` (where the fallback `body` currently has only 1 paragraph — see `lib/wordpress.ts`'s `mapWPSiteSettings` defaults for `about_body_en` / `about_body_zh`), confirm the section still renders correctly: banner shows the single paragraph as mission text, and no empty/broken fact cards or quote card appear (since `paragraphs[1]`, `paragraphs[2]`, `paragraphs[3]` are all `undefined` in that case).
- Resize to a mobile viewport width (e.g. 390px) and confirm the banner text stays readable, fact cards stack to one column, and nothing overflows horizontally.

- [ ] **Step 6: Commit**

```bash
git add components/home/home-about.tsx
git commit -m "redesign: banner + fact cards + quote layout for About section"
```

---

## Self-Review Notes

- Spec coverage: banner/mission text (Task 2 Step 2), 2 fact cards with static titles (Task 1 + Task 2), quote from paragraph 2 (Task 2), graceful degradation for fewer paragraphs (Task 2 `facts.filter`/`quoteText ?` guards, verified in Task 2 Step 5), no changes to `lib/wordpress.ts`/`lib/home/types.ts`/`lib/home/content.ts` (confirmed — plan only touches `home-about.tsx` and message JSON files) — all covered.
- No placeholders: all code blocks are complete and copy-pasteable.
- Type consistency: `AboutData` fields (`heading`, `body`, `highlightQuote`, `image`, `imageCaption`) used in Task 2 match `lib/home/types.ts:19-25` exactly; `data.highlightQuote` is intentionally left unused in the new render (per spec, replaced by paragraph 2), which is fine since it's still part of the type and still populated upstream — just not displayed by this component.
