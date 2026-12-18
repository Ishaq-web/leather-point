import { products, type Gender, type Product, type ProductCategory } from "@/data/products";

export type ProductFilters = {
  category?: ProductCategory | ProductCategory[];
  gender?: Gender;
  featured?: boolean;
  bestseller?: boolean;
  flashSale?: boolean;
  minPrice?: number;
  maxPrice?: number;
  tags?: string[];
};

export type ProductSort =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "discount"
  | "name";

function normalizeCategories(
  category?: ProductCategory | ProductCategory[],
): ProductCategory[] | undefined {
  if (!category) return undefined;
  return Array.isArray(category) ? category : [category];
}

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function filterProducts(
  filters: ProductFilters = {},
  sort: ProductSort = "featured",
): Product[] {
  const categories = normalizeCategories(filters.category);
  let result = products.filter((product) => {
    if (categories && !categories.includes(product.category)) return false;
    if (filters.gender && product.gender !== filters.gender) return false;
    if (filters.featured && !product.featured) return false;
    if (filters.bestseller && !product.bestseller) return false;
    if (filters.flashSale && !product.flashSale) return false;
    if (filters.minPrice !== undefined && product.price < filters.minPrice)
      return false;
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice)
      return false;
    if (
      filters.tags?.length &&
      !filters.tags.every((tag) => product.tags.includes(tag))
    )
      return false;
    return true;
  });

  result = [...result].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "discount":
        return b.discountPercent - a.discountPercent;
      case "name":
        return a.name.localeCompare(b.name);
      case "featured":
      default:
        return (
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)) ||
          b.discountPercent - a.discountPercent
        );
    }
  });

  return result;
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.sku,
      product.slug,
      product.description,
      product.category,
      ...product.tags,
      ...product.colors,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getFeatured(limit?: number): Product[] {
  const list = filterProducts({ featured: true }, "featured");
  return limit ? list.slice(0, limit) : list;
}

export function getBestsellers(limit?: number): Product[] {
  const list = filterProducts({ bestseller: true }, "featured");
  return limit ? list.slice(0, limit) : list;
}

export function getFlashSale(limit?: number): Product[] {
  const list = filterProducts({ flashSale: true }, "discount");
  return limit ? list.slice(0, limit) : list;
}

const RELATED_CATEGORY_GROUPS: ProductCategory[][] = [
  ["casual-shoes", "dress-shoes", "slippers", "sandals", "chappals"],
  ["wallets", "long-wallets", "card-holders", "ladies-wallets"],
  ["bags", "ladies-bags", "laptop-bags"],
  ["belts"],
  ["jackets"],
];

function relatedCategories(category: ProductCategory): ProductCategory[] {
  const group = RELATED_CATEGORY_GROUPS.find((g) => g.includes(category));
  return group ?? [category];
}

export function getRelated(product: Product, limit = 4): Product[] {
  const categories = relatedCategories(product.category);
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (categories.includes(p.category) || p.gender === product.gender),
    )
    .sort(
      (a, b) =>
        Number(categories.includes(b.category)) -
          Number(categories.includes(a.category)) ||
        Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)) ||
        b.discountPercent - a.discountPercent,
    )
    .slice(0, limit);
}