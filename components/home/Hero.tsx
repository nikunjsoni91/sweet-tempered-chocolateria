import Image from "next/image";
import Link from "next/link";
import Swirl from "@/components/ui/Swirl";
import { business } from "@/data/business";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden">
      <Image
        src="/images/chocolates-shelf-wide.jpg"
        alt="Hand-wrapped chocolate bunnies and gift boxes on display at Sweet Tempered Chocolateria"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/70 via-transparent to-espresso/40" />

      <div className="container-page relative z-10 pb-20 pt-40 sm:pb-28">
        <div className="max-w-3xl animate-fadeUp">
          <span className="eyebrow text-gold">
            <Swirl className="h-4 w-4" />
            {business.descriptor}
          </span>
          <h1 className="heading-xl mt-6">
            Chocolate, tempered
            <br />
            <span className="italic font-light text-copper-light">to perfection.</span>
          </h1>
          <p className="body-text mt-6 max-w-xl text-base sm:text-lg">
            {business.tagline} — handcrafted daily in{" "}
            {business.location.shortLabel}.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/menu" className="btn-primary">
              View Our Menu
            </Link>
            <Link href="/contact" className="btn-outline">
              Visit The Store
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
