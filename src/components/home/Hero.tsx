"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { getProductBySlug } from "@/lib/products";
import { Button } from "@/components/ui/Button";
import { ProductTilt } from "@/components/product/ProductTilt";

const heroProduct = getProductBySlug("casual-shoes-2681-d");

export function Hero() {
  const image =
    heroProduct?.images[0] ??
    "https://theleatherpoint.pk/2024/2653-large_default/casual-shoes-2681-d.jpg";

  return (
    <section className="relative -mt-20 min-h-[100dvh] overflow-hidden leather-grain text-ivory md:-mt-24">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/4 size-[28rem] rounded-full bg-gold/20 blur-3xl animate-float-glow"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-1/4 size-[22rem] rounded-full bg-caramel/25 blur-3xl animate-float-glow"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-7xl flex-col px-4 pb-16 pt-28 md:px-8 md:pt-32 lg:flex-row lg:items-center lg:gap-12">
        <div className="flex-1 lg:max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-[0.65rem] uppercase tracking-[0.42em] text-gold/80"
          >
            Est. 2000 · Gujranwala
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08 }}
            className="mt-5 font-display text-[clamp(3.2rem,8vw,6.5rem)] leading-[0.92] text-ivory"
          >
            The Leather
            <span className="block italic text-gold-soft">Point</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="mt-6 font-display text-[clamp(1.35rem,2.8vw,2rem)] leading-snug text-ivory/90"
          >
            Crafted to define your style.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70 md:text-base"
          >
            Hand-finished leather footwear, wallets, and accessories — premium hides,
            meticulous detailing, and lasting comfort since 2000.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button href="/shop/shoes" magnetic className="bg-gold text-espresso">
              Explore Collection
            </Button>
            <Button
              href="#craft"
              variant="secondary"
              className="border-ivory/30 text-ivory hover:border-gold hover:text-gold"
            >
              Discover Our Craft
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.25 }}
          className="relative mt-12 flex flex-1 items-center justify-center lg:mt-0"
        >
          <ProductTilt className="w-full max-w-lg" maxTilt={10}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-square"
            >
              <Image
                src={image}
                alt={heroProduct?.name ?? "Featured leather shoe"}
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.45)]"
              />
            </motion.div>
          </ProductTilt>
        </motion.div>
      </div>

      <a
        href="#collections"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-ivory/50 transition-colors hover:text-gold"
        aria-label="Scroll to collections"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.28em]">Scroll</span>
        <ChevronDown className="size-5 animate-scroll-pulse" />
      </a>
    </section>
  );
}