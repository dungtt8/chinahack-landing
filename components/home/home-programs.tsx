import type { LandingCopy } from "@/lib/home/landing-copy";
import { pad2 } from "./utils";

export function HomePrograms({ copy }: { copy: LandingCopy["programs"] }) {
  return (
    <section className="section section--tint" id="chuong-trinh">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead">{copy.lead}</p>
        </div>
        <div className="grid-4">
          {copy.items.map((p, i) => (
            <article className="card reveal" key={p.title}>
              <div className="idx">{pad2(i + 1)}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="who">{p.who}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
