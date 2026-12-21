import Link from "next/link";

import { ProductPicture } from "@/components/product-picture";
import type { Product, ProductCategory } from "@/data/products";
import { localePath, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** Text shared by every card, passed in so cards also work inside Client Components. */
export interface ProductCardLabels {
  categories: Record<ProductCategory, string>;
  placeholder: string;
}

export function ProductCard({
  product,
  locale,
  labels,
  sizes,
  pictureClassName,
  headingLevel: Heading = "h3",
  preload,
}: {
  product: Product;
  locale: Locale;
  labels: ProductCardLabels;
  sizes: string;
  pictureClassName?: string;
  headingLevel?: "h2" | "h3";
  preload?: boolean;
}) {
  return (
    <article className="group relative">
      <ProductPicture
        image={product.image}
        placeholderLabel={labels.placeholder}
        sizes={sizes}
        preload={preload}
        className={cn("aspect-[4/5]", pictureClassName)}
        imageClassName="motion-safe:transition-transform motion-safe:duration-[1400ms] motion-safe:ease-out motion-safe:group-hover:scale-[1.025]"
      />
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <Heading className="text-3xl leading-tight md:text-4xl">
          <Link
            href={localePath(locale, `/collection/${product.slug}`)}
            prefetch
            className="decoration-1 underline-offset-8 outline-none group-hover:underline after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
          >
            {product.name}
          </Link>
        </Heading>
        <p className="shrink-0 text-resin">{labels.categories[product.category]}</p>
      </div>
      <p className="mt-2 max-w-md text-resin">{product.summary}</p>
    </article>
  );
}
