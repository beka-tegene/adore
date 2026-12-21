import Link from "next/link";

import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { NavLink } from "@/components/nav-link";
import { navigation } from "@/data/site";
import { localePath } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";
import { cn } from "@/lib/utils";

export async function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const { locale, t } = await getI18n();
  const links = navigation.map((item) => ({
    href: localePath(locale, item.href),
    label: t.nav[item.key],
  }));

  return (
    <header
      className={cn(
        "z-20 w-full",
        overlay ? "absolute top-0 text-ivory" : "border-b border-border text-wood"
      )}
    >
      <div className="shell flex h-20 items-center justify-between md:h-24">
        <Link
          href={localePath(locale)}
          className="font-heading text-4xl leading-none"
          aria-label={t.a11y.home}
        >
          Adore
        </Link>
        <div className="flex items-center gap-1 md:gap-8 lg:gap-10">
          <nav aria-label={t.a11y.mainNav} className="hidden md:block">
            <ul className="flex gap-8 lg:gap-10">
              {links.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href} className="block py-3">
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher locale={locale} label={t.a11y.language} />
          <MobileNav
            links={links}
            labels={{
              open: t.a11y.openMenu,
              close: t.a11y.closeMenu,
              navigation: t.a11y.siteNavigation,
            }}
          />
        </div>
      </div>
    </header>
  );
}
