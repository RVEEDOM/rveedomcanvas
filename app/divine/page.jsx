
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image"; // ✅ use Next.js optimized images
import { motion } from "framer-motion";
import {
  Calendar,
  Anchor,
  Ship,
  Star,
  Clock,
  MapPin,
  Users,
  Wind,
  Waves,
  ChevronRight,
  CheckCircle2,
  PlayCircle,
  Info,
} from "lucide-react";
import Navbar from "../components/nav/Navbar"; // ✅ shared navbar

// --- Data ---
const VIDEO_ID = "hisKs0ycu_8"; // ✅ keep YouTube for hero + experience video

// ✅ local images (put these in /public/images)
const heroImages = ["/images/ds1.webp", "/images/ds3.webp", "/images/ds4.webp"];
const experienceCards = [
  { src: "/images/sunset-sail.jpg", title: "Sunset Sail" },
  { src: "/images/island-hopping.jpg", title: "Island Hopping" },
  { src: "/images/sandbar-lounge.jpg", title: "Sandbar Lounge" },
  { src: "/images/bow-relaxation.jpg", title: "Bow Relaxation" },
];
const STAY_IMAGE = "/images/stateroom.webp";

const testimonials = [
  { quote: "Trip of a lifetime. Immaculate yacht, unforgettable sunsets, and a genuinely caring crew.", author: "Guest Review", detail: "5-star experience" },
  { quote: "From booking to docking, everything felt effortless. Sunset sail was the highlight of our Key West stay.", author: "Key West Traveler" },
  { quote: "Perfect for a proposal weekend—quiet nights at the marina and a dreamy evening sail.", author: "Engaged Guests" },
  { quote: "As creators, we loved the onboard Wi-Fi and stunning backdrops. Content for days!", author: "Entrepreneur Duo" },
];

const itineraries = [
  { title: "Signature Sunset Sail", duration: "~2 hours", highlights: ["Golden hour cast-off from The Perry Marina","Glide past mangroves and Key West harbor","Toast at sunset, return under twilight"] },
  { title: "Half-Day Sandbar + Snorkel", duration: "4 hours", highlights: ["Depart The Perry Marina toward flats/sandbar","Swim, snorkel, lounge on the bow","Light bites + island soundtrack"] },
  { title: "Full-Day Island Hop", duration: "6–8 hours", highlights: ["Chart your course with the captain","Anchor for swims + lunch on board","Sunset sail home (optional)"] },
];

// --- Small UI helpers ---
const Section = ({ id, className, children }) => (
  <section id={id} className={`max-w-7xl mx-auto px-6 md:px-10 ${className || ""}`}>{children}</section>
);
const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm/none text-cyan-300">{children}</span>
);
const Stat = ({ icon, label }) => (
  <div className="flex items-center gap-2 text-sm text-slate-300">
    <span className="size-8 grid place-items-center rounded-xl bg-slate-800 text-cyan-400">{icon}</span>
    <span>{label}</span>
  </div>
);

