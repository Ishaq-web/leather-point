"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import type { ProductSort } from "@/lib/products";
import { cn } from "@/lib/utils";

export type ShopToolbarState = {
  sort: ProductSort;
  minPrice: number;
  maxPrice: number;
  priceMax: number;
  priceMin: number;
  categoryChips: { label: string; href: string; active?: boolean }[];
};

type ShopToolbarProps = {
  state: ShopToolbarState;
  onSortChange: (sort: ProductSort) => void;
  onPriceChange: (min: number, max: number) => void;
  resultCount: number;
};

const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price ↑" },
  { value: "price-desc", label: "Price ↓" },
  { value: "discount", label: "Best Deals" },
  { value: "name", label: "Name" },
];

export function ShopToolbar({
  state,
  onSortChange,
  onPriceChange,
  resultCount,
}: ShopToolbarProps) {
  const priceLabel = useMemo(() => {
    if (state.minPrice <= state.priceMin && state.maxPrice >= state.priceMax) {
      return "All prices";
    }
    return `Rs ${state.minPrice.toLocaleString()} – ${state.maxPrice.toLocaleString()}`;
  }, [state]);

  return (
    <motion.div className="mb-10 space-y-6 border-b border-chocolate/10 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="text-sm text-muted">
          <span className="text-chocolate">{resultCount}</span> pieces
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.18em] text-muted">
            Sort
            <select
              value={state.sort}
              onChange={(e) => onSortChange(e.target.value as ProductSort)}
              className="border border-chocolate/15 bg-ivory px-3 py-2 text-xs normal-case tracking-normal text-chocolate outline-none focus:border-caramel"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} className="space-y-2">
        <div className="flex items-center justify-between text-[0.65rem] uppercase tracking-[0.18em] text-muted">
          <span>Price range</span>
          <span className="normal-case tracking-normal">{priceLabel}</span>
        </div>
        <motion.div layoutId="shop-price-range" className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="range"
            min={state.priceMin}
            max={state.priceMax}
            value={state.minPrice}
            onChange={(e) =>
              onPriceChange(
                Math.min(Number(e.target.value), state.maxPrice - 1),
                state.maxPrice,
              )
            }
            className="h-1 flex-1 accent-caramel"
          />
          <input
            type="range"
            min={state.priceMin}
            max={state.priceMax}
            value={state.maxPrice}
            onChange={(e) =>
              onPriceChange(
                state.minPrice,
                Math.max(Number(e.target.value), state.minPrice + 1),
              )
            }
            className="h-1 flex-1 accent-caramel"
          />
        </motion.div>
      </motion.div>

      {state.categoryChips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {state.categoryChips.map((chip) => (
            <a
              key={chip.href}
              href={chip.href}
              className={cn(
                "border px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.16em] transition-colors",
                chip.active
                  ? "border-chocolate bg-chocolate text-ivory"
                  : "border-chocolate/15 text-muted hover:border-caramel hover:text-chocolate",
              )}
            >
              {chip.label}
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}