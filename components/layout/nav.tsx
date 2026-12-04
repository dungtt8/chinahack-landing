import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "@/components/theme/language-switcher";
import { HeaderMenu } from "@/components/nav/header-menu";
import { chClass, chStyle } from "@/components/home/home-font";
import { getLandingCopyFromWp } from "@/lib/home/landing-content";
import { DEFAULT_LOCALE, isValidLocale } from "@/lib/i18n";

interface NavProps {
  locale?: string;
}

// Header ported from the live ChinaHack theme. Anchors are prefixed with the locale so they also
// work from inner pages (e.g. /vi/posts) instead of falling through to the "/" redirect.
export async function Nav({ locale }: NavProps) {
  const lang = isValidLocale(locale ?? "") ? (locale as string) : DEFAULT_LOCALE;
  const copy = (await getLandingCopyFromWp(lang)).nav;

  const links = copy.links.map((l) => ({
    label: l.label,
    href: "anchor" in l ? `/${lang}#${l.anchor}` : `/${lang}${l.path}`,
  }));

  return (
    // display: contents keeps the sticky header relative to the page while still scoping the .ch styles.
    <div className={`${chClass} contents`} style={chStyle}>
      <a className="skip-link" href="#main">{copy.skip}</a>
      <header className="site-header">
        <nav className="container nav" aria-label="Main">
          <Link className="brand" href={`/${lang}`}>
            <Image src="/chinahack/logo.png" alt="ChinaHack" width={44} height={44} priority />
            <span><strong>CHINAHACK</strong><small>{copy.brandSub}</small></span>
          </Link>
          <HeaderMenu links={links} cta={{ href: `/${lang}#lien-he`, label: copy.cta }} menuLabel={copy.menuLabel}>
            <LanguageSwitcher />
          </HeaderMenu>
        </nav>
      </header>
    </div>
  );
}
