"use client";

import { Check, Circle, Clock, Sparkle } from "@phosphor-icons/react";
import { useTranslations, useLocale } from "next-intl";
import { UploadReadyImage } from "@/components/home/upload-ready-image";
import { extractLocalized } from "@/lib/home/localized";
import type { ProcessStep } from "@/lib/home/types";
import { useState, useRef, useEffect, useCallback } from "react";

interface HomeProcessProps {
    steps: ProcessStep[];
}

export function HomeProcess({ steps }: HomeProcessProps) {
    const t = useTranslations();
    const locale = useLocale();
    const [activeStep, setActiveStep] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const trackRef = useRef<HTMLDivElement>(null);
    const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const touchStartX = useRef<number | null>(null);

    // Scroll to active step
    const scrollToStep = useCallback((index: number) => {
        const track = trackRef.current;
        if (!track) return;
        const stepEls = track.querySelectorAll<HTMLElement>("[data-step-index]");
        const target = stepEls[index];
        if (target) {
            track.scrollTo({ left: target.offsetLeft - 32, behavior: "smooth" });
        }
    }, []);

    // Go to specific step
    const goToStep = useCallback((index: number) => {
        const clamped = Math.max(0, Math.min(index, steps.length - 1));
        setActiveStep(clamped);
        scrollToStep(clamped);
    }, [steps.length, scrollToStep]);

    // Get step state
    const getStepState = (index: number) => {
        if (index < activeStep) return "past";
        if (index === activeStep) return "active";
        return "future";
    };

    // Auto-play
    useEffect(() => {
        if (isPaused) {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
                autoPlayRef.current = null;
            }
            return;
        }

        autoPlayRef.current = setInterval(() => {
            setActiveStep((prev) => {
                const next = prev >= steps.length - 1 ? 0 : prev + 1;
                scrollToStep(next);
                return next;
            });
        }, 5000);

        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
                autoPlayRef.current = null;
            }
        };
    }, [isPaused, steps.length, scrollToStep]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") {
                goToStep(activeStep - 1);
            } else if (e.key === "ArrowRight") {
                goToStep(activeStep + 1);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeStep, goToStep]);

    // Swipe gesture
    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        setIsPaused(true); // Pause on touch
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;

        const deltaX = e.changedTouches[0].clientX - touchStartX.current;
        const swipeThreshold = 50;

        if (Math.abs(deltaX) > swipeThreshold) {
            if (deltaX > 0) {
                goToStep(activeStep - 1); // Swipe right → previous
            } else {
                goToStep(activeStep + 1); // Swipe left → next
            }
        }

        touchStartX.current = null;
        // Resume after 3s (give user time to read)
        setTimeout(() => setIsPaused(false), 3000);
    };

    // Pause handlers
    const handleMouseEnter = () => setIsPaused(true);
    const handleMouseLeave = () => setIsPaused(false);

    const progressPercent = ((activeStep + 1) / steps.length) * 100;

    return (
        <section
            id="process"
            className="space-y-6 lg:space-y-8"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Header */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <p className="poster-eyebrow">{t("process.eyebrow")}</p>
                    <h2 className="poster-title mt-2 text-3xl font-semibold leading-tight text-[#1F2937] lg:text-[2.3rem]">
                        {t("process.title")}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                        {t("process.description")}
                    </p>
                </div>
                <span className="poster-ribbon w-fit">{t("process.ribbon")}</span>
            </div>

            {/* Progress Track */}
            <div className="relative px-8">
                <div className="relative h-[3px] rounded-full bg-slate-100">
                    <div
                        className="absolute left-0 top-0 h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                            width: `${progressPercent}%`,
                            background: "linear-gradient(90deg, #8b5cf6, #a855f7)",
                        }}
                    />
                </div>
                <div className="relative -top-[9px] flex justify-between">
                    {steps.map((_, index) => {
                        const state = getStepState(index);
                        return (
                            <button
                                key={index}
                                type="button"
                                onClick={() => {
                                    goToStep(index);
                                    setIsPaused(true);
                                    setTimeout(() => setIsPaused(false), 5000);
                                }}
                                className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-[3px] bg-white transition-all duration-500 ${state === "past"
                                        ? "border-violet-500 bg-violet-500 shadow-[0_0_0_4px_rgba(139,92,246,0.15)]"
                                        : state === "active"
                                            ? "border-violet-500 shadow-[0_0_0_4px_rgba(139,92,246,0.2)]"
                                            : "border-slate-200"
                                    }`}
                            >
                                {state === "active" && (
                                    <span className="h-[6px] w-[6px] rounded-full bg-violet-500 animate-pulse" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Horizontal Flow Track */}
            <div
                ref={trackRef}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-8 pb-4 scrollbar-hide"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                {steps.map((step, index) => {
                    const state = getStepState(index);
                    const isLast = index === steps.length - 1;

                    return (
                        <article
                            key={step.id}
                            data-step-index={index}
                            className={`group relative min-w-[300px] flex-1 snap-start rounded-[24px] border p-6 transition-all duration-500 lg:min-w-[340px] ${state === "past"
                                    ? "scale-[0.96] border-slate-100 bg-slate-50/50 opacity-80"
                                    : state === "active"
                                        ? "scale-100 border-violet-200 bg-white shadow-[0_8px_30px_rgba(139,92,246,0.1)]"
                                        : "scale-[0.92] border-slate-100 bg-white opacity-70"
                                }`}
                            style={{ transitionDelay: `${index * 50}ms` }}
                        >
                            {/* Large watermark number */}
                            <div
                                className={`absolute right-5 top-4 text-[3.5rem] font-extrabold leading-none transition-colors duration-300 ${state === "active" ? "text-violet-100" : "text-slate-100"
                                    } group-hover:text-violet-100`}
                            >
                                {String(index + 1).padStart(2, "0")}
                            </div>

                            {/* Status badge */}
                            <div
                                className={`relative z-10 mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${state === "past"
                                        ? "bg-emerald-50 text-emerald-600"
                                        : state === "active"
                                            ? "bg-violet-50 text-violet-700"
                                            : "bg-slate-50 text-slate-400"
                                    }`}
                            >
                                {state === "past" ? (
                                    <Check weight="bold" className="h-3 w-3" />
                                ) : state === "active" ? (
                                    <Clock weight="bold" className="h-3 w-3" />
                                ) : (
                                    <Circle weight="bold" className="h-3 w-3" />
                                )}
                                {state === "past"
                                    ? t("process.completed")
                                    : state === "active"
                                        ? t("process.inProgress")
                                        : t("process.upcoming")}
                            </div>

                            {/* Title */}
                            <h3 className="relative z-10 text-base font-semibold leading-snug text-[#1e293b]">
                                {extractLocalized(step.title, locale)}
                            </h3>

                            {/* Description */}
                            <p className="relative z-10 mt-2 text-sm leading-[1.7] text-slate-500">
                                {extractLocalized(step.description, locale)}
                            </p>

                            {/* Image — only if exists, no placeholder */}
                            {step.image ? (
                                <div className="relative z-10 mt-4 overflow-hidden rounded-xl">
                                    <UploadReadyImage
                                        image={step.image}
                                        title={t("process.imageTitle")}
                                        subtitle={t("process.imageSlot")}
                                        ratioClassName="aspect-[16/9]"
                                        className="border-0"
                                    />
                                </div>
                            ) : null}

                            {/* Bottom status */}
                            <div
                                className={`relative z-10 mt-4 flex items-center gap-2 text-xs font-medium ${state === "past"
                                        ? "text-emerald-600"
                                        : state === "active"
                                            ? "text-violet-700"
                                            : "text-slate-400"
                                    }`}
                            >
                                <Sparkle
                                    weight="thin"
                                    className={`h-3.5 w-3.5 ${state === "active" ? "animate-spin" : ""
                                        }`}
                                    style={{ animationDuration: "3s" }}
                                />
                                {isLast
                                    ? t("process.finalStep")
                                    : state === "past"
                                        ? t("process.done")
                                        : state === "active"
                                            ? t("process.current")
                                            : t("process.pending")}
                            </div>

                            {/* Connector arrow (not on last) */}
                            {!isLast && (
                                <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 text-slate-200 lg:block">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path
                                            d="M7 5l5 5-5 5"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>

            {/* Navigation Pills */}
            <div className="flex flex-wrap gap-2 px-8">
                {steps.map((_, index) => {
                    const state = getStepState(index);
                    return (
                        <button
                            key={index}
                            type="button"
                            onClick={() => {
                                goToStep(index);
                                setIsPaused(true);
                                setTimeout(() => setIsPaused(false), 5000);
                            }}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${state === "past"
                                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200 hover:bg-emerald-100"
                                    : state === "active"
                                        ? "bg-violet-600 text-white border border-violet-600 shadow-[0_4px_12px_rgba(139,92,246,0.25)]"
                                        : "bg-white text-slate-400 border border-slate-200 hover:border-violet-300 hover:text-violet-600"
                                }`}
                        >
                            {String(index + 1).padStart(2, "0")}
                        </button>
                    );
                })}
            </div>

            {/* Auto-play indicator */}
            <div className="flex justify-center px-8">
                <div
                    className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium transition-all duration-300 ${isPaused
                            ? "bg-amber-50 text-amber-600 border border-amber-200"
                            : "bg-violet-50 text-violet-600 border border-violet-200"
                        }`}
                >
                    {isPaused ? (
                        <>
                            <Clock weight="fill" className="h-3 w-3" />
                            {t("process.paused")}
                        </>
                    ) : (
                        <>
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500" />
                            </span>
                            {t("process.autoPlay")}
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}