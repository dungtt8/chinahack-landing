"use client";

import { Buildings, Quotes, UsersThree } from "@phosphor-icons/react";
import { useTranslations } from "next-intl";
import { UploadReadyImage } from "@/components/home/upload-ready-image";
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
            {/* Hero Banner — Organic Blob Layout */}
            <div className="relative flex min-h-[380px] items-center overflow-hidden rounded-[32px] bg-[#faf5ff] lg:min-h-[420px]">
                {/* Primary morphing blob */}
                <div
                    className="animate-morph absolute right-[-120px] top-1/2 h-[520px] w-[520px] -translate-y-1/2 opacity-90"
                    style={{
                        background: "linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 50%, #a78bfa 100%)",
                    }}
                />
                {/* Secondary morphing blob */}
                <div
                    className="animate-morph2 absolute bottom-[-60px] right-[80px] h-[300px] w-[300px] opacity-50"
                    style={{
                        background: "linear-gradient(135deg, rgba(221,214,254,0.4), rgba(196,181,253,0.4))",
                    }}
                />
                {/* Subtle dot pattern overlay */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: "radial-gradient(circle at 1px 1px, #7c3aed 1px, transparent 0)",
                        backgroundSize: "24px 24px",
                    }}
                />

                <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-center gap-5 p-8 lg:min-h-[420px] lg:max-w-[55%] lg:p-12">
                    <div className="flex items-center gap-2.5">
                        <div className="h-px w-8 bg-violet-400/60" />
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-700">
                            {t("about.eyebrow")}
                        </p>
                    </div>

                    <h2 className="text-[1.75rem] font-bold leading-[1.15] tracking-tight text-[#1e1b4b] lg:text-[2.4rem]">
                        {data.heading}
                    </h2>

                    <p className="max-w-lg text-[15px] leading-[1.75] text-[#4c4b63] lg:text-base">
                        {missionText}
                    </p>
                </div>

                {/* Optional image overlay on the right */}
                {data.image ? (
                    <div className="absolute inset-0">
                        <UploadReadyImage
                            image={data.image}
                            title={""}
                            subtitle={""}
                            ratioClassName="aspect-auto h-full"
                            className="absolute right-0 top-0 h-full w-full rounded-none border-0 opacity-60 mix-blend-multiply"
                        />
                    </div>
                ) : null}
            </div>

            {/* Info Cards — Staggered with gradient top accent */}
            {facts.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2">
                    {facts.map(({ icon: Icon, title, body }, index) => (
                        <article
                            key={title}
                            className="group relative overflow-hidden rounded-[28px] border border-[#f3e8ff] bg-white p-6 shadow-[0_2px_16px_rgba(139,92,246,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e9d5ff] hover:shadow-[0_12px_40px_rgba(139,92,246,0.12)] lg:p-7"
                            style={{ transitionDelay: `${index * 80}ms` }}
                        >
                            {/* Gradient top accent line */}
                            <div
                                className="absolute left-0 right-0 top-0 h-[3px]"
                                style={{
                                    background: "linear-gradient(90deg, #8b5cf6, #fbbf24)",
                                }}
                            />
                            <div className="flex items-start gap-4 pt-1">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-[0_6px_14px_rgba(109,40,217,0.28)] transition-transform duration-300 group-hover:scale-105"
                                    style={{
                                        background: "linear-gradient(135deg, #8b5cf6, #a855f7)",
                                    }}
                                >
                                    <Icon weight="fill" className="h-5 w-5" />
                                </span>
                                <div className="flex-1 space-y-2">
                                    <h3 className="text-base font-semibold text-[#1e293b]">{title}</h3>
                                    <p className="text-sm leading-[1.75] text-slate-500">{body}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            ) : null}

            {/* Quote Block — Star badge + gradient divider */}
            {quoteText ? (
                <blockquote className="relative rounded-[28px] border-2 border-amber-400 bg-white p-8 shadow-[0_4px_20px_rgba(251,191,36,0.08)] lg:p-10">
                    {/* Star badge */}
                    <div className="absolute -top-4 left-7 flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-sm text-white shadow-[0_4px_12px_rgba(251,191,36,0.3)]">
                        ★
                    </div>

                    <div className="flex gap-5 items-start">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700">
                            <Quotes weight="fill" className="h-4 w-4" />
                        </span>

                        <div className="space-y-4">
                            <p className="text-base font-medium italic leading-[1.7] text-[#4c1d95] lg:text-lg">
                                {quoteText}
                            </p>
                            <div
                                className="h-px w-16"
                                style={{
                                    background: "linear-gradient(90deg, #c4b5fd, transparent)",
                                }}
                            />
                        </div>
                    </div>
                </blockquote>
            ) : null}
        </section>
    );
}