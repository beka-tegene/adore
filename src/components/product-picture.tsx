import Image from "next/image";

import type { ProductImage } from "@/data/products";
import { cn } from "@/lib/utils";

/** Fills its parent's box with a product image and labels it while it is a placeholder. */
export function ProductPicture({
  image,
  placeholderLabel,
  sizes,
  preload,
  className,
  imageClassName,
}: {
  image: ProductImage;
  /** Shown while the image is a placeholder */
  placeholderLabel: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-sand", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        quality={85}
        placeholder="blur"
        preload={preload}
        className={cn("object-cover", imageClassName)}
      />
      {image.placeholder && (
        <PlaceholderLabel className="absolute bottom-3 left-3">{placeholderLabel}</PlaceholderLabel>
      )}
    </div>
  );
}

export function PlaceholderLabel({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={cn("bg-ivory/90 px-2.5 py-1 text-[0.8125rem] leading-snug text-wood", className)}>
      {children}
    </span>
  );
}
