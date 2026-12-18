"use client";

import { motion } from "framer-motion";
import { useStore } from "@/context/store";
import { Button } from "@/components/ui/Button";

export function Newsletter() {
  const { pushToast } = useStore();

  return (
    <section className="border-t border-chocolate/10 py-20 md:py-24">
      <motion.div className="mx-auto max-w-xl px-4 text-center md:px-8">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-caramel">Private list</p>
        <h2 className="mt-3 font-display text-3xl text-chocolate md:text-4xl">Stay in touch</h2>
        <p className="mt-4 text-sm text-muted">
          Early access to new drops and sale previews — curated, never cluttered.
        </p>
        <form
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            pushToast("You are subscribed. Welcome.", "success");
            (e.target as HTMLFormElement).reset();
          }}
        >
          <input
            type="email"
            required
            placeholder="Your email"
            className="min-w-0 flex-1 border border-chocolate/15 bg-ivory px-4 py-3 text-sm outline-none focus:border-caramel"
          />
          <Button type="submit" magnetic className="shrink-0">
            Join
          </Button>
        </form>
      </motion.div>
    </section>
  );
}