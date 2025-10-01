"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Star,
  ShieldCheck,
  Clock,
  Truck,
  MapPin,
  Users,
  BedDouble,
  Zap,
  Phone,
  Mail,
  Info,
  CheckCircle2,
  ChevronRight,
  PlayCircle,
  Sparkles,
  Trophy,
  DollarSign,
  ChevronUp,
} from "lucide-react";
import Navbar from "./components/nav/NavbarFlexPlus";

// -----------------------------
// Data
// -----------------------------

const RV_TYPES = {
  Small: {
    label: "Small",
    people: "2 – 4",
    beds: 2,
    length: "18–22 ft",
    baseNightly: 115,
    hero:
      "linear-gradient(180deg, rgba(56,189,248,0.25), rgba(56,189,248,0.08)), url('https://images.unsplash.com/photo-1517999349371-c43520457b23?q=80&w=1600&auto=format&fit=crop')",
  },
  Medium: {
    label: "Medium",
    people: "4 – 6",
    beds: 3,
    length: "22–26 ft",
    baseNightly: 145,
    hero:
      "linear-gradient(180deg, rgba(56,189,248,0.25), rgba(56,189,248,0.08)), url('https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?q=80&w=1600&auto=format&fit=crop')",
  },
  Large: {
    label: "Large",
    people: "6 – 8",
    beds: 4,
    length: "26–30 ft",
    baseNightly: 175,
    hero:
      "linear-gradient(180deg, rgba(56,189,248,0.25), rgba(56,189,248,0.08)), url('https://images.unsplash.com/photo-1521334726092-b509a19597c6?q=80&w=1600&auto=format&fit=crop')",
  },
  XL: {
    label: "XL",
    people: "8 – 10",
    beds: 5,
    length: "30–34 ft",
    baseNightly: 205,
    hero:
      "linear-gradient(180deg, rgba(56,189,248,0.25), rgba(56,189,248,0.08)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop')",
  },
  "Double XL": {
    label: "Double XL",
    people: "10 – 12",
    beds: 6,
    length: "34–38 ft",
    baseNightly: 235,
    hero:
      "linear-gradient(180deg, rgba(56,189,248,0.25), rgba(56,189,248,0.08)), url('https://images.unsplash.com/photo-1461722001215-23652335b9c2?q=80&w=1600&auto=format&fit=crop')",
  },
};

const AMENITIES = [
  "Full delivery & setup",
  "Hotel-level cleaning",
  "Fresh linens & towels",
  "Inside & outside kitchens",
  "Climate control",
  "24/7 trip support",
  "Power & water hookups",
  "Pet-friendly options",
];

// Common floorplans per size (sample images)
const FLOORPLANS = {
  Small: [
    { title: "Rear Bath + Dinette", img: "https://images.unsplash.com/photo-1556909212-d5f2d3e72c02?q=80&w=1200&auto=format&fit=crop" },
    { title: "Murphy Bed Studio",   img: "https://images.unsplash.com/photo-1556906781-9a412961c28b?q=80&w=1200&auto=format&fit=crop" },
  ],
  Medium: [
    { title: "Queen + Bunks",       img: "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?q=80&w=1200&auto=format&fit=crop" },
    { title: "Rear Kitchen",        img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1200&auto=format&fit=crop" },
  ],
  Large: [
    { title: "Bunkhouse + Slide",   img: "https://images.unsplash.com/photo-1556909184-10e2b8b4c7b6?q=80&w=1200&auto=format&fit=crop" },
    { title: "Queen + Lounge",      img: "https://images.unsplash.com/photo-1556909212-5b2a0b01c7f1?q=80&w=1200&auto=format&fit=crop" },
  ],
  XL: [
    { title: "Master Suite + Bunks", img: "https://images.unsplash.com/photo-1560066984-138dadb4642d?q=80&w=1200&auto=format&fit=crop" },
    { title: "Rear Living + Island", img: "https://images.unsplash.com/photo-1560448075-bb4caa6cfc5e?q=80&w=1200&auto=format&fit=crop" },
  ],
  "Double XL": [
    { title: "Bunkroom + 2 Slides", img: "https://images.unsplash.com/photo-1556909192-62d3b4577692?q=80&w=1200&auto=format&fit=crop" },
    { title: "King Suite + Loft",   img: "https://images.unsplash.com/photo-1556909213-3d2c4c2cf7e9?q=80&w=1200&auto=format&fit=crop" },
  ],
};


const FAQ = [
  {
    q: "What is RVEEDOM Flex+?",
    a: "Flex+ is our premium matching service. You pick the RV type and dates, and we instantly notify top-rated local owners. The first qualified owner to accept wins the job—meaning you get a same-type or higher upgrade at a competitive Flex+ rate with pro delivery, setup and support included.",
  },
  {
    q: "How much can I save?",
    a: "Typical Flex+ bookings come in 8–18% under comparable listings thanks to dynamic owner competition and our streamlined operations. Savings vary by season, location and length of stay.",
  },
  {
    q: "What if no owner accepts?",
    a: "We expand the search radius and tiers. If we can’t confirm a match within your chosen window, we’ll present alternatives or issue a fast refund—your choice.",
  },
  {
    q: "Is delivery required?",
    a: "Most Flex+ trips include white-glove delivery and full setup at your campsite, home, or event venue. Driveables and self-pickup options are also available in select markets.",
  },
  {
    q: "Do you work with insurance/FEMA?",
    a: "Yes. We support insurance-covered and FEMA-supported long-term stays. Our team can coordinate documentation, billing, and extensions to keep families comfortably housed.",
  },
];

// -----------------------------
// Helpers
// -----------------------------

function formatUSD(n) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

// -----------------------------
// UI Bits
// -----------------------------

const Pill = ({ icon, children }) => (
  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/90">
    {icon}
    <span>{children}</span>
  </div>
);

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="mx-auto max-w-5xl text-center">
    {eyebrow && (
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">{eyebrow}</p>
    )}
    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
    {subtitle && (
      <p className="mx-auto mt-3 max-w-3xl text-balance text-white/70">{subtitle}</p>
    )}
  </div>
);

const Badge = ({ children }) => (
  <span className="rounded-md bg-cyan-500/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-cyan-300 ring-1 ring-cyan-400/20">
    {children}
  </span>
);

const GradientCard = ({ children, className }) => (
  <div className={`rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800/60 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur ${className || ""}`}>
    {children}
  </div>
);

const CTAButton = ({ className = "", ...props }) => (
  <button
    {...props}
    className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-cyan-300 active:translate-y-[1px] ${className}`}
  >
    <Sparkles className="h-4 w-4 transition group-hover:rotate-12" />
    <span>Book Flex+ Now</span>
    <ChevronRight className="h-4 w-4" />
  </button>
);

const Hero = ({ onOpen }) => (
  <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(80%_50%_at_50%_-10%,rgba(34,211,238,.25),transparent_70%),linear-gradient(180deg,#0b1220_0%,#0a0f1a_100%)]">
    <div className="absolute -left-[25%] top-20 h-72 w-[50%] rounded-full bg-cyan-500/20 blur-3xl" />
    <div className="absolute -right-[25%] top-40 h-72 w-[50%] rounded-full bg-blue-500/20 blur-3xl" />

    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-16 pt-14 sm:px-6 md:grid-cols-2 md:pb-24 md:pt-20">
      <div>
        <Pill icon={<Trophy className="h-4 w-4 text-cyan-300"/>}>America’s Easiest RV Upgrade Program</Pill>
        <h1 className="mt-4 text-balance text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          Book the <span className="text-cyan-300">Right RV</span> — and often get
          a <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">Free Upgrade</span>
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-white/75">
          Pick a size. Tell us your dates and location. Our Flex+ network races to accept your trip—
          giving you a same-type or higher RV at a competitive rate, with pro delivery & setup.
        </p>
        <ul className="mt-6 flex flex-wrap items-center gap-3 text-[13px] text-white/80">
          <li className="inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-cyan-300"/> Best-match pricing</li>
          <li className="inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-cyan-300"/> Upgrade-eligible</li>
          <li className="inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-cyan-300"/> White-glove delivery</li>
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <CTAButton onClick={onOpen} />
          <a href="#how" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white/80 transition hover:bg-white/10">
            <PlayCircle className="h-4 w-4"/> See how it works
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/60">
          <Pill icon={<ShieldCheck className="h-4 w-4 text-cyan-300"/>}>Flex+ Guarantee</Pill>
          <Pill icon={<Clock className="h-4 w-4 text-cyan-300"/>}>Fast confirmations</Pill>
          <Pill icon={<Star className="h-4 w-4 text-cyan-300"/>}>Top-rated owners</Pill>
        </div>
      </div>

      {/* Booking Teaser */}
      <GradientCard className="relative order-first md:order-none">
        <div className="absolute -right-6 -top-6 hidden rotate-12 rounded-full bg-cyan-400 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-900 shadow md:block">
          Save 8–18% avg
        </div>
        <BookingEstimator onOpen={onOpen} />
      </GradientCard>
    </div>
  </section>
);

// -----------------------------
// Booking Estimator & Selector
// -----------------------------

const BookingEstimator = ({ onOpen }) => {
  const [rvKey, setRvKey] = useState("Large");
  const [nights, setNights] = useState(4);
  const [miles, setMiles] = useState(30);
  const [season, setSeason] = useState("Standard"); // Value | Standard | Peak

  const { rangeLow, rangeHigh, savingsPct, total } = useMemo(() => {
    const base = RV_TYPES[rvKey].baseNightly;
    const seasonMult = season === "Peak" ? 1.25 : season === "Value" ? 0.9 : 1;
    const nightly = Math.round(base * seasonMult);
    const delivery = 129 + Math.max(0, miles - 15) * 2; // simple delivery model
    const total = nightly * nights + delivery;

    // Flex+ savings window (varies with season & length)
    const targetPct = clamp(0.12 + (nights - 3) * 0.01 + (season === "Value" ? 0.02 : 0) - (season === "Peak" ? 0.04 : 0), 0.08, 0.18);
    const rangeLow = Math.round(total * (1 - targetPct * 0.6));
    const rangeHigh = Math.round(total * (1 - targetPct * 1.15));
    const savingsPct = Math.round(targetPct * 100);
    return { rangeLow, rangeHigh, savingsPct, total };
  }, [rvKey, nights, miles, season]);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <Badge>Instant estimate</Badge>
          <h3 className="mt-1 text-lg font-bold text-white">Your Flex+ Trip Preview</h3>
          <p className="text-sm text-white/70">Adjust options to see the typical Flex+ range.</p>
        </div>
        <Truck className="hidden h-10 w-10 text-cyan-300 sm:block" />
      </div>

      {/* RV types */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {Object.keys(RV_TYPES).map((k) => (
          <button
            key={k}
            onClick={() => setRvKey(k)}
            className={`group relative overflow-hidden rounded-xl border p-3 text-left transition ${
              rvKey === k
                ? "border-cyan-400/60 bg-cyan-400/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
            style={{ backgroundImage: rvKey === k ? RV_TYPES[k].hero : undefined, backgroundSize: "cover", backgroundPosition: "center" }}
          >
            <div className={`relative z-10 ${rvKey === k ? "backdrop-brightness-90" : ""}`}>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">{RV_TYPES[k].label}</p>
              <div className="mt-1 flex items-center gap-2 text-xs text-white/80">
                <Users className="h-3.5 w-3.5" /> {RV_TYPES[k].people}
                <span className="opacity-50">•</span>
                <BedDouble className="h-3.5 w-3.5" /> {RV_TYPES[k].beds} beds
              </div>
              <p className="mt-1 text-[11px] text-white/60">{RV_TYPES[k].length}</p>
            </div>
            {rvKey === k && <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 to-slate-900/0" />}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <label className="flex items-center justify-between text-xs text-white/70">
            Nights <span className="text-white">{nights}</span>
          </label>
          <input
            type="range"
            min={2}
            max={14}
            value={nights}
            onChange={(e) => setNights(parseInt(e.target.value))}
            className="mt-2 w-full"
          />
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <label className="flex items-center justify-between text-xs text-white/70">
            Delivery miles <span className="text-white">{miles} mi</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={miles}
            onChange={(e) => setMiles(parseInt(e.target.value))}
            className="mt-2 w-full"
          />
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <label className="flex items-center justify-between text-xs text-white/70">
            Season
            <span className="text-white">{season}</span>
          </label>
          <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
            {["Value", "Standard", "Peak"].map((s) => (
              <button
                key={s}
                onClick={() => setSeason(s)}
                className={`rounded-lg px-2 py-1 font-semibold ${
                  season === s ? "bg-cyan-400 text-slate-900" : "bg-white/5 text-white/80 hover:bg-white/10"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Estimate */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <GradientCard>
          <p className="text-xs text-white/70">Comparable total</p>
          <p className="text-2xl font-extrabold text-white">{formatUSD(total)}</p>
          <p className="text-xs text-white/50">Typical market listing price</p>
        </GradientCard>
        <GradientCard>
          <p className="text-xs text-white/70">Your Flex+ estimate</p>
          <p className="text-2xl font-extrabold text-cyan-300">{formatUSD(rangeHigh)} – {formatUSD(rangeLow)}</p>
          <p className="text-xs text-white/50">Includes delivery, setup & support</p>
        </GradientCard>
        <GradientCard>
          <p className="text-xs text-white/70">Estimated savings</p>
          <p className="text-2xl font-extrabold text-emerald-300">{savingsPct}%</p>
          <p className="text-xs text-white/50">Varies by season, location, length</p>
        </GradientCard>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-white/60">
          <ShieldCheck className="h-4 w-4 text-cyan-300" /> Flex+ Guarantee: same-type or higher, or we make it right.
        </div>
        <CTAButton onClick={onOpen} />
      </div>
    </div>
  );
};

// -----------------------------
// Sections
// -----------------------------

const WhyFlex = () => (
  <section id="why" className="border-b border-white/10 bg-slate-950/60 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle
        eyebrow="Why Flex+"
        title="A smarter way to book the perfect RV"
        subtitle="Flex+ turns the rental marketplace into your advantage—owners compete to win your trip, and you enjoy pro delivery, great value, and upgrade potential."
      />

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: <DollarSign className="h-5 w-5"/>, title: "Better value", text: "Dynamic owner competition and streamlined ops unlock lower pricing without sacrificing quality." },
          { icon: <ShieldCheck className="h-5 w-5"/>, title: "Flex+ Guarantee", text: "Matched to same-type or higher. If not, we’ll make it right with options you’ll love." },
          { icon: <Truck className="h-5 w-5"/>, title: "Delivered & setup", text: "White-glove delivery to your campsite, event, driveway or job site—ready when you arrive." },
          { icon: <Zap className="h-5 w-5"/>, title: "Fast confirmations", text: "Most requests confirm within hours. Real humans oversee every detail 24/7." },
        ].map((c) => (
          <GradientCard key={c.title}>
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-cyan-400/15 p-2 text-cyan-300 ring-1 ring-cyan-400/20">{c.icon}</div>
              <div>
                <h3 className="font-bold text-white">{c.title}</h3>
                <p className="mt-1 text-sm text-white/70">{c.text}</p>
              </div>
            </div>
          </GradientCard>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-6 text-sm text-white/80">
        <p className="flex items-center gap-2"><Info className="h-4 w-4 text-cyan-300"/> Flex+ works for vacations, events, tailgates, film/production, emergency housing and more. FEMA/insurance-supported stays welcome.</p>
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="how" className="border-b border-white/10 bg-slate-950 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle eyebrow="How it works" title="3 steps to your perfect setup" />
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            step: 1,
            title: "Choose your type",
            text: "Pick Small → Double XL and share your dates, location and any must-haves.",
          },
          {
            step: 2,
            title: "Owners compete to win",
            text: "We alert top-rated local owners. The first qualified match accepts and locks your trip.",
          },
          {
            step: 3,
            title: "Delivered & ready",
            text: "We handle delivery, hookups and walkthrough. Support is on-call the entire stay.",
          },
        ].map((s) => (
          <GradientCard key={s.step}>
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/15 text-sm font-extrabold text-cyan-300 ring-1 ring-cyan-400/20">{s.step}</div>
              <div>
                <h3 className="font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-sm text-white/70">{s.text}</p>
              </div>
            </div>
          </GradientCard>
        ))}
      </div>
    </div>
  </section>
);

const Amenities = () => (
  <section className="border-b border-white/10 bg-slate-950/60 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle eyebrow="Included" title="Every Flex+ stay includes premium essentials" />
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {AMENITIES.map((a) => (
          <div key={a} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
            <CheckCircle2 className="h-4 w-4 text-cyan-300" />
            <p className="text-sm text-white/80">{a}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PricingCompare = ({ onOpen }) => (
  <section id="pricing" className="border-b border-white/10 bg-slate-950 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle
        eyebrow="Pricing"
        title="Flex+ vs. standard marketplace"
        subtitle="Our model lowers total trip cost while lifting quality and support."
      />
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        <GradientCard>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Flex+ Booking</h3>
            <Badge>Recommended</Badge>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300"/> Competitive rate with upgrade potential</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300"/> Verified pro owners and equipment</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300"/> Delivery & full setup included on most trips</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300"/> 24/7 support & issue resolution</li>
          </ul>
          <CTAButton className="mt-5" onClick={onOpen} />
        </GradientCard>

        <GradientCard>
          <h3 className="text-lg font-bold text-white">Typical Marketplace</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li className="flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 text-white/40"/> Prices vary; upgrades uncommon</li>
            <li className="flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 text-white/40"/> Mixed owner quality & response times</li>
            <li className="flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 text-white/40"/> Delivery fees & setup vary</li>
            <li className="flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 text-white/40"/> Limited support if things change</li>
          </ul>
        </GradientCard>
      </div>
    </div>
  </section>
);

const Floorplans = () => (
  <section id="floorplans" className="border-b border-white/10 bg-slate-950/60 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle
        eyebrow="Sample floorplans"
        title="Layouts you’ll love"
        subtitle="Exact floorplan varies by match. Here are common industry standards by size."
      />

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.keys(FLOORPLANS).map((size) => (
          <GradientCard key={size}>
            <div className="mb-2 flex items-center justify-between">
              <h4 className="text-lg font-bold text-white">{size}</h4>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/70">
                {RV_TYPES[size].length} • {RV_TYPES[size].beds} beds
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {FLOORPLANS[size].map((fp) => (
                <div
                  key={fp.title}
                  className="overflow-hidden rounded-lg border border-white/10 bg-white/5"
                >
                  <img
                    src={fp.img}
                    alt={`${size} ${fp.title}`}
                    className="h-28 w-full object-cover"
                  />
                  <div className="border-t border-white/10 p-2 text-center text-[11px] text-white/80">
                    {fp.title}
                  </div>
                </div>
              ))}
            </div>
          </GradientCard>
        ))}
      </div>
    </div>
  </section>
);


const Testimonials = () => (
  <section className="border-b border-white/10 bg-slate-950 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle eyebrow="Happy guests" title="Real trips. Real upgrades." />
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {[{
          name: "Danielle R.",
          body: "Picked 'Large' for our Derby weekend and got a spotless XL with bunk room. Setup was flawless and support answered at 11pm when we had a power question.",
        }, {
          name: "Marcus P.",
          body: "Corporate tailgate. Flex+ found a perfect match in 2 hours. Price was under what we budgeted and the team handled every detail.",
        }, {
          name: "The Nguyen Family",
          body: "Insurance rental during home repairs. Delivery every month, extensions were easy. Truly grateful for the comfort and service.",
        }].map((t)=> (
          <GradientCard key={t.name}>
            <div className="flex items-start gap-3">
              <Star className="h-5 w-5 text-amber-300"/>
              <div>
                <p className="text-sm text-white/80">“{t.body}”</p>
                <p className="mt-2 text-xs font-semibold text-white/60">{t.name}</p>
              </div>
            </div>
          </GradientCard>
        ))}
      </div>
    </div>
  </section>
);

const OwnerInvite = ({ onOwnerOpen }) => (
  <section id="owners" className="border-b border-white/10 bg-slate-950/60 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle eyebrow="For owners" title="Earn more with Flex+" subtitle="Get premium, pre-qualified bookings delivered to you. Keep your calendar full and your guests thrilled." />
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {["Priority job alerts","Fast payouts","Performance bonuses"].map((x)=> (
          <GradientCard key={x}><div className="flex items-start gap-3"><Trophy className="h-5 w-5 text-cyan-300"/><div><h3 className="font-bold text-white">{x}</h3><p className="mt-1 text-sm text-white/70">Join a curated network where great service is rewarded with more volume.</p></div></div></GradientCard>
        ))}
      </div>
      <div className="mt-6 text-center">
        <button onClick={onOwnerOpen} className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 font-semibold text-cyan-300 hover:bg-cyan-400/20">
          Become a Flex+ Partner <ChevronRight className="h-4 w-4"/>
        </button>
      </div>
    </div>
  </section>
);

const FAQSection = () => (
  <section id="faq" className="border-b border-white/10 bg-slate-950 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <SectionTitle eyebrow="FAQ" title="Answers before you request" />
      <div className="mt-8 space-y-3">
        {FAQ.map((f) => (
          <details key={f.q} className="group rounded-xl border border-white/10 bg-white/5 p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-left text-white">
              <span className="font-semibold">{f.q}</span>
              <ChevronRight className="h-4 w-4 transition group-open:rotate-90" />
            </summary>
            <p className="mt-2 text-sm text-white/70">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

const FooterCTA = ({ onOpen }) => (
  <section className="bg-gradient-to-r from-cyan-600 to-blue-600 py-8">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Ready?</p>
        <h3 className="text-balance text-xl font-extrabold text-white sm:text-2xl">Save more on the same RV type with Flex+</h3>
      </div>
      <CTAButton className="bg-white text-slate-900 hover:bg-white/90" onClick={onOpen} />
    </div>
  </section>
);

// --- NEW Sections ---

const MagicSection = () => (
  <section className="border-b border-white/10 bg-slate-950/60 py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
      <SectionTitle
        eyebrow="Our Secret Sauce"
        title="AI-powered booking magic"
        subtitle="We do the hard work connecting you with the ultimate RV at the best value—so you don’t waste time or money."
      />
      <div className="mt-10 mx-auto max-w-3xl">
        <GradientCard>
          <div className="flex flex-col items-center gap-4">
            <Sparkles className="h-10 w-10 text-cyan-300" />
            <p className="text-pretty text-white/80">
              Why spend hours on marketplaces with extra fees and hit-or-miss quality?
              Flex+ activates our internal booking engine—combining AI matching with
              a curated pro-owner network—to lock in your setup at unbeatable value.
            </p>
            <p className="text-pretty text-white/80">
              You get <strong>instant confirmation</strong>, transparent pricing, and support that goes the extra mile.
              We aim for the <strong>best deal, guaranteed</strong>, and often surprise guests with upgrades.
            </p>
          </div>
        </GradientCard>
      </div>
    </div>
  </section>
);





// -----------------------------
// Modals
// -----------------------------

const ModalBackdrop = ({ open, onClose }) => (
  <div
    onClick={onClose}
    className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
  />
);

const Modal = ({ open, onClose, children, title }) => (
  <div className={`fixed inset-0 z-[70] grid place-items-center transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
    <div className={`w-[92%] max-w-2xl translate-y-6 rounded-2xl border border-white/10 bg-slate-900 p-5 text-white shadow-2xl transition ${open ? "opacity-100" : "opacity-0"}`}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-bold">{title}</h3>
        <button onClick={onClose} className="rounded-lg bg-white/5 px-2 py-1 text-xs text-white/60 hover:bg-white/10">Close</button>
      </div>
      {children}
    </div>
  </div>
);

const BookingForm = ({ rvDefault, onSuccess }) => {
  const [rv, setRv] = useState(rvDefault);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [location, setLocation] = useState("");
  const [party, setParty] = useState(4);
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    // In production, send to your API/CRM (GHL/Twilio/Zapier/Sheet, etc.)
    // For this demo we just flag success.
    setSent(true);
    setTimeout(onSuccess, 1200);
  }

  if (sent) {
    return (
      <div className="grid place-items-center py-10 text-center">
        <CheckCircle2 className="mb-2 h-12 w-12 text-emerald-400"/>
        <h4 className="text-xl font-extrabold">Request received!</h4>
        <p className="mt-1 max-w-md text-sm text-white/70">We’ll text and email you shortly with matches and next steps. Most Flex+ trips confirm in hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="sm:col-span-2 grid grid-cols-2 gap-2">
        {Object.keys(RV_TYPES).map((k)=> (
          <label key={k} className={`cursor-pointer rounded-xl border px-3 py-2 text-sm ${rv===k?"border-cyan-400 bg-cyan-400/10":"border-white/10 bg-white/5 hover:bg-white/10"}`}>
            <input className="mr-2" type="radio" name="rv" value={k} checked={rv===k} onChange={()=>setRv(k)} /> {k}
          </label>
        ))}
      </div>

      <input required value={name} onChange={(e)=>setName(e.target.value)} placeholder="Full name" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
      <input required value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" type="email" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
      <input required value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
      <input required value={location} onChange={(e)=>setLocation(e.target.value)} placeholder="Trip city / campground / venue" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
      <input required value={start} onChange={(e)=>setStart(e.target.value)} type="date" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"/>
      <input required value={end} onChange={(e)=>setEnd(e.target.value)} type="date" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"/>
      <input required value={party} onChange={(e)=>setParty(parseInt(e.target.value)||1)} type="number" min={1} max={14} placeholder="Party size" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
      <textarea value={notes} onChange={(e)=>setNotes(e.target.value)} placeholder="Must-haves (bunks, pet, outdoor kitchen, etc.)" className="sm:col-span-2 h-24 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>

      <div className="sm:col-span-2 mt-2 flex items-center justify-between">
        <p className="text-xs text-white/50">By submitting, you agree to be contacted by SMS/email about this request.</p>
        <button className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-cyan-300">
          Request Matches <ChevronRight className="h-4 w-4"/>
        </button>
      </div>
    </form>
  );
};

// -----------------------------
// Root Page
// -----------------------------

const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(()=>{
    const onScroll = () => setShow(window.scrollY > 800);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  },[]);
  return (
    <button
      onClick={()=>window.scrollTo({top:0, behavior:'smooth'})}
      className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white/80 backdrop-blur transition ${show?"opacity-100":"pointer-events-none opacity-0"}`}
    >
      <ChevronUp className="h-4 w-4"/> Top
    </button>
  );
};

export default function FlexPlusLandingPage() {
  const [open, setOpen] = useState(false);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [lastRv, setLastRv] = useState("Large");

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {/* ✅ New hero image directly under navbar */}
      <div className="relative w-full border-b border-white/10">
        <Image
          src="/rveedom-flexplus-hero.webp"  // put this file in /public
          alt="RVEEDOM Flex+ Hero"
          width={2048}
          height={720}
          priority
          className="h-auto w-full object-cover"
        />
      </div>

      <Hero onOpen={() => setOpen(true)} />
      <WhyFlex />
      <HowItWorks />
      <section id="selector" className="border-b border-white/10 bg-slate-950/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionTitle eyebrow="RV Selector" title="Choose a size to start" subtitle="Each type includes curated matches from trusted owners. You can’t choose wrong—Flex+ guarantees same-type or higher." />
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {Object.keys(RV_TYPES).map((k)=> (
              <button key={k} onClick={()=>{ setLastRv(k); setOpen(true); }} className="group rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-cyan-400/40 hover:bg-white/10">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">{k}</h4>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/70 group-hover:text-white">{RV_TYPES[k].length}</span>
                </div>
                <p className="mt-1 text-xs text-white/70">{RV_TYPES[k].people} • {RV_TYPES[k].beds} beds</p>
                <div className="mt-3 h-24 w-full overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900">
                  <img className="h-full w-full object-cover opacity-90" alt={`${k} example`} src={`https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop&ix=${k}`} />
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-white/70">From {formatUSD(RV_TYPES[k].baseNightly)}/night</span>
                  <span className="inline-flex items-center gap-1 text-cyan-300">Flex+ <ChevronRight className="h-4 w-4"/></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
<Amenities />
<PricingCompare onOpen={() => setOpen(true)} />
<MagicSection />
<Floorplans />
<Testimonials />
      <OwnerInvite onOwnerOpen={() => setOwnerOpen(true)} />
      <FAQSection />
      <FooterCTA onOpen={() => setOpen(true)} />

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-white/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p>© {new Date().getFullYear()} RVEEDOM. All rights reserved. Flex+ is subject to availability in select markets.</p>
        </div>
      </footer>

      {/* Modals */}
      <ModalBackdrop open={open} onClose={()=>setOpen(false)} />
      <Modal open={open} onClose={()=>setOpen(false)} title="Request your Flex+ matches">
        <BookingForm rvDefault={lastRv} onSuccess={()=>setOpen(false)} />
      </Modal>

      <ModalBackdrop open={ownerOpen} onClose={()=>setOwnerOpen(false)} />
      <Modal open={ownerOpen} onClose={()=>setOwnerOpen(false)} title="Apply to become a Flex+ Owner Partner">
        <div className="text-sm text-white/70">
          <p className="mb-3">Tell us a bit about your RV(s) and service area. We’ll review quickly and follow up with next steps.</p>
        </div>
        <form className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input placeholder="Full name" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
          <input placeholder="Email" type="email" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
          <input placeholder="Phone" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
          <input placeholder="City / region served" className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
          <textarea placeholder="RVs in your fleet, years, delivery capability, certifications" className="sm:col-span-2 h-24 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-white/40"/>
          <div className="sm:col-span-2 flex items-center justify-between">
            <p className="text-xs text-white/50">We prioritize pros with great reviews and delivery readiness.</p>
            <button className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-cyan-300">Submit <ChevronRight className="h-4 w-4"/></button>
          </div>
        </form>
      </Modal>

      <BackToTop />
    </div>
  );
}
