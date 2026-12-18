"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Minus, Plus, Truck } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/store";
import { formatPKR } from "@/lib/format";
import { getRelated } from "@/lib/products";
import { Button } from "@/components/ui/Button";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductTilt } from "@/components/product/ProductTilt";
import { cn } from "@/lib/utils";

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, trackView } = useStore();
  const [imageIndex, setImageIndex] = useState(0);
  const [color, setColor] = useState(product.colors[0] ?? "");
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [qty, setQty] = useState(1);
  const related = getRelated(product);
  const wishlisted = isWishlisted(product.id);
  const onSale = product.discountPercent > 0;

  useEffect(() => {
    trackView(product.id);
  }, [product.id, trackView]);

  const add = () => addToCart(product, { color, size, quantity: qty });

  return (
    <motion.div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
      <nav className="mb-8 text-xs text-muted">
        <Link href="/" className="hover:text-caramel">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-caramel">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-chocolate">{product.name}</span>
      </nav>

      <motion.div layoutId={`pdp-${product.id}`} className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ProductTilt className="mb-4" maxTilt={8}>
            <div className="relative aspect-square bg-sand/40">
              <Image
                src={product.images[imageIndex] ?? product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-6 md:p-10"
              />
            </div>
          </ProductTilt>
          {product.images.length > 1 && (
            <motion.div layoutId={`pdp-thumbs-${product.id}`} className="flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImageIndex(i)}
                  className={cn(
                    "relative size-20 shrink-0 border bg-sand/30",
                    imageIndex === i ? "border-chocolate" : "border-transparent opacity-70",
                  )}
                >
                  <Image src={img} alt="" fill sizes="80px" className="object-contain p-1" />
                </button>
              ))}
            </motion.div>
          )}
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.24em] text-muted">SKU {product.sku}</p>
          <h1 className="mt-2 font-display text-4xl text-chocolate md:text-5xl">{product.name}</h1>
          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl text-chocolate">{formatPKR(product.price)}</span>
            {onSale && (
              <>
                <span className="text-muted line-through">{formatPKR(product.compareAt)}</span>
                <span className="bg-espresso px-2 py-0.5 text-xs uppercase tracking-wider text-gold">
                  Save {product.discountPercent}%
                </span>
              </>
            )}
          </div>
          <p className="mt-6 leading-relaxed text-muted">{product.description}</p>

          {product.colors.length > 0 && (
            <div className="mt-8">
              <p className="mb-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={cn(
                      "border px-3 py-1.5 text-xs uppercase tracking-wider",
                      color === c
                        ? "border-chocolate bg-chocolate text-ivory"
                        : "border-chocolate/20 hover:border-caramel",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.sizes.length > 0 && (
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} className="mt-6">
              <p className="mb-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={cn(
                      "min-w-[2.5rem] border px-3 py-1.5 text-xs",
                      size === s
                        ? "border-chocolate bg-chocolate text-ivory"
                        : "border-chocolate/20 hover:border-caramel",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <div className="mt-6 flex items-center gap-4">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">Qty</p>
            <div className="flex items-center border border-chocolate/15">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex size-10 items-center justify-center hover:bg-sand/50"
                aria-label="Decrease"
              >
                <Minus className="size-4" />
              </button>
              <span className="min-w-[2.5rem] text-center text-sm">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="flex size-10 items-center justify-center hover:bg-sand/50"
                aria-label="Increase"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={cn(
                "flex size-10 items-center justify-center border border-chocolate/15 transition-colors",
                wishlisted && "border-gold text-gold",
              )}
              aria-label="Wishlist"
            >
              <Heart className={cn("size-4", wishlisted && "fill-current")} />
            </button>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button magnetic className="flex-1" onClick={add}>
              Add to Cart
            </Button>
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => {
                add();
                router.push("/checkout");
              }}
            >
              Buy Now
            </Button>
          </div>

          <div className="mt-8 flex gap-3 border border-chocolate/10 bg-ivory-deep/60 p-4 text-sm">
            <Truck className="size-5 shrink-0 text-caramel" />
            <div className="text-muted">
              <p className="font-medium text-chocolate">POSTEX nationwide delivery</p>
              <p className="mt-1">
                Orders ship within <strong className="text-chocolate">2 days after payment</strong>{" "}
                confirmation. We will contact you by phone or WhatsApp to confirm your order.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="mb-10 font-display text-3xl text-chocolate">You may also like</h2>
          <ProductGrid products={related} columns="dense" />
        </div>
      )}
    </motion.div>
  );
}