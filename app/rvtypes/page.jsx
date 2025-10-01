"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Gem,
  Sparkles,
  Star,
  Check,
  Ruler,
  Users,
  GaugeCircle,
  Truck,
  Shield,
  Info,
  BadgePercent,
  Image as ImageIcon,
  Bug,
  ShoppingCart,
  Plus,
  Minus,
} from "lucide-react";

// ======================================================
// RVEEDOM • Flex+ — RV Types Overview & Selector (JSX build)
// Converted to JSX and themed with dark/cyan style
// ======================================================

const IMG_BASE = "/rv-types/sizes";
// ---------- Data ----------
const SIZES = [
  {
    key: "S",
    label: "Small (S)",
    length: "18–22 ft",
    sleeps: "2–3",
    ideal: "Weekend getaways, solo/duo trips",
    rig: "Travel Trailer",
    // hero/primary image for the card & live preview
    img: `${IMG_BASE}/sizes-S-small-hero.webp`,
  },
  {
    key: "M",
    label: "Medium (M)",
    length: "23–26 ft",
    sleeps: "3–4",
    ideal: "Small families, compact comfort",
    rig: "Travel Trailer",
    img: `${IMG_BASE}/sizes-M-medium-hero.webp`,
  },
  {
    key: "L",
    label: "Large (L)",
    length: "27–30 ft",
    sleeps: "4–6",
    ideal: "Families & friends, extra space",
    rig: "Travel Trailer",
    img: `${IMG_BASE}/sizes-L-large-hero.webp`,
  },
  {
    key: "XL",
    label: "Extra Large (XL)",
    length: "31–34 ft",
    sleeps: "6–8",
    ideal: "Bigger groups, comfort features",
    rig: "Travel Trailer / Fifth Wheel",
    img: `${IMG_BASE}/sizes-XL-extralarge-hero.webp`,
  },
  {
    key: "XXL",
    label: "Ultimate (XXL)",
    length: "35–40+ ft",
    sleeps: "8–10+",
    ideal: "Long stays, premium amenities",
    rig: "Fifth Wheel / Motorcoach (Class A)",
    img: `${IMG_BASE}/sizes-XXL-ultimate-hero.webp`,
  },
];

const TIERS = [
  { key: "Basic", label: "Basic", diamonds: 1, note: "Reliable, essentials covered", color: "from-slate-600 to-slate-800", tag: "bg-slate-800 text-slate-200 border-slate-600" },
  { key: "Standard", label: "Standard", diamonds: 2, note: "Newer models & more features", color: "from-cyan-500 to-cyan-700", tag: "bg-cyan-900 text-cyan-200 border-cyan-600" },
  { key: "Premium", label: "Premium", diamonds: 3, note: "Top-tier, feature-rich & like-new", color: "from-cyan-400 via-fuchsia-400 to-purple-600", tag: "bg-gradient-to-r from-cyan-950 via-fuchsia-950 to-purple-950 text-fuchsia-200 border-fuchsia-700" },
];

// ---------- Pricing ----------
const BASE_RATES = { S: 109, M: 139, L: 179, XL: 239, XXL: 319 };
const TIER_MULTIPLIER = { Basic: 1.0, Standard: 1.16, Premium: 1.32 };
const STANDARD_BASE_RATES = { S: 125, M: 155, L: 195, XL: 265, XXL: 345 };
const STANDARD_TIER_MULTIPLIER = { Basic: 1.0, Standard: 1.2, Premium: 1.45 };
const SETUP_FEE = 95;
const CLEANING_FEE = 89;
const SERVICE_FEE_RATE = 0.09;
const DELIVERY_RATE_PER_MI = 2.25;

