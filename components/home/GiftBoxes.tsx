import Image from "next/image";
import Link from "next/link";
import Swirl from "@/components/ui/Swirl";

export default function GiftBoxes() {
  return (
    <section className="relative section-pad overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/chocolates-shelf-1.jpg"
          alt="Ribbon-tied chocolate gift boxes displayed on shelving"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-espresso/85" />
      </div>

      <div className="container-page relative z-10 text-center max-w-2xl mx-auto">
        <span className="eyebrow justify-center text-gold">
          <Swirl className="h-4 w-4" />
          Gifting & Occasions
        </span>
        <h2 className="heading-lg mt-4">Gift Boxes, Made To Be Given</h2>
        <p className="body-text mt-5 text-base sm:text-lg">
          From ribbon-tied assortment boxes to hand-moulded seasonal figures,
          our gift boxes are wrapped in-store and ready for birthdays,
          weddings, corporate gifting or simply saying thank you.
        </p>
        <Link href="/menu#gift-boxes" className="btn-primary mt-9 inline-flex">
          Explore Gift Boxes
        </Link>
      </div>
    </section>
  );
}
