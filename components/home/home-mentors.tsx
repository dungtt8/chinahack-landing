"use client";

import { CheckCircle, GraduationCap, Medal, Quotes, Sparkle, X, User } from "@phosphor-icons/react";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "@/lib/hooks/use-scroll-animation";
import type { MentorItem, LocalizedString } from "@/lib/home/types";

interface HomeMentorsProps {
    mentors: MentorItem[];
}

function extractLocalized(value: LocalizedString | string, locale: string): string {
    if (typeof value === "string") return value;
    return value[locale as keyof LocalizedString] || value.en || "";
}

function getMentorInitials(name: string): string {
    return name
        .split(" ")
        .map((part) => part[0])
        .filter((c) => /[A-ZÀ-Ỹa-zà-ỹ]/.test(c))
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function parseAchievements(text: string): string[] {
    return text
        .split(/\r?\n/)
        .map((line) => line.trim().replace(/^[-•]\s*/, ""))
        .filter(Boolean);
}

/** Resolve avatar — handles both URL string and WordPress media ID number */
function resolveAvatarUrl(avatar: unknown): string | null {
    if (!avatar) return null;
    if (typeof avatar === "string" && avatar.trim().length > 0) return avatar.trim();
    if (typeof avatar === "number") {
        // WordPress media ID — construct REST API URL or return null to use initials
        // In production, this should be resolved server-side or via _embed
        return null;
    }
    return null;
}

interface MentorPortraitProps {
    mentor: MentorItem;
    className: string;
    initialsClassName: string;
    sizes?: string;
    locale: string;
}

function MentorPortrait({ mentor, className, initialsClassName, sizes = "(max-width: 1024px) 50vw, 160px", locale }: MentorPortraitProps) {
    const mentorName = extractLocalized(mentor.name, locale);
    const avatarUrl = resolveAvatarUrl(mentor.avatar);
    return (
        <div className={`${className} relative overflow-hidden`}>
            {avatarUrl ? (
                <Image
                    src={avatarUrl}
                    alt={`Chân dung mentor ${mentorName}`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes={sizes}
                />
            ) : (
                <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-600 ${initialsClassName}`}>
                    {getMentorInitials(mentorName)}
                </div>
            )}
            {/* Gradient overlay - stronger at bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1e]/90 via-[#0f0a1e]/30 to-transparent" />
        </div>
    );
}

export function HomeMentors({ mentors }: HomeMentorsProps) {
    const t = useTranslations();
    const locale = useLocale();
    const [selectedMentor, setSelectedMentor] = useState<MentorItem | null>(null);
    const { ref, isVisible } = useScrollAnimation<HTMLElement>();
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement | null>(null);
    const modalRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!selectedMentor) return;

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        // Small delay to ensure modal is rendered before focusing
        const focusTimer = setTimeout(() => {
            closeButtonRef.current?.focus();
        }, 50);

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedMentor(null);
            }
        };

        window.addEventListener("keydown", onKeyDown);

        return () => {
            clearTimeout(focusTimer);
            window.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = originalOverflow;
            triggerRef.current?.focus();
        };
    }, [selectedMentor]);

    return (
        <section
            id="mentors"
            ref={ref}
            className={`space-y-6 lg:space-y-8 scroll-hidden ${isVisible ? "scroll-visible" : ""}`}
        >
            {/* Header */}
            <div className="space-y-4">
                <p className="poster-eyebrow">{t("mentors.profiles")}</p>
                <h2 className="poster-title text-3xl font-semibold leading-tight lg:text-[2.35rem]">
                    {t("mentors.heading")}
                </h2>
                <p className="max-w-4xl text-sm leading-7 text-slate-600">
                    {t("mentors.description")}
                </p>
            </div>

            {/* Desktop: Grid with portrait cards */}
            <div className="mt-8 hidden gap-5 lg:grid lg:grid-cols-3 max-w-[960px] mx-auto">
                {mentors.map((mentor, index) => {
                    const mentorName = extractLocalized(mentor.name, locale);
                    const mentorRole = extractLocalized(mentor.role, locale);
                    const achievements = parseAchievements(
                        extractLocalized(mentor.achievements, locale) || ""
                    );
                    const focusAreas = extractLocalized(mentor.focusAreas, locale)
                        .split(/,|，/)
                        .map((a) => a.trim())
                        .filter(Boolean);

                    return (
                        <article
                            key={mentor.id}
                            className="group relative flex flex-col overflow-hidden rounded-[24px] border border-slate-100 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-violet-100 hover:shadow-[0_24px_60px_rgba(109,40,217,0.14)]"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Portrait image area - 4:5 ratio (shorter than 3:4) */}
                            <div className="relative w-full" style={{ aspectRatio: "3/4", maxHeight: "280px" }}>
                                <MentorPortrait
                                    mentor={mentor}
                                    className="absolute inset-0 h-full w-full"
                                    initialsClassName="text-5xl font-bold text-white"
                                    sizes="(max-width: 1024px) 34vw, 320px"
                                    locale={locale}
                                />

                                {/* Verified badge */}
                                <div className="absolute left-4 top-4 z-20">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md border border-white/20">
                                        <CheckCircle weight="fill" className="h-3.5 w-3.5 text-emerald-400" />
                                        {t("mentors.verified")}
                                    </span>
                                </div>

                                {/* Name & role overlay at bottom */}
                                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 text-white">
                                    <h3 className="text-lg font-bold leading-tight tracking-tight">{mentorName}</h3>
                                    <p className="mt-1 text-[12px] font-medium text-violet-200 line-clamp-2 leading-relaxed">
                                        {mentorRole}
                                    </p>
                                </div>
                            </div>

                            {/* Content area */}
                            <div className="flex flex-1 flex-col p-4">
                                {/* Quote */}
                                {mentor.quote && (
                                    <div className="mb-4 border-l-[3px] border-violet-200 pl-3">
                                        <p className="text-xs italic leading-relaxed text-slate-500 line-clamp-2">
                                            "{extractLocalized(mentor.quote, locale)}"
                                        </p>
                                    </div>
                                )}

                                {/* Achievements */}
                                {achievements.length > 0 && (
                                    <div className="mb-4">
                                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-violet-600">
                                            <Medal weight="fill" className="h-3 w-3" />
                                            {t("mentors.achievements")}
                                        </div>
                                        <ul className="space-y-1.5">
                                            {achievements.slice(0, 3).map((achievement, i) => (
                                                <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                                                    <span className="line-clamp-1">{achievement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Focus areas - push to bottom */}
                                <div className="mb-4 mt-auto flex flex-wrap gap-1.5">
                                    {focusAreas.slice(0, 4).map((area) => (
                                        <span
                                            key={area}
                                            className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-medium text-violet-700 transition-all hover:bg-violet-100 hover:scale-105"
                                        >
                                            {area}
                                        </span>
                                    ))}
                                </div>

                                {/* CTA */}
                                <button
                                    type="button"
                                    className="group/btn mt-auto flex w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white py-3 text-sm font-semibold text-violet-700 transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-violet-600 hover:to-fuchsia-500 hover:text-white hover:shadow-[0_8px_24px_rgba(139,92,246,0.25)] active:scale-[0.98]"
                                    onClick={(event) => {
                                        triggerRef.current = event.currentTarget;
                                        setSelectedMentor(mentor);
                                    }}
                                >
                                    <Sparkle weight="fill" className="h-4 w-4 transition-transform group-hover/btn:rotate-12" />
                                    {t("mentors.viewProfile")}
                                </button>
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* Mobile: Horizontal scroll with portrait cards */}
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:hidden">
                {mentors.map((mentor) => {
                    const mentorName = extractLocalized(mentor.name, locale);
                    const mentorRole = extractLocalized(mentor.role, locale);

                    return (
                        <article
                            key={mentor.id}
                            className="poster-card min-w-[78%] snap-start overflow-hidden rounded-[24px] sm:min-w-[42%]"
                        >
                            {/* Portrait - 1:1 square for mobile */}
                            <div className="relative w-full" style={{ aspectRatio: "3/4", maxHeight: "280px" }}>
                                <MentorPortrait
                                    mentor={mentor}
                                    className="absolute inset-0 h-full w-full"
                                    initialsClassName="text-4xl font-bold text-white"
                                    sizes="(max-width: 640px) 60vw, 34vw"
                                    locale={locale}
                                />
                                <div className="absolute bottom-0 left-0 right-0 z-10 p-4 text-white">
                                    <h3 className="text-base font-bold">{mentorName}</h3>
                                    <p className="mt-0.5 text-xs text-violet-200 line-clamp-1">{mentorRole}</p>
                                </div>
                            </div>

                            <div className="p-4">
                                <button
                                    type="button"
                                    className="w-full rounded-xl border border-violet-200 py-2.5 text-sm font-semibold text-violet-700 transition-all hover:bg-violet-600 hover:text-white"
                                    onClick={(event) => {
                                        triggerRef.current = event.currentTarget;
                                        setSelectedMentor(mentor);
                                    }}
                                >
                                    {t("mentors.viewProfile")}
                                </button>
                            </div>
                        </article>
                    );
                })}
            </div>

            {/* Modal */}
            {selectedMentor ? (
                <div
                    className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-8 pb-8 backdrop-blur-sm sm:items-center"
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedMentor(null);
                        }
                    }}
                >
                    <div
                        ref={modalRef}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${extractLocalized(selectedMentor.name, locale)} details`}
                        className="poster-modal-surface w-full max-w-4xl rounded-[28px] p-5 shadow-2xl lg:p-8 max-h-[85vh] overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                                <h3 className="mt-2 text-xl font-semibold text-[#1F2937] lg:text-2xl truncate">
                                    {extractLocalized(selectedMentor.name, locale)}
                                </h3>
                                <p className="mt-1 text-sm font-medium text-violet-700">
                                    {extractLocalized(selectedMentor.role, locale)}
                                </p>
                            </div>
                            <button
                                ref={closeButtonRef}
                                type="button"
                                aria-label={t("mentors.closeModal")}
                                className="shrink-0 rounded-xl border border-violet-200 bg-violet-50 p-2.5 text-violet-700 transition hover:bg-violet-100"
                                onClick={() => setSelectedMentor(null)}
                            >
                                <X weight="bold" className="h-4 w-4" />
                            </button>
                        </div>

                        {/* Content Grid */}
                        <div className="mt-6 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
                            {/* Left sidebar */}
                            <aside className="overflow-hidden rounded-[24px] bg-gradient-to-br from-violet-700 via-violet-600 to-purple-700 p-5 text-white shadow-lg">
                                <div className="space-y-4">
                                    {/* Avatar */}
                                    <div className="relative mx-auto aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/30">
                                        {resolveAvatarUrl(selectedMentor.avatar) ? (
                                            <Image
                                                src={resolveAvatarUrl(selectedMentor.avatar)!}
                                                alt={extractLocalized(selectedMentor.name, locale)}
                                                fill
                                                unoptimized
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-500 to-fuchsia-500">
                                                <User weight="fill" className="h-16 w-16 text-white/40" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Headline / Role */}
                                    <p className="text-base font-semibold leading-6 text-center">
                                        {extractLocalized(selectedMentor.headline, locale) || extractLocalized(selectedMentor.role, locale)}
                                    </p>
                                </div>

                                {/* Quote */}
                                {selectedMentor.quote && extractLocalized(selectedMentor.quote, locale).trim() && (
                                    <div className="mt-5 rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                                        <div className="flex items-start gap-3">
                                            <Quotes weight="fill" className="mt-0.5 h-4 w-4 shrink-0 text-violet-200" />
                                            <p className="text-sm leading-6 text-violet-50">
                                                {extractLocalized(selectedMentor.quote, locale)}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Focus Areas */}
                                {selectedMentor.focusAreas && extractLocalized(selectedMentor.focusAreas, locale).trim() && (
                                    <div className="mt-5">
                                        <p className="text-sm font-semibold text-white">{t("mentors.strengths")}</p>
                                        <div className="mt-2.5 flex flex-wrap gap-2">
                                            {extractLocalized(selectedMentor.focusAreas, locale)
                                                .split(/,|，/)
                                                .map((area) => area.trim())
                                                .filter(Boolean)
                                                .map((area) => (
                                                    <span
                                                        key={area}
                                                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-violet-50"
                                                    >
                                                        {area}
                                                    </span>
                                                ))}
                                        </div>
                                    </div>
                                )}
                            </aside>

                            {/* Right content */}
                            <div className="space-y-4">
                                {/* Overview / Full Bio */}
                                {selectedMentor.fullBio && extractLocalized(selectedMentor.fullBio, locale).trim() ? (
                                    <div className="poster-panel rounded-[24px] p-5">
                                        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">
                                            <GraduationCap weight="fill" className="h-4 w-4" />
                                            {t("mentors.overview")}
                                        </div>
                                        <p className="mt-3 text-sm leading-7 text-slate-700 whitespace-pre-line">
                                            {extractLocalized(selectedMentor.fullBio, locale)}
                                        </p>
                                    </div>
                                ) : null}

                                {/* Achievements */}
                                {selectedMentor.achievements && extractLocalized(selectedMentor.achievements, locale).trim() ? (
                                    <div className="poster-quote-card rounded-[24px] p-5">
                                        <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-700">
                                            <Medal weight="fill" className="h-4 w-4" />
                                            {t("mentors.achievements")}
                                        </div>
                                        <ul className="mt-3 space-y-2.5">
                                            {parseAchievements(
                                                extractLocalized(selectedMentor.achievements, locale)
                                            ).map((achievement, i) => (
                                                <li key={i} className="flex gap-3 text-sm leading-6 text-slate-700">
                                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-violet-500" />
                                                    <span>{achievement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : null}

                                {/* Empty state — shown when no detail data exists */}
                                {(!selectedMentor.fullBio || !extractLocalized(selectedMentor.fullBio, locale).trim()) &&
                                    (!selectedMentor.achievements || !extractLocalized(selectedMentor.achievements, locale).trim()) &&
                                    (!selectedMentor.quote || !extractLocalized(selectedMentor.quote, locale).trim()) &&
                                    (!selectedMentor.focusAreas || !extractLocalized(selectedMentor.focusAreas, locale).trim()) && (
                                        <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-violet-200 bg-violet-50/50 p-10 text-center">
                                            <User weight="thin" className="h-12 w-12 text-violet-300 mb-3" />
                                            <p className="text-sm font-medium text-violet-700">
                                                {t("mentors.emptyState")}
                                            </p>
                                            <p className="mt-1 text-xs text-violet-500">
                                                {t("mentors.emptyStateDesc")}
                                            </p>
                                        </div>
                                    )}
                            </div>
                        </div>
                    </div>
                </div>
            ) : null}
        </section>
    );
}