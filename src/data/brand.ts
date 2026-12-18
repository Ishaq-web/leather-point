export interface BrandContact {
  phone: string;
  email: string;
  skype: string;
  address: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
}

export interface Brand {
  name: string;
  legalName: string;
  tagline: string;
  foundedYear: number;
  founder: string;
  description: string;
  logoUrl: string;
  websiteUrl: string;
  contact: BrandContact;
}

export const BRAND: Brand = {
  name: "The Leather Point",
  legalName: "The Leather Point ®",
  tagline: "back to nature....",
  foundedYear: 2000,
  founder: "Mr. Hafiz Irfan Ahmed",
  description:
    "Luxury lifestyle leather brand — manufacturer, wholesaler, and retailer of premium leather footwear, wallets, bags, belts, and jackets. Crafted in Gujranwala, Pakistan since 2000.",
  logoUrl: "https://theleatherpoint.pk/2024/img/logo-1777374423.jpg",
  websiteUrl: "https://theleatherpoint.pk/2024/",
  contact: {
    phone: "+92 3 111 000 324",
    email: "info@theleatherpoint.pk",
    skype: "theleatherpoint",
    address: {
      street:
        "Street U-Fone Tower, Near KFC, Sharif Form Rahwali, Gujranwala Cantt",
      city: "Gujranwala",
      postalCode: "52250",
      country: "Pakistan",
    },
  },
};