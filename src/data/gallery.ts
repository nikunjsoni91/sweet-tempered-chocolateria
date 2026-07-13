export type GalleryCategory = "Chocolates" | "Gift Boxes" | "Coffee" | "Pastries" | "Store";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
  /** relative visual weight used for masonry sizing */
  size?: "sm" | "md" | "lg";
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/chocolates-shelf-1.jpg",
    alt: "Shelves of hand-wrapped chocolate bunnies and gift boxes tied with yellow ribbon",
    category: "Chocolates",
    size: "lg",
  },
  {
    src: "/images/chocolates-shelf-2.jpg",
    alt: "Close up of chocolate bunnies, truffle boxes and a plush bunny display",
    category: "Gift Boxes",
    size: "md",
  },
  {
    src: "/images/chocolates-shelf-3.jpg",
    alt: "Rows of chocolate bunnies and assorted truffle boxes on glass shelving",
    category: "Chocolates",
    size: "md",
  },
  {
    src: "/images/chocolates-shelf-wide.jpg",
    alt: "Full display wall of chocolate gift boxes, bars and hand-tied bunnies",
    category: "Gift Boxes",
    size: "lg",
  },
  {
    src: "/images/coffee-latte-croissant.jpg",
    alt: "Latte with heart-shaped foam art beside an almond croissant",
    category: "Coffee",
    size: "lg",
  },
  {
    src: "/images/pastries-berry.jpg",
    alt: "Freshly baked berry danish pastries dusted with icing sugar",
    category: "Pastries",
    size: "md",
  },
  {
    src: "/images/pastries-sweet-display.jpg",
    alt: "Bakery cabinet of croissants, meringues and almond pastries",
    category: "Pastries",
    size: "md",
  },
  {
    src: "/images/pastries-display-wide.jpg",
    alt: "Full pastry cabinet with muffins, croissants, friands and cookies",
    category: "Pastries",
    size: "lg",
  },
  {
    src: "/images/savoury-quiches-display.jpg",
    alt: "Freshly baked quiches, frittata and garden salad in the display cabinet",
    category: "Store",
    size: "md",
  },
  {
    src: "/images/savoury-quiches-close.jpg",
    alt: "Close up of spinach and feta quiches and quiche lorraine",
    category: "Store",
    size: "sm",
  },
  {
    src: "/images/savoury-cabinet-wide.jpg",
    alt: "Wide view of the savoury display cabinet with toasties and pies",
    category: "Store",
    size: "lg",
  },
  {
    src: "/images/store-interior.jpg",
    alt: "Sweet Tempered Chocolateria store interior with espresso machine and pastry cabinet",
    category: "Store",
    size: "lg",
  },
];

export const galleryCategories: GalleryCategory[] = [
  "Chocolates",
  "Gift Boxes",
  "Coffee",
  "Pastries",
  "Store",
];