// ---------- Quality Score ----------
const QUALITY_WEIGHTS = { buildModel: 0.3, features: 0.25, age: 0.15, guestConfirm: 0.15, reviews: 0.15 };
function clamp(v, lo = 0, hi = 100) { return Math.max(lo, Math.min(hi, v)); }
function computeQualityScore(sizeKey, tierKey) {
  const base = { Basic: 74, Standard: 84, Premium: 92 }[tierKey] ?? 80;
  const sizeAdj = { S: -2, M: 0, L: 1, XL: 2, XXL: 3 }[sizeKey] ?? 0;
  const seed = (sizeKey.charCodeAt(0) + tierKey.length) % 5;
  const micro = seed - 2;
  const score = base + sizeAdj + micro;
  return clamp(Math.round(score), 60, 99);
}

// ---------- Helpers ----------
function formatUSD(n) { return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }); }
function diamonds(count) { return <div className="flex items-center gap-1">{Array.from({ length: count }).map((_, i) => <Gem key={i} className="w-4 h-4 text-cyan-400" />)}</div>; }

// ---------- UI ----------
function Section({ title, subtitle, children }) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function TierBadge({ tier }) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${tier.tag}`}>
      {diamonds(tier.diamonds)}
      <span className="font-medium">{tier.label}</span>
    </span>
  );
}

function SizeCard({ size, active, onSelect }) {
  return (
    <motion.button whileHover={{ y: -2 }} onClick={onSelect}
      className={`group rounded-2xl overflow-hidden border text-left bg-slate-900 ${active ? "ring-2 ring-cyan-400 border-transparent" : "border-slate-700"}`}>
      <div className="aspect-[16/9] relative">
        <img src={size.img} alt={size.label} className="absolute inset-0 w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0" />
        <div className="absolute bottom-3 left-3 text-white">
          <div className="text-sm opacity-90">{size.label}</div>
          <div className="text-xs opacity-80">{size.rig} • {size.length} • Sleeps {size.sleeps}</div>
        </div>
      </div>
      <div className="p-4">
        <ul className="text-sm text-slate-300 space-y-2">
          {PROFILE_BY_SIZE[size.key].map((p) => (
            <li key={p} className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> {p}</li>
          ))}
        </ul>
      </div>
    </motion.button>
  );
}

function OptionListCard({ size, tier, selected, onSelect }) {
  const [idx, setIdx] = useState(0);
  const imgs = SAMPLE_IMAGES_BY_SIZE[size.key] ?? [size.img];
  const nightly = Math.round(BASE_RATES[size.key] * TIER_MULTIPLIER[tier.key]);
  const marketNightly = Math.round(STANDARD_BASE_RATES[size.key] * STANDARD_TIER_MULTIPLIER[tier.key]);
  const perNightSave = Math.max(0, marketNightly - nightly);
  const qScore = computeQualityScore(size.key, tier.key);

  const prev = (e) => { e.preventDefault(); e.stopPropagation(); setIdx((i) => (i - 1 + imgs.length) % imgs.length); };
  const next = (e) => { e.preventDefault(); e.stopPropagation(); setIdx((i) => (i + 1) % imgs.length); };

  return (
    <div className={`flex gap-4 p-4 rounded-2xl border ${selected ? 'border-cyan-400 ring-2 ring-cyan-300 bg-slate-900/80' : 'border-slate-700 bg-slate-900'}`}>
      {/* Image slider */}
      <div className="w-44 sm:w-56 relative rounded-xl overflow-hidden shrink-0">
        <img src={imgs[idx]} alt={`${size.label} sample ${idx+1}`} className="w-full h-40 sm:h-36 object-cover" />
        {imgs.length > 1 && (
          <>
            <button onClick={prev} aria-label="Previous" className="absolute left-1 top-1/2 -translate-y-1/2 bg-black/40 text-white px-2 py-1 rounded">‹</button>
            <button onClick={next} aria-label="Next" className="absolute right-1 top-1/2 -translate-y-1/2 bg-black/40 text-white px-2 py-1 rounded">›</button>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
              {imgs.map((_, i) => (
                <span key={i} className={`w-2 h-2 rounded-full ${i === idx ? 'bg-white' : 'bg-white/40'}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <TierBadge tier={tier} />
          <span className="text-xs text-slate-400">{size.rig}</span>
          <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-emerald-900/40 text-emerald-300 border border-emerald-700/50">Quality Score {qScore}</span>
        </div>
        <h4 className="mt-1 font-semibold text-base truncate">{tier.label} {size.label}</h4>
        <div className="text-xs text-slate-400">{size.length} • Sleeps {size.sleeps}</div>
        <ul className="mt-2 text-sm grid sm:grid-cols-2 gap-2">
          {[...AMENITIES_BY_TIER[tier.key]].slice(0,3).map((a) => (
            <li key={a} className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> {a}</li>
          ))}
          <li className="flex items-center gap-2"><Ruler className="w-4 h-4 text-slate-400" /> Size: {size.label.replace(/\s*\(.*/, '')}</li>
          <li className="flex items-center gap-2"><Users className="w-4 h-4 text-slate-400" /> Sleeps: {size.sleeps}</li>
        </ul>
      </div>

      {/* Price & CTA */}
      <div className="w-36 sm:w-40 text-right flex flex-col justify-between">
        <div>
          <div className="text-[11px] text-slate-400">from</div>
          <div className="text-xl font-semibold tabular-nums">{formatUSD(nightly)}<span className="text-xs font-normal">/night</span></div>
          {perNightSave > 0 && <div className="text-[11px] text-emerald-400 mt-1">Save {formatUSD(perNightSave)}/night</div>}
        </div>
        <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.995 }} onClick={onSelect} className="mt-3 rounded-lg px-3 py-2 font-semibold text-white bg-gradient-to-r from-cyan-500 to-fuchsia-600">Book</motion.button>
      </div>
    </div>
  );
}

