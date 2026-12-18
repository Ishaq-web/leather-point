import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Flash Sale",
  description: "Limited-time offers on selected leather styles from The Leather Point.",
};

export default function SalePage() {
  return (
    <ShopCatalog
      title="Flash Sale"
      subtitle="Exceptional leather at reduced prices — while selected styles last."
      filters={{ flashSale: true }}
      categoryChips={[
        { label: "All shop", href: "/shop" },
        { label: "Sale", href: "/sale", active: true },
      ]}
    />
  );
}