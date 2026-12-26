import BrandHighlights from "@/components/home/BrandHighlights";
import BrandStory from "@/components/home/BrandStory";
import CampaignBanner from "@/components/home/CampaignBanner";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import HeroSlider from "@/components/home/HeroSlider";
import ProductRange from "@/components/home/ProductRange";
import TradeSection from "@/components/home/TradeSection";
import WhyChoose from "@/components/home/WhyChoose";
import { heroSlides } from "@/data/hero";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({ description: site.description, path: "/" }),
  title: { absolute: `${site.name} | Wholesale Indian Masalas and Spices: ${site.tagline}` },
};

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides} />
      <BrandHighlights />
      <CategoryShowcase />
      <ProductRange />
      <TradeSection />
      <WhyChoose />
      <BrandStory />
      <CampaignBanner />
    </>
  );
}
