import Link from "next/link";

import { navigation, site, whatsappUrl } from "@/data/site";
import { localePath } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

const linkClass = "inline-block py-1.5 decoration-1 underline-offset-4 hover:underline";

export async function SiteFooter() {
  const { locale, t } = await getI18n();

  return (
    <footer className="bg-wood text-ivory">
      <div className="shell grid gap-12 pt-16 pb-10 md:grid-cols-[1.6fr_1fr_1.2fr] md:pt-24">
        <div>
          <p className="font-heading text-6xl leading-none md:text-7xl">Adore</p>
          <p className="mt-5 max-w-xs text-sand">{t.meta.description}</p>
        </div>
        <nav aria-label={t.a11y.footerNav}>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={localePath(locale, item.href)} className={linkClass}>
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          <li>
            <a href={whatsappUrl()} className={linkClass}>
              WhatsApp {site.whatsapp.display}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
          </li>
          <li>
            <a href={site.instagram.url} className={linkClass}>
              Instagram {site.instagram.handle}
            </a>
          </li>
        </ul>
      </div>
      <div className="shell pb-10 text-sm text-smoke">
        <p className="border-t border-ivory/15 pt-6">
          {t.footer.note}
        </p>
      </div>
    </footer>
  );
}
