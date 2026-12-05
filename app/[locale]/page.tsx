import { HomeHero } from '@/components/home/home-hero';
import { HomeStats } from '@/components/home/home-stats';
import { HomeAbout } from '@/components/home/home-about';
import { HomePrograms } from '@/components/home/home-programs';
import { HomePhilosophy } from '@/components/home/home-philosophy';
import { HomeProcess } from '@/components/home/home-process';
import { HomeLanes } from '@/components/home/home-lanes';
import { HomeMentors } from '@/components/home/home-mentors';
import { HomeServices } from '@/components/home/home-services';
import { HomeSuccessStories } from '@/components/home/home-success-stories';
import { HomeUniversities } from '@/components/home/home-universities';
import { HomeEvent } from '@/components/home/home-event';
import { HomeBlog } from '@/components/home/home-blog';
import { HomePartners } from '@/components/home/home-partners';
import { HomeFaq } from '@/components/home/home-faq';
import { HomeContact } from '@/components/home/home-contact';
import { HomeEffects } from '@/components/home/home-effects';
import { chClass, chStyle } from '@/components/home/home-font';
import { getLandingCopyFromWp } from '@/lib/home/landing-content';
import { getMentorProfiles, getRecentPosts, getStoryImages, getSuccessStories, getUniversities } from '@/lib/wordpress';
import { generateContentMetadata } from '@/lib/metadata';
import { buildOrganizationJsonLd, buildWebsiteJsonLd } from '@/lib/json-ld';
import { JsonLd } from '@/components/seo/json-ld';
import { siteConfig } from '@/site.config';
import type { Locale } from '@/lib/i18n';

import type { Metadata } from 'next';

const toLang = (locale: string): 'en' | 'vi' | 'zh' =>
  locale === 'en' || locale === 'vi' || locale === 'zh' ? locale : 'vi';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = siteConfig.seo[toLang(locale)];

  return generateContentMetadata({
    title: seo.title,
    description: seo.description,
    path: "",
    locale: locale as Locale,
    type: "website",
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = toLang(locale);
  // Mentors, stories, universities and posts come from WordPress; each section falls back to
  // the bundled copy when WordPress returns nothing.
  const [copy, mentors, posts, stories, storyImages, universities] = await Promise.all([
    getLandingCopyFromWp(lang),
    getMentorProfiles(),
    getRecentPosts(),
    getSuccessStories(),
    getStoryImages(),
    getUniversities(),
  ]);

  return (
    <div className={chClass} style={chStyle} data-home-root>
      <JsonLd data={buildOrganizationJsonLd()} />
      <JsonLd data={buildWebsiteJsonLd(lang)} />
      <HomeEffects eventOptionValue={copy.form.levels[copy.form.eventLevelIndex]} />
      <main id="main">
        <HomeHero copy={copy.hero} />
        <HomeStats copy={copy.stats} />
        <HomeAbout copy={copy.about} />
        <HomePrograms copy={copy.programs} />
        <HomePhilosophy copy={copy.philosophy} />
        <HomeProcess copy={copy.process} />
        <HomeLanes copy={copy.lanes} />
        <HomeMentors copy={copy.mentors} mentors={mentors} locale={lang} />
        <HomeServices copy={copy.services} />
        <HomeSuccessStories copy={copy.results} stories={stories} images={storyImages} locale={lang} />
        <HomeUniversities copy={copy.universities} universities={universities} locale={lang} />
        <HomeEvent copy={copy.event} />
        {posts.length > 0 && <HomeBlog copy={copy.blog} posts={posts} locale={lang} />}
        <HomePartners copy={copy.partners} site={copy.site} />
        <HomeFaq copy={copy.faq} />
        <HomeContact copy={copy.contact} form={copy.form} site={copy.site} />
      </main>
    </div>
  );
}
