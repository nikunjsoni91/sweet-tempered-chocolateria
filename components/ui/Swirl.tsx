type SwirlProps = {
  className?: string;
};

/**
 * The brand's signature double-spiral, redrawn from the Sweet Tempered
 * logo mark. Used sparingly as the site's one recurring ornament —
 * in the eyebrow labels, section dividers and footer.
 */
export default function Swirl({ className = "h-5 w-5" }: SwirlProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 6c7 0 11 4.5 11 10s-4.5 9-9.5 9-8-3-8-6.8 2.6-6.2 5.8-6.2 5.7 2 5.7 4.6-2 4.4-3.8 4.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="6" cy="30" r="1.4" fill="currentColor" />
      <path
        d="M8 30c5 0 10 3 10 8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