function PriceBreakdown({ quote, marketQuote, nights, savings, savingsPct }) {
  const rows = [
    { label: `Nightly x ${nights}`, value: quote.lodgingSubtotal, icon: Star },
    { label: "Delivery (optional)", value: quote.deliveryFee, icon: Truck },
    { label: "Setup + Cleaning", value: quote.fixedFees, icon: Shield },
    { label: "Service (9%)", value: quote.serviceFee, icon: BadgePercent },
  ];
  return (
    <div className="rounded-2xl border border-slate-700 p-4 bg-slate-900">
      <h3 className="font-semibold mb-3">Price Breakdown</h3>
      <div className="mb-3 rounded-lg bg-emerald-900/40 text-emerald-300 p-3 text-xs flex items-center justify-between border border-emerald-700/40">
        <span>Flex+ savings vs. typical market</span>
        <span className="font-semibold">{formatUSD(savings)} ({savingsPct}% off)</span>
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2"><r.icon className="w-4 h-4 text-slate-400" /> {r.label}</div>
            <div className="tabular-nums">{formatUSD(Math.round(r.value))}</div>
          </div>
        ))}
        <div className="border-t border-slate-700 my-2" />
        <div className="flex items-center justify-between font-semibold text-lg">
          <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-cyan-400" /> Estimated Total</div>
          <div className="tabular-nums">{formatUSD(Math.round(quote.total))}</div>
        </div>
        <p className="text-xs text-slate-400">Displayed pricing is an estimate within the RVEEDOM Flex+ program. Final quote may vary based on exact dates, availability, and location specifics.</p>
      </div>
    </div>
  );
}

