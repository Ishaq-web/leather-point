"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/context/store";
import { formatPKR } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-display text-4xl text-chocolate md:text-5xl">Shopping Bag</h1>

      {cart.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-muted">Your bag is empty.</p>
          <Button href="/shop" className="mt-8" magnetic>
            Continue shopping
          </Button>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_22rem]">
          <ul className="divide-y divide-chocolate/10">
            {cart.map((item) => (
              <li key={item.id} className="flex gap-4 py-6 sm:gap-6">
                <Link
                  href={`/product/${item.slug}`}
                  className="relative size-24 shrink-0 bg-sand/40 sm:size-28"
                >
                  <Image src={item.image} alt={item.name} fill sizes="112px" className="object-contain p-2" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={`/product/${item.slug}`} className="font-display text-lg text-chocolate hover:text-caramel">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs text-muted">
                    {[item.color, item.size].filter(Boolean).join(" · ")}
                  </p>
                  <p className="mt-2 text-sm">{formatPKR(item.price)}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div className="flex items-center border border-chocolate/15">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex size-8 items-center justify-center"
                        aria-label="Decrease"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="min-w-[2rem] text-center text-sm">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex size-8 items-center justify-center"
                        aria-label="Increase"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-1 text-xs text-muted hover:text-chocolate"
                    >
                      <Trash2 className="size-3.5" /> Remove
                    </button>
                  </div>
                </div>
                <p className="shrink-0 text-sm font-medium">
                  {formatPKR(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <aside className="h-fit border border-chocolate/10 bg-ivory-deep/50 p-6 editorial-shadow">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">Order summary</p>
            <p className="mt-4 font-display text-3xl text-chocolate">{formatPKR(cartTotal)}</p>
            <p className="mt-2 text-xs text-muted">Shipping calculated at checkout</p>
            <Button href="/checkout" magnetic className="mt-6 w-full">
              Checkout
            </Button>
            <button
              type="button"
              onClick={clearCart}
              className="mt-4 w-full text-xs text-muted underline-offset-2 hover:underline"
            >
              Clear bag
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}