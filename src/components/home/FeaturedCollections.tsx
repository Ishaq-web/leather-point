"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { COLLECTION_IMAGES } from "@/data/categories";

const COLLECTIONS = [
  { key: "shoes", title: "Leather Shoes", href: "/shop/shoes", image: COLLECTION_IMAGES.shoes },
  { key: "sandals", title: "Sandals", href: "/shop/sandals", image: COLLECTION_IMAGES.sandals },
  { key: "wallets", title: "Wallets", href: "/shop/wallets", image: COLLECTION_IMAGES.wallets },
  { key: "ladiesBags", title: "Ladies Bags", href: "/shop/ladies-bags", image: COLLECTION_IMAGES.ladiesBags },
] as const;

export function FeaturedCollections() {
  return (
    <section id="collections" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 max-w-xl">
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-caramel">Collections</p>
          <h2 className="mt-3 font-display text-4xl text-chocolate md:text-5xl">
            Curated for every journey
          </h2>
        </div>

        <motion.div
          className="grid gap-4 md:grid-cols-12 md:gap-5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {COLLECTIONS.map((col, i) => (
            <motion.div
              key={col.key}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0 },
              }}
              className={
                i === 0
                  ? "md:col-span-7"
                  : i === 1
                    ? "md:col-span-5"
                    : i === 2
                      ? "md:col-span-5"
                      : "md:col-span-7"
              }
            >
              <Link
                href={col.href}
                className="group relative block aspect-[4/5] overflow-hidden bg-sand md:aspect-[16/11]"
              >
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <motion.div
                  layoutId={`col-${col.key}`}
                  className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <h3 className="font-display text-2xl text-ivory md:text-3xl">{col.title}</h3>
                  <span className="mt-2 inline-block text-[0.65rem] uppercase tracking-[0.22em] text-gold opacity-0 transition-opacity group-hover:opacity-100">
                    View collection
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}