function runPriceTests() {
  const cases = [
    { sizeKey: "S", tierKey: "Basic", nights: 3, deliveryMiles: 0 },
    { sizeKey: "L", tierKey: "Standard", nights: 5, deliveryMiles: 25 },
    { sizeKey: "XXL", tierKey: "Premium", nights: 7, deliveryMiles: 100 },
    { sizeKey: "M", tierKey: "Basic", nights: 2, deliveryMiles: 10 },
    { sizeKey: "XL", tierKey: "Premium", nights: 4, deliveryMiles: 0 },
    { sizeKey: "S", tierKey: "Premium", nights: 1, deliveryMiles: 0 },
    { sizeKey: "XL", tierKey: "Standard", nights: 6, deliveryMiles: 50 },
    { sizeKey: "XXL", tierKey: "Basic", nights: 3, deliveryMiles: 0 },
    { sizeKey: "L", tierKey: "Premium", nights: 1, deliveryMiles: 0 },
  ];

  function approxEqual(a, b, tol = 1e-6) { return Math.abs(a - b) <= tol; }

  const results = cases.map((c) => {
    const q = computeQuote(c);
    const expectedNightly = BASE_RATES[c.sizeKey] * TIER_MULTIPLIER[c.tierKey];
    const passNightly = approxEqual(q.nightly, expectedNightly);
    const passSubtotal = approxEqual(q.lodgingSubtotal, expectedNightly * c.nights);
    return { name: `${c.sizeKey}-${c.tierKey}-${c.nights}n`, pass: passNightly && passSubtotal, nightly: q.nightly, expectedNightly };
  });
  return results;
}

function QualityExplainer({ sizeKey, tierKey }) {
  const score = computeQualityScore(sizeKey, tierKey);
  const items = [
    { k: "buildModel", label: "Build & Model", desc: "Manufacturer quality and model line reputation." },
    { k: "features", label: "Features", desc: "Amenities, technology, and trim level." },
    { k: "age", label: "Age & Condition", desc: "Newer model years scored higher." },
    { k: "guestConfirm", label: "Host QA", desc: "Owner checklist + RVEEDOM spot‑checks." },
    { k: "reviews", label: "Guest Reviews", desc: "Recent ratings weighted more heavily." },
  ];

  return (
    <div className="rounded-2xl border border-slate-700 p-4 bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Quality Score</h3>
        <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/40 text-emerald-300 border border-emerald-700/50">Current selection: {score}/100</span>
      </div>
      <div className="mt-3">
        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-purple-600" style={{ width: `${score}%` }} />
        </div>
        <div className="mt-2 text-xs text-slate-400">Higher score indicates a newer, more feature‑rich model with strong guest reviews and confirmed quality.</div>
      </div>
      <div className="grid md:grid-cols-5 gap-3 mt-4">
        {items.map((it) => (
          <div key={it.k} className="rounded-xl border border-slate-700 p-3 bg-slate-900/60">
            <div className="text-[11px] text-slate-400">{it.label}</div>
            <div className="text-xs mt-1">Weight {QUALITY_WEIGHTS[it.k] * 100}%</div>
            <div className="text-[11px] text-slate-500 mt-1">{it.desc}</div>
          </div>
        ))}
      </div>
      <div className="text-[11px] text-slate-500 mt-3">Scores are calculated by RVEEDOM’s algorithm and may update with inventory, verification, and new reviews.</div>
    </div>
  );
}

