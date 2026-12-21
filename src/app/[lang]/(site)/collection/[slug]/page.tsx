import type { Metadata } from "next";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/button-link";
import { PlaceholderLabel, ProductPicture } from "@/components/product-picture";
import { buttonVariants } from "@/components/ui/button";
import { getProduct, getProducts, productSlugs } from "@/data/products";
import { whatsappUrl } from "@/data/site";
import { format, localePath } from "@/i18n/config";
import { alternates, getI18n } from "@/i18n/dictionary";
import { cn } from "@/lib/utils";

// Every scent is prerendered and the whole page depends on its slug, so there is no
// shared shell to stream. This also lets unknown slugs return a real 404.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/collection/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getI18n();
  const product = getProduct(locale, slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    alternates: alternates(`/collection/${slug}`),
  };
}

export default async function ScentPage({ params }: PageProps<"/[lang]/collection/[slug]">) {
  const { slug } = await params;
  const { locale, t } = await getI18n();
  const product = getProduct(locale, slug);
  if (!product) notFound();

  const next = getProducts(locale)[(productSlugs.indexOf(slug) + 1) % productSlugs.length];
  const notes = [
    { ...t.scent.top, note: product.notes.top },
    { ...t.scent.heart, note: product.notes.heart },
    { ...t.scent.base, note: product.notes.base },
  ];

  return (
    <article>
      <section className="grid md:grid-cols-2">
        <ProductPicture
          image={product.image}
          placeholderLabel={t.placeholder.image}
          sizes="(min-width: 768px) 50vw, 100vw"
          preload
          className="aspect-[4/5] md:aspect-auto md:min-h-[min(56rem,calc(100svh-6rem))]"
        />
        <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-12 md:py-20">
          <p className="text-resin">
            <Link
              href={localePath(locale, `/collection?type=${product.category}`)}
              className="inline-block py-1 underline decoration-1 underline-offset-4"
            >
              {t.categories[product.category]}
            </Link>
          </p>
          <h1 className="text-display mt-3">{product.name}</h1>
          <p className="mt-7 max-w-lg text-lg md:text-xl md:leading-relaxed">
            {product.description}
          </p>
          {product.descriptionPlaceholder && (
            <PlaceholderLabel className="mt-4 self-start bg-muted text-resin">
              {t.placeholder.description}
            </PlaceholderLabel>
          )}
          <dl className="mt-10 flex max-w-lg justify-between gap-6 border-y border-border py-4">
            <dt className="text-resin">{t.scent.size}</dt>
            <dd>{product.size ?? t.placeholder.confirm}</dd>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={localePath(locale, `/contact?scent=${product.slug}#message`)}>
              {t.scent.ask}
            </ButtonLink>
            <a
              href={whatsappUrl(format(t.scent.whatsappMessage, { name: product.name }))}
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="notes" className="bg-wood py-20 text-ivory md:py-32">
        <div className="shell">
          <h2 id="notes" className="text-title">
            {t.scent.unfolds}
          </h2>
          <dl className="mt-10 md:mt-16">
            {notes.map(({ label, when, note }) => (
              <div
                key={label}
                className="grid gap-x-8 gap-y-2 border-t border-ivory/20 py-6 md:grid-cols-[1fr_2.6fr] md:items-center md:py-9"
              >
                <dt className="text-sand">
                  {label}
                  <span className="block text-smoke">{when}</span>
                </dt>
                <dd className="font-heading text-4xl leading-tight md:text-6xl">{note}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 border-t border-ivory/20 pt-5 text-sm text-smoke">
            {t.scent.proposed}
          </p>
        </div>
      </section>

      <section className="shell grid gap-12 py-20 md:grid-cols-12 md:items-center md:py-36">
        <ProductPicture
          image={product.detailImage}
          placeholderLabel={t.placeholder.image}
          sizes="(min-width: 1344px) 640px, (min-width: 768px) 50vw, 90vw"
          className="aspect-[4/3] md:col-span-7"
        />
        <div className="md:col-span-5 lg:pl-8">
          <h2 className="text-title">{t.scent.howTo}</h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {product.howToUse.map((step) => (
              <li key={step} className="py-4">
                {step}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Link href={localePath(locale, `/collection/${next.slug}`)} prefetch className="group block bg-sand">
        <span className="shell flex items-center justify-between gap-6 py-12 md:py-20">
          <span>
            <span className="block text-wood/85">{t.scent.next}</span>
            <span className="text-title mt-2 block font-heading decoration-1 underline-offset-8 group-hover:underline">
              {next.name}
            </span>
          </span>
          <ArrowRightIcon
            aria-hidden="true"
            strokeWidth={1}
            className="size-10 shrink-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-x-2 md:size-14"
          />
        </span>
      </Link>
    </article>
  );
}
