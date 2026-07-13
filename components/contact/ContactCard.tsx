import { ReactNode } from "react";

type ContactCardProps = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
};

export default function ContactCard({ icon, title, children }: ContactCardProps) {
  return (
    <div className="card-surface p-7 hover:border-copper/40">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-copper/15 text-copper-light">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-lg text-cream">{title}</h3>
      <div className="mt-2 text-sm text-cream-muted leading-relaxed">{children}</div>
    </div>
  );
}
