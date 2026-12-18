import type { ProductCategory } from "./products";

export interface CategoryLink {
  slug: string;
  name: string;
  href: string;
  category?: ProductCategory | ProductCategory[];
  gender?: "men" | "women";
  flashSale?: boolean;
  children?: CategoryLink[];
}

export interface NavCategory {
  slug: string;
  name: string;
  href: string;
  category?: ProductCategory | ProductCategory[];
  gender?: "men" | "women";
  flashSale?: boolean;
  children?: CategoryLink[];
}

export const CATEGORIES: NavCategory[] = [
  {
    slug: "men",
    name: "Men",
    href: "/shop/men",
    gender: "men",
    children: [
      { slug: "mens-shoes", name: "Shoes", href: "/shop/men/shoes", category: ["casual-shoes", "dress-shoes"], gender: "men" },
      { slug: "mens-sandals", name: "Sandals", href: "/shop/sandals", category: "sandals", gender: "men" },
      { slug: "mens-slippers", name: "Slippers", href: "/shop/slippers", category: "slippers", gender: "men" },
      { slug: "mens-wallets", name: "Wallets", href: "/shop/wallets", category: ["wallets", "long-wallets", "card-holders"], gender: "men" },
      { slug: "mens-belts", name: "Belts", href: "/shop/belts", category: "belts", gender: "men" },
      { slug: "mens-jackets", name: "Jackets", href: "/shop/jackets", category: "jackets", gender: "men" },
    ],
  },
  {
    slug: "women",
    name: "Women",
    href: "/shop/women",
    gender: "women",
    children: [
      { slug: "ladies-wallets", name: "Ladies Wallets", href: "/shop/ladies-wallets", category: "ladies-wallets", gender: "women" },
      { slug: "ladies-bags", name: "Ladies Bags", href: "/shop/ladies-bags", category: "ladies-bags", gender: "women" },
    ],
  },
  {
    slug: "shoes",
    name: "Shoes",
    href: "/shop/shoes",
    category: ["casual-shoes", "dress-shoes"],
    children: [
      { slug: "casual-shoes", name: "Casual Shoes", href: "/shop/casual-shoes", category: "casual-shoes" },
      { slug: "dress-shoes", name: "Dress Shoes", href: "/shop/dress-shoes", category: "dress-shoes" },
      { slug: "laces-shoes", name: "Laces & Formal", href: "/shop/shoes", category: ["casual-shoes", "dress-shoes"] },
    ],
  },
  {
    slug: "sandals",
    name: "Sandals",
    href: "/shop/sandals",
    category: "sandals",
  },
  {
    slug: "slippers",
    name: "Slippers",
    href: "/shop/slippers",
    category: "slippers",
    children: [
      { slug: "slippers", name: "Slippers", href: "/shop/slippers", category: "slippers" },
      { slug: "chappals", name: "Chappals", href: "/shop/chappals", category: "chappals" },
    ],
  },
  {
    slug: "wallets",
    name: "Wallets",
    href: "/shop/wallets",
    category: ["wallets", "long-wallets", "card-holders"],
    children: [
      { slug: "mens-wallets", name: "Men's Wallets", href: "/shop/wallets", category: "wallets" },
      { slug: "long-wallets", name: "Long Wallets", href: "/shop/long-wallets", category: "long-wallets" },
      { slug: "card-holders", name: "Card Holders", href: "/shop/card-holders", category: "card-holders" },
      { slug: "ladies-wallets", name: "Ladies Wallets", href: "/shop/ladies-wallets", category: "ladies-wallets" },
    ],
  },
  {
    slug: "bags",
    name: "Bags",
    href: "/shop/bags",
    category: ["bags", "ladies-bags", "laptop-bags"],
    children: [
      { slug: "ladies-bags", name: "Ladies Bags", href: "/shop/ladies-bags", category: "ladies-bags" },
      { slug: "laptop-bags", name: "Laptop Bags", href: "/shop/laptop-bags", category: "laptop-bags" },
      { slug: "file-bags", name: "File Bags", href: "/shop/bags", category: "bags" },
    ],
  },
  {
    slug: "belts",
    name: "Belts",
    href: "/shop/belts",
    category: "belts",
  },
  {
    slug: "jackets",
    name: "Jackets",
    href: "/shop/jackets",
    category: "jackets",
  },
  {
    slug: "sale",
    name: "Sale",
    href: "/sale",
    flashSale: true,
  },
];

export const COLLECTION_IMAGES = {
  shoes: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/dressshoes.jpg",
  sandals: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/sandal.jpg",
  slippers: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/slipper.jpg",
  chappals: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/peshawarichapal.jpg",
  wallets: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/leather%20wallet.jpg",
  longWallets: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/long%20wallet.jpg",
  cardHolders: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/cardholder.jpg",
  ladiesWallets: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/ladeiswallets.jpg",
  laptopBags: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/laptop%20bags.jpg",
  ladiesBags: "https://theleatherpoint.pk/2024/modules/ets_megamenu/views/img/upload/ladies%20bag.jpg",
} as const;

export function resolveShopSlug(slug: string): {
  title: string;
  category?: ProductCategory | ProductCategory[];
  gender?: "men" | "women";
  flashSale?: boolean;
} {
  const map: Record<string, ReturnType<typeof resolveShopSlug>> = {
    men: { title: "Men", gender: "men" },
    women: { title: "Women", gender: "women" },
    shoes: { title: "Leather Shoes", category: ["casual-shoes", "dress-shoes"] },
    "casual-shoes": { title: "Casual Shoes", category: "casual-shoes" },
    "dress-shoes": { title: "Dress Shoes", category: "dress-shoes" },
    sandals: { title: "Sandals", category: "sandals" },
    slippers: { title: "Leather Slippers", category: "slippers" },
    chappals: { title: "Chappals", category: "chappals" },
    wallets: { title: "Wallets", category: ["wallets", "long-wallets", "card-holders"] },
    "long-wallets": { title: "Long Wallets", category: "long-wallets" },
    "card-holders": { title: "Card Holders", category: "card-holders" },
    "ladies-wallets": { title: "Ladies Wallets", category: "ladies-wallets", gender: "women" },
    bags: { title: "Leather Bags", category: ["bags", "ladies-bags", "laptop-bags"] },
    "ladies-bags": { title: "Ladies Bags", category: "ladies-bags", gender: "women" },
    "laptop-bags": { title: "Laptop Bags", category: "laptop-bags" },
    belts: { title: "Belts", category: "belts" },
    jackets: { title: "Jackets", category: "jackets" },
    sale: { title: "Flash Sale", flashSale: true },
  };

  return map[slug] ?? { title: "Collection" };
}
