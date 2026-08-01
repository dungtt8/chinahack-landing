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
    const { ref: quoteRef, isVisible: quoteVisible } = useScrollAnimation<HTMLQuoteElement>({ threshold: 0.2, delay: 240 });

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
