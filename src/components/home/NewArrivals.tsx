"use client";

import { getFeatured } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";

export function NewArrivals() {
  const products = getFeatured(8);

  return (
    <section className="leather-panel border-y border-chocolate/8 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-xl">
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-caramel">Just arrived</p>
          <h2 className="mt-3 font-display text-4xl text-chocolate md:text-5xl">New Arrivals</h2>
          <p className="mt-4 text-muted">
            Fresh silhouettes and seasonal leather tones from our Gujranwala atelier.
          </p>
        </div>
        <ProductGrid products={products} />
      </div>
    </section>
  );
}