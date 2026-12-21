"use client";

import { useSearchParams } from "next/navigation";

import { ProductCard, type ProductCardLabels } from "@/components/product-card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Product } from "@/data/products";
import { format, localePath, type Locale } from "@/i18n/config";

const filters = ["all", "incense", "perfume"] as const;

type Filter = (typeof filters)[number];

interface CollectionProps {
  locale: Locale;
  products: Product[];
  labels: ProductCardLabels & {
    filter: string;
    all: string;
    countOne: string;
    countOther: string;
  };
}

function toFilter(value: string | null | undefined): Filter {
  return filters.find((filter) => filter === value) ?? "all";
}

/** Keeps the filter in the URL, so a filtered view can be shared or bookmarked. */
export function CollectionBrowser(props: CollectionProps) {
  const active = toFilter(useSearchParams().get("type"));
  return <CollectionGrid {...props} active={active} />;
}

export function CollectionGrid({
  locale,
  products,
  labels,
  active = "all",
}: CollectionProps & { active?: Filter }) {
  const path = localePath(locale, "/collection");
  const visible = products.filter(
    (product) => active === "all" || product.category === active
  );
  // French counts 0 as singular; Intl knows the rule for every language here.
  const isOne = new Intl.PluralRules(locale).select(visible.length) === "one";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <ToggleGroup
          aria-label={labels.filter}
          variant="outline"
          value={[active]}
          onValueChange={(value) => {
            const next = toFilter(value[0]);
            window.history.replaceState(
              null,
              "",
              next === "all" ? path : `${path}?type=${next}`
            );
          }}
        >
          {filters.map((filter) => (
            <ToggleGroupItem key={filter} value={filter}>
              {filter === "all" ? labels.all : labels.categories[filter]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p aria-live="polite" className="text-resin">
          {format(isOne ? labels.countOne : labels.countOther, { count: visible.length })}
        </p>
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-12 md:gap-y-24 lg:gap-x-14">
        {visible.map((product, index) => (
          <ProductCard
            key={product.slug}
            product={product}
            locale={locale}
            labels={labels}
            headingLevel="h2"
            preload={index === 0}
            sizes="(min-width: 1344px) 600px, (min-width: 640px) 45vw, 90vw"
          />
        ))}
      </div>
    </>
  );
}
