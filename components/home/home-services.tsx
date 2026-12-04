import type { LandingCopy } from "@/lib/home/landing-copy";

export function HomeServices({ copy }: { copy: LandingCopy["services"] }) {
  return (
    <section className="section section--tint" id="goi-dich-vu">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead">{copy.lead}</p>
        </div>
        <div className="pkg-grid">
          {copy.plans.map((p) => (
            <article className={`pkg${p.tier === "basic" ? "" : ` ${p.tier}`} reveal`} key={p.title}>
              <div className="pkg-head">
                {p.badge && <span className="pkg-badge">{p.badge}</span>}
                <h3>{p.title}</h3>
                <small>{p.sub}</small>
              </div>
              <div className="pkg-body">
                {p.groups.map((g) => (
                  <div key={g.title}>
                    <h4>{g.title}</h4>
                    <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                ))}
                <div className="policy">
                  <div>{p.policy.map((l, i) => <span key={l}>{i > 0 && <br />}{l}</span>)}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 34 }}>
          <a className="btn btn--primary" href="#lien-he">{copy.cta}</a>
        </p>
      </div>
    </section>
  );
}
