import Link from "next/link";
import type { LandingCopy } from "@/lib/home/landing-copy";
import type { Post } from "@/lib/wordpress.d";
import { formatDate, stripTags } from "./utils";

interface HomeBlogProps {
  copy: LandingCopy["blog"];
  posts: Post[];
  locale: string;
}

function postCategory(post: Post, fallback: string): string {
  const terms = (post as unknown as {
    _embedded?: { "wp:term"?: { id?: number; name: string; slug?: string }[][] };
  })._embedded?.["wp:term"];
  // WordPress's default category (id 1, "Uncategorized" / "Chưa phân loại" whatever the site
  // language) is not a useful label: use the fallback instead.
  const category = terms?.[0]?.find((t) => t.id !== 1 && t.slug !== "uncategorized");
  return stripTags(category?.name ?? "") || fallback;
}

export function HomeBlog({ copy, posts, locale }: HomeBlogProps) {
  const articles = posts.slice(0, 3).map((p) => ({
    slug: p.slug,
    cat: postCategory(p, copy.defaultCategory),
    title: stripTags(p.title.rendered),
    excerpt: stripTags(p.excerpt.rendered),
    date: formatDate(p.date),
  }));

  return (
    <section className="section section--tint" id="cam-nang-moi">
      <div className="container">
        <div
          className="section-head reveal"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 20, maxWidth: "none", flexWrap: "wrap" }}
        >
          <div style={{ maxWidth: 640 }}>
            <span className="eyebrow">{copy.eyebrow}</span>
            <h2>{copy.heading}</h2>
            <p className="lead" style={{ margin: 0 }}>{copy.lead}</p>
          </div>
          <Link className="btn btn--ghost" href={`/${locale}/posts`}>{copy.viewAll}</Link>
        </div>
        <div className="grid-3">
          {articles.map((a) => (
            <Link className="card res-card post-card reveal" href={`/${locale}/posts/${a.slug}`} key={a.slug}>
              <span className="cat">{a.cat}</span>
              <h3>{a.title}</h3>
              <p style={{ margin: 0, fontSize: ".9rem" }}>{a.excerpt}</p>
              <div className="meta"><span>{a.date}</span><span className="pill">{copy.read}</span></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
