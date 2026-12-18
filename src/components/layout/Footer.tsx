"use client";

import Link from "next/link";
import { BRAND } from "@/data/brand";
import { CATEGORIES } from "@/data/categories";
import { useStore } from "@/context/store";
import { cn } from "@/lib/utils";

const shopLinks = CATEGORIES.filter((c) => c.slug !== "sale").slice(0, 8);

export function Footer() {
  const { pushToast } = useStore();
  const phoneDigits = BRAND.contact.phone.replace(/\D/g, "");
  const waUrl = `https://wa.me/${phoneDigits}`;

  return (
    <footer className="mt-auto border-t border-chocolate/10 bg-chocolate text-ivory/90">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-ivory">The Leather Point</p>
          <p className="mt-2 text-sm text-ivory/60">{BRAND.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
            {BRAND.description}
          </p>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            {shopLinks.map((c) => (
              <li key={c.slug}>
                <Link href={c.href} className="text-ivory/75 transition-colors hover:text-gold">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/sale" className="text-gold transition-opacity hover:opacity-80">
                Sale
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory/75">
            <li>
              <a href={`tel:${phoneDigits}`} className="hover:text-gold">
                {BRAND.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.contact.email}`} className="hover:text-gold">
                {BRAND.contact.email}
              </a>
            </li>
            <li className="max-w-xs leading-relaxed">
              {BRAND.contact.address.street}, {BRAND.contact.address.city},{" "}
              {BRAND.contact.address.country}
            </li>
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/40 px-3 py-1.5 text-xs uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-espresso"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold">Newsletter</p>
          <p className="mt-4 text-sm text-ivory/70">
            New arrivals and private offers — no spam.
          </p>
          <form
            className="mt-4 flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              pushToast("Thank you — you are on our list.", "success");
              (e.target as HTMLFormElement).reset();
            }}
          >
            <input
              type="email"
              required
              placeholder="Email address"
              className="border border-ivory/20 bg-espresso/40 px-3 py-2.5 text-sm text-ivory outline-none placeholder:text-ivory/40 focus:border-gold"
            />
            <button
              type="submit"
              className={cn(
                "bg-gold py-2.5 text-[0.65rem] uppercase tracking-[0.18em] text-espresso transition-colors hover:bg-gold-soft",
              )}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="gold-line opacity-40" />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-ivory/50 md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} {BRAND.legalName}. All rights reserved.</p>
        <p>Est. {BRAND.foundedYear} · Gujranwala, Pakistan</p>
      </div>
    </footer>
  );
}