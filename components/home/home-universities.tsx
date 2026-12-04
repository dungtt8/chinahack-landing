import type { LandingCopy } from "@/lib/home/landing-copy";
import type { UniversityLogo } from "@/lib/home/types";

interface HomeUniversitiesProps {
  copy: LandingCopy["universities"];
  /** Universities from WordPress; the bundled list is used when this is empty. */
  universities: UniversityLogo[];
  locale: string;
}

export function HomeUniversities({ copy, universities, locale }: HomeUniversitiesProps) {
  const fromWp = universities
    .map((u) => u.names?.[locale as "vi" | "en" | "zh"] || u.name)
    .filter(Boolean);
  const names = fromWp.length > 0 ? fromWp : copy.fallback;

  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
        </div>
        <div className="uni-wrap reveal">{names.map((u) => <span key={u}>{u}</span>)}</div>
        <div className="sch-types reveal">
          {copy.types.map((t) => (
            <div key={t.title}>{t.title}<small>{t.text}</small></div>
          ))}
        </div>
      </div>
    </section>
  );
}
