import type { Metadata } from "next";
import Swirl from "@/components/ui/Swirl";
import MenuNav from "@/components/menu/MenuNav";
import MenuCard from "@/components/menu/MenuCard";
import { menuCategories } from "@/data/menu";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse the full menu at Sweet Tempered Chocolateria — handcrafted chocolates, gift boxes, organic coffee, loose-leaf tea, pastries, cakes and bakery items.",
};

export default function MenuPage() {
  return (
    <>
      <section className="pt-40 pb-16 sm:pb-20">
        <div className="container-page text-center max-w-2xl mx-auto">
          <span className="eyebrow justify-center text-copper-light">
            <Swirl className="h-4 w-4" />
            The Full Menu
          </span>
          <h1 className="heading-xl mt-6">Chocolate, Coffee & Bakery</h1>
          <p className="body-text mt-6 text-base sm:text-lg">
            Prices are listed in AUD and may vary seasonally. Ask in store
            about today's gluten-free and dairy-free options.
          </p>
        </div>
      </section>

      <MenuNav />

      <section className="section-pad">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          {menuCategories.map((category) => (
            <MenuCard key={category.id} category={category} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-cream-muted">
            Prices current as of last menu print — call {business.contact.phone} to confirm.
          </p>
        </div>
      </section>
    </>
  );
}
