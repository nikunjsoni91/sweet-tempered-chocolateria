import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

export default function CoffeePastries() {
  return (
    <section className="section-pad bg-espresso-light">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative h-56 sm:h-72 rounded-sm overflow-hidden translate-y-6">
            <Image
              src="/images/coffee-latte-croissant.jpg"
              alt="Latte with heart-shaped foam art beside an almond croissant"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-56 sm:h-72 rounded-sm overflow-hidden">
            <Image
              src="/images/pastries-berry.jpg"
              alt="Freshly baked berry danish pastries dusted with icing sugar"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-56 sm:h-72 rounded-sm overflow-hidden col-span-2">
            <Image
              src="/images/pastries-display-wide.jpg"
              alt="Bakery cabinet of croissants, meringues and cookies"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Organic Beans, Fresh Bakes"
            title="Coffee & Pastries"
            description="Every cup is pulled from Flying West Coffee Roasters' organic blend, and every croissant, tart and friand is baked in-house each morning — an all-day companion to the chocolate case."
          />
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <p className="font-display text-3xl text-copper-light">Organic</p>
              <p className="text-sm text-cream-muted mt-1">Beans, chai & loose-leaf tea</p>
            </div>
            <div>
              <p className="font-display text-3xl text-copper-light">Daily</p>
              <p className="text-sm text-cream-muted mt-1">Fresh-baked French pastries</p>
            </div>
          </div>
          <Link href="/menu" className="btn-outline mt-10 inline-flex">
            See Coffee & Bakery Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
