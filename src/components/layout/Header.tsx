"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, COLLECTION_IMAGES } from "@/data/categories";
import { useStore } from "@/context/store";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  ...CATEGORIES.map((c) => ({ href: c.href, label: c.name })),
];

const MEGA_IMAGES: Record<string, string> = {
  men: COLLECTION_IMAGES.shoes,
  women: COLLECTION_IMAGES.ladiesBags,
  shoes: COLLECTION_IMAGES.shoes,
  sandals: COLLECTION_IMAGES.sandals,
  slippers: COLLECTION_IMAGES.slippers,
  wallets: COLLECTION_IMAGES.wallets,
  bags: COLLECTION_IMAGES.ladiesBags,
};

export function Header() {
  const { cartCount } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const onHomeHero = pathname === "/" && !scrolled;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mega, setMega] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega = (slug: string | null) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setMega(slug);
  };

  const scheduleCloseMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(null), 160);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setSearchQuery("");
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const activeCategory = CATEGORIES.find((c) => c.slug === mega);
  const megaImage = mega ? MEGA_IMAGES[mega] : undefined;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || !onHomeHero
            ? "border-b border-chocolate/10 bg-ivory/90 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <motion.div
          layoutId="site-header"
          className="mx-auto box-border w-full max-w-7xl px-4 sm:px-6 md:px-8"
        >
          <div className="relative flex h-[4.25rem] items-center gap-2 md:h-[5rem] md:gap-4">
            <button
              type="button"
              className={cn(
                "flex size-9 shrink-0 items-center justify-center md:hidden",
                onHomeHero ? "text-ivory" : "text-chocolate",
              )}
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>

            <Link href="/" className="hidden min-w-0 shrink-0 md:block">
              <span
                className={cn(
                  "font-display block text-xl tracking-wide md:text-2xl",
                  onHomeHero ? "text-ivory" : "text-chocolate",
                )}
              >
                The Leather Point
              </span>
              <span
                className={cn(
                  "mt-0.5 block text-[0.6rem] uppercase tracking-[0.35em] md:text-[0.65rem]",
                  onHomeHero ? "text-gold/70" : "text-muted",
                )}
              >
                back to nature....
              </span>
            </Link>

            <Link
              href="/"
              className="absolute left-1/2 max-w-[55%] -translate-x-1/2 truncate text-center md:hidden"
            >
              <span
                className={cn(
                  "font-display text-lg tracking-wide",
                  onHomeHero ? "text-ivory" : "text-chocolate",
                )}
              >
                The Leather Point
              </span>
            </Link>

            <nav
              className="mx-auto hidden min-w-0 flex-1 items-center justify-center overflow-x-auto no-scrollbar lg:flex"
              onMouseLeave={scheduleCloseMega}
            >
              {NAV_LINKS.map((link) => {
                const cat = CATEGORIES.find(
                  (c) => c.href === link.href || c.name === link.label,
                );
                const hasChildren = Boolean(cat?.children?.length);
                const isOpen = mega === cat?.slug;
                const isActive =
                  link.href !== "/" &&
                  (pathname === link.href || pathname.startsWith(`${link.href}/`));
                const xlOnly =
                  link.label === "Sandals" ||
                  link.label === "Slippers" ||
                  link.label === "Belts" ||
                  link.label === "Jackets";

                return (
                  <div
                    key={link.href}
                    className={cn("relative shrink-0", xlOnly && "hidden xl:block")}
                    onMouseEnter={() =>
                      openMega(hasChildren ? cat!.slug : null)
                    }
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "group relative flex items-center gap-0.5 px-2 py-2 text-[0.62rem] uppercase tracking-[0.14em] transition-colors xl:px-2.5 xl:text-[0.65rem]",
                        onHomeHero
                          ? "text-ivory/85 hover:text-gold"
                          : "text-chocolate/85 hover:text-caramel",
                        link.label === "Sale" &&
                          (onHomeHero ? "text-gold" : "text-caramel"),
                        (isOpen || isActive) &&
                          (onHomeHero ? "text-gold" : "text-caramel"),
                      )}
                      aria-expanded={hasChildren ? isOpen : undefined}
                      aria-haspopup={hasChildren ? "menu" : undefined}
                    >
                      {link.label}
                      {hasChildren && (
                        <ChevronDown
                          className={cn(
                            "size-3 opacity-70 transition-transform duration-300",
                            isOpen && "rotate-180",
                          )}
                        />
                      )}
                      <span
                        className={cn(
                          "absolute inset-x-2 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300",
                          (isOpen || isActive) && "scale-x-100",
                          "group-hover:scale-x-100",
                        )}
                      />
                    </Link>
                  </div>
                );
              })}
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-0.5 pr-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className={cn(
                  "flex size-9 items-center justify-center transition-colors hover:text-caramel",
                  onHomeHero ? "text-ivory" : "text-chocolate",
                )}
                aria-label="Search"
              >
                <Search className="size-4 sm:size-5" />
              </button>
              <Link
                href="/account"
                className={cn(
                  "hidden size-9 items-center justify-center transition-colors hover:text-caramel lg:flex",
                  onHomeHero ? "text-ivory" : "text-chocolate",
                )}
                aria-label="Account"
              >
                <User className="size-5" />
              </Link>
              <Link
                href="/wishlist"
                className={cn(
                  "flex size-9 items-center justify-center transition-colors hover:text-caramel",
                  onHomeHero ? "text-ivory" : "text-chocolate",
                )}
                aria-label="Wishlist"
              >
                <Heart className="size-4 sm:size-5" />
              </Link>
              <Link
                href="/cart"
                className={cn(
                  "relative flex size-9 items-center justify-center transition-colors hover:text-caramel",
                  onHomeHero ? "text-ivory" : "text-chocolate",
                )}
                aria-label="Cart"
              >
                <ShoppingBag className="size-4 sm:size-5" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.55rem] font-medium leading-none text-espresso"
                    >
                      {cartCount > 99 ? "99+" : cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {mega && activeCategory?.children?.length ? (
            <motion.div
              key={mega}
              role="menu"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden lg:block"
              onMouseEnter={() => openMega(mega)}
              onMouseLeave={scheduleCloseMega}
            >
              <div className="border-b border-chocolate/10 bg-ivory/98 shadow-[0_24px_48px_rgba(26,16,12,0.12)] backdrop-blur-xl">
                <div className="gold-line" />
                <div className="mx-auto flex max-w-7xl gap-10 px-8 py-7">
                  <div className="min-w-0 flex-1">
                    <p className="mb-4 text-[0.6rem] uppercase tracking-[0.28em] text-muted">
                      {activeCategory.name} Collection
                    </p>
                    <ul
                      className={cn(
                        "grid gap-x-10 gap-y-1",
                        activeCategory.children.length > 4
                          ? "sm:grid-cols-2"
                          : "max-w-md",
                      )}
                    >
                      {activeCategory.children.map((child) => (
                        <li key={child.slug}>
                          <Link
                            href={child.href}
                            role="menuitem"
                            onClick={() => setMega(null)}
                            className="group flex items-center justify-between gap-4 border-b border-transparent py-2.5 transition-colors hover:border-gold/30"
                          >
                            <span className="font-display text-lg text-chocolate transition-colors group-hover:text-caramel">
                              {child.name}
                            </span>
                            <span className="text-[0.6rem] uppercase tracking-[0.18em] text-muted opacity-0 transition-opacity group-hover:opacity-100">
                              View
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={activeCategory.href}
                      onClick={() => setMega(null)}
                      className="mt-5 inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.2em] text-caramel transition-colors hover:text-chocolate"
                    >
                      Shop all {activeCategory.name}
                      <span aria-hidden>→</span>
                    </Link>
                  </div>

                  {megaImage && (
                    <Link
                      href={activeCategory.href}
                      onClick={() => setMega(null)}
                      className="relative hidden w-[17rem] shrink-0 overflow-hidden bg-sand/40 xl:block"
                    >
                      <Image
                        src={megaImage}
                        alt=""
                        fill
                        sizes="272px"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/75 to-transparent p-4 pt-12">
                        <span className="font-display text-xl text-ivory">
                          {activeCategory.name}
                        </span>
                        <span className="mt-0.5 block text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                          Explore
                        </span>
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-espresso/60 backdrop-blur-sm md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-[70] flex w-[min(88vw,20rem)] flex-col bg-ivory editorial-shadow md:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex items-center justify-between border-b border-chocolate/10 p-4">
                <span className="font-display text-lg">Menu</span>
                <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close">
                  <X className="size-6" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-chocolate/8 py-3 text-sm uppercase tracking-[0.14em]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="border-t border-chocolate/10 p-4">
                <Image
                  src="https://theleatherpoint.pk/2024/img/logo-1777374423.jpg"
                  alt="The Leather Point"
                  width={120}
                  height={48}
                  className="h-10 w-auto object-contain opacity-80"
                />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-espresso/92 text-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute right-6 top-6 text-ivory/80 hover:text-gold"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
            >
              <X className="size-8" />
            </button>
            <form
              onSubmit={submitSearch}
              className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6"
            >
              <p className="mb-4 text-[0.65rem] uppercase tracking-[0.3em] text-gold">
                Search the collection
              </p>
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Shoes, wallets, belts..."
                className="border-b border-ivory/30 bg-transparent py-4 font-display text-3xl text-ivory outline-none placeholder:text-ivory/35 focus:border-gold"
              />
              <button
                type="submit"
                className="mt-8 self-start border border-gold px-8 py-3 text-[0.65rem] uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-espresso"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}