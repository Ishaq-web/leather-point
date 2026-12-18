import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse the full The Leather Point collection — shoes, wallets, bags, belts, and more.",
};

export default function ShopPage() {
  return (
    <ShopCatalog
      title="All Collections"
      subtitle="Handcrafted leather for men and women — explore every category."
      filters={{}}
      categoryChips={[
        { label: "All", href: "/shop", active: true },
        { label: "Men", href: "/shop/men" },
        { label: "Women", href: "/shop/women" },
        { label: "Shoes", href: "/shop/shoes" },
        { label: "Wallets", href: "/shop/wallets" },
        { label: "Sale", href: "/sale" },
      ]}
    />
  );
}