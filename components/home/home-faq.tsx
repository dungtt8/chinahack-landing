import type { LandingCopy } from "@/lib/home/landing-copy";

export function HomeFaq({ copy }: { copy: LandingCopy["faq"] }) {
  return (
    <section className="section" id="faq">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
        </div>
        <div className="faq">
          {copy.items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
