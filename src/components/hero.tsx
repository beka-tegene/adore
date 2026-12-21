import { getImageProps } from "next/image";

import heroTall from "@/assets/hero-tall.jpg";
import heroWide from "@/assets/hero-wide.jpg";
import { ButtonLink } from "@/components/button-link";
import { HeroSmoke } from "@/components/hero-smoke";
import { localePath } from "@/i18n/config";
import { getI18n } from "@/i18n/dictionary";

export async function Hero() {
  const { locale, t } = await getI18n();
  const common = {
    alt: t.hero.alt,
    quality: 85,
    loading: "eager",
    fetchPriority: "high",
  } as const;
  const { props: tall } = getImageProps({
    ...common,
    src: heroTall,
    sizes: "max(100vw, 57svh)",
  });
  const { props: wide } = getImageProps({
    ...common,
    src: heroWide,
    sizes: "max(100vw, 178svh)",
  });

  return (
    <section className="relative isolate flex min-h-[max(100svh,36rem)] overflow-hidden bg-wood text-ivory">
      <div className="hero-stage -z-10">
        <picture>
          <source media="(orientation: portrait)" srcSet={tall.srcSet} sizes={tall.sizes} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- art direction via getImageProps, which supplies alt */}
          <img {...wide} className="absolute inset-0 size-full object-cover" />
        </picture>
        <HeroSmoke />
      </div>
      <div className="shell flex flex-col justify-between pt-28 pb-8 landscape:justify-center landscape:pt-24 landscape:pb-16">
        <div className="max-w-[40rem]">
          <h1 className="text-display">{t.hero.title}</h1>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-ivory/90 md:mt-7 md:text-xl">
            {t.hero.text}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 landscape:mt-10">
          <ButtonLink href={localePath(locale, "/collection")} variant="ivory" className="max-sm:flex-1 max-sm:px-4">
            {t.hero.explore}
          </ButtonLink>
          <ButtonLink
            href={localePath(locale, "/contact")}
            variant="outline-ivory"
            className="max-sm:flex-1 max-sm:bg-wood/40 max-sm:px-4"
          >
            {t.hero.contact}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
