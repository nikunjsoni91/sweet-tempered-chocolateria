import type { Metadata } from "next";
import Swirl from "@/components/ui/Swirl";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside Sweet Tempered Chocolateria — handcrafted chocolates, gift boxes, coffee, pastries and the Noosa Heads store.",
};

export default function GalleryPage() {
  return (
    <section className="pt-40 pb-24 sm:pb-32">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow justify-center text-copper-light">
            <Swirl className="h-4 w-4" />
            Gallery
          </span>
          <h1 className="heading-xl mt-6">A Look Inside</h1>
          <p className="body-text mt-6 text-base sm:text-lg">
            Chocolates, gift boxes, coffee, pastries and the store itself —
            filter by category to explore.
          </p>
        </div>

        <div className="mt-14">
          <GalleryGrid />
        </div>
      </div>
    </section>
  );
}
