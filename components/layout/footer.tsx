import Image from "next/image";
import Link from "next/link";
import { chClass, chStyle } from "@/components/home/home-font";
import { Icon, ICON_PHONE } from "@/components/home/home-contact";
import { getLandingCopyFromWp } from "@/lib/home/landing-content";
import { DEFAULT_LOCALE, isValidLocale } from "@/lib/i18n";

const ICON_FB = "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z";

// Footer + floating call/Facebook buttons ported from the live ChinaHack theme.
export async function Footer({ locale }: { locale?: string }) {
  const lang = isValidLocale(locale ?? "") ? (locale as string) : DEFAULT_LOCALE;
  const all = await getLandingCopyFromWp(lang);
  const copy = all.footer;
  const site = all.site;
  const toHref = (l: { anchor?: string; path?: string }) => (l.anchor ? `/${lang}#${l.anchor}` : `/${lang}${l.path}`);

  return (
    <div className={`${chClass} contents`} style={chStyle}>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link className="brand" href={`/${lang}`} style={{ color: "#fff" }}>
              <Image src="/chinahack/logo.png" alt="" width={44} height={44} />
              <span><strong>GLOBAL BRIDGE · CHINAHACK</strong></span>
            </Link>
            <p style={{ marginTop: 14 }}>{copy.org}<br />{copy.legal}</p>
          </div>
          <div>
            <h4>{copy.programsTitle}</h4>
            <ul>{copy.programs.map((p) => <li key={p}><Link href={`/${lang}#chuong-trinh`}>{p}</Link></li>)}</ul>
          </div>
          <div>
            <h4>{copy.exploreTitle}</h4>
            <ul>{copy.explore.map((l) => <li key={l.label}><Link href={toHref(l)}>{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4>{copy.contactTitle}</h4>
            <ul>
              <li><a href={`tel:${site.hotlines[0].tel}`}>{site.hotlines[0].label}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.facebook} target="_blank" rel="noopener noreferrer">{site.facebookLabel}</a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom"><span>{copy.rights}</span></div>
      </footer>

      <div className="fab">
        <a className="call" href={`tel:${site.hotlines[0].tel}`} aria-label={copy.callLabel}><Icon d={ICON_PHONE} /></a>
        <a className="fb" href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label={copy.facebookLabel}><Icon d={ICON_FB} /></a>
      </div>
    </div>
  );
}
