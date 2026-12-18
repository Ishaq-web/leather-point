export type ProductCategory =
  | "shoes"
  | "casual-shoes"
  | "dress-shoes"
  | "slippers"
  | "sandals"
  | "chappals"
  | "wallets"
  | "card-holders"
  | "long-wallets"
  | "ladies-wallets"
  | "bags"
  | "ladies-bags"
  | "laptop-bags"
  | "belts"
  | "jackets";

export type Gender = "men" | "women" | "unisex";

export interface Product {
  id: string;
  slug: string;
  name: string;
  sku: string;
  category: ProductCategory;
  gender: Gender;
  description: string;
  price: number;
  compareAt: number;
  discountPercent: number;
  images: string[];
  colors: string[];
  sizes: string[];
  tags: string[];
  featured?: boolean;
  bestseller?: boolean;
  flashSale?: boolean;
}

/** Build a canonical catalog image URL from theleatherpoint.pk CDN. */
export function catalogImage(imageId: number, imageSlug: string): string {
  return `https://theleatherpoint.pk/2024/${imageId}-large_default/${imageSlug}.jpg`;
}

export const FOOTWEAR_SIZES = ["6", "7", "8", "9", "10", "11", "12"] as const;

export const JACKET_SIZES = ["S", "M", "L", "XL"] as const;

