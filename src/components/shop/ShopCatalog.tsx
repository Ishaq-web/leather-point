"use client";

import { useMemo, useState } from "react";
import {
  filterProducts,
  type ProductFilters,
  type ProductSort,
} from "@/lib/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ShopToolbar } from "./ShopToolbar";

type ShopCatalogProps = {
  title: string;
  subtitle?: string;
  filters: ProductFilters;
  categoryChips?: { label: string; href: string; active?: boolean }[];
};

export function ShopCatalog({
  title,
  subtitle,
  filters,
  categoryChips = [],
}: ShopCatalogProps) {
  const allInScope = useMemo(
    () => filterProducts(filters, "featured"),
    [filters],
  );

  const priceBounds = useMemo(() => {
    const prices = allInScope.map((p) => p.price);
    if (prices.length === 0) return { min: 0, max: 10000 };
    return {
      min: Math.floor(Math.min(...prices) / 100) * 100,
      max: Math.ceil(Math.max(...prices) / 100) * 100,
    };
  }, [allInScope]);

  const [sort, setSort] = useState<ProductSort>("featured");
  const [minPrice, setMinPrice] = useState(priceBounds.min);
  const [maxPrice, setMaxPrice] = useState(priceBounds.max);

  const products = useMemo(() => {
    return filterProducts(
      {
        ...filters,
        minPrice: minPrice > priceBounds.min ? minPrice : undefined,
        maxPrice: maxPrice < priceBounds.max ? maxPrice : undefined,
      },
      sort,
    ).filter((p) => p.price >= minPrice && p.price <= maxPrice);
  }, [filters, sort, minPrice, maxPrice, priceBounds]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-caramel">
          The Leather Point
        </p>
        <h1 className="mt-3 font-display text-4xl text-chocolate md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-muted leading-relaxed">{subtitle}</p>
        )}
      </header>

      <ShopToolbar
        state={{
          sort,
          minPrice,
          maxPrice,
          priceMin: priceBounds.min,
          priceMax: priceBounds.max,
          categoryChips,
        }}
        onSortChange={setSort}
        onPriceChange={(mn, mx) => {
          setMinPrice(mn);
          setMaxPrice(mx);
        }}
        resultCount={products.length}
      />

      <ProductGrid products={products} />
    </div>
  );
}