"use client";

import { type ReactNode } from "react";
import { StoreProvider } from "@/context/store";
import { ToastHost } from "@/components/ui/ToastHost";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      {children}
      <ToastHost />
    </StoreProvider>
  );
}