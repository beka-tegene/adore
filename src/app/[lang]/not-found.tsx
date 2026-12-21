import { ButtonLink } from "@/components/button-link";
import { SiteHeader } from "@/components/site-header";
import { localePath } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

export default async function NotFound() {
  const { locale, t } = await getI18n();

  return (
    <>
      <SiteHeader />
      <main id="main" className="shell flex flex-1 flex-col items-start py-24 md:py-40">
        <h1 className="text-display">{t.notFound.title}</h1>
        <p className="mt-6 text-lg text-resin">{t.notFound.text}</p>
        <ButtonLink href={localePath(locale, "/collection")} className="mt-10">
          {t.hero.explore}
        </ButtonLink>
      </main>
    </>
  );
}
