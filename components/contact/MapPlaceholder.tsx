import Swirl from "@/components/ui/Swirl";
import { business } from "@/data/business";

export default function MapPlaceholder() {
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    business.contact.mapQuery
  )}`;

  return (
    <a
      href={mapsHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-[340px] sm:h-[420px] w-full overflow-hidden rounded-sm border border-cream/10 bg-espresso-light"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,235,220,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(244,235,220,0.05) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
        <Swirl className="h-9 w-9 text-copper-light transition-transform duration-500 group-hover:scale-110" />
        <p className="font-display text-xl text-cream">{business.location.shortLabel}</p>
        <p className="text-sm text-cream-muted max-w-xs">
          Map preview — click to open directions in Google Maps.
        </p>
        <span className="mt-2 text-xs uppercase tracking-widest2 text-gold border-b border-gold/40 pb-0.5">
          Get Directions
        </span>
      </div>
    </a>
  );
}
