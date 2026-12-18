import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const IMG = "https://theleatherpoint.pk/2024";
const foot = ["6", "7", "8", "9", "10", "11", "12"];
const jacket = ["S", "M", "L", "XL"];

function image(id, slug) {
  return `${IMG}/${id}-large_default/${slug}.jpg`;
}

function images(entries) {
  return entries.map(([id, slug]) => image(id, slug));
}

function pct(price, compareAt) {
  return Math.round((1 - price / compareAt) * 10000) / 100;
}

/** @type {Array<Record<string, unknown>>} */
const raw = [
  {
    name: "Casual Shoes 2681-D",
    sku: "2681-D",
    category: "casual-shoes",
    slug: "casual-shoes-2681-d",
    price: 3597,
    compareAt: 5995,
    discountPercent: 40,
    imgs: [
      [2653, "casual-shoes-2681-d"],
      [2654, "casual-shoes-2681-d"],
    ],
    featured: true,
  },
  {
    name: "Casual Shoes 2679-D",
    sku: "2679-D",
    category: "casual-shoes",
    slug: "casual-shoes-2679-d",
    price: 3597,
    compareAt: 5995,
    discountPercent: 40,
    imgs: [[2633, "casual-shoes-2679-d"]],
  },
  {
    name: "Leather Dress Shoes 503-D",
    sku: "503-D",
    category: "dress-shoes",
    slug: "leather-dress-shoes-503-d",
    price: 4197,
    compareAt: 6995,
    discountPercent: 40,
    imgs: [
      [482, "leather-dress-shoes-503-d"],
      [481, "leather-dress-shoes-503-d"],
    ],
    flashSale: true,
    featured: true,
  },
  {
    name: "Leather Shoes 519-D",
    sku: "519-D",
    category: "dress-shoes",
    slug: "leather-shoes-519-d",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    imgs: [
      [2314, "leather-shoes-519-d"],
      [2312, "leather-shoes-519-d"],
    ],
    featured: true,
  },
  {
    name: "Leather Shoes 640-D",
    sku: "640-D",
    category: "dress-shoes",
    slug: "leather-shoes-640-d",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    imgs: [
      [2295, "leather-shoes-640-d"],
      [2296, "leather-shoes-640-d"],
    ],
  },
  {
    name: "Leather Shoes 411-D",
    sku: "411-D",
    category: "dress-shoes",
    slug: "leather-shoes-411-d",
    price: 9096.5,
    compareAt: 12995,
    discountPercent: 30,
    imgs: [
      [2373, "leather-shoes-411-d"],
      [2374, "leather-shoes-411-d"],
    ],
    featured: true,
  },
  {
    name: "Leather Shoes 359-D",
    sku: "359-D",
    category: "dress-shoes",
    slug: "leather-shoes-359-d",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    imgs: [[2772, "leather-shoes-359-d"]],
  },
  {
    name: "Leather Shoes 412-D",
    sku: "412-D",
    category: "dress-shoes",
    slug: "leather-shoes-412-d",
    price: 8397,
    compareAt: 13995,
    discountPercent: 40,
    imgs: [[2795, "leather-shoes-412-d"]],
    featured: true,
  },
  {
    name: "Leather Shoes 414-D",
    sku: "414-D",
    category: "dress-shoes",
    slug: "leather-shoes-414-d",
    price: 6996.5,
    compareAt: 9995,
    discountPercent: 30,
    imgs: [[2440, "leather-shoes-414-d"]],
  },
  {
    name: "Leather Shoes 513-D",
    sku: "513-D",
    category: "dress-shoes",
    slug: "leather-shoes-513-d",
    price: 5997,
    compareAt: 9995,
    discountPercent: 40,
    imgs: [[488, "leather-shoes-513-d"]],
    flashSale: true,
  },
  {
    name: "Leather Shoes 1405-D",
    sku: "1405-D",
    category: "dress-shoes",
    slug: "leather-shoes-1405-d",
    price: 7497.5,
    compareAt: 14995,
    discountPercent: 50,
    imgs: [[493, "leather-shoes-1405-d"]],
    flashSale: true,
  },
  {
    name: "Leather Laces Shoes 355-D",
    sku: "355-D",
    category: "dress-shoes",
    slug: "leather-laces-shoes-355-d",
    price: 7496.25,
    compareAt: 9995,
    discountPercent: 25,
    imgs: [[469, "leather-laces-shoes-355-d"]],
    flashSale: true,
  },
  {
    name: "Leather Laces Shoes 394-E",
    sku: "394-E",
    category: "dress-shoes",
    slug: "leather-laces-shoes-394-e",
    price: 2548.3,
    compareAt: 7495,
    discountPercent: 66,
    imgs: [[562, "leather-laces-shoes-394-e"]],
    flashSale: true,
  },
  {
    name: "Leather Laces Shoes 352-D",
    sku: "352-D",
    category: "dress-shoes",
    slug: "leather-laces-shoes-352-d",
    price: 5997,
    compareAt: 9995,
    discountPercent: 40,
    imgs: [[2208, "leather-laces-shoes-352-d"]],
    flashSale: true,
  },
  {
    name: "Leather Laces Shoes 356-D",
    sku: "356-D",
    category: "dress-shoes",
    slug: "leather-laces-shoes-356-d",
    price: 4197,
    compareAt: 6995,
    discountPercent: 40,
    imgs: [[634, "leather-laces-shoes-356-d"]],
    flashSale: true,
  },
  {
    name: "Leather Gum Shoes 408-D",
    sku: "408-D",
    category: "dress-shoes",
    slug: "leather-gum-shoes-408-d",
    price: 7797,
    compareAt: 12995,
    discountPercent: 40,
    imgs: [[579, "leather-gum-shoes-408-d"]],
    flashSale: true,
  },
  {
    name: "Leather Shoes 412-H",
    sku: "412-H",
    category: "dress-shoes",
    slug: "leather-shoes-412-h",
    price: 3398.3,
    compareAt: 9995,
    discountPercent: 66,
    imgs: [[668, "leather-shoes-412-h"]],
    flashSale: true,
  },
  {
    name: "Moccasin Shoes 641-D",
    sku: "641-D",
    category: "dress-shoes",
    slug: "moccasin-shoes-641-d",
    price: 8246.25,
    compareAt: 10995,
    discountPercent: 25,
    imgs: [[696, "moccasin-shoes-641-d"]],
    flashSale: true,
  },
  {
    name: "Moccasin Shoes 642-D",
    sku: "642-D",
    category: "dress-shoes",
    slug: "moccasin-shoes-642-d",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    imgs: [[708, "moccasin-shoes-642-d"]],
    flashSale: true,
  },
  {
    name: "Moccasin Shoes 2638-D",
    sku: "2638-D",
    category: "dress-shoes",
    slug: "moccasin-shoes-2638-d",
    price: 2038.3,
    compareAt: 5995,
    discountPercent: 66,
    imgs: [[722, "moccasin-shoes-2638-d"]],
    flashSale: true,
  },
  {
    name: "Moccasin Shoes 2508-D",
    sku: "2508-D",
    category: "dress-shoes",
    slug: "moccasin-shoes-2508-d",
    price: 4497,
    compareAt: 7495,
    discountPercent: 40,
    imgs: [[2224, "moccasin-shoes-2508-d"]],
  },
  {
    name: "Moccasin Shoes 643-D",
    sku: "643-D",
    category: "dress-shoes",
    slug: "moccasin-shoes-643-d",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    imgs: [[973, "moccasin-shoes-643-d"]],
  },
  {
    name: "Moccasin Shoes 2635-D",
    sku: "2635-D",
    category: "dress-shoes",
    slug: "moccasin-shoes-2635-d",
    price: 2038.3,
    compareAt: 5995,
    discountPercent: 66,
    imgs: [[733, "moccasin-shoes-2635-d"]],
    flashSale: true,
  },
  {
    name: "Leather Slipper 808-D",
    sku: "808-D",
    category: "slippers",
    slug: "leather-slipper-808-d",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    imgs: [[327, "leather-slipper-808-d"]],
    flashSale: true,
  },
  {
    name: "Leather Slipper 802-D",
    sku: "802-D",
    category: "slippers",
    slug: "leather-slipper-802-d",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    imgs: [[318, "leather-slipper-802-d"]],
    flashSale: true,
  },
  {
    name: "Leather Slipper 801-D",
    sku: "801-D",
    category: "slippers",
    slug: "leather-slipper-801-d",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    imgs: [[317, "leather-slipper-801-d"]],
    flashSale: true,
  },
  {
    name: "Leather Slipper 807-D",
    sku: "807-D",
    category: "slippers",
    slug: "leather-slipper-807-d",
    price: 2397.5,
    compareAt: 4795,
    discountPercent: 50,
    imgs: [[542, "leather-slipper-807-d"]],
    flashSale: true,
  },
  {
    name: "Slipper 2804-D",
    sku: "2804-D",
    category: "slippers",
    slug: "slipper-2804-d",
    price: 1098.88,
    compareAt: 3295,
    discountPercent: 66.65,
    imgs: [[320, "slipper-2804-d"]],
    flashSale: true,
  },
  {
    name: "Slipper 2802-D",
    sku: "2802-D",
    category: "slippers",
    slug: "slipper-2802-d",
    price: 1098.88,
    compareAt: 3295,
    discountPercent: 66.65,
    imgs: [[321, "slipper-2802-d"]],
    flashSale: true,
  },
  {
    name: "Leather Slipper 828-D",
    sku: "828-D",
    category: "slippers",
    slug: "leather-slipper-828-d",
    price: 2277,
    compareAt: 3795,
    imgs: [
      [3232, "leather-slipper-828-d"],
      [3233, "leather-slipper-828-d"],
    ],
  },
  {
    name: "Leather Slipper 830-D",
    sku: "830-D",
    category: "slippers",
    slug: "leather-slipper-830-d",
    price: 2817,
    compareAt: 4695,
    imgs: [
      [3236, "leather-slipper-830-d"],
      [3237, "leather-slipper-830-d"],
    ],
  },
  {
    name: "Leather Slipper 834-D",
    sku: "834-D",
    category: "slippers",
    slug: "leather-slipper-834-d",
    price: 2877,
    compareAt: 4795,
    imgs: [
      [3241, "leather-slipper-834-d"],
      [3240, "leather-slipper-834-d"],
    ],
  },
  {
    name: "Leather Slipper 837-D",
    sku: "837-D",
    category: "slippers",
    slug: "leather-slipper-837-d",
    price: 2817,
    compareAt: 4695,
    imgs: [
      [3245, "leather-slipper-837-d"],
      [3244, "leather-slipper-837-d"],
    ],
  },
  {
    name: "Leather Slipper 827-D",
    sku: "827-D",
    category: "slippers",
    slug: "leather-slipper-827-d",
    price: 2697,
    compareAt: 4495,
    imgs: [
      [3227, "leather-slipper-827-d"],
      [3228, "leather-slipper-827-d"],
    ],
  },
  {
    name: "Sandal 2707-D",
    sku: "2707-D",
    category: "sandals",
    slug: "sandal-2707-d",
    price: 1165.58,
    compareAt: 3495,
    discountPercent: 66.65,
    imgs: [
      [529, "sandal-2707-d"],
      [528, "sandal-2707-d"],
    ],
    flashSale: true,
  },
  {
    name: "Sandal 2705-D",
    sku: "2705-D",
    category: "sandals",
    slug: "sandal-2705-d",
    price: 1165.58,
    compareAt: 3495,
    discountPercent: 66.65,
    imgs: [[528, "sandal-2705-d"]],
    flashSale: true,
  },
  {
    name: "Leather Sandal 706-D",
    sku: "706-D",
    category: "sandals",
    slug: "leather-sandal-706-d",
    price: 2997,
    compareAt: 4995,
    discountPercent: 40,
    imgs: [[315, "leather-sandal-706-d"]],
  },
  {
    name: "Leather Sandal 724-D",
    sku: "724-D",
    category: "sandals",
    slug: "leather-sandal-724-d",
    price: 2877,
    compareAt: 4795,
    imgs: [[3223, "leather-sandal-724-d"]],
  },
  {
    name: "Leather Chappal 714-D",
    sku: "714-D",
    category: "chappals",
    slug: "leather-chappal-714-d",
    price: 1999.33,
    compareAt: 5995,
    discountPercent: 66.65,
    imgs: [[439, "leather-chappal-714-d"]],
    flashSale: true,
  },
  {
    name: "Leather Chappal 991-D",
    sku: "991-D",
    category: "chappals",
    slug: "leather-chappal-991-d",
    price: 3897,
    compareAt: 6495,
    discountPercent: 40,
    imgs: [
      [281, "leather-chappal-991-d"],
      [283, "leather-chappal-991-d"],
    ],
  },
  {
    name: "Peshawari Chappal 2953-D",
    sku: "2953-D",
    category: "chappals",
    slug: "peshawari-chappal-2953-d",
    price: 1358.3,
    compareAt: 3995,
    discountPercent: 66,
    imgs: [[289, "peshawari-chappal-2953-d"]],
    flashSale: true,
  },
  {
    name: "Peshawari Chappal 904-D",
    sku: "904-D",
    category: "chappals",
    slug: "peshawari-chappal-904-d",
    price: 6597,
    compareAt: 10995,
    discountPercent: 40,
    imgs: [
      [3247, "peshawari-chappal-904-d"],
      [3248, "peshawari-chappal-904-d"],
    ],
  },
  // Wallets
  {
    name: "Leather Wallet 3509",
    sku: "3509",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3509",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    imgs: [
      [52, "leather-wallet-3509"],
      [53, "leather-wallet-3509"],
    ],
    bestseller: true,
    sizes: [],
  },
  {
    name: "Leather Wallet 3650",
    sku: "3650",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3650",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    imgs: [
      [1589, "leather-wallet-3650"],
      [1595, "leather-wallet-3650"],
    ],
    sizes: [],
  },
  {
    name: "Leather Wallet 3528",
    sku: "3528",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3528",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    imgs: [[1106, "leather-wallet-3528"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3601",
    sku: "3601",
    category: "wallets",
    gender: "men",
    slug: "copy-of-leather-wallet-3601",
    price: 1560,
    compareAt: 2600,
    discountPercent: 40,
    imgs: [[1437, "copy-of-leather-wallet-3601"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3698",
    sku: "3698",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3698",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    imgs: [[3270, "leather-wallet-3698"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3508",
    sku: "3508",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3508",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    imgs: [[1200, "leather-wallet-3508"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3533",
    sku: "3533",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3533",
    price: 2100,
    compareAt: 3500,
    discountPercent: 40,
    imgs: [
      [112, "leather-wallet-3533"],
      [113, "leather-wallet-3533"],
    ],
    sizes: [],
  },
  {
    name: "Leather Wallet 3701",
    sku: "3701",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3701",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    imgs: [[3278, "leather-wallet-3701"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3538",
    sku: "3538",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3538",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    imgs: [[1463, "leather-wallet-3538"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3570",
    sku: "3570",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3570",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    imgs: [
      [47, "leather-wallet-3570"],
      [48, "leather-wallet-3570"],
    ],
    bestseller: true,
    sizes: [],
  },
  {
    name: "Leather Wallet 3519",
    sku: "3519",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3519",
    price: 1080,
    compareAt: 1800,
    discountPercent: 40,
    imgs: [[36, "leather-wallet-3519"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3515",
    sku: "3515",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3515",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    imgs: [[61, "leather-wallet-3515"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3534",
    sku: "3534",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3534",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    imgs: [[46, "leather-wallet-3534"]],
    sizes: [],
  },
  {
    name: "Leather Wallet E-3502",
    sku: "E-3502",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-e-3502",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    imgs: [[1447, "leather-wallet-e-3502"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3501",
    sku: "3501",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3501",
    price: 1320,
    compareAt: 2200,
    discountPercent: 40,
    imgs: [[75, "leather-wallet-3501"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3639",
    sku: "3639",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3639",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    imgs: [[1211, "leather-wallet-3639"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3543",
    sku: "3543",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3543",
    price: 1800,
    compareAt: 3000,
    discountPercent: 40,
    imgs: [[1577, "leather-wallet-3543"]],
    sizes: [],
  },
  {
    name: "Leather Wallet E-3505",
    sku: "E-3505",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-e-3505",
    price: 1920,
    compareAt: 3200,
    discountPercent: 40,
    imgs: [[250, "leather-wallet-e-3505"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3697",
    sku: "3697",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3697",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    imgs: [[3267, "leather-wallet-3697"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3696",
    sku: "3696",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3696",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    imgs: [[3261, "leather-wallet-3696"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3695",
    sku: "3695",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3695",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    imgs: [[3258, "leather-wallet-3695"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3694",
    sku: "3694",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3694",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    imgs: [[3256, "leather-wallet-3694"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3702",
    sku: "3702",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3702",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    imgs: [[3288, "leather-wallet-3702"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3700",
    sku: "3700",
    category: "wallets",
    gender: "men",
    slug: "copy-of-leather-wallet-3700",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    imgs: [[3285, "copy-of-leather-wallet-3700"]],
    sizes: [],
  },
  {
    name: "Leather Wallet 3699",
    sku: "3699",
    category: "wallets",
    gender: "men",
    slug: "leather-wallet-3699",
    price: 1140,
    compareAt: 1900,
    discountPercent: 40,
    imgs: [
      [3273, "leather-wallet-3699"],
      [3276, "leather-wallet-3699"],
    ],
    sizes: [],
  },
  {
    name: "Ladies Wallet 4522",
    sku: "4522",
    category: "ladies-wallets",
    gender: "women",
    slug: "ladies-wallet-4522",
    price: 2400,
    compareAt: 4000,
    discountPercent: 40,
    imgs: [
      [3291, "ladies-wallet-4522"],
      [3290, "ladies-wallet-4522"],
    ],
    sizes: [],
  },
  {
    name: "Ladies Wallet 4530",
    sku: "4530",
    category: "ladies-wallets",
    gender: "women",
    slug: "ladies-wallet-4530",
    price: 2400,
    compareAt: 4000,
    discountPercent: 40,
    imgs: [[201, "ladies-wallet-4530"]],
    bestseller: true,
    sizes: [],
  },
  {
    name: "Men's Long Wallet 5512",
    sku: "5512",
    category: "long-wallets",
    gender: "men",
    slug: "men-s-long-wallet-5512",
    price: 1680,
    compareAt: 2800,
    discountPercent: 40,
    imgs: [[3300, "men-s-long-wallet-5512"]],
    sizes: [],
  },
  {
    name: "Men's Long Wallet 5514",
    sku: "5514",
    category: "long-wallets",
    gender: "men",
    slug: "men-s-long-wallet-5514",
    price: 1980,
    compareAt: 3300,
    discountPercent: 40,
    imgs: [[3302, "men-s-long-wallet-5514"]],
    sizes: [],
  },
  {
    name: "Men's Long Wallet 5509",
    sku: "5509",
    category: "long-wallets",
    gender: "men",
    slug: "men-s-long-wallet-5509",
    price: 1560,
    compareAt: 2600,
    discountPercent: 40,
    imgs: [[3294, "men-s-long-wallet-5509"]],
    sizes: [],
  },
  {
    name: "Men's Long Wallet E-5501",
    sku: "E-5501",
    category: "long-wallets",
    gender: "men",
    slug: "long-wallet-e-5501",
    price: 2160,
    compareAt: 3600,
    discountPercent: 40,
    imgs: [[2413, "long-wallet-e-5501"]],
    sizes: [],
  },
  {
    name: "Men's Long Wallet 5510",
    sku: "5510",
    category: "long-wallets",
    gender: "men",
    slug: "men-s-long-wallet-5510",
    price: 1680,
    compareAt: 2800,
    discountPercent: 40,
    imgs: [[1323, "men-s-long-wallet-5510"]],
    sizes: [],
  },
  {
    name: "Men's Long Wallet 5526",
    sku: "5526",
    category: "long-wallets",
    gender: "men",
    slug: "men-s-long-wallet-5526",
    price: 2160,
    compareAt: 3600,
    discountPercent: 40,
    imgs: [[1375, "men-s-long-wallet-5526"]],
    sizes: [],
  },
  {
    name: "Card Holder 5815",
    sku: "5815",
    category: "card-holders",
    gender: "unisex",
    slug: "card-holder-5815",
    price: 450,
    compareAt: 750,
    discountPercent: 40,
    imgs: [
      [136, "card-holder-5815"],
      [137, "card-holder-5815"],
    ],
    sizes: [],
  },
  {
    name: "Card Holder 5803",
    sku: "5803",
    category: "card-holders",
    gender: "unisex",
    slug: "card-holder-5803",
    price: 660,
    compareAt: 1100,
    discountPercent: 40,
    imgs: [
      [167, "card-holder-5803"],
      [168, "card-holder-5803"],
    ],
    sizes: [],
  },
  {
    name: "Card Holder 5811",
    sku: "5811",
    category: "card-holders",
    gender: "unisex",
    slug: "card-holder-5811",
    price: 1200,
    compareAt: 2000,
    discountPercent: 40,
    imgs: [[2541, "card-holder-5811"]],
    sizes: [],
  },
  {
    name: "Leather Belt H-7203",
    sku: "H-7203",
    category: "belts",
    gender: "men",
    slug: "leather-belt-h-7203",
    price: 600,
    compareAt: 1000,
    discountPercent: 40,
    imgs: [[1797, "leather-belt-h-7203"]],
    sizes: [],
  },
  {
    name: "Leather Belt H-7204",
    sku: "H-7204",
    category: "belts",
    gender: "men",
    slug: "leather-belt-h-7204",
    price: 780,
    compareAt: 1300,
    discountPercent: 40,
    imgs: [[1787, "leather-belt-h-7204"]],
    bestseller: true,
    sizes: [],
  },
  {
    name: "Leather Belt H-7202",
    sku: "H-7202",
    category: "belts",
    gender: "men",
    slug: "leather-belt-h-7202",
    price: 540,
    compareAt: 900,
    discountPercent: 40,
    imgs: [[1802, "leather-belt-h-7202"]],
    sizes: [],
  },
  {
    name: "Leather Belt H-7205",
    sku: "H-7205",
    category: "belts",
    gender: "men",
    slug: "leather-belt-h-7205",
    price: 570,
    compareAt: 950,
    discountPercent: 40,
    imgs: [[1791, "leather-belt-h-7205"]],
    sizes: [],
  },
  {
    name: "Leather Belt 7303",
    sku: "7303",
    category: "belts",
    gender: "men",
    slug: "leather-belt-7303",
    price: 1440,
    compareAt: 2400,
    discountPercent: 40,
    imgs: [[1841, "leather-belt-7303"]],
    sizes: [],
  },
  {
    name: "Leather Jacket 9010",
    sku: "9010",
    category: "jackets",
    gender: "men",
    slug: "leather-jacket-9010",
    price: 11100,
    compareAt: 18500,
    discountPercent: 40,
    imgs: [[2194, "leather-jacket-9010"]],
    featured: true,
    sizes: jacket,
  },
  {
    name: "Leather Jacket 9011-1",
    sku: "9011-1",
    category: "jackets",
    gender: "men",
    slug: "leather-jacket-9011-1",
    price: 11100,
    compareAt: 18500,
    discountPercent: 40,
    imgs: [
      [2685, "leather-jacket-9011-1"],
      [2686, "leather-jacket-9011-1"],
    ],
    featured: true,
    sizes: jacket,
  },
  {
    name: "Leather Jacket 9015",
    sku: "9015",
    category: "jackets",
    gender: "men",
    slug: "leather-jacket-9015",
    price: 9900,
    compareAt: 16500,
    discountPercent: 40,
    imgs: [
      [2756, "leather-jacket-9015"],
      [2757, "leather-jacket-9015"],
    ],
    featured: true,
    sizes: jacket,
  },
  {
    name: "Leather Jacket 9209-1",
    sku: "9209-1",
    category: "jackets",
    gender: "men",
    slug: "leather-jacket-9209-1",
    price: 13800,
    compareAt: 23000,
    discountPercent: 40,
    imgs: [
      [2202, "leather-jacket-9209-1"],
      [2200, "leather-jacket-9209-1"],
    ],
    featured: true,
    sizes: jacket,
  },
  {
    name: "Leather Jacket 9013",
    sku: "9013",
    category: "jackets",
    gender: "men",
    slug: "leather-jacket-9013",
    price: 11400,
    compareAt: 19000,
    discountPercent: 40,
    imgs: [[2740, "leather-jacket-9013"]],
    sizes: jacket,
  },
  {
    name: "Leather Jacket 9201-1",
    sku: "9201-1",
    category: "jackets",
    gender: "men",
    slug: "leather-jacket-9201-1",
    price: 9900,
    compareAt: 16500,
    discountPercent: 40,
    imgs: [[2765, "leather-jacket-9201-1"]],
    sizes: jacket,
  },
  {
    name: "Leather Jacket 9210-1",
    sku: "9210-1",
    category: "jackets",
    gender: "men",
    slug: "leather-jacket-9210-1",
    price: 9900,
    compareAt: 16500,
    discountPercent: 40,
    imgs: [[2669, "leather-jacket-9210-1"]],
    sizes: jacket,
  },
  {
    name: "Leather Ladies Bag 2657",
    sku: "2657",
    category: "ladies-bags",
    gender: "women",
    slug: "leather-ladies-bag-2657",
    price: 6900,
    compareAt: 11500,
    discountPercent: 40,
    imgs: [
      [2026, "leather-ladies-bag-2657"],
      [2028, "leather-ladies-bag-2657"],
    ],
    sizes: [],
  },
  {
    name: "Leather Ladies Bag 2532",
    sku: "2532",
    category: "ladies-bags",
    gender: "women",
    slug: "leather-ladies-bag-2532",
    price: 7500,
    compareAt: 12500,
    discountPercent: 40,
    imgs: [[2085, "leather-ladies-bag-2532"]],
    sizes: [],
  },
  {
    name: "Leather File Bag 0002",
    sku: "0002",
    category: "bags",
    gender: "unisex",
    slug: "leather-file-bag-0002",
    price: 15000,
    compareAt: 25000,
    discountPercent: 40,
    imgs: [[1762, "leather-file-bag-0002"]],
    sizes: [],
  },
];

const descriptions = {
  footwear:
    "Hand-finished leather footwear from The Leather Point — crafted in Pakistan with premium hides, cushioned comfort, and durable soles for everyday and occasion wear.",
  wallets:
    "Compact leather wallet with multiple card slots and bill compartments. Genuine leather construction with reinforced stitching from our Gujranwala workshop.",
  accessories:
    "Premium Pakistani leather accessory from The Leather Point — designed for durability, everyday utility, and timeless style.",
};

function desc(item) {
  if (
    [
      "wallets",
      "long-wallets",
      "ladies-wallets",
      "card-holders",
    ].includes(item.category)
  )
    return descriptions.wallets;
  if (item.category === "jackets")
    return "Full-grain leather jacket tailored for a refined silhouette. Soft interior lining, quality hardware, and The Leather Point craftsmanship since 2000.";
  if (
    ["bags", "ladies-bags", "laptop-bags"].includes(item.category) ||
    item.category === "belts"
  )
    return descriptions.accessories;
  return descriptions.footwear;
}

function colors(item) {
  if (item.category === "jackets")
    return ["Black", "Brown", "Dark Brown"];
  if (item.category === "belts") return ["Black", "Brown"];
  if (item.category.includes("wallet") || item.category === "card-holders")
    return ["Black", "Brown", "Tan"];
  return ["Black", "Brown", "Camel", "Maroon"];
}

function tags(item) {
  const base = ["leather", "the-leather-point", "pakistan"];
  if (item.flashSale) base.push("flash-sale", "hot-sale");
  if (item.featured) base.push("featured");
  if (item.bestseller) base.push("bestseller");
  base.push(item.category);
  return base;
}

const products = raw.map((item) => {
  const isJacket = item.category === "jackets";
  const gender =
    item.gender ??
    (item.category === "ladies-wallets" || item.category === "ladies-bags"
      ? "women"
      : "men");
  const discountPercent =
    item.discountPercent ?? pct(item.price, item.compareAt);
  return {
    id: item.slug,
    slug: item.slug,
    name: item.name,
    sku: item.sku,
    category: item.category,
    gender,
    description: desc(item),
    price: item.price,
    compareAt: item.compareAt,
    discountPercent,
    images: images(item.imgs),
    colors: colors(item),
    sizes:
      item.sizes !== undefined
        ? item.sizes
        : isJacket
          ? [...jacket]
          : [...foot],
    tags: tags(item),
    ...(item.featured ? { featured: true } : {}),
    ...(item.bestseller ? { bestseller: true } : {}),
    ...(item.flashSale ? { flashSale: true } : {}),
  };
});

const header = `export type ProductCategory =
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
  return \`https://theleatherpoint.pk/2024/\${imageId}-large_default/\${imageSlug}.jpg\`;
}

export const FOOTWEAR_SIZES = ["6", "7", "8", "9", "10", "11", "12"] as const;

export const JACKET_SIZES = ["S", "M", "L", "XL"] as const;

export const products: Product[] = `;

const out =
  header +
  JSON.stringify(products, null, 2)
    .replace(/"([^"]+)":/g, "$1:")
    .replace(/"/g, '"') +
  ";\n";

const resolved = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "src",
  "data",
  "products.ts",
);

fs.mkdirSync(path.dirname(resolved), { recursive: true });
fs.writeFileSync(resolved, out, "utf8");
console.log("Wrote", products.length, "products to", resolved);