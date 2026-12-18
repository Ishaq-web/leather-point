"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/context/store";
import { formatPKR } from "@/lib/format";
import { BRAND } from "@/data/brand";
import { Button } from "@/components/ui/Button";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, pushToast, clearCart } = useStore();
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-3xl text-chocolate">Checkout</h1>
        <p className="mt-4 text-muted">Add items to your bag before checkout.</p>
        <Button href="/shop" className="mt-8">
          Shop now
        </Button>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    pushToast(
      `Order received — we will confirm via WhatsApp or phone at ${BRAND.contact.phone} shortly.`,
      "success",
    );
    clearCart();
    setSubmitting(false);
    router.push("/");
  };

  return (
    <motion.div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
      <h1 className="font-display text-4xl text-chocolate">Checkout</h1>
      <p className="mt-3 max-w-2xl text-sm text-muted">
        Online payment integration is coming soon. For now, place your order with{" "}
        <strong className="text-chocolate">Cash on Delivery</strong> or confirm via{" "}
        <strong className="text-chocolate">WhatsApp</strong> after you submit — our team
        will call to verify details and arrange POSTEX delivery.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_22rem]">
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">Full name</label>
            <input
              name="name"
              required
              className="mt-2 w-full border border-chocolate/15 bg-ivory px-4 py-3 text-sm outline-none focus:border-caramel"
            />
          </div>
          <div>
            <label className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">Phone</label>
            <input
              name="phone"
              type="tel"
              required
              placeholder={BRAND.contact.phone}
              className="mt-2 w-full border border-chocolate/15 bg-ivory px-4 py-3 text-sm outline-none focus:border-caramel"
            />
          </div>
          <div>
            <label className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">Address</label>
            <textarea
              name="address"
              required
              rows={3}
              className="mt-2 w-full border border-chocolate/15 bg-ivory px-4 py-3 text-sm outline-none focus:border-caramel"
            />
          </div>
          <div>
            <label className="text-[0.65rem] uppercase tracking-[0.18em] text-muted">City</label>
            <input
              name="city"
              required
              className="mt-2 w-full border border-chocolate/15 bg-ivory px-4 py-3 text-sm outline-none focus:border-caramel"
            />
          </div>

          <fieldset className="border border-chocolate/10 p-4">
            <legend className="px-2 text-xs uppercase tracking-wider text-muted">Payment</legend>
            <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm">
              <input type="radio" name="payment" value="cod" defaultChecked className="accent-caramel" />
              Cash on Delivery
            </label>
            <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm">
              <input type="radio" name="payment" value="whatsapp" className="accent-caramel" />
              WhatsApp order confirmation
            </label>
            <p className="mt-3 text-xs text-muted">
              Card / wallet payment is not live on this demo storefront yet.
            </p>
          </fieldset>

          <Button type="submit" magnetic disabled={submitting} className="w-full sm:w-auto">
            Place order
          </Button>
        </form>

        <aside className="h-fit border border-chocolate/10 p-6 editorial-shadow">
          <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">Summary</p>
          <ul className="mt-4 space-y-2 text-sm">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between gap-2 text-muted">
                <span className="truncate">
                  {item.name} × {item.quantity}
                </span>
                <span className="shrink-0 text-chocolate">
                  {formatPKR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-display text-2xl text-chocolate">{formatPKR(cartTotal)}</p>
          <p className="mt-2 text-xs text-muted">POSTEX · ships within 2 days after payment</p>
        </aside>
      </div>
    </motion.div>
  );
}