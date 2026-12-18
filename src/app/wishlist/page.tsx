"use client";

import { motion } from "framer-motion";
import { getProductById } from "@/lib/products";
import { useStore } from "@/context/store";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-display text-4xl text-chocolate md:text-5xl">Wishlist</h1>
      <p className="mt-3 text-muted">Saved on this device — sign in sync coming soon.</p>

      {products.length === 0 ? (
        <motion.div className="mt-16 text-center">
          <p className="text-muted">No saved pieces yet.</p>
          <Button href="/shop" className="mt-8" magnetic>
            Discover collection
          </Button>
        </motion.div>
      ) : (
        <div className="mt-12">
          <ProductGrid products={products} />
        </div>
      )}
    </div>
  );
}