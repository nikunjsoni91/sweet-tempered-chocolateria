import Swirl from "./Swirl";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      <span
        className={`eyebrow ${isCenter ? "justify-center" : ""} ${
          tone === "dark" ? "text-burgundy" : "text-copper-light"
        }`}
      >
        <Swirl className="h-4 w-4" />
        {eyebrow}
      </span>
      <h2 className={`heading-lg mt-4 ${tone === "dark" ? "text-espresso" : "text-cream"}`}>
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[15px] sm:text-base leading-relaxed ${
            tone === "dark" ? "text-espresso/70" : "text-cream-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
