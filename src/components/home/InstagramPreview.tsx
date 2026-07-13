import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { business } from "@/data/business";

const posts = [
  { src: "/images/chocolates-shelf-2.jpg", alt: "Chocolate bunnies and gift boxes" },
  { src: "/images/coffee-latte-croissant.jpg", alt: "Latte art beside an almond croissant" },
  { src: "/images/pastries-berry.jpg", alt: "Berry danish pastries" },
  { src: "/images/chocolates-shelf-3.jpg", alt: "Chocolate truffle boxes on display" },
  { src: "/images/savoury-quiches-close.jpg", alt: "Freshly baked quiches" },
  { src: "/images/pastries-sweet-display.jpg", alt: "Croissants and meringues in the bakery cabinet" },
];

export default function InstagramPreview() {
  return (
    <section className="section-pad bg-espresso-light">
      <div className="container-page">
        <SectionHeading
          eyebrow="Follow Along"
          title={business.social.instagramHandle}
          align="center"
          description="Behind-the-scenes chocolate tempering, fresh bakes and the daily cabinet — follow us for the latest."
        />
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {posts.map((post) => (
            <a
              key={post.src}
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm"
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/40 transition-colors duration-300" />
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a
            href={business.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest2 text-copper-light border-b border-copper-light/40 pb-1 hover:text-gold hover:border-gold transition-colors"
          >
            View Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
