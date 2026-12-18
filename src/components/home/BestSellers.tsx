"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { getBestsellers } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";

export function BestSellers() {
  const products = getBestsellers(8);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[0.65rem] uppercase tracking-[0.28em] text-caramel">Most loved</p>
            <h2 className="mt-3 font-display text-4xl text-chocolate md:text-5xl">Best Sellers</h2>
          </div>
          <Button href="/shop" variant="ghost">
            Shop all
          </Button>
        </motion.div>
        <ProductGrid products={products} columns="dense" />
        <p className="mt-10 text-center text-sm text-muted">
          <Link href="/shop" className="text-caramel underline-offset-4 hover:underline">
            Explore the full catalog
          </Link>
        </p>
      </div>
    </section>
  );
}