export const products: Product[] = [
  {
    id: "casual-shoes-2681-d",
    slug: "casual-shoes-2681-d",
    name: "Casual Shoes 2681-D",
    sku: "2681-D",
    category: "casual-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 3597,
    compareAt: 5995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2653-large_default/casual-shoes-2681-d.jpg",
      "https://theleatherpoint.pk/2024/2654-large_default/casual-shoes-2681-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "casual-shoes"
    ],
    featured: true
  },
  {
    id: "casual-shoes-2679-d",
    slug: "casual-shoes-2679-d",
    name: "Casual Shoes 2679-D",
    sku: "2679-D",
    category: "casual-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 3597,
    compareAt: 5995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2633-large_default/casual-shoes-2679-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "casual-shoes"
    ]
  },
  {
    id: "leather-dress-shoes-503-d",
    slug: "leather-dress-shoes-503-d",
    name: "Leather Dress Shoes 503-D",
    sku: "503-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 4197,
    compareAt: 6995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/482-large_default/leather-dress-shoes-503-d.jpg",
      "https://theleatherpoint.pk/2024/481-large_default/leather-dress-shoes-503-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "featured",
      "dress-shoes"
    ],
    featured: true,
    flashSale: true
  },
  {
    id: "leather-shoes-519-d",
    slug: "leather-shoes-519-d",
    name: "Leather Shoes 519-D",
    sku: "519-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2314-large_default/leather-shoes-519-d.jpg",
      "https://theleatherpoint.pk/2024/2312-large_default/leather-shoes-519-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "dress-shoes"
    ],
    featured: true
  },
  {
    id: "leather-shoes-640-d",
    slug: "leather-shoes-640-d",
    name: "Leather Shoes 640-D",
    sku: "640-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2295-large_default/leather-shoes-640-d.jpg",
      "https://theleatherpoint.pk/2024/2296-large_default/leather-shoes-640-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "dress-shoes"
    ]
  },
  {
    id: "leather-shoes-411-d",
    slug: "leather-shoes-411-d",
    name: "Leather Shoes 411-D",
    sku: "411-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 9096.5,
    compareAt: 12995,
    discountPercent: 30,
    images: [
      "https://theleatherpoint.pk/2024/2373-large_default/leather-shoes-411-d.jpg",
      "https://theleatherpoint.pk/2024/2374-large_default/leather-shoes-411-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "dress-shoes"
    ],
    featured: true
  },
  {
    id: "leather-shoes-359-d",
    slug: "leather-shoes-359-d",
    name: "Leather Shoes 359-D",
    sku: "359-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2772-large_default/leather-shoes-359-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "dress-shoes"
    ]
  },
  {
    id: "leather-shoes-412-d",
    slug: "leather-shoes-412-d",
    name: "Leather Shoes 412-D",
    sku: "412-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 8397,
    compareAt: 13995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2795-large_default/leather-shoes-412-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "dress-shoes"
    ],
    featured: true
  },
  {
    id: "leather-shoes-414-d",
    slug: "leather-shoes-414-d",
    name: "Leather Shoes 414-D",
    sku: "414-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 6996.5,
    compareAt: 9995,
    discountPercent: 30,
    images: [
      "https://theleatherpoint.pk/2024/2440-large_default/leather-shoes-414-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "dress-shoes"
    ]
  },
  {
    id: "leather-shoes-513-d",
    slug: "leather-shoes-513-d",
    name: "Leather Shoes 513-D",
    sku: "513-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 5997,
    compareAt: 9995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/488-large_default/leather-shoes-513-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-shoes-1405-d",
    slug: "leather-shoes-1405-d",
    name: "Leather Shoes 1405-D",
    sku: "1405-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 7497.5,
    compareAt: 14995,
    discountPercent: 50,
    images: [
      "https://theleatherpoint.pk/2024/493-large_default/leather-shoes-1405-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-laces-shoes-355-d",
    slug: "leather-laces-shoes-355-d",
    name: "Leather Laces Shoes 355-D",
    sku: "355-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 7496.25,
    compareAt: 9995,
    discountPercent: 25,
    images: [
      "https://theleatherpoint.pk/2024/469-large_default/leather-laces-shoes-355-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-laces-shoes-394-e",
    slug: "leather-laces-shoes-394-e",
    name: "Leather Laces Shoes 394-E",
    sku: "394-E",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2548.3,
    compareAt: 7495,
    discountPercent: 66,
    images: [
      "https://theleatherpoint.pk/2024/562-large_default/leather-laces-shoes-394-e.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-laces-shoes-352-d",
    slug: "leather-laces-shoes-352-d",
    name: "Leather Laces Shoes 352-D",
    sku: "352-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 5997,
    compareAt: 9995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2208-large_default/leather-laces-shoes-352-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-laces-shoes-356-d",
    slug: "leather-laces-shoes-356-d",
    name: "Leather Laces Shoes 356-D",
    sku: "356-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 4197,
    compareAt: 6995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/634-large_default/leather-laces-shoes-356-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-gum-shoes-408-d",
    slug: "leather-gum-shoes-408-d",
    name: "Leather Gum Shoes 408-D",
    sku: "408-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 7797,
    compareAt: 12995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/579-large_default/leather-gum-shoes-408-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-shoes-412-h",
    slug: "leather-shoes-412-h",
    name: "Leather Shoes 412-H",
    sku: "412-H",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 3398.3,
    compareAt: 9995,
    discountPercent: 66,
    images: [
      "https://theleatherpoint.pk/2024/668-large_default/leather-shoes-412-h.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "moccasin-shoes-641-d",
    slug: "moccasin-shoes-641-d",
    name: "Moccasin Shoes 641-D",
    sku: "641-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 8246.25,
    compareAt: 10995,
    discountPercent: 25,
    images: [
      "https://theleatherpoint.pk/2024/696-large_default/moccasin-shoes-641-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "moccasin-shoes-642-d",
    slug: "moccasin-shoes-642-d",
    name: "Moccasin Shoes 642-D",
    sku: "642-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/708-large_default/moccasin-shoes-642-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "moccasin-shoes-2638-d",
    slug: "moccasin-shoes-2638-d",
    name: "Moccasin Shoes 2638-D",
    sku: "2638-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2038.3,
    compareAt: 5995,
    discountPercent: 66,
    images: [
      "https://theleatherpoint.pk/2024/722-large_default/moccasin-shoes-2638-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "moccasin-shoes-2508-d",
    slug: "moccasin-shoes-2508-d",
    name: "Moccasin Shoes 2508-D",
    sku: "2508-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 4497,
    compareAt: 7495,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2224-large_default/moccasin-shoes-2508-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "dress-shoes"
    ]
  },
  {
    id: "moccasin-shoes-643-d",
    slug: "moccasin-shoes-643-d",
    name: "Moccasin Shoes 643-D",
    sku: "643-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/973-large_default/moccasin-shoes-643-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "dress-shoes"
    ]
  },
  {
    id: "moccasin-shoes-2635-d",
    slug: "moccasin-shoes-2635-d",
    name: "Moccasin Shoes 2635-D",
    sku: "2635-D",
    category: "dress-shoes",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2038.3,
    compareAt: 5995,
    discountPercent: 66,
    images: [
      "https://theleatherpoint.pk/2024/733-large_default/moccasin-shoes-2635-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "dress-shoes"
    ],
    flashSale: true
  },
  {
    id: "leather-slipper-808-d",
    slug: "leather-slipper-808-d",
    name: "Leather Slipper 808-D",
    sku: "808-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    images: [
      "https://theleatherpoint.pk/2024/327-large_default/leather-slipper-808-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "slippers"
    ],
    flashSale: true
  },
  {
    id: "leather-slipper-802-d",
    slug: "leather-slipper-802-d",
    name: "Leather Slipper 802-D",
    sku: "802-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    images: [
      "https://theleatherpoint.pk/2024/318-large_default/leather-slipper-802-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "slippers"
    ],
    flashSale: true
  },
  {
    id: "leather-slipper-801-d",
    slug: "leather-slipper-801-d",
    name: "Leather Slipper 801-D",
    sku: "801-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    images: [
      "https://theleatherpoint.pk/2024/317-large_default/leather-slipper-801-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "slippers"
    ],
    flashSale: true
  },
  {
    id: "leather-slipper-807-d",
    slug: "leather-slipper-807-d",
    name: "Leather Slipper 807-D",
    sku: "807-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    images: [
      "https://theleatherpoint.pk/2024/542-large_default/leather-slipper-807-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "slippers"
    ],
    flashSale: true
  },
  {
    id: "slipper-2804-d",
    slug: "slipper-2804-d",
    name: "Slipper 2804-D",
    sku: "2804-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 1098.88,
    compareAt: 3295,
    discountPercent: 66.65,
    images: [
      "https://theleatherpoint.pk/2024/320-large_default/slipper-2804-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "slippers"
    ],
    flashSale: true
  },
  {
    id: "slipper-2802-d",
    slug: "slipper-2802-d",
    name: "Slipper 2802-D",
    sku: "2802-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 1098.88,
    compareAt: 3295,
    discountPercent: 66.65,
    images: [
      "https://theleatherpoint.pk/2024/321-large_default/slipper-2802-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "slippers"
    ],
    flashSale: true
  },
  {
    id: "leather-slipper-828-d",
    slug: "leather-slipper-828-d",
    name: "Leather Slipper 828-D",
    sku: "828-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2277,
    compareAt: 3795,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3232-large_default/leather-slipper-828-d.jpg",
      "https://theleatherpoint.pk/2024/3233-large_default/leather-slipper-828-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "slippers"
    ]
  },
  {
    id: "leather-slipper-830-d",
    slug: "leather-slipper-830-d",
    name: "Leather Slipper 830-D",
    sku: "830-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2817,
    compareAt: 4695,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3236-large_default/leather-slipper-830-d.jpg",
      "https://theleatherpoint.pk/2024/3237-large_default/leather-slipper-830-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "slippers"
    ]
  },
  {
    id: "leather-slipper-834-d",
    slug: "leather-slipper-834-d",
    name: "Leather Slipper 834-D",
    sku: "834-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2877,
    compareAt: 4795,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3241-large_default/leather-slipper-834-d.jpg",
      "https://theleatherpoint.pk/2024/3240-large_default/leather-slipper-834-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "slippers"
    ]
  },
  {
    id: "leather-slipper-837-d",
    slug: "leather-slipper-837-d",
    name: "Leather Slipper 837-D",
    sku: "837-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2817,
    compareAt: 4695,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3245-large_default/leather-slipper-837-d.jpg",
      "https://theleatherpoint.pk/2024/3244-large_default/leather-slipper-837-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "slippers"
    ]
  },
  {
    id: "leather-slipper-827-d",
    slug: "leather-slipper-827-d",
    name: "Leather Slipper 827-D",
    sku: "827-D",
    category: "slippers",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2697,
    compareAt: 4495,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3227-large_default/leather-slipper-827-d.jpg",
      "https://theleatherpoint.pk/2024/3228-large_default/leather-slipper-827-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "slippers"
    ]
  },
  {
    id: "sandal-2707-d",
    slug: "sandal-2707-d",
    name: "Sandal 2707-D",
    sku: "2707-D",
    category: "sandals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 1165.58,
    compareAt: 3495,
    discountPercent: 66.65,
    images: [
      "https://theleatherpoint.pk/2024/529-large_default/sandal-2707-d.jpg",
      "https://theleatherpoint.pk/2024/528-large_default/sandal-2707-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "sandals"
    ],
    flashSale: true
  },
  {
    id: "sandal-2705-d",
    slug: "sandal-2705-d",
    name: "Sandal 2705-D",
    sku: "2705-D",
    category: "sandals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 1165.58,
    compareAt: 3495,
    discountPercent: 66.65,
    images: [
      "https://theleatherpoint.pk/2024/528-large_default/sandal-2705-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "sandals"
    ],
    flashSale: true
  },
  {
    id: "leather-sandal-706-d",
    slug: "leather-sandal-706-d",
    name: "Leather Sandal 706-D",
    sku: "706-D",
    category: "sandals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2997,
    compareAt: 4995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/315-large_default/leather-sandal-706-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "sandals"
    ]
  },
  {
    id: "leather-sandal-724-d",
    slug: "leather-sandal-724-d",
    name: "Leather Sandal 724-D",
    sku: "724-D",
    category: "sandals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 2877,
    compareAt: 4795,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3223-large_default/leather-sandal-724-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "sandals"
    ]
  },
  {
    id: "leather-chappal-714-d",
    slug: "leather-chappal-714-d",
    name: "Leather Chappal 714-D",
    sku: "714-D",
    category: "chappals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 1999.33,
    compareAt: 5995,
    discountPercent: 66.65,
    images: [
      "https://theleatherpoint.pk/2024/439-large_default/leather-chappal-714-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "chappals"
    ],
    flashSale: true
  },
  {
    id: "leather-chappal-991-d",
    slug: "leather-chappal-991-d",
    name: "Leather Chappal 991-D",
    sku: "991-D",
    category: "chappals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 3897,
    compareAt: 6495,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/281-large_default/leather-chappal-991-d.jpg",
      "https://theleatherpoint.pk/2024/283-large_default/leather-chappal-991-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "chappals"
    ]
  },
  {
    id: "peshawari-chappal-2953-d",
    slug: "peshawari-chappal-2953-d",
    name: "Peshawari Chappal 2953-D",
    sku: "2953-D",
    category: "chappals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 1358.3,
    compareAt: 3995,
    discountPercent: 66,
    images: [
      "https://theleatherpoint.pk/2024/289-large_default/peshawari-chappal-2953-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "flash-sale",
      "hot-sale",
      "chappals"
    ],
    flashSale: true
  },
  {
    id: "peshawari-chappal-904-d",
    slug: "peshawari-chappal-904-d",
    name: "Peshawari Chappal 904-D",
    sku: "904-D",
    category: "chappals",
    gender: "men",
    description: "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3247-large_default/peshawari-chappal-904-d.jpg",
      "https://theleatherpoint.pk/2024/3248-large_default/peshawari-chappal-904-d.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "chappals"
    ]
  },
  {
    id: "leather-wallet-3509",
    slug: "leather-wallet-3509",
    name: "Leather Wallet 3509",
    sku: "3509",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/52-large_default/leather-wallet-3509.jpg",
      "https://theleatherpoint.pk/2024/53-large_default/leather-wallet-3509.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "bestseller",
      "wallets"
    ],
    bestseller: true
  },
  {
    id: "leather-wallet-3650",
    slug: "leather-wallet-3650",
    name: "Leather Wallet 3650",
    sku: "3650",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1589-large_default/leather-wallet-3650.jpg",
      "https://theleatherpoint.pk/2024/1595-large_default/leather-wallet-3650.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3528",
    slug: "leather-wallet-3528",
    name: "Leather Wallet 3528",
    sku: "3528",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1106-large_default/leather-wallet-3528.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "copy-of-leather-wallet-3601",
    slug: "copy-of-leather-wallet-3601",
    name: "Leather Wallet 3601",
    sku: "3601",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1560,
    compareAt: 2600,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1437-large_default/copy-of-leather-wallet-3601.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3698",
    slug: "leather-wallet-3698",
    name: "Leather Wallet 3698",
    sku: "3698",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3270-large_default/leather-wallet-3698.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3508",
    slug: "leather-wallet-3508",
    name: "Leather Wallet 3508",
    sku: "3508",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1200-large_default/leather-wallet-3508.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3533",
    slug: "leather-wallet-3533",
    name: "Leather Wallet 3533",
    sku: "3533",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 2100,
    compareAt: 3500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/112-large_default/leather-wallet-3533.jpg",
      "https://theleatherpoint.pk/2024/113-large_default/leather-wallet-3533.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3701",
    slug: "leather-wallet-3701",
    name: "Leather Wallet 3701",
    sku: "3701",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3278-large_default/leather-wallet-3701.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3538",
    slug: "leather-wallet-3538",
    name: "Leather Wallet 3538",
    sku: "3538",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1463-large_default/leather-wallet-3538.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3570",
    slug: "leather-wallet-3570",
    name: "Leather Wallet 3570",
    sku: "3570",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/47-large_default/leather-wallet-3570.jpg",
      "https://theleatherpoint.pk/2024/48-large_default/leather-wallet-3570.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "bestseller",
      "wallets"
    ],
    bestseller: true
  },
  {
    id: "leather-wallet-3519",
    slug: "leather-wallet-3519",
    name: "Leather Wallet 3519",
    sku: "3519",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1080,
    compareAt: 1800,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/36-large_default/leather-wallet-3519.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3515",
    slug: "leather-wallet-3515",
    name: "Leather Wallet 3515",
    sku: "3515",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/61-large_default/leather-wallet-3515.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3534",
    slug: "leather-wallet-3534",
    name: "Leather Wallet 3534",
    sku: "3534",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/46-large_default/leather-wallet-3534.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-e-3502",
    slug: "leather-wallet-e-3502",
    name: "Leather Wallet E-3502",
    sku: "E-3502",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1447-large_default/leather-wallet-e-3502.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3501",
    slug: "leather-wallet-3501",
    name: "Leather Wallet 3501",
    sku: "3501",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/75-large_default/leather-wallet-3501.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3639",
    slug: "leather-wallet-3639",
    name: "Leather Wallet 3639",
    sku: "3639",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1211-large_default/leather-wallet-3639.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3543",
    slug: "leather-wallet-3543",
    name: "Leather Wallet 3543",
    sku: "3543",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1577-large_default/leather-wallet-3543.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-e-3505",
    slug: "leather-wallet-e-3505",
    name: "Leather Wallet E-3505",
    sku: "E-3505",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1920,
    compareAt: 3200,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/250-large_default/leather-wallet-e-3505.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3697",
    slug: "leather-wallet-3697",
    name: "Leather Wallet 3697",
    sku: "3697",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3267-large_default/leather-wallet-3697.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3696",
    slug: "leather-wallet-3696",
    name: "Leather Wallet 3696",
    sku: "3696",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3261-large_default/leather-wallet-3696.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3695",
    slug: "leather-wallet-3695",
    name: "Leather Wallet 3695",
    sku: "3695",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3258-large_default/leather-wallet-3695.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3694",
    slug: "leather-wallet-3694",
    name: "Leather Wallet 3694",
    sku: "3694",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3256-large_default/leather-wallet-3694.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3702",
    slug: "leather-wallet-3702",
    name: "Leather Wallet 3702",
    sku: "3702",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3288-large_default/leather-wallet-3702.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "copy-of-leather-wallet-3700",
    slug: "copy-of-leather-wallet-3700",
    name: "Leather Wallet 3700",
    sku: "3700",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3285-large_default/copy-of-leather-wallet-3700.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "leather-wallet-3699",
    slug: "leather-wallet-3699",
    name: "Leather Wallet 3699",
    sku: "3699",
    category: "wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3273-large_default/leather-wallet-3699.jpg",
      "https://theleatherpoint.pk/2024/3276-large_default/leather-wallet-3699.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "wallets"
    ]
  },
  {
    id: "ladies-wallet-4522",
    slug: "ladies-wallet-4522",
    name: "Ladies Wallet 4522",
    sku: "4522",
    category: "ladies-wallets",
    gender: "women",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 2400,
    compareAt: 4000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3291-large_default/ladies-wallet-4522.jpg",
      "https://theleatherpoint.pk/2024/3290-large_default/ladies-wallet-4522.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "ladies-wallets"
    ]
  },
  {
    id: "ladies-wallet-4530",
    slug: "ladies-wallet-4530",
    name: "Ladies Wallet 4530",
    sku: "4530",
    category: "ladies-wallets",
    gender: "women",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 2400,
    compareAt: 4000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/201-large_default/ladies-wallet-4530.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "bestseller",
      "ladies-wallets"
    ],
    bestseller: true
  },
  {
    id: "men-s-long-wallet-5512",
    slug: "men-s-long-wallet-5512",
    name: "Men's Long Wallet 5512",
    sku: "5512",
    category: "long-wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1680,
    compareAt: 2800,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3300-large_default/men-s-long-wallet-5512.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "long-wallets"
    ]
  },
  {
    id: "men-s-long-wallet-5514",
    slug: "men-s-long-wallet-5514",
    name: "Men's Long Wallet 5514",
    sku: "5514",
    category: "long-wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1980,
    compareAt: 3300,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3302-large_default/men-s-long-wallet-5514.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "long-wallets"
    ]
  },
  {
    id: "men-s-long-wallet-5509",
    slug: "men-s-long-wallet-5509",
    name: "Men's Long Wallet 5509",
    sku: "5509",
    category: "long-wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1560,
    compareAt: 2600,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/3294-large_default/men-s-long-wallet-5509.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "long-wallets"
    ]
  },
  {
    id: "long-wallet-e-5501",
    slug: "long-wallet-e-5501",
    name: "Men's Long Wallet E-5501",
    sku: "E-5501",
    category: "long-wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 2160,
    compareAt: 3600,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2413-large_default/long-wallet-e-5501.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "long-wallets"
    ]
  },
  {
    id: "men-s-long-wallet-5510",
    slug: "men-s-long-wallet-5510",
    name: "Men's Long Wallet 5510",
    sku: "5510",
    category: "long-wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1680,
    compareAt: 2800,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1323-large_default/men-s-long-wallet-5510.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "long-wallets"
    ]
  },
  {
    id: "men-s-long-wallet-5526",
    slug: "men-s-long-wallet-5526",
    name: "Men's Long Wallet 5526",
    sku: "5526",
    category: "long-wallets",
    gender: "men",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 2160,
    compareAt: 3600,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1375-large_default/men-s-long-wallet-5526.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "long-wallets"
    ]
  },
  {
    id: "card-holder-5815",
    slug: "card-holder-5815",
    name: "Card Holder 5815",
    sku: "5815",
    category: "card-holders",
    gender: "unisex",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 450,
    compareAt: 750,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/136-large_default/card-holder-5815.jpg",
      "https://theleatherpoint.pk/2024/137-large_default/card-holder-5815.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "card-holders"
    ]
  },
  {
    id: "card-holder-5803",
    slug: "card-holder-5803",
    name: "Card Holder 5803",
    sku: "5803",
    category: "card-holders",
    gender: "unisex",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 660,
    compareAt: 1100,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/167-large_default/card-holder-5803.jpg",
      "https://theleatherpoint.pk/2024/168-large_default/card-holder-5803.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "card-holders"
    ]
  },
  {
    id: "card-holder-5811",
    slug: "card-holder-5811",
    name: "Card Holder 5811",
    sku: "5811",
    category: "card-holders",
    gender: "unisex",
    description: "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2541-large_default/card-holder-5811.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Tan"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "card-holders"
    ]
  },
  {
    id: "leather-belt-h-7203",
    slug: "leather-belt-h-7203",
    name: "Leather Belt H-7203",
    sku: "H-7203",
    category: "belts",
    gender: "men",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 600,
    compareAt: 1000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1797-large_default/leather-belt-h-7203.jpg"
    ],
    colors: [
      "Black",
      "Brown"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "belts"
    ]
  },
  {
    id: "leather-belt-h-7204",
    slug: "leather-belt-h-7204",
    name: "Leather Belt H-7204",
    sku: "H-7204",
    category: "belts",
    gender: "men",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 780,
    compareAt: 1300,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1787-large_default/leather-belt-h-7204.jpg"
    ],
    colors: [
      "Black",
      "Brown"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "bestseller",
      "belts"
    ],
    bestseller: true
  },
  {
    id: "leather-belt-h-7202",
    slug: "leather-belt-h-7202",
    name: "Leather Belt H-7202",
    sku: "H-7202",
    category: "belts",
    gender: "men",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 540,
    compareAt: 900,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1802-large_default/leather-belt-h-7202.jpg"
    ],
    colors: [
      "Black",
      "Brown"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "belts"
    ]
  },
  {
    id: "leather-belt-h-7205",
    slug: "leather-belt-h-7205",
    name: "Leather Belt H-7205",
    sku: "H-7205",
    category: "belts",
    gender: "men",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 570,
    compareAt: 950,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1791-large_default/leather-belt-h-7205.jpg"
    ],
    colors: [
      "Black",
      "Brown"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "belts"
    ]
  },
  {
    id: "leather-belt-7303",
    slug: "leather-belt-7303",
    name: "Leather Belt 7303",
    sku: "7303",
    category: "belts",
    gender: "men",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 1440,
    compareAt: 2400,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1841-large_default/leather-belt-7303.jpg"
    ],
    colors: [
      "Black",
      "Brown"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "belts"
    ]
  },
  {
    id: "leather-jacket-9010",
    slug: "leather-jacket-9010",
    name: "Leather Jacket 9010",
    sku: "9010",
    category: "jackets",
    gender: "men",
    description: "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.",
    price: 11100,
    compareAt: 18500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2194-large_default/leather-jacket-9010.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Dark Brown"
    ],
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "jackets"
    ],
    featured: true
  },
  {
    id: "leather-jacket-9011-1",
    slug: "leather-jacket-9011-1",
    name: "Leather Jacket 9011-1",
    sku: "9011-1",
    category: "jackets",
    gender: "men",
    description: "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.",
    price: 11100,
    compareAt: 18500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2685-large_default/leather-jacket-9011-1.jpg",
      "https://theleatherpoint.pk/2024/2686-large_default/leather-jacket-9011-1.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Dark Brown"
    ],
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "jackets"
    ],
    featured: true
  },
  {
    id: "leather-jacket-9015",
    slug: "leather-jacket-9015",
    name: "Leather Jacket 9015",
    sku: "9015",
    category: "jackets",
    gender: "men",
    description: "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.",
    price: 9900,
    compareAt: 16500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2756-large_default/leather-jacket-9015.jpg",
      "https://theleatherpoint.pk/2024/2757-large_default/leather-jacket-9015.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Dark Brown"
    ],
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "jackets"
    ],
    featured: true
  },
  {
    id: "leather-jacket-9209-1",
    slug: "leather-jacket-9209-1",
    name: "Leather Jacket 9209-1",
    sku: "9209-1",
    category: "jackets",
    gender: "men",
    description: "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.",
    price: 13800,
    compareAt: 23000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2202-large_default/leather-jacket-9209-1.jpg",
      "https://theleatherpoint.pk/2024/2200-large_default/leather-jacket-9209-1.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Dark Brown"
    ],
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "featured",
      "jackets"
    ],
    featured: true
  },
  {
    id: "leather-jacket-9013",
    slug: "leather-jacket-9013",
    name: "Leather Jacket 9013",
    sku: "9013",
    category: "jackets",
    gender: "men",
    description: "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.",
    price: 11400,
    compareAt: 19000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2740-large_default/leather-jacket-9013.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Dark Brown"
    ],
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "jackets"
    ]
  },
  {
    id: "leather-jacket-9201-1",
    slug: "leather-jacket-9201-1",
    name: "Leather Jacket 9201-1",
    sku: "9201-1",
    category: "jackets",
    gender: "men",
    description: "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.",
    price: 9900,
    compareAt: 16500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2765-large_default/leather-jacket-9201-1.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Dark Brown"
    ],
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "jackets"
    ]
  },
  {
    id: "leather-jacket-9210-1",
    slug: "leather-jacket-9210-1",
    name: "Leather Jacket 9210-1",
    sku: "9210-1",
    category: "jackets",
    gender: "men",
    description: "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.",
    price: 9900,
    compareAt: 16500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2669-large_default/leather-jacket-9210-1.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Dark Brown"
    ],
    sizes: [
      "S",
      "M",
      "L",
      "XL"
    ],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "jackets"
    ]
  },
  {
    id: "leather-ladies-bag-2657",
    slug: "leather-ladies-bag-2657",
    name: "Leather Ladies Bag 2657",
    sku: "2657",
    category: "ladies-bags",
    gender: "women",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 6900,
    compareAt: 11500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2026-large_default/leather-ladies-bag-2657.jpg",
      "https://theleatherpoint.pk/2024/2028-large_default/leather-ladies-bag-2657.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "ladies-bags"
    ]
  },
  {
    id: "leather-ladies-bag-2532",
    slug: "leather-ladies-bag-2532",
    name: "Leather Ladies Bag 2532",
    sku: "2532",
    category: "ladies-bags",
    gender: "women",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 7500,
    compareAt: 12500,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/2085-large_default/leather-ladies-bag-2532.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "ladies-bags"
    ]
  },
  {
    id: "leather-file-bag-0002",
    slug: "leather-file-bag-0002",
    name: "Leather File Bag 0002",
    sku: "0002",
    category: "bags",
    gender: "unisex",
    description: "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
    price: 15000,
    compareAt: 25000,
    discountPercent: 40,
    images: [
      "https://theleatherpoint.pk/2024/1762-large_default/leather-file-bag-0002.jpg"
    ],
    colors: [
      "Black",
      "Brown",
      "Camel",
      "Maroon"
    ],
    sizes: [],
    tags: [
      "leather",
      "the-leather-point",
      "pakistan",
      "bags"
    ]
  }
];
