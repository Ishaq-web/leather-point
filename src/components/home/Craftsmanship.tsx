import Image from "next/image";
import { BRAND } from "@/data/brand";
import { COLLECTION_IMAGES } from "@/data/categories";

export function Craftsmanship() {
  return (
    <section id="craft" className="bg-chocolate py-20 text-ivory md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={COLLECTION_IMAGES.wallets}
            alt="Leather craftsmanship at The Leather Point"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-espresso/25" />
        </div>
        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">Our story</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            Craftsmanship since {BRAND.foundedYear}
          </h2>
          <p className="mt-6 leading-relaxed text-ivory/75">
            Founded in Gujranwala by {BRAND.founder}, The Leather Point has spent
            over two decades perfecting leather footwear, wallets, bags, belts, and
            jackets for discerning customers across Pakistan and beyond.
          </p>
          <p className="mt-4 leading-relaxed text-ivory/75">
            Each piece is cut from premium hides, finished by hand, and built for
            years of wear — a philosophy we call{" "}
            <span className="text-gold italic">{BRAND.tagline}</span>
          </p>
          <ul className="mt-8 space-y-3 text-sm text-ivory/70">
            <li className="flex gap-3 border-l border-gold/50 pl-4">
              In-house manufacturing & quality control
            </li>
            <li className="flex gap-3 border-l border-gold/50 pl-4">
              Wholesale & retail — one consistent standard
            </li>
            <li className="flex gap-3 border-l border-gold/50 pl-4">
              Gujranwala Cantt — {BRAND.contact.address.city}, Pakistan
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}