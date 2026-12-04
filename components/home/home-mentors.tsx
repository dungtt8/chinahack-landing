import Image from "next/image";
import type { LandingCopy } from "@/lib/home/landing-copy";
import type { MentorItem } from "@/lib/home/types";
import { extractLocalized } from "@/lib/home/localized";
import { HOME_IMG, normalizeName, splitLines } from "./utils";

interface MentorView {
  avatar?: string; // remote image from WordPress
  img?: string; // bundled fallback image
  w: number;
  h: number;
  name: string;
  role: string;
  creds: string;
  motto: string;
  items: string[];
}

interface HomeMentorsProps {
  copy: LandingCopy["mentors"];
  /** Mentors from WordPress; the bundled copy is used when this is empty. */
  mentors: MentorItem[];
  locale: string;
}

const isLead = (role: string) => /chính|founder|lead|首席|创始/i.test(role);

function toViews(mentors: MentorItem[], locale: string): MentorView[] {
  return mentors
    .map((m): MentorView => ({
      avatar: m.avatar || undefined,
      w: 208,
      h: 270,
      name: normalizeName(extractLocalized(m.name, locale), locale),
      role: extractLocalized(m.role, locale),
      creds: extractLocalized(m.headline, locale),
      motto: extractLocalized(m.quote, locale),
      items: splitLines(
        extractLocalized(m.achievements, locale) ||
          extractLocalized(m.fullBio, locale) ||
          extractLocalized(m.shortBio, locale)
      ),
    }))
    .filter((m) => m.name && m.avatar)
    // First card is the featured one: put the lead mentor first.
    .sort((a, b) => Number(isLead(b.role)) - Number(isLead(a.role)));
}

export function HomeMentors({ copy, mentors, locale }: HomeMentorsProps) {
  const fromWp = toViews(mentors, locale);
  const list: MentorView[] = fromWp.length > 0 ? fromWp : copy.fallback;

  return (
    <section className="section" id="mentor">
      {/* Anchor kept for the shared Footer link (/#mentors). */}
      <span id="mentors" />
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead">{copy.lead}</p>
        </div>
        <div className="mentor-grid">
          {list.map((m, i) => (
            <article className={`card mentor-card reveal${i === 0 ? " featured" : ""}`} key={m.name}>
              <div className="mentor">
                <Image
                  src={m.avatar ?? `${HOME_IMG}/mentors/${m.img}`}
                  alt={m.name}
                  width={m.w}
                  height={m.h}
                  unoptimized={Boolean(m.avatar)}
                />
                <div>
                  <div className="role">{m.role}</div>
                  <h3>{m.name}</h3>
                  <div className="creds">{m.creds}</div>
                  {i === 0 ? (
                    m.motto ? <p style={{ fontStyle: "italic", margin: 0 }}>{m.motto}</p> : null
                  ) : (
                    <ul>{m.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  )}
                </div>
              </div>
              {i === 0 && <ul style={{ marginTop: 18 }}>{m.items.map((it) => <li key={it}>{it}</li>)}</ul>}
            </article>
          ))}
        </div>
        <div className="support-band reveal">
          {copy.support.map((s) => (
            <div key={s.title}><b>{s.title}</b><span>{s.text}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
