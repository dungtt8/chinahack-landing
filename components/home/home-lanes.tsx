import Image from "next/image";
import type { LandingCopy } from "@/lib/home/landing-copy";
import { HOME_IMG } from "./utils";

export function HomeLanes({ copy }: { copy: LandingCopy["lanes"] }) {
  return (
    <section className="section section--tint">
      <div className="container split">
        <Image className="rounded reveal" src={`${HOME_IMG}/hsk.jpg`} alt={copy.imageAlt} width={548} height={364} />
        <div className="reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead">{copy.lead}</p>
          <div className="lanes">
            {copy.items.map((l) => (
              <div className="lane" key={l.tag}>
                <h3>{l.title} <span className="tag">{l.tag}</span></h3>
                <ol>{l.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
