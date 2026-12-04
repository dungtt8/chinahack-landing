import type { LandingCopy } from "@/lib/home/landing-copy";
import { pad2 } from "./utils";

export function HomeProcess({ copy }: { copy: LandingCopy["process"] }) {
  return (
    <section className="section" id="quy-trinh">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead">{copy.lead}</p>
        </div>
        <div className="process">
          {copy.steps.map((s, i) => (
            <div className="step reveal" key={s.title}>
              <span className="n">{pad2(i + 1)}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
