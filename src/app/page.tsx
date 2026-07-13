import Hero from "@/components/home/Hero";
import FeaturedChocolates from "@/components/home/FeaturedChocolates";
import CoffeePastries from "@/components/home/CoffeePastries";
import GiftBoxes from "@/components/home/GiftBoxes";
import AboutPreview from "@/components/home/AboutPreview";
import InstagramPreview from "@/components/home/InstagramPreview";
import VisitUs from "@/components/home/VisitUs";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedChocolates />
      <CoffeePastries />
      <GiftBoxes />
      <AboutPreview />
      <InstagramPreview />
      <VisitUs />
      <CTASection />
    </>
  );
}
