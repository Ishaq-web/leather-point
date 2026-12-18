"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getFlashSale } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";

export function FlashSaleSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const products = getFlashSale(12);

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  if (products.length === 0) return null;

  return (
    <section className="border-y border-chocolate/10 bg-espresso py-20 text-ivory md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">Limited offers</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">Flash Sale</h2>
            <p className="mt-3 max-w-lg text-sm text-ivory/65">
              Premium leather at exceptional value — while selected styles last.
            </p>
          </div>
          <Button
            href="/sale"
            variant="secondary"
            className="border-gold/40 text-gold hover:border-gold hover:bg-gold/10"
          >
            View all sale
          </Button>
        </motion.div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="absolute -left-2 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-espresso/90 text-ivory md:flex"
            aria-label="Previous"
          >
            <ChevronLeft className="size-5" />
          </button>
          <motion.div
            ref={scrollRef}
            layoutId="flash-sale-carousel"
            className="no-scrollbar flex gap-6 overflow-x-auto pb-2"
          >
            {products.map((p) => (
              <div key={p.id} className="w-[min(72vw,16rem)] shrink-0 [&_h3]:text-ivory [&_span]:text-ivory/80">
                <ProductCard product={p} />
              </div>
            ))}
          </motion.div>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="absolute -right-2 top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-espresso/90 text-ivory md:flex"
            aria-label="Next"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-ivory/45">
          <Link href="/sale" className="underline decoration-gold/50 underline-offset-4 hover:text-gold">
            Shop the full sale edit
          </Link>
        </p>
      </div>
    </section>
  );
}