import type { LandingCopy } from "@/lib/home/landing-copy";
import { HomeLeadForm } from "./home-lead-form";

export function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
export const ICON_PHONE = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z";
const ICON_MAIL = "M4 4h16v16H4z M22 6l-10 7L2 6";
const ICON_PIN = "M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z";

interface HomeContactProps {
  copy: LandingCopy["contact"];
  form: LandingCopy["form"];
  site: LandingCopy["site"];
}

export function HomeContact({ copy, form, site }: HomeContactProps) {
  return (
    <section className="section section--tint" id="lien-he">
      {/* Anchor kept for the shared Nav/Footer links (/#lead-form). */}
      <span id="lead-form" />
      <div className="container contact-grid">
        <div className="reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead">{copy.lead}</p>
          <ul className="contact-list">
            <li>
              <span className="ic"><Icon d={ICON_PHONE} /></span>
              <div>
                <b>{copy.hotline}</b>
                {site.hotlines.map((h, i) => (
                  <span key={h.tel}>{i > 0 && " · "}<a href={`tel:${h.tel}`}>{h.label}</a></span>
                ))}
              </div>
            </li>
            <li>
              <span className="ic"><Icon d={ICON_PHONE} /></span>
              <div><b>{copy.founderCn}</b><a href={`tel:${site.founderCn.tel}`}>{site.founderCn.label}</a></div>
            </li>
            <li>
              <span className="ic"><Icon d={ICON_MAIL} /></span>
              <div><b>{copy.email}</b><a href={`mailto:${site.email}`}>{site.email}</a></div>
            </li>
            <li>
              <span className="ic"><Icon d={ICON_PIN} /></span>
              <div><b>{copy.office}</b>{copy.address}</div>
            </li>
          </ul>
          <div className="socials">
            <a className="btn btn--ghost btn--sm" href={site.facebook} target="_blank" rel="noopener noreferrer">{copy.facebook}</a>
            <a className="btn btn--ghost btn--sm" href={site.xhs} target="_blank" rel="noopener noreferrer">{copy.xhs}</a>
          </div>
        </div>
        <HomeLeadForm copy={form} />
      </div>
    </section>
  );
}
