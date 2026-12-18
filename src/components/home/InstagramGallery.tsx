"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { getAllProducts } from "@/lib/products";

export function InstagramGallery() {
  const images = getAllProducts()
    .flatMap((p) => p.images[0])
    .filter(Boolean)
    .slice(0, 12);

  return (
    <section className="bg-espresso py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div className="mb-10 text-center">
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-gold">Inspiration</p>
          <h2 className="mt-3 font-display text-4xl text-ivory md:text-5xl">
            From our catalog
          </h2>
          <p className="mt-3 text-sm text-ivory/55">
            Real product photography — style ideas from The Leather Point collection.
          </p>
        </motion.div>

        <motion.div layoutId="inspo-mosaic" className="columns-2 gap-3 md:columns-3 lg:columns-4">
          {images.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative mb-3 break-inside-avoid overflow-hidden bg-chocolate"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}