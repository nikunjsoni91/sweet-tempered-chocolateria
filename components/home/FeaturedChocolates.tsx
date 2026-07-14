import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    src: "/images/chocolates-shelf-2.jpg",
    alt: "Chocolate bunnies and truffle boxes wrapped with yellow ribbon",
    title: "Truffles & Pralines",
    text: "Small-batch ganache centres hand-dipped and finished in our open kitchen.",
  },
  {
    src: "/images/chocolates-shelf-3.jpg",
    alt: "Rows of chocolate bunnies and assorted boxes on glass shelving",
    title: "Seasonal Figures",
    text: "Hand-moulded chocolate bunnies, hearts and figures for every occasion.",
  },
  {
    src: "/images/chocolates-shelf-1.jpg",
    alt: "Gold ribboned chocolate boxes displayed on glass shelves",
    title: "Assortment Boxes",
    text: "Milk, dark and white couverture, boxed and ribbon-tied to order.",
  },
];

export default function FeaturedChocolates() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            eyebrow="Handcrafted In-House"
            title="Our Chocolates"
            description="Every piece is tempered, filled and finished by hand in our Noosa Heads chocolateria — never mass produced, always made to be noticed."
          />
          <Link
            href="/menu"
            className="hidden lg:inline-block text-xs uppercase tracking-widest2 text-copper-light border-b border-copper-light/40 pb-1 hover:text-gold hover:border-gold transition-colors whitespace-nowrap"
          >
            Full Menu
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <div key={item.title} className="group card-surface overflow-hidden hover:border-copper/40">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl text-cream">{item.title}</h3>
                <p className="mt-2 text-sm text-cream-muted leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/menu"
          className="lg:hidden mt-10 inline-block text-xs uppercase tracking-widest2 text-copper-light border-b border-copper-light/40 pb-1"
        >
          Full Menu
        </Link>
      </div>
    </section>
  );
}