export default function RVTypesOverviewFlexSelector() {
  const [sizeKey, setSizeKey] = useState("L");
  const [tierKey, setTierKey] = useState("Standard");
  const [nights, setNights] = useState(4);
  const [deliveryMiles, setDeliveryMiles] = useState(30);
  const [showTests, setShowTests] = useState(false);
  const [qty, setQty] = useState(1);

  const size = useMemo(() => SIZES.find((s) => s.key === sizeKey), [sizeKey]);
  const tier = useMemo(() => TIERS.find((t) => t.key === tierKey), [tierKey]);

  const quote = useMemo(() => computeQuote({ sizeKey, tierKey, nights, deliveryMiles }), [sizeKey, tierKey, nights, deliveryMiles]);
  const marketQuote = useMemo(() => computeStandardQuote({ sizeKey, tierKey, nights, deliveryMiles }), [sizeKey, tierKey, nights, deliveryMiles]);
  const savings = Math.max(0, Math.round(marketQuote.total - quote.total));
  const savingsPct = marketQuote.total > 0 ? Math.round((savings / marketQuote.total) * 100) : 0;
  const qScore = computeQualityScore(sizeKey, tierKey);
  const totalWithQty = quote.total * qty;

  const testResults = useMemo(() => runPriceTests(), []);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100">
      {/* Header */}
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-cyan-400" /> Choose Your RV — Size & Quality
            </h1>
            <p className="text-slate-400 mt-2 max-w-2xl">
              Flex+ matches you with the best available RV based on size and quality. Compare Basic, Standard, and Premium — each reflects overall build, features, age, and guest‑verified quality.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 bg-slate-900 shadow-sm">
            <Gem className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium">Flex+ Program</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 pb-28 space-y-12">
        {/* Size Selector */}
        <Section title="Pick a Size" subtitle="From S to XXL — Travel Trailers, Fifth Wheels, and Class A options.">
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SIZES.map((s) => (
              <SizeCard key={s.key} size={s} active={sizeKey === s.key} onSelect={() => setSizeKey(s.key)} />
            ))}
          </div>
        </Section>

        {/* Tier Selector */}
        <Section title="Pick a Quality Level" subtitle="Basic (1 diamond), Standard (2), Premium (3). See how we score quality below.">
          <div className="grid md:grid-cols-3 gap-4">
            {TIERS.map((t) => (
              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.995 }} key={t.key} onClick={() => setTierKey(t.key)} className={`w-full rounded-2xl p-4 text-left border relative overflow-hidden ${tierKey === t.key ? "ring-2 ring-cyan-400 border-transparent" : "border-slate-700"} bg-slate-900`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${t.color} opacity-20 pointer-events-none`} />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <TierBadge tier={t} />
                      <span className="text-slate-400 text-xs">{t.note}</span>
                    </div>
                    <ul className="mt-3 text-sm text-slate-300 grid grid-cols-2 gap-x-6 gap-y-2">
                      {AMENITIES_BY_TIER[t.key].map((a) => (
                        <li key={a} className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> {a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-500">Quality Score</div>
                    <div className="text-sm font-semibold">{computeQualityScore(sizeKey, t.key)}</div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </Section>

        {/* Quality Explainer */}
        <QualityExplainer sizeKey={sizeKey} tierKey={tierKey} />

        {/* Live Preview & Price */}
        <Section title="Your Selection" subtitle="Sample photos & profile shown; actual RV will match your chosen size/quality and may vary.">
          <div className="grid lg:grid-cols-2 gap-6 items-start">
            {/* Visual Card */}
            <div className="rounded-3xl overflow-hidden border border-slate-700 bg-slate-900">
              <div className="aspect-[16/9] relative">
                <img src={SIZES.find((s)=>s.key===sizeKey)?.img} alt={size?.label} className="absolute inset-0 w-full h-full object-cover opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div className="text-white drop-shadow">
                    <div className="text-sm opacity-90">{size?.label} • {size?.length} • Sleeps {size?.sleeps}</div>
                    <div className="text-xs opacity-80">Rig Type: {size?.rig}</div>
                    <div className="flex items-center gap-2 mt-1">
                      {tier && <TierBadge tier={tier} />}
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-900/40 text-emerald-300 border border-emerald-700/50">Quality {qScore}</span>
                    </div>
                  </div>
                  <div className="text-white/90 text-right hidden md:block">
                    <div className="text-xs">Est. nightly</div>
                    <div className="text-2xl font-semibold tabular-nums">{formatUSD(Math.round(quote.nightly))}</div>
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="grid sm:grid-cols-3 gap-3 text-sm">
                  <div className="rounded-xl border border-slate-700 p-3 bg-slate-900/60">
                    <div className="text-slate-400 text-xs">Length</div>
                    <div className="flex items-center gap-2 mt-1"><Ruler className="w-4 h-4 text-slate-400" /> {size?.length}</div>
                  </div>
                  <div className="rounded-xl border border-slate-700 p-3 bg-slate-900/60">
                    <div className="text-slate-400 text-xs">Sleeps</div>
                    <div className="flex items-center gap-2 mt-1"><Users className="w-4 h-4 text-slate-400" /> {size?.sleeps}</div>
                  </div>
                  <div className="rounded-xl border border-slate-700 p-3 bg-slate-900/60">
                    <div className="text-slate-400 text-xs">Ideal For</div>
                    <div className="flex items-center gap-2 mt-1"><GaugeCircle className="w-4 h-4 text-slate-400" /> {PROFILE_BY_SIZE[size.key][0]}</div>
                  </div>
                </div>
                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-700 p-4 bg-slate-900/60">
                    <div className="text-xs text-slate-400">Level Amenities</div>
                    <ul className="mt-2 text-sm space-y-1">
                      {AMENITIES_BY_TIER[tier.key].map((a) => (
                        <li key={a} className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> {a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-700 p-4 bg-slate-900/60">
                    <div className="text-xs text-slate-400">Size Profile</div>
                    <ul className="mt-2 text-sm space-y-1">
                      {PROFILE_BY_SIZE[size.key].map((p) => (
                        <li key={p} className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400" /> {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Controls & Quote */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-700 p-4 bg-slate-900">
                <h3 className="font-semibold mb-3 flex items-center gap-2"><Info className="w-4 h-4 text-cyan-400" /> Trip Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <label className="flex flex-col gap-2">
                    <span className="text-slate-300">Nights</span>
                    <input type="range" min={1} max={30} value={nights} onChange={(e) => setNights(parseInt(e.target.value))} />
                    <div className="flex justify-between text-xs text-slate-500"><span>1</span><span>{nights}</span><span>30</span></div>
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="text-slate-300">Delivery Distance (mi)</span>
                    <input type="range" min={0} max={200} step={5} value={deliveryMiles} onChange={(e) => setDeliveryMiles(parseInt(e.target.value))} />
                    <div className="flex justify-between text-xs text-slate-500"><span>0</span><span>{deliveryMiles}</span><span>200</span></div>
                  </label>
                </div>
                <div className="mt-3 text-xs text-slate-500">Delivery priced at {formatUSD(DELIVERY_RATE_PER_MI)} per mile. Set to 0 if you will pickup.</div>
              </div>

              <PriceBreakdown quote={quote} marketQuote={marketQuote} nights={nights} savings={savings} savingsPct={savingsPct} />

              <div className="rounded-xl border border-slate-700 p-3 text-xs text-slate-400 bg-slate-900">
                <div className="font-semibold mb-1 text-slate-200">Notes</div>
                <ul className="list-disc ml-4 space-y-1">
                  <li>Pricing shown is Flex+ estimated; exact total may update with dates and availability.</li>
                  <li>Upgrades may be offered when inventory allows at no extra cost.</li>
                  <li>Damage deposit and insurance options are presented at checkout if applicable.</li>
                </ul>
              </div>

              {/* Dev test toggle */}
              <button onClick={() => setShowTests((v) => !v)} className="text-xs underline text-slate-400 flex items-center gap-1"><Bug className="w-3 h-3" /> {showTests ? "Hide" : "Show"} price tests</button>
              {showTests && (
                <div className="rounded-xl border border-slate-700 p-3 text-xs bg-slate-900">
                  <div className="font-semibold mb-2">Price Engine Tests</div>
                  <ul className="space-y-1">
                    {testResults.map((r) => (
                      <li key={r.name} className={r.pass ? "text-emerald-300" : "text-rose-300"}>
                        {r.pass ? "PASS" : "FAIL"} — {r.name} (nightly {formatUSD(Math.round(r.nightly))}, expected {formatUSD(Math.round(r.expectedNightly))})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Section>

        {/* Full Matrix — Sizes x Levels */}
        <Section title="Compare the Full Matrix" subtitle="Click any combo to update your selection.">
          <div className="overflow-x-auto rounded-2xl border border-slate-700 bg-slate-900">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-800 text-slate-300">
                  <th className="text-left p-3">Size</th>
                  {TIERS.map((t) => (
                    <th key={t.key} className="text-left p-3">
                      <div className="flex items-center gap-2"><TierBadge tier={t} /></div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIZES.map((s) => (
                  <tr key={s.key} className="border-t border-slate-700">
                    <td className="p-3">
                      <div className="font-medium">{s.label}</div>
                      <div className="text-xs text-slate-400">{s.length} • Sleeps {s.sleeps} • {s.rig}</div>
                    </td>
                    {TIERS.map((t) => {
                      const nightly = Math.round(BASE_RATES[s.key] * TIER_MULTIPLIER[t.key]);
                      const marketNightly = Math.round(STANDARD_BASE_RATES[s.key] * STANDARD_TIER_MULTIPLIER[t.key]);
                      const perNightSave = Math.max(0, marketNightly - nightly);
                      const isActive = sizeKey === s.key && tierKey === t.key;
                      return (
                        <td key={t.key} className="p-3 align-top">
                          <button onClick={() => { setSizeKey(s.key); setTierKey(t.key); }} className={`w-full text-left rounded-xl border px-3 py-2 transition ${isActive ? 'border-cyan-400 ring-2 ring-cyan-300 bg-slate-900' : 'border-slate-700 hover:bg-slate-800'}`}>
                            <div className="font-medium tabular-nums">{formatUSD(nightly)} / night</div>
                            <div className="text-[11px] text-slate-400">Setup {formatUSD(SETUP_FEE)} • Cleaning {formatUSD(CLEANING_FEE)} • Service 9%</div>
                            {perNightSave > 0 && (<div className="mt-1 text-[11px] text-emerald-300">Save {formatUSD(perNightSave)}/night with Flex+</div>)}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Visual Style by Level */}
        <Section title="Visual Style by Level" subtitle="Here’s the vibe you can expect. Actual units vary by availability.">
          <div className="grid md:grid-cols-3 gap-4">
            {TIERS.map((t) => (
              <div key={t.key} className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-900">
                <div className={`h-36 bg-gradient-to-br ${t.color} opacity-70`} />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <TierBadge tier={t} />
                    <ImageIcon className="w-4 h-4 text-slate-400" />
                  </div>
                  <p className="text-sm text-slate-300 mt-2">{t.note}. Premium emphasizes refined finishes and a modern look.</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Explore Options (List View) */}
        <Section title="Explore Options — List View" subtitle="Scroll through examples for each Size × Level combo. Click Book to apply the selection.">
          <div className="space-y-3">
            {SIZES.map((s) => (
              <div key={`group-${s.key}`} className="space-y-3">
                <div className="text-sm font-semibold text-slate-300 mt-4">{s.label} • {s.rig}</div>
                {TIERS.map((t) => {
                  const selected = s.key === sizeKey && t.key === tierKey;
                  return (
                    <OptionListCard key={`${s.key}-${t.key}`} size={s} tier={t} selected={selected} onSelect={() => { setSizeKey(s.key); setTierKey(t.key); if (typeof window !== 'undefined') { const el = document.getElementById('stickyCheckout'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'end' }); } }} />
                  );
                })}
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* Sticky Checkout Bar */}
      <div id="stickyCheckout" className="fixed bottom-0 inset-x-0 z-40 backdrop-blur bg-slate-900/90 border-t border-slate-700">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">Selected</div>
            <div className="text-base md:text-lg font-semibold flex flex-wrap items-center gap-2">
              {size?.label} <span className="hidden sm:inline">•</span> {tier && <TierBadge tier={tier} />} <span className="hidden md:inline text-emerald-300 font-medium">Save {formatUSD(savings)} ({savingsPct}%)</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 border rounded-lg px-2 py-1 bg-slate-800 border-slate-700">
              <span className="text-[11px] text-slate-400 mr-1">Qty</span>
              <button aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-1 rounded hover:bg-slate-700"><Minus className="w-4 h-4" /></button>
              <div className="w-8 text-center tabular-nums text-sm">{qty}</div>
              <button aria-label="Increase" onClick={() => setQty((q) => q + 1)} className="p-1 rounded hover:bg-slate-700"><Plus className="w-4 h-4" /></button>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-slate-400">Est. Total (x{qty})</div>
              <div className="text-xl font-semibold tabular-nums">{formatUSD(Math.round(totalWithQty))}</div>
            </div>
            <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.995 }} className="rounded-xl px-4 py-3 font-semibold text-slate-100 bg-slate-800 border border-slate-700">
              <span className="inline-flex items-center gap-2"><ShoppingCart className="w-4 h-4" /> Add to Cart</span>
            </motion.button>
            <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.995 }} className="rounded-xl px-6 py-3 font-semibold text-white bg-gradient-to-r from-cyan-500 to-fuchsia-600 shadow-lg">Select & Continue</motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Price Engine ----------
function computeQuote({ sizeKey, tierKey, nights, deliveryMiles, baseRates = BASE_RATES, tierMultipliers = TIER_MULTIPLIER }) {
  const baseNightly = baseRates[sizeKey] ?? 0;
  const tierMult = tierMultipliers[tierKey] ?? 1;
  const nightly = baseNightly * tierMult;
  const lodgingSubtotal = nightly * nights;
  const deliveryFee = deliveryMiles > 0 ? deliveryMiles * DELIVERY_RATE_PER_MI : 0;
  const fixedFees = SETUP_FEE + CLEANING_FEE;
  const preService = lodgingSubtotal + deliveryFee + fixedFees;
  const serviceFee = preService * SERVICE_FEE_RATE;
  const total = preService + serviceFee;
  return { nightly, lodgingSubtotal, deliveryFee, fixedFees, serviceFee, total };
}
function computeStandardQuote(params) {
  return computeQuote({ ...params, baseRates: STANDARD_BASE_RATES, tierMultipliers: STANDARD_TIER_MULTIPLIER });
}

// ---------- Profiles & Amenity Data ----------
const AMENITIES_BY_TIER = {
  Basic: [
    "Clean & comfortable",
    "Core essentials provided",
    "Well‑maintained systems",
    "Reliable climate control",
  ],
  Standard: [
    "Newer model or finish",
    "Additional comfort touches",
    "Convenience‑focused amenities",
    "Refined interior details",
  ],
  Premium: [
    "High comfort standard",
    "Feature‑forward package",
    "Modern interiors & finishes",
    "Exceptional overall condition",
  ],
};

const PROFILE_BY_SIZE = {
  S: ["Best for 1–2 travelers", "Ultra‑easy to tow/park", "Great fuel economy"],
  M: ["Comfort for small families", "Easy setup, intuitive systems", "Versatile floorplans"],
  L: ["Room for 4–6", "Separate sleeping areas", "Larger tanks for boondocking"],
  XL: ["Spacious living area", "Slide‑outs & full galley", "Ideal for week+ trips"],
  XXL: ["Residential feel", "Multiple sleeping zones", "Perfect for long stays & groups"],
};

const SAMPLE_IMAGES_BY_SIZE = {
  S: [
    `${IMG_BASE}/sizes-S-small-1.webp`,
    `${IMG_BASE}/sizes-S-small-2.webp`,
    `${IMG_BASE}/sizes-S-small-3.webp`,
  ],
  M: [
    `${IMG_BASE}/sizes-M-medium-1.webp`,
    `${IMG_BASE}/sizes-M-medium-2.webp`,
    `${IMG_BASE}/sizes-M-medium-3.webp`,
  ],
  L: [
    `${IMG_BASE}/sizes-L-large-1.webp`,
    `${IMG_BASE}/sizes-L-large-2.webp`,
    `${IMG_BASE}/sizes-L-large-3.webp`,
  ],
  XL: [
    `${IMG_BASE}/sizes-XL-extralarge-1.webp`,
    `${IMG_BASE}/sizes-XL-extralarge-2.webp`,
    `${IMG_BASE}/sizes-XL-extralarge-3.webp`,
  ],
  XXL: [
    `${IMG_BASE}/sizes-XXL-ultimate-1.webp`,
    `${IMG_BASE}/sizes-XXL-ultimate-2.webp`,
    `${IMG_BASE}/sizes-XXL-ultimate-3.webp`,
  ],
};
