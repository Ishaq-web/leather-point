import { Hero } from "@/components/home/Hero";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { FlashSaleSection } from "@/components/home/FlashSaleSection";
import { BestSellers } from "@/components/home/BestSellers";
import { NewArrivals } from "@/components/home/NewArrivals";
import { Craftsmanship } from "@/components/home/Craftsmanship";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <FlashSaleSection />
      <BestSellers />
      <NewArrivals />
      <Craftsmanship />
      <WhyChooseUs />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}