// --- Main Component ---
export default function DivineSailingExperience() {
  const [mode, setMode] = useState("overnight");
  const [guests, setGuests] = useState(2);
  const bgPoster = useMemo(() => heroImages[0], []);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-white [--brand:#00b5ff]">
      {/* ✅ shared navbar */}
      <Navbar />

      {/* ✅ HERO with YouTube background (kept) */}
<header id="top" className="relative isolate h-[78svh] overflow-hidden">
  {/* background image (bottom, visible) */}
  <div className="absolute inset-0 z-0">
    <Image
      src="/images/hero-bg.webp"
      alt="Sailing catamaran at sunset near Key West"
      fill
      priority
      className="object-cover"
    />
  </div>

  {/* contrast gradient (middle) */}
  <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-black/50 via-black/30 to-transparent" />

  {/* content (top) */}
  <Section className="relative z-20 h-full">
    <div className="h-full grid place-items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl"
      >
        <div className="flex justify-center gap-2 mb-4">
          <Pill><Ship className="size-4" /> Key West • The Perry Marina</Pill>
          <Pill><Waves className="size-4" /> Overnight & Private Charters</Pill>
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white">Divine Sailing Experience</h1>
        <p className="mt-4 text-slate-300 text-lg md:text-xl">
          Stay aboard at The Perry Marina or set sail for sunsets, sandbars, and island adventures.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#book" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 text-slate-900 px-6 py-3 font-semibold shadow hover:bg-cyan-300">
            <Calendar className="size-5" /> Book Your Dates
          </a>
          <a href="#experiences" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800 px-6 py-3 font-semibold text-slate-200 hover:border-cyan-400 hover:text-cyan-400">
            <PlayCircle className="size-5" /> Explore Experiences
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <Stat icon={<Users className="size-4" />} label="Perfect for couples & small groups" />
          <Stat icon={<Clock className="size-4" />} label="Sunset • Half-Day • Full-Day" />
          <Stat icon={<Wind className="size-4" />} label="Breezy, calm Key West waters" />
        </div>
      </motion.div>
    </div>
  </Section>
</header>


      {/* EXPERIENCES */}
      <Section id="experiences" className="py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Sailing & Charter Experiences</h2>
            <p className="mt-4 text-slate-300">Discover Key West from the water with private charters designed for relaxation, celebration, and unforgettable sunsets.</p>
            <ul className="mt-6 space-y-2 text-slate-200">
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-5 text-cyan-400" /> Signature Sunset Sail (≈2 hrs)</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-5 text-cyan-400" /> Half-Day Sandbar + Snorkel (4 hrs)</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-5 text-cyan-400" /> Full-Day Island Hop (6–8 hrs)</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-5 text-cyan-400" /> Proposals • Anniversaries • Creator Shoots</li>
            </ul>
            <a href="#book" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 text-slate-900 font-semibold shadow hover:bg-cyan-300">
              Plan a Charter <ChevronRight className="size-4" />
            </a>
          </div>

          {/* ✅ Local images via next/image */}
          <div className="grid sm:grid-cols-2 gap-5">
            {experienceCards.map((card, i) => (
              <motion.figure
                key={card.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group overflow-hidden rounded-2xl shadow border border-slate-800 bg-slate-900"
              >
                <Image
                  src={card.src}
                  alt={card.title}
                  width={800}
                  height={352} // ~h-44 aspect as a guide
                  className="h-44 w-full object-cover opacity-90 transition group-hover:scale-[1.02]"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <figcaption className="p-3 text-sm font-medium text-slate-200">
                  {card.title}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </Section>

      {/* OVERNIGHT STAY */}
      <Section id="stay" className="py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* ✅ Local image via next/image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl shadow-xl border border-slate-800 overflow-hidden"
          >
            <Image
              src={STAY_IMAGE}
              alt="Stateroom aboard the yacht"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
              priority={false}
            />
          </motion.div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Stay Aboard at The Perry Marina</h2>
            <p className="mt-4 text-slate-300">Wake to the sunrise over Stock Island and unwind to the gentle motion of the marina. Staterooms, cozy salon, and an unbeatable waterfront vibe.</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                <h3 className="font-semibold">Dockside Comforts</h3>
                <p className="text-sm text-slate-300 mt-1">Queen berths, A/C, plush linens, hot shower, kitchenette.</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                <h3 className="font-semibold">On-Site Scene</h3>
                <p className="text-sm text-slate-300 mt-1">Waterfront dining, pools, and a shuttle to Old Town.*</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-3 flex items-start gap-2">
              <Info className="size-4 mt-0.5" /> *Amenities and access may vary by marina policy; details provided with your reservation.
            </p>
            <a href="#book" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 text-slate-900 font-semibold shadow hover:bg-cyan-300">
              Reserve Your Stay <ChevronRight className="size-4" />
            </a>
          </div>
        </div>
      </Section>

      {/* SOCIAL PROOF */}
      <Section className="py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">What Guests Are Saying</h2>
          <p className="mt-3 text-slate-300">Real guests. Real moments. Hand-picked highlights from recent reviews.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <figure key={i} className="rounded-2xl border border-slate-800 p-5 bg-slate-900">
              <div className="flex items-center gap-1 text-yellow-400">
                {[0, 1, 2, 3, 4].map((s) => (<Star key={s} className="size-4 fill-current" />))}
              </div>
              <blockquote className="mt-3 text-sm text-slate-100">“{t.quote}”</blockquote>
              <figcaption className="mt-3 text-xs font-medium text-slate-300">— {t.author}{t.detail ? ` · ${t.detail}` : ""}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* ITINERARIES */}
      <Section id="itineraries" className="py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Sample Itineraries</h2>
          <p className="mt-3 text-slate-300">A few guest-favorite flows. We tailor every outing to wind, weather, and your vibe.</p>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {itineraries.map((it, i) => (
            <div key={i} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{it.title}</h3>
                <span className="text-sm text-slate-300">{it.duration}</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {it.highlights.map((h, idx) => (
                  <li className="flex gap-2" key={idx}><CheckCircle2 className="mt-0.5 size-5 text-cyan-400" /> {h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ✅ MAP — Google Maps embed (kept) */}
      <Section className="py-10">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">The Perry Hotel & Marina</h3>
            <p className="mt-2 text-slate-300">Stock Island • Shrimp Road • Key West, FL 33040</p>
            <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-slate-200">
              <Stat icon={<MapPin className="size-4" />} label="5–10 min to Old Town (by car)" />
              <Stat icon={<Waves className="size-4" />} label="Sheltered deep-water slips" />
              <Stat icon={<Anchor className="size-4" />} label="Waterfront dining + vibe" />
              <Stat icon={<Ship className="size-4" />} label="Easy cast-off for charters" />
            </div>
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-800 shadow">
            <iframe
              title="Perry Marina Map"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent("Perry Hotel & Marina Key West")}&output=embed`}
            />
          </div>
        </div>
      </Section>

      {/* BOOKING */}
      <Section id="book" className="py-20">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Check Availability & Book</h2>
            <p className="mt-3 text-slate-300">
              Choose <strong>Overnight</strong> for dockside stays at the marina, or <strong>Charter</strong> for private sails. We’ll confirm exact details, captain, and add-ons after you submit.
            </p>

            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-center gap-2 text-sm">
                <button onClick={() => setMode("overnight")} className={`px-4 py-2 rounded-xl border ${mode === "overnight" ? "bg-cyan-400 text-slate-900 border-cyan-400" : "bg-slate-800 text-white hover:bg-slate-700 border-slate-700"}`}>Overnight</button>
                <button onClick={() => setMode("charter")} className={`px-4 py-2 rounded-xl border ${mode === "charter" ? "bg-cyan-400 text-slate-900 border-cyan-400" : "bg-slate-800 text-white hover:bg-slate-700 border-slate-700"}`}>Charter</button>
              </div>

              <form
                onSubmit={(e) => { e.preventDefault(); alert("Submitted! We’ll follow up to finalize your booking."); }}
                className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <label className="text-sm">
                  <span className="block text-slate-200 mb-1">Start date</span>
                  <input type="date" required className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder-slate-400" />
                </label>
                <label className="text-sm">
                  <span className="block text-slate-200 mb-1">End date</span>
                  <input type="date" required className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder-slate-400" />
                </label>

                {mode === "charter" && (
                  <label className="text-sm">
                    <span className="block text-slate-200 mb-1">Preferred charter</span>
                    <select className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white">
                      <option>Sunset Sail (≈2 hrs)</option>
                      <option>Half-Day Sandbar + Snorkel (4 hrs)</option>
                      <option>Full-Day Island Hop (6–8 hrs)</option>
                      <option>Custom Event</option>
                    </select>
                  </label>
                )}

                <label className="text-sm">
                  <span className="block text-slate-200 mb-1">Guests</span>
                  <input type="number" min={1} max={10} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white" />
                </label>

                <label className="sm:col-span-2 text-sm">
                  <span className="block text-slate-200 mb-1">Notes / occasion</span>
                  <textarea rows={4} placeholder="Proposal, anniversary, family trip, content shoot…" className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white placeholder-slate-400" />
                </label>

                <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 text-slate-900 font-semibold shadow hover:bg-cyan-300">
                  <Calendar className="size-5" /> Request to Book
                </button>

                <p className="sm:col-span-2 text-xs text-slate-400 mt-1">
                  By submitting, you agree to receive confirmations by email/SMS. You’ll see exact pricing and terms before finalizing.
                </p>
              </form>
            </div>
          </div>

          {/* ✅ Experience video — YouTube embed (kept) */}
          <div>
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-slate-800 shadow">
              <iframe
                title="Experience Video"
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=0&mute=0&rel=0`}
                allow="autoplay; fullscreen"
              />
            </div>

            {/* ✅ hero gallery via next/image */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {heroImages.map((src, i) => (
                <div key={i} className="relative h-28 w-full overflow-hidden rounded-xl border border-slate-800">
                  <Image
                    src={src}
                    alt={`Gallery ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER CTA */}
      <footer className="mt-10 border-t border-slate-800">
        <Section className="py-10 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Ready for your Key West escape?</h3>
            <p className="mt-2 text-slate-300">
              Lock in your dates now—our most popular charters and weekends go quickly.
            </p>
          </div>
          <div className="flex md:justify-end">
            <a href="#book" className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 text-slate-900 font-semibold shadow hover:bg-cyan-300">
              Book Now <ChevronRight className="size-4" />
            </a>
          </div>
        </Section>
      </footer>
    </div>
  );
}
