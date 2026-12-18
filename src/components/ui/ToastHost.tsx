"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useStore } from "@/context/store";
import { cn } from "@/lib/utils";

const toneIcon = {
  default: Info,
  success: CheckCircle2,
  error: XCircle,
} as const;

export function ToastHost() {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      className="pointer-events-none fixed bottom-6 right-6 z-[100] flex w-[min(100vw-2rem,22rem)] flex-col gap-2"
      aria-live="polite"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon = toneIcon[toast.tone ?? "default"];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 380, damping: 28 }}
              className={cn(
                "pointer-events-auto editorial-shadow flex items-start gap-3 border border-chocolate/10 bg-ivory/95 px-4 py-3 backdrop-blur-md",
                toast.tone === "success" && "border-gold/30",
                toast.tone === "error" && "border-red-400/30",
              )}
            >
              <Icon
                className={cn(
                  "mt-0.5 size-4 shrink-0 text-caramel",
                  toast.tone === "success" && "text-gold",
                  toast.tone === "error" && "text-red-700",
                )}
                aria-hidden
              />
              <p className="flex-1 text-sm leading-snug text-chocolate">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="shrink-0 text-muted transition-colors hover:text-chocolate"
                aria-label="Dismiss"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}