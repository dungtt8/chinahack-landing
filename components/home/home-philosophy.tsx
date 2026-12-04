import type { LandingCopy } from "@/lib/home/landing-copy";
import { pad2 } from "./utils";

export function HomePhilosophy({ copy }: { copy: LandingCopy["philosophy"] }) {
  return (
    <section className="section section--dark">
      <div className="container split">
        <div className="reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <p className="big-quote">
            {copy.quoteStart}<em>{copy.quoteEm}</em><br />{copy.quoteEnd}
          </p>
          <p className="lead">{copy.lead}</p>
        </div>
        <div className="reveal">
          <h3>{copy.factorsTitle}</h3>
          <div className="factors">
            {copy.factors.map((f, i) => (
              <div className="factor" key={f}><b>{pad2(i + 1)}</b> {f}</div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>{copy.outcome}</p>
        </div>
      </div>
    </section>
  );
}
