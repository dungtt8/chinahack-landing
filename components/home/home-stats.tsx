import type { LandingCopy } from "@/lib/home/landing-copy";

export function HomeStats({ copy }: { copy: LandingCopy["stats"] }) {
  return (
    <section className="stats" aria-label={copy.label}>
      <div className="container">
        <div className="stats-grid">
          {copy.items.map((s) => (
            <div className="stat" key={s.num}>
              <div className="num">{s.num}</div>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <p className="stats-note">{copy.note}</p>
      </div>
    </section>
  );
}
