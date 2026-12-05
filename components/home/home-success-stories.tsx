import Image from "next/image";
import type { LandingCopy } from "@/lib/home/landing-copy";
import { GALLERY_FILES } from "@/lib/home/landing-copy";
import type { StoryImage, SuccessStory } from "@/lib/home/types";
import { extractLocalized } from "@/lib/home/localized";
import { Rich } from "./rich-text";
import { HOME_IMG } from "./utils";

interface HomeSuccessStoriesProps {
  copy: LandingCopy["results"];
  /** Stories from WordPress; the bundled testimonials are used when this is empty. */
  stories: SuccessStory[];
  /** Gallery photos from WordPress; the bundled photos are used when this is empty. */
  images: StoryImage[];
  locale: string;
}

export function HomeSuccessStories({ copy, stories, images, locale }: HomeSuccessStoriesProps) {
  const fromWp = stories
    .map((s) => ({
      name: s.studentName,
      result: extractLocalized(s.outcome, locale),
      quote: extractLocalized(s.quote, locale),
    }))
    .filter((s) => s.name && s.quote);
  const testimonials = fromWp.length > 0 ? fromWp : copy.testimonials;

  const gallery = images.length > 0
    ? images.map((img, i) => ({
        key: img.id,
        src: img.image,
        remote: true,
        alt: extractLocalized(img.alt, locale) || copy.galleryAlts[i] || copy.galleryAltDefault,
      }))
    : GALLERY_FILES.map((file, i) => ({
        key: file,
        src: `${HOME_IMG}/stories/${file}`,
        remote: false,
        alt: copy.galleryAlts[i] ?? copy.galleryAltDefault,
      }));

  return (
    <section className="section" id="ket-qua">
      {/* Anchor kept for the shared Footer link (/#success-stories). */}
      <span id="success-stories" />
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">{copy.eyebrow}</span>
          <h2>{copy.heading}</h2>
          <p className="lead"><Rich text={copy.lead} /></p>
        </div>
        <div className="gallery">
          {gallery.map((g) => (
            <button key={g.key} data-cat="story" type="button">
              <Image src={g.src} alt={g.alt} width={720} height={900} unoptimized={g.remote} />
            </button>
          ))}
        </div>
        <div className="testimonials">
          {testimonials.map((t) => (
            <figure className="testi reveal" key={t.name}>
              <h3>{t.name}</h3>
              <div className="res">{t.result}</div>
              <blockquote>“{t.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </div>

      <div className="lightbox" role="dialog" aria-modal="true" aria-label={copy.lightbox.label}>
        <button className="close" aria-label={copy.lightbox.close} type="button">×</button>
        <button className="prev" aria-label={copy.lightbox.prev} type="button">‹</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" />
        <button className="next" aria-label={copy.lightbox.next} type="button">›</button>
      </div>
    </section>
  );
}
