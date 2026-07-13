import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AboutPreview() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="Our Story"
            title="A Noosa Heads Institution, Built By Hand"
            description="Sweet Tempered Chocolateria began as a simple belief — that chocolate, coffee and pastry deserve the same care as any fine craft. Every truffle is tempered on-site, every croissant is laminated from scratch, and every gift box is wrapped by someone who knows your name."
          />
          <Link href="/about" className="btn-outline mt-9 inline-flex">
            Read Our Story
          </Link>
        </div>
        <div className="order-1 lg:order-2 relative h-[420px] rounded-sm overflow-hidden">
          <Image
            src="/images/store-interior.jpg"
            alt="Sweet Tempered Chocolateria store interior with espresso machine and pastry cabinet"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
