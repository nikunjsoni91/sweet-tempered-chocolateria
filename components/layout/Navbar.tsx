"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business, navLinks } from "@/data/business";
import Swirl from "@/components/ui/Swirl";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-espresso/95 backdrop-blur border-b border-cream/10 py-3"
          : "bg-gradient-to-b from-espresso/70 to-transparent py-6"
      }`}
    >
      <nav className="container-page flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5">
          <Swirl className="h-7 w-7 text-copper-light transition-transform duration-500 group-hover:rotate-90" />
          <span className="font-display text-lg sm:text-xl tracking-wide text-cream">
            Sweet Tempered
            <span className="hidden sm:inline text-cream-muted font-light">
              {" "}
              Chocolateria
            </span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-xs uppercase tracking-widest2 transition-colors duration-300 ${
                  active ? "text-gold" : "text-cream/80 hover:text-gold"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-2 left-0 h-px w-full bg-gold" />
                )}
              </Link>
            );
          })}
          <Link href="/contact" className="btn-primary !py-2.5 !px-6 text-[11px]">
            Visit Us
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden flex h-9 w-9 flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`h-px w-6 bg-cream transition-transform duration-300 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-cream transition-transform duration-300 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden container-page mt-6 pb-6 flex flex-col gap-5 border-t border-cream/10 pt-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm uppercase tracking-widest2 ${
                pathname === link.href ? "text-gold" : "text-cream/85"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <span className="text-xs text-cream-muted">{business.location.shortLabel}</span>
        </div>
      )}
    </header>
  );
}
