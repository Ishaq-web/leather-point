import type { Metadata } from "next";
import { resolveShopSlug } from "@/data/categories";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { filterProducts } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { title } = resolveShopSlug(slug);
  return {
    title,
    description: `Shop ${title} at The Leather Point.`,
  };
}

export default async function ShopCategoryPage({ params }: Props) {
  const { slug } = await params;
  const resolved = resolveShopSlug(slug);
  const filters = {
    category: resolved.category,
    gender: resolved.gender,
    flashSale: resolved.flashSale,
  };

  const hasProducts = filterProducts(filters).length > 0;
  const title =
    resolved.title === "Collection" && !hasProducts
      ? "All Collections"
      : resolved.title;

  const displayFilters =
    resolved.title === "Collection" && !hasProducts ? {} : filters;

  return (
    <ShopCatalog
      title={title}
      filters={displayFilters}
      categoryChips={[
        { label: "All", href: "/shop" },
        { label: title, href: `/shop/${slug}`, active: true },
        { label: "Sale", href: "/sale" },
      ]}
    />
  );
}