"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryImages, galleryCategories, GalleryCategory } from "@/data/gallery";

const sizeSpan: Record<string, string> = {
  lg: "sm:row-span-2",
  md: "",
  sm: "",
};

export default function GalleryGrid() {
  const [active, setActive] = useState<GalleryCategory | "All">("All");

  const images =
    active === "All" ? galleryImages : galleryImages.filter((img) => img.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {(["All", ...galleryCategories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full border px-5 py-2 text-xs uppercase tracking-widest2 transition-colors duration-300 ${
              active === cat
                ? "border-gold bg-gold/10 text-gold"
                : "border-cream/20 text-cream/70 hover:border-cream/40 hover:text-cream"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 auto-rows-[180px] sm:auto-rows-[220px] gap-4">
        {images.map((img) => (
          <div
            key={img.src}
            className={`relative overflow-hidden rounded-sm group ${sizeSpan[img.size ?? "md"]}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/0 to-espresso/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-xs uppercase tracking-widest2 text-cream">
                {img.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
