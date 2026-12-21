import type { Metadata } from "next";
import Image from "next/image";

import ingredients from "@/assets/ingredients.jpg";
import { ButtonLink } from "@/components/button-link";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { PlaceholderLabel } from "@/components/product-picture";
import { SiteHeader } from "@/components/site-header";
import { TradeInquiries } from "@/components/trade-inquiries";
import { getProducts } from "@/data/products";
import { localePath } from "@/i18n/config";
import { alternates, getI18n } from "@/i18n/dictionary";

const layout = [
  "md:col-span-7",
  "md:col-span-5 md:mt-40",
  "md:col-span-5",
  "md:col-span-7 md:mt-40",
];

export const metadata: Metadata = { alternates: alternates("/") };

export default async function HomePage() {
  const { locale, t } = await getI18n();
  const products = getProducts(locale);

  return (
    <>
      <SiteHeader overlay />
      <main id="main" className="flex-1">
        <Hero />

        <section className="shell grid gap-10 py-20 md:grid-cols-12 md:py-36">
          <h2 className="text-statement md:col-span-8">
            {t.home.statement}
          </h2>
          <div className="self-end md:col-span-3 md:col-start-10">
            <p lang="am" className="font-ethiopic text-6xl leading-none text-amber md:text-7xl">
              ዕጣን
            </p>
            <p className="mt-4 text-resin">{t.home.etan}</p>
          </div>
        </section>

        <section aria-labelledby="featured" className="shell pb-24 md:pb-40">
          <h2 id="featured" className="text-title">
            {t.home.featured}
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-16 md:mt-14 md:grid-cols-12 md:gap-y-20 lg:gap-x-14">
            {products.slice(0, 4).map((product, index) => (
              <div key={product.slug} className={layout[index]}>
                <ProductCard
                  product={product}
                  locale={locale}
                  labels={{ categories: t.categories, placeholder: t.placeholder.image }}
                  sizes="(min-width: 1344px) 720px, (min-width: 768px) 55vw, 90vw"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="grid bg-wood text-ivory lg:grid-cols-[1.5fr_1fr]">
          <div className="relative min-h-[22rem] overflow-hidden lg:min-h-[44rem]">
            <Image
              src={ingredients}
              alt={t.home.ingredientsAlt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              quality={85}
              placeholder="blur"
              className="object-cover"
            />
            <PlaceholderLabel className="absolute bottom-3 left-3">
              {t.placeholder.image}
            </PlaceholderLabel>
          </div>
          <div className="flex flex-col items-start justify-center px-[clamp(1.25rem,5vw,4.5rem)] py-16 md:py-24">
            <h2 className="text-title">{t.home.materialsTitle}</h2>
            <p className="mt-6 max-w-md text-lg text-sand">{t.home.materialsText}</p>
            <ButtonLink href={localePath(locale, "/our-story")} variant="outline-ivory" className="mt-10">
              {t.home.readStory}
            </ButtonLink>
          </div>
        </section>

        <section className="bg-sand py-20 md:py-32">
          <div className="shell">
            <h2 className="text-title mb-10 max-w-2xl md:mb-16">
              {t.home.tradeTitle}
            </h2>
            <TradeInquiries />
          </div>
        </section>
      </main>
    </>
  );
}
