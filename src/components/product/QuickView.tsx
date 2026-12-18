"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/store";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type QuickViewProps = {
  product: Product | null;
  open: boolean;
  onClose: () => void;
};

export function QuickView({ product, open, onClose }: QuickViewProps) {
  const { addToCart } = useStore();
  const [color, setColor] = useState<string>("");
  const [size, setSize] = useState<string>("");

  useEffect(() => {
    if (!product) return;
    setColor(product.colors[0] ?? "");
    setSize(product.sizes[0] ?? "");
  }, [product]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!product) return null;

  const onSale = product.discountPercent > 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-espresso/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="quick-view-title"
            className="fixed inset-x-4 top-[8vh] z-[90] mx-auto max-h-[84vh] w-full max-w-4xl overflow-y-auto border border-gold/20 bg-ivory editorial-shadow md:inset-x-auto"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center border border-chocolate/15 bg-ivory/90 text-chocolate transition-colors hover:border-caramel"
              aria-label="Close quick view"
            >
              <X className="size-5" />
            </button>
            <div className="grid gap-0 md:grid-cols-2">
              <div className="relative aspect-[4/5] bg-sand/40 md:min-h-[28rem]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-8"
                />
              </div>
              <div className="flex flex-col gap-5 p-8 md:p-10">
                <motion.div layoutId={`pv-${product.id}`}>
                  <p className="text-[0.65rem] uppercase tracking-[0.28em] text-muted">
                    {product.sku}
                  </p>
                  <h2
                    id="quick-view-title"
                    className="mt-2 font-display text-3xl text-chocolate"
                  >
                    {product.name}
                  </h2>
                </motion.div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-xl text-chocolate">
                    {formatPKR(product.price)}
                  </span>
                  {onSale && (
                    <>
                      <span className="text-sm text-muted line-through">
                        {formatPKR(product.compareAt)}
                      </span>
                      <span className="bg-espresso px-2 py-0.5 text-[0.65rem] uppercase tracking-widest text-gold">
                        −{product.discountPercent}%
                      </span>
                    </>
                  )}
                </div>
                {product.colors.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                  >
                    <p className="mb-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      Color
                    </p>
                    <motion.div layoutId={`pv-colors-${product.id}`} className="flex flex-wrap gap-2">
                      {product.colors.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setColor(c)}
                          className={cn(
                            "border px-3 py-1.5 text-xs uppercase tracking-wider transition-colors",
                            color === c
                              ? "border-chocolate bg-chocolate text-ivory"
                              : "border-chocolate/20 hover:border-caramel",
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </motion.div>
                  </motion.div>
                )}
                {product.sizes.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                  >
                    <p className="mb-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                      Size
                    </p>
                    <motion.div layoutId={`pv-sizes-${product.id}`} className="flex flex-wrap gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSize(s)}
                          className={cn(
                            "min-w-[2.5rem] border px-3 py-1.5 text-xs transition-colors",
                            size === s
                              ? "border-chocolate bg-chocolate text-ivory"
                              : "border-chocolate/20 hover:border-caramel",
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </motion.div>
                  </motion.div>
                )}
                <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row">
                  <Button
                    magnetic
                    className="flex-1"
                    onClick={() => {
                      addToCart(product, { color, size });
                      onClose();
                    }}
                  >
                    Add to Cart
                  </Button>
                  <Button variant="secondary" href={`/product/${product.slug}`}>
                    Full Details
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}