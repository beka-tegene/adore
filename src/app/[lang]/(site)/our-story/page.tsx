import type { Metadata } from "next";
import Image from "next/image";

import ingredients from "@/assets/ingredients.jpg";
import { ButtonLink } from "@/components/button-link";
import { PlaceholderLabel, ProductPicture } from "@/components/product-picture";
import { getProduct } from "@/data/products";
import { localePath } from "@/i18n/config";
import { alternates, getI18n } from "@/i18n/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: t.nav.story,
    description: t.story.description,
    alternates: alternates("/our-story"),
  };
}

export default async function StoryPage() {
  const { locale, t } = await getI18n();
  const frankincense = getProduct(locale, "frankincense");
  const oud = getProduct(locale, "oud");

  return (
    <>
      <section className="shell grid gap-8 pt-14 pb-14 md:grid-cols-12 md:items-end md:pt-24 md:pb-20">
        <h1 className="text-display md:col-span-8">
          {t.story.title}
        </h1>
        <p className="max-w-md text-lg text-resin md:col-span-4">
          {t.story.intro}
        </p>
      </section>

      <div className="relative aspect-[4/3] overflow-hidden md:aspect-[21/10]">
        <Image
          src={ingredients}
          alt={t.home.ingredientsAlt}
          fill
          sizes="100vw"
          quality={85}
          placeholder="blur"
          preload
          className="object-cover"
        />
        <PlaceholderLabel className="absolute bottom-3 left-3">{t.placeholder.image}</PlaceholderLabel>
      </div>

      <section className="shell grid gap-12 py-20 md:grid-cols-12 md:items-center md:py-36">
        <div className="md:col-span-6 lg:pr-10">
          <p lang="am" className="font-ethiopic text-7xl leading-none text-amber md:text-8xl">
            ዕጣን
          </p>
          <h2 className="text-title mt-8">{t.story.heritageTitle}</h2>
          <div className="mt-6 max-w-xl space-y-5">
            {t.story.heritage.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        {frankincense && (
          <ProductPicture
            image={frankincense.detailImage}
            placeholderLabel={t.placeholder.image}
            sizes="(min-width: 768px) 50vw, 90vw"
            className="aspect-square md:col-span-6"
          />
        )}
      </section>

      <section className="bg-wood py-20 text-ivory md:py-32">
        <div className="shell">
          <h2 className="text-title max-w-2xl">{t.story.materialsTitle}</h2>
          <div className="mt-10 grid gap-x-12 md:mt-16 md:grid-cols-3">
            {t.story.materials.map((material) => (
              <div key={material.name} className="border-t border-ivory/25 py-7">
                <h3 className="text-4xl leading-tight md:text-5xl">{material.name}</h3>
                <p className="mt-4 text-sand">{material.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell grid gap-10 py-20 md:grid-cols-12 md:py-36">
        <div className="md:col-span-5">
          <h2 className="text-title">{t.story.madeTitle}</h2>
          <p className="mt-6 max-w-md text-resin">
            {t.story.madeText}
          </p>
          <PlaceholderLabel className="mt-6 inline-block bg-muted text-resin">
            {t.placeholder.section}
          </PlaceholderLabel>
        </div>
        <dl className="border-t border-border md:col-span-6 md:col-start-7">
          {t.story.made.map((item) => (
            <div
              key={item.label}
              className="grid gap-x-6 gap-y-1 border-b border-border py-5 sm:grid-cols-[10rem_1fr_auto]"
            >
              <dt className="font-heading text-2xl leading-tight">{item.label}</dt>
              <dd>{item.text}</dd>
              <dd className="text-resin">{t.placeholder.confirm}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid bg-sand md:grid-cols-2">
        {oud && (
          <ProductPicture
            image={oud.detailImage}
            placeholderLabel={t.placeholder.image}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="aspect-[4/3] md:aspect-auto md:min-h-[40rem]"
          />
        )}
        <div className="flex flex-col items-start justify-center px-[clamp(1.25rem,5vw,6rem)] py-16 md:py-24">
          <h2 className="text-title">{t.story.philosophyTitle}</h2>
          <div className="mt-6 max-w-lg space-y-4 text-lg">
            {t.story.philosophy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ButtonLink href={localePath(locale, "/collection")} className="mt-10">
            {t.hero.explore}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
