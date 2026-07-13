"use client";

import { menuCategories } from "@/data/menu";

export default function MenuNav() {
  return (
    <div className="sticky top-[64px] z-30 border-y border-cream/10 bg-espresso/95 backdrop-blur">
      <div className="container-page">
        <div className="flex gap-8 overflow-x-auto py-4 no-scrollbar">
          {menuCategories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="whitespace-nowrap text-xs uppercase tracking-widest2 text-cream/70 hover:text-gold transition-colors"
            >
              {cat.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
