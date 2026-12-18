"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/store";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { QuickView } from "./QuickView";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
  className?: string;
};

export function ProductCard({
  product,
  priority,
  className,
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quickOpen, setQuickOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const onSale = product.discountPercent > 0;
  const secondary = product.images[1] ?? product.images[0];

  return (
    <>
      <article
        className={cn("group relative flex flex-col", className)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Link
          href={`/product/${product.slug}`}
          className="relative block aspect-[3/4] overflow-hidden bg-sand/30"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            className={cn(
              "object-cover object-center transition-opacity duration-700",
              hovered && secondary !== product.images[0] ? "opacity-0" : "opacity-100",
            )}
          />
          {secondary !== product.images[0] && (
            <Image
              src={secondary}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={cn(
                "object-cover object-center transition-opacity duration-700",
                hovered ? "opacity-100" : "opacity-0",
              )}
              aria-hidden
            />
          )}
          {onSale && (
            <span className="absolute left-3 top-3 bg-espresso px-2.5 py-1 text-[0.625rem] uppercase tracking-[0.22em] text-gold">
              Sale −{product.discountPercent}%
            </span>
          )}
        </Link>

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-[calc(33%+0.5rem)] flex justify-center gap-2 opacity-0 transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100 md:bottom-[38%]"
          initial={false}
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setQuickOpen(true);
            }}
            className="pointer-events-auto border border-ivory/40 bg-espresso/85 px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
          >
            Quick View
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="pointer-events-auto flex size-10 items-center justify-center border border-ivory/40 bg-gold text-espresso backdrop-blur-sm transition-colors hover:bg-gold-soft"
            aria-label="Add to cart"
          >
            <ShoppingBag className="size-4" />
          </motion.button>
        </motion.div>

        <div className="flex flex-1 flex-col gap-2 pt-4">
          <motion.div className="flex items-start justify-between gap-3">
            <Link href={`/product/${product.slug}`} className="min-w-0 flex-1">
              <h3 className="font-display text-lg leading-snug text-chocolate transition-colors hover:text-caramel">
                {product.name}
              </h3>
            </Link>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={cn(
                "shrink-0 p-1 transition-colors",
                wishlisted ? "text-gold" : "text-muted hover:text-caramel",
              )}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart className={cn("size-4", wishlisted && "fill-current")} />
            </button>
          </motion.div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="text-sm text-chocolate">{formatPKR(product.price)}</span>
            {onSale && (
              <span className="text-xs text-muted line-through">
                {formatPKR(product.compareAt)}
              </span>
            )}
          </div>
        </div>
      </article>

      <QuickView
        product={product}
        open={quickOpen}
        onClose={() => setQuickOpen(false)}
      />
    </>
  );
}