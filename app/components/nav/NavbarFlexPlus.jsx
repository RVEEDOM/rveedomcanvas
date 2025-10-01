"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ChevronRight, Sparkles, Menu, X } from "lucide-react";

function CTAButton({ className = "", ...props }) {
  return (
    <button
      {...props}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-cyan-300 active:translate-y-[1px] ${className}`}
    >
      <Sparkles className="h-4 w-4 transition group-hover:rotate-12" />
      <span>Book Flex+ Now</span>
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}

const NAV_LINKS = [
  { href: "#why", label: "Why Flex+" },
  { href: "#how", label: "How it Works" },
  { href: "/divine", label: "Experiences" },
  { href: "/rvtypes", label: "RV Types" },
];

export default function NavbarFlexPlus({ onOpen }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(false);
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-900/80 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 py-3 sm:px-6">
        {/* Left: Flex+ logo + tagline */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <Link href="/" className="flex items-center" aria-label="RVEEDOM Flex+ Home">
              <Image
                src="/rveedomflexlogo.webp"   // ✅ your Flex+ logo
                alt="RVEEDOM Flex+"
                width={180}
                height={40}
                priority
                className="h-auto w-auto max-w-[150px] sm:max-w-[180px]"
              />
            </Link>
            <p className="mt-1 text-[10px] uppercase tracking-widest text-white/80 sm:text-[11px]">
              Save more. Upgrade smarter.
            </p>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right actions (desktop) */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="tel:+18596229999"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/80 hover:bg-white/10"
          >
            <Phone className="h-4 w-4" /> 24/7 Help
          </Link>
          <CTAButton onClick={onOpen} />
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
            {NAV_LINKS.map((l) => (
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
                href="tel:+18596229999"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/90 hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> 24/7 Help
              </Link>
              <CTAButton className="w-full" onClick={onOpen} />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
