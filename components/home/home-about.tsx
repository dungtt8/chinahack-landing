import Image from "next/image";
import type { LandingCopy } from "@/lib/home/landing-copy";
import { Rich } from "./rich-text";
import { HOME_IMG, pad2 } from "./utils";

export function HomeAbout({ copy }: { copy: LandingCopy["about"] }) {
  return (
    <section className="section" id="ve-chung-toi">
      {/* Anchor kept for the shared Nav/Footer links (/#about). */}
      <span id="about" />
      <div className="container about-grid">
        <div className="about-media reveal">
          <Image src={`${HOME_IMG}/founder-grad.jpg`} alt={copy.imageAlt} width={800} height={800} />
          <div className="quote">{copy.quote}</div>
        </div>
        <div className="reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead"><Rich text={copy.lead} /></p>
          <p><Rich text={copy.body} /></p>
          <ul className="check-list">
            {copy.checks.map((c) => (
              <li key={c.title}><b>{c.title}</b> — {c.text}</li>
            ))}
          </ul>
          <div className="values">{copy.values.map((v) => <span key={v}>{v}</span>)}</div>
        </div>
      </div>
      <div className="container mv-grid">
        {[copy.mission, copy.vision].map((m, i) => (
          <div className="mv reveal" key={m.title}>
            <h3><i>{pad2(i + 1)}</i> {m.title}</h3>
            <p>{m.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
