import Link from "next/link";
import Swirl from "@/components/ui/Swirl";

export default function CTASection() {
  return (
    <section className="section-pad !py-20 bg-copper">
      <div className="container-page flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4 text-center lg:text-left">
          <Swirl className="hidden sm:block h-10 w-10 text-espresso/70 animate-driftSwirl" />
          <div>
            <h2 className="heading-md text-espresso">Ready for something sweet?</h2>
            <p className="mt-2 text-espresso/80 text-sm sm:text-base">
              Come taste it in person — the cabinet changes daily.
            </p>
          </div>
        </div>
        <div className="flex gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-espresso px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-burgundy"
          >
            Get Directions
          </Link>
          <Link
            href="/menu"
            className="inline-flex items-center justify-center rounded-full border border-espresso/40 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-espresso transition-colors hover:border-espresso"
          >
            View Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
