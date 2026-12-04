import type { LandingCopy } from "@/lib/home/landing-copy";
import { pad2 } from "./utils";

export function HomePartners({ copy, site }: { copy: LandingCopy["partners"]; site: LandingCopy["site"] }) {
  return (
    <section className="section section--dark" id="hop-tac">
      {/* Anchor kept for the shared Footer link (/#community). */}
      <span id="community" />
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
        </div>
        <div className="grid-4">
          {copy.items.map((p, i) => (
            <div className="card reveal" key={p.title}>
              <div className="idx">{pad2(i + 1)}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="who">{p.who}</div>
            </div>
          ))}
        </div>
        <div className="partner-flow reveal">
          {copy.flow.map((s, i) => (
            <span key={s} style={{ display: "contents" }}>
              {i > 0 && <i>→</i>}
              <span>{s}</span>
            </span>
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 28 }}>
          <a className="btn btn--light" href={`mailto:${site.email}?subject=${encodeURIComponent(copy.mailSubject)}`}>
            {copy.cta} {site.email}
          </a>
        </p>
      </div>
    </section>
  );
}
