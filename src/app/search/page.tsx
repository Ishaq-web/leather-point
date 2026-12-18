"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { searchProducts } from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";

function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const products = useMemo(() => searchProducts(q), [q]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-display text-4xl text-chocolate">Search</h1>
      {q ? (
        <p className="mt-3 text-muted">
          {products.length} result{products.length === 1 ? "" : "s"} for{" "}
          <span className="text-chocolate">&ldquo;{q}&rdquo;</span>
        </p>
      ) : (
        <p className="mt-3 text-muted">Enter a term from the header search.</p>
      )}
      <motion.div className="mt-12">
        <ProductGrid products={products} />
      </motion.div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <motion.div className="mx-auto max-w-7xl px-4 py-20 text-muted">Loading…</motion.div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}