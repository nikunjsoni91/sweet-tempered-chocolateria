import SectionHeading from "@/components/ui/SectionHeading";
import MapPlaceholder from "@/components/contact/MapPlaceholder";
import { business } from "@/data/business";

export default function VisitUs() {
  return (
    <section className="section-pad">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Find Us"
            title="Visit The Store"
            description={`Drop by our Lanyana Arcade shopfront in ${business.location.shortLabel} for chocolate, coffee and fresh pastries, seven days a week.`}
          />
          <dl className="mt-9 space-y-6">
            <div>
              <dt className="text-xs uppercase tracking-widest2 text-copper-light">Address</dt>
              <dd className="mt-1.5 text-cream/90">{business.contact.fullAddress}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest2 text-copper-light">Phone</dt>
              <dd className="mt-1.5">
                <a href={business.contact.phoneHref} className="text-cream/90 hover:text-gold transition-colors">
                  {business.contact.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-widest2 text-copper-light">Hours</dt>
              <dd className="mt-1.5 text-cream/90">
                Open 7 days — see full hours on the Contact page.
              </dd>
            </div>
          </dl>
        </div>
        <MapPlaceholder />
      </div>
    </section>
  );
}
