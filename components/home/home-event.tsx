import type { LandingCopy } from "@/lib/home/landing-copy";
import { Rich } from "./rich-text";

export function HomeEvent({ copy }: { copy: LandingCopy["event"] }) {
  return (
    <section className="section" id="su-kien">
      <div className="container">
        <div className="event reveal">
          <div>
            <span className="eyebrow">{copy.eyebrow}</span>
            <h2>{copy.heading}</h2>
            <p className="lead"><Rich text={copy.lead} /></p>
            <p><Rich text={copy.body} /></p>
            <a className="btn btn--light" href="#lien-he" data-prefill="event">{copy.cta}</a>
          </div>
          <div className="ticket">
            <h3>{copy.ticketTitle}</h3>
            <ul className="stations">
              {copy.stations.map((s, i) => <li key={s}><b>{i + 1}</b>{s}</li>)}
            </ul>
            <p style={{ margin: "16px 0 0", fontSize: ".85rem", opacity: 0.8 }}>{copy.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
