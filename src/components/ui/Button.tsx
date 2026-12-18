"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-espresso border border-gold/80 hover:bg-gold-soft hover:border-gold-soft",
  secondary:
    "bg-transparent text-chocolate border border-chocolate/25 hover:border-caramel hover:text-cocoa",
  ghost:
    "bg-transparent text-chocolate border border-transparent hover:bg-chocolate/5 hover:border-chocolate/10",
};

type BaseProps = {
  variant?: Variant;
  magnetic?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function MagneticWrap({
  magnetic,
  className,
  children,
}: {
  magnetic: boolean;
  className?: string;
  children: ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22 });
  const springY = useSpring(y, { stiffness: 280, damping: 22 });

  if (!magnetic) {
    return <span className={cn("inline-flex", className)}>{children}</span>;
  }

  return (
    <motion.span
      className={cn("inline-flex", className)}
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        x.set(dx * 0.18);
        y.set(dy * 0.18);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      magnetic = false,
      className,
      children,
      ...props
    },
    ref,
  ) {
    const base =
      "inline-flex items-center justify-center gap-2 px-6 py-3 text-[0.8125rem] uppercase tracking-[0.18em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-45";

    const classes = cn(base, variants[variant], className);

    const content = (
      <MagneticWrap magnetic={magnetic}>
        {children}
      </MagneticWrap>
    );

    if ("href" in props && props.href) {
      const { href, ...linkProps } = props;
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...linkProps}
        >
          {content}
        </Link>
      );
    }

    const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={buttonProps.type ?? "button"}
        className={classes}
        {...buttonProps}
      >
        {content}
      </button>
    );
  },
);