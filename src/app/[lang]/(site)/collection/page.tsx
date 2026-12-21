import type { Metadata } from "next";
import { Suspense } from "react";

import { CollectionBrowser, CollectionGrid } from "@/components/collection-browser";
import { getProducts } from "@/data/products";
import { alternates, getI18n } from "@/i18n/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: t.nav.collection,
    description: t.collection.description,
    alternates: alternates("/collection"),
  };
}

export default async function CollectionPage() {
  const { locale, t } = await getI18n();
  const props = {
    locale,
    products: getProducts(locale),
    labels: {
      ...t.collection,
      categories: t.categories,
      placeholder: t.placeholder.image,
    },
  };

  return (
    <div className="shell pt-14 pb-24 md:pt-24 md:pb-40">
      <div className="mb-12 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
        <h1 className="text-display md:col-span-7">{t.collection.title}</h1>
        <p className="max-w-md text-resin md:col-span-5 lg:col-span-4 lg:col-start-9">
          {t.collection.intro}
        </p>
      </div>
      <Suspense fallback={<CollectionGrid {...props} />}>
        <CollectionBrowser {...props} />
      </Suspense>
    </div>
  );
}
