"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ChevronRight, Sparkles, Menu, X } from "lucide-react";

// simple CTA (generic)
function CTAButton({ className = "", children = "Book Now", ...props }) {
  return (
    <button
      {...props}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-cyan-300 active:translate-y-[1px] ${className}`}
    >
      <Sparkles className="h-4 w-4 transition group-hover:rotate-12" />
      <span>{children}</span>
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}

/**
 * Generic, reusable navbar for the whole site.
 * Props:
 *  - links: [{ href, label }]
 *  - onOpen: function for CTA (optional)
 *  - ctaLabel: string (default "Book Now")
 *  - phoneHref: tel: link (default "+18596229999")
 *
 * Uses the uploaded generic logo: /rveedomwhitelogo.webp
 * (place it under /public/ if not already there)
 */
export default function Navbar({
  links = [
    { href: "/#destinations", label: "Destinations" },
    { href: "/divine", label: "Experiences" },
    { href: "/#contact", label: "Contact" },
    { href: "/rvtypes", label: "RV Types" },
  ],
  onOpen,
  ctaLabel = "Book Now",
  phoneHref = "tel:+18596229999",
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(false);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-900/80 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-3 sm:px-6">
        {/* Left: Logo (generic) */}
        <Link href="/" className="flex items-center" aria-label="RVEEDOM Home">
          <Image
            src="/rveedomwhitelogo.webp"   // ✅ generic site logo (uploaded)
            alt="RVEEDOM"
            width={180}
            height={40}
            priority
            className="h-auto w-auto max-w-[150px] sm:max-w-[180px]"
          />
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right actions (desktop) */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href={phoneHref}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 hover:bg-white/10"
          >
            <Phone className="h-4 w-4" /> 24/7 Help
          </Link>
          {onOpen ? <CTAButton onClick={onOpen}>{ctaLabel}</CTAButton> : null}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-white/80 hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-[max-height,opacity] duration-200 ease-out overflow-hidden ${
          open ? "max-h-[60vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 pb-3 sm:px-6">
          <nav className="flex flex-col gap-1 rounded-xl border border-white/10 bg-slate-900/70 p-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-white/90 hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </Link>
            ))}

            <div className="mt-2 grid grid-cols-1 gap-2">
              <Link
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/90 hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> 24/7 Help
              </Link>
              {onOpen ? <CTAButton className="w-full" onClick={onOpen}>{ctaLabel}</CTAButton> : null}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
