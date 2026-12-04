import Image from "next/image";
import type { LandingCopy } from "@/lib/home/landing-copy";
import { HOME_IMG } from "./utils";

export function HomeHero({ copy }: { copy: LandingCopy["hero"] }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="eyebrow">{copy.eyebrow}</span>
          <h1>
            {copy.titleStart}
            <span>{copy.titleHighlight}</span>
            {copy.titleEnd}
          </h1>
          <p className="tagline">{copy.tagline}</p>
          <p className="lead">{copy.lead}</p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#lien-he">{copy.cta}</a>
            <a className="btn btn--ghost" href="#ket-qua">{copy.ctaSecondary}</a>
          </div>
          <ul className="level-chips" aria-label={copy.levelsLabel}>
            {copy.levels.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
        <div className="hero-visual">
          <div className="photo">
            <Image src={`${HOME_IMG}/fudan.jpg`} alt={copy.imageAlt} width={1536} height={1024} priority />
          </div>
          <div className="float-card one">
            <span className="dot">{copy.float1.icon}</span>
            <div><b>{copy.float1.num}</b>{copy.float1.text}</div>
          </div>
          <div className="float-card two">
            <span className="dot">{copy.float2.icon}</span>
            <div><b>{copy.float2.num}</b>{copy.float2.text}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
