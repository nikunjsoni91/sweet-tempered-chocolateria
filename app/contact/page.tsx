import type { Metadata } from "next";
import Swirl from "@/components/ui/Swirl";
import ContactCard from "@/components/contact/ContactCard";
import MapPlaceholder from "@/components/contact/MapPlaceholder";
import { PinIcon, PhoneIcon, MailIcon, ClockIcon, InstagramIcon, FacebookIcon } from "@/components/ui/Icons";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit Sweet Tempered Chocolateria in Noosa Heads, QLD. Find our address, opening hours, phone number and directions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-16 sm:pb-20">
        <div className="container-page text-center max-w-2xl mx-auto">
          <span className="eyebrow justify-center text-copper-light">
            <Swirl className="h-4 w-4" />
            Get In Touch
          </span>
          <h1 className="heading-xl mt-6">Visit Us In {business.location.shortLabel}</h1>
          <p className="body-text mt-6 text-base sm:text-lg">
            Come say hello — we're always happy to talk chocolate.
          </p>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCard icon={<PinIcon />} title="Address">
            {business.contact.addressLine1}
            <br />
            {business.contact.addressLine2}
            <br />
            {business.contact.addressCity}
          </ContactCard>
          <ContactCard icon={<PhoneIcon />} title="Phone">
            <a href={business.contact.phoneHref} className="hover:text-gold transition-colors">
              {business.contact.phone}
            </a>
          </ContactCard>
          <ContactCard icon={<MailIcon />} title="Email">
            {business.contact.email}
          </ContactCard>
          <ContactCard icon={<ClockIcon />} title="Hours">
            Open 7 days
            <br />
            See table below
          </ContactCard>
        </div>
      </section>

      <section className="section-pad bg-espresso-light">
        <div className="container-page grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="heading-md">Opening Hours</h2>
            <table className="mt-8 w-full text-sm">
              <tbody>
                {business.hours.map((h) => (
                  <tr key={h.day} className="border-b border-cream/10">
                    <td className="py-3 text-cream/90">{h.day}</td>
                    <td className="py-3 text-right text-cream-muted">{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-xs text-cream-dim italic">{business.hoursNote}</p>

            <div className="mt-10 flex gap-4">
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <MapPlaceholder />
        </div>
      </section>
    </>
  );
}
