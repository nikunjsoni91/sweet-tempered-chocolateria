import Link from "next/link";
import { business, navLinks } from "@/data/business";
import Swirl from "@/components/ui/Swirl";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-cream/10 bg-espresso-light">
      <div className="container-page section-pad !py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Swirl className="h-6 w-6 text-copper-light" />
            <span className="font-display text-lg text-cream">Sweet Tempered</span>
          </div>
          <p className="mt-4 text-sm text-cream-muted leading-relaxed max-w-xs">
            {business.founderNote}
          </p>
        </div>

        <div>
          <h3 className="eyebrow text-cream-muted">Explore</h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-cream/80 hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-cream-muted">Visit</h3>
          <address className="mt-5 not-italic text-sm text-cream/80 leading-relaxed">
            {business.contact.addressLine1}
            <br />
            {business.contact.addressLine2}
            <br />
            {business.contact.addressCity}
          </address>
          <a
            href={business.contact.phoneHref}
            className="mt-3 inline-block text-sm text-cream/80 hover:text-gold transition-colors"
          >
            {business.contact.phone}
          </a>
        </div>

        <div>
          <h3 className="eyebrow text-cream-muted">Follow</h3>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={business.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-cream/80 hover:text-gold transition-colors"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={business.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-cream/80 hover:text-gold transition-colors"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-dim">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>{business.location.shortLabel}</p>
        </div>
      </div>
    </footer>
  );
}
