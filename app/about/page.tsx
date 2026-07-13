import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Swirl from "@/components/ui/Swirl";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the story behind Sweet Tempered Chocolateria — a handcrafted chocolate, coffee and pastry shop in Noosa Heads made with premium ingredients and artisan technique.",
};

const pillars = [
  {
    title: "Handcrafted Quality",
    text: "Every truffle is tempered, filled and finished by hand — no shortcuts, no mass production, just chocolate made the slow way.",
  },
  {
    title: "Local Noosa Heads Business",
    text: "Proudly independent and rooted in Noosa Heads, we bring a little French pâtisserie tradition to the Sunshine Coast.",
  },
  {
    title: "Premium Ingredients",
    text: "Belgian couverture, organic Flying West coffee beans, organic loose-leaf tea and butter-laminated pastry dough — nothing is cut.",
  },
  {
    title: "Artisan Process",
    text: "From tempering curves to lamination folds, our team follows classical technique to get texture and flavour right, every single day.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 sm:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/pastries-display-wide.jpg"
            alt="Bakery cabinet of croissants, meringues and cookies at Sweet Tempered Chocolateria"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-espresso/85" />
        </div>
        <div className="container-page relative z-10 text-center max-w-2xl mx-auto">
          <span className="eyebrow justify-center text-gold">
            <Swirl className="h-4 w-4" />
            Our Story
          </span>
          <h1 className="heading-xl mt-6">Made By Hand, Meant To Be Shared</h1>
          <p className="body-text mt-6 text-base sm:text-lg">
            {business.founderNote}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="relative h-[420px] rounded-sm overflow-hidden">
            <Image
              src="/images/chocolates-shelf-wide.jpg"
              alt="Full display wall of chocolate gift boxes and hand-tied bunnies"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="How It Started"
              title="From A Love Of Tempered Chocolate"
              description="Sweet Tempered Chocolateria opened with a simple idea: chocolate deserves the same craft as fine pastry. What began as a small chocolate counter has grown into a full chocolateria, coffee bar and bakery — but the approach hasn't changed. We temper every batch by hand, laminate our own croissant dough, and pull espresso from organic, small-roaster beans."
            />
            <p className="mt-6 body-text">
              Today the shop is a daily stop for locals collecting their
              morning coffee and pastry, and a destination for anyone after a
              beautifully wrapped box of chocolates — for someone else, or
              just for themselves.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-espresso-light">
        <div className="container-page">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Craft In Every Detail"
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div key={p.title} className="card-surface p-7 hover:border-copper/40">
                <Swirl className="h-6 w-6 text-copper-light" />
                <h3 className="mt-5 font-display text-lg text-cream">{p.title}</h3>
                <p className="mt-2.5 text-sm text-cream-muted leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="The Process"
              title="From Bean & Bar To Your Box"
              description="Coffee is roasted organic and pulled fresh, cup by cup. Chocolate is melted, tempered on marble and hand-piped into shells. Pastry dough is laminated, proofed and baked before sunrise. Nothing here is rushed — that's the whole point."
            />
            <Link href="/menu" className="btn-primary mt-9 inline-flex">
              See What We Make
            </Link>
          </div>
          <div className="relative h-[420px] rounded-sm overflow-hidden">
            <Image
              src="/images/store-interior.jpg"
              alt="Espresso machine and pastry cabinet inside the Sweet Tempered Chocolateria store"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
