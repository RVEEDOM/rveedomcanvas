"use client";

import React, { useMemo, useState, cloneElement, isValidElement } from "react";

// ---------------------------------------------
// Local lightweight replacements (no externals)
// ---------------------------------------------

// 1) Motion shims (replace framer-motion)
const AnimatePresence = ({ children }) => <>{children}</>;
const motion = {
  div: ({ children, ...props }) => <div {...props}>{children}</div>,
};

// 2) Minimal UI kit (replaces shadcn/ui)
const cx = (...classes) => classes.filter(Boolean).join(" ");

const Button = ({
  className = "",
  variant = "default",
  asChild = false,
  children,
  ...props
}) => {
  const base = "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition border focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    default: "bg-black text-white border-black hover:opacity-90",
    outline: "bg-transparent text-zinc-900 dark:text-zinc-50 border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60",
    ghost: "bg-transparent border-transparent text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60",
  };
  const cls = cx(base, variants[variant] || variants.default, className);
  if (asChild && isValidElement(children)) {
    return cloneElement(children, { className: cx(children.props.className, cls) });
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
};

const Card = ({ className = "", children, ...props }) => (
  <div className={cx("rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900", className)} {...props}>
    {children}
  </div>
);
const CardContent = ({ className = "", children, ...props }) => (
  <div className={cx("p-4", className)} {...props}>{children}</div>
);

const Input = ({ className = "", ...props }) => (
  <input
    className={cx(
      "w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm",
      className
    )}
    {...props}
  />
);

const Textarea = ({ className = "", ...props }) => (
  <textarea
    className={cx(
      "w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm min-h-[100px]",
      className
    )}
    {...props}
  />
);

const Label = ({ className = "", children, ...props }) => (
  <label className={cx("text-sm font-medium", className)} {...props}>{children}</label>
);

const Switch = ({ checked = false, onCheckedChange = () => {}, className = "" }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onCheckedChange(!checked)}
    className={cx(
      "relative inline-flex h-6 w-11 items-center rounded-full transition",
      checked ? "bg-black" : "bg-zinc-300 dark:bg-zinc-700",
      className
    )}
  >
    <span
      className={cx(
        "inline-block h-5 w-5 transform rounded-full bg-white transition",
        checked ? "translate-x-5" : "translate-x-1"
      )}
    />
  </button>
);

const Slider = ({ defaultValue = [50], min = 0, max = 100, step = 1, onValueChange = () => {} }) => {
  const [val, setVal] = useState(defaultValue[0]);
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={val}
      onChange={(e) => {
        const v = Number(e.target.value);
        setVal(v);
        onValueChange([v]);
      }}
      className="w-full"
    />
  );
};

// 3) Tiny local icon set (replaces lucide-react)
const makeIcon = (d) => (props) => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    {d}
  </svg>
);
const Path = ({ d }) => <path d={d} />;
const Circle = (p) => <circle {...p} />;
const Rect = (p) => <rect {...p} />;

const CheckCircle2 = makeIcon([
  <Circle key="c" cx="12" cy="12" r="10"/>,
  <Path key="p" d="M9 12l2 2 4-4"/>,
]);
const Rocket = makeIcon([<Path key="p" d="M5 13l4-4 6-2 2 6-4 4-6 2 2-6z"/>]);
const Handshake = makeIcon([<Path key="p" d="M3 12l4 4 4-4 4 4 4-4"/>]);
const Plus = makeIcon([<Path key="p" d="M12 5v14M5 12h14"/>]);
const ArrowRight = makeIcon([<Path key="p" d="M5 12h14M13 5l7 7-7 7"/>]);
const BarChart3 = makeIcon([<Rect key="r1" x="3" y="10" width="4" height="10"/>, <Rect key="r2" x="10" y="4" width="4" height="16"/>, <Rect key="r3" x="17" y="7" width="4" height="13"/>]);
const ShieldCheck = makeIcon([<Path key="p1" d="M12 2l7 4v6a9 9 0 0 1-7 9 9 9 0 0 1-7-9V6z"/>, <Path key="p2" d="M9 12l2 2 4-4"/>]);
const Stars = makeIcon([<Path key="p" d="M12 2l2 6h6l-4.5 3.5L17 18l-5-3-5 3 1.5-6.5L4 8h6z"/>]);
const ChevronRight = makeIcon([<Path key="p" d="M9 18l6-6-6-6"/>]);
const X = makeIcon([<Path key="p" d="M18 6L6 18M6 6l12 12"/>]);
const HelpCircle = makeIcon([<Circle key="c" cx="12" cy="12" r="10"/>, <Path key="p" d="M9.1 9a3 3 0 1 1 3.9 3v1"/>, <Circle key="c2" cx="12" cy="17" r=".5"/>]);
const Building2 = makeIcon([<Rect key="r" x="4" y="3" width="16" height="18" rx="2"/>, <Path key="p" d="M9 7h6M9 11h6M9 15h6"/>]);
const CalendarClock = makeIcon([<Rect key="r" x="3" y="4" width="18" height="18" rx="2"/>, <Path key="p1" d="M16 2v4M8 2v4"/>, <Path key="p2" d="M12 14v4l3 1"/>]);
const DollarSign = makeIcon([<Path key="p" d="M12 1v22M17 5a4 4 0 0 0-4-2H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6h-6a4 4 0 0 1-4-2"/>]);
const Upload = makeIcon([<Path key="p" d="M12 16V4M7 9l5-5 5 5M5 20h14"/>]);
const MapPin = makeIcon([<Path key="p" d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10z"/>, <Circle key="c" cx="12" cy="11" r="3"/>]);
const ImageIcon = makeIcon([<Rect key="r" x="3" y="5" width="18" height="14" rx="2"/>, <Circle key="c" cx="8" cy="10" r="2"/>, <Path key="p" d="M21 19l-7-7-4 4-2-2-5 5"/>]);
const User = makeIcon([<Circle key="c" cx="12" cy="7" r="4"/>, <Path key="p" d="M5.5 21a8.38 8.38 0 0 1 13 0"/>]);
const Phone = makeIcon([<Path key="p" d="M22 16.92V21a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.07 12.8 19.8 19.8 0 0 1 0 4.18 2 2 0 0 1 2 2h4.09a2 2 0 0 1 2 1.72 12.7 12.7 0 0 0 .7 2.81 2 2 0 0 1-.45 2L7 10a16 16 0 0 0 7 7l1.47-1.34a2 2 0 0 1 2-.45 12.7 12.7 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>]);
const Mail = makeIcon([<Rect key="r" x="3" y="5" width="18" height="14" rx="2"/>, <Path key="p" d="M3 7l9 6 9-6"/>]);
const Ship = makeIcon([<Path key="p" d="M3 19l3-9h12l3 9M3 19h18M7 10V5h10v5"/>]);
const Van = makeIcon([<Rect key="r" x="3" y="8" width="15" height="9" rx="2"/>, <Circle key="c1" cx="7" cy="18" r="2"/>, <Circle key="c2" cx="16" cy="18" r="2"/>]);
const ClipboardList = makeIcon([<Rect key="r" x="8" y="3" width="8" height="4" rx="1"/>, <Rect key="r2" x="4" y="7" width="16" height="14" rx="2"/>, <Path key="p1" d="M8 12h8M8 16h8"/>]);
const Globe2 = makeIcon([<Circle key="c" cx="12" cy="12" r="10"/>, <Path key="p1" d="M2 12h20"/>, <Path key="p2" d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"/>]);
const Layers = makeIcon([<Path key="p1" d="M12 2l10 6-10 6L2 8z"/>, <Path key="p2" d="M2 12l10 6 10-6"/>]);
const Lock = makeIcon([<Rect key="r" x="4" y="11" width="16" height="10" rx="2"/>, <Path key="p" d="M8 11V7a4 4 0 1 1 8 0v4"/>]);
const Sparkles = makeIcon([<Path key="p1" d="M12 2l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>, <Path key="p2" d="M18 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>]);

// ---------------------------------------------
// Local helper components
// ---------------------------------------------
const Section = ({ id, className = "", children }) => (
  <section id={id} className={`w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700">{children}</span>
);

const Kpi = ({ label, value, sub }) => (
  <Card className="rounded-2xl shadow-sm">
    <CardContent className="p-5">
      <div className="text-sm text-zinc-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {sub && <div className="text-xs text-zinc-500 mt-1">{sub}</div>}
    </CardContent>
  </Card>
);

// ---------------------------------------------
// Typeform-like Multi-Step Form (no-login, modal)
// ---------------------------------------------
const stepsSchema = [
  { key: "owner", title: "Your Info", icon: <User className="w-5 h-5" />, fields: [
      { key: "fullName", label: "Full name", type: "text", placeholder: "Taylor Morgan" },
      { key: "email", label: "Email", type: "email", placeholder: "you@company.com" },
      { key: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 555-5555" },
    ] },
  { key: "asset", title: "Asset Basics", icon: <Layers className="w-5 h-5" />, fields: [
      { key: "assetType", label: "Asset Type", type: "select", options: ["Travel Trailer","Fifth Wheel","Class C","Class B / Campervan","Class A","Pontoon Boat","Center Console","Sailboat","Yacht"], placeholder: "Choose type" },
      { key: "makeModel", label: "Make & Model", type: "text", placeholder: "Airstream Globetrotter 27FB" },
      { key: "year", label: "Year", type: "number", placeholder: "2021" },
    ] },
  { key: "location", title: "Location & Delivery", icon: <MapPin className="w-5 h-5" />, fields: [
      { key: "baseLocation", label: "Base location (City, State)", type: "text", placeholder: "Lexington, KY" },
      { key: "deliveryRadius", label: "Delivery radius (miles)", type: "range", min: 5, max: 250, step: 5, defaultValue: 50 },
      { key: "hasTowing", label: "Includes delivery/setup?", type: "switch", defaultValue: true },
    ] },
  { key: "availability", title: "Availability", icon: <CalendarClock className="w-5 h-5" />, fields: [
      { key: "availabilityNotes", label: "Typical availability or blackout dates", type: "textarea", placeholder: "e.g., Available most weekdays; blocked 9/18–9/25" },
      { key: "minNights", label: "Minimum nights", type: "number", placeholder: "2" },
    ] },
  { key: "media", title: "Photos & Media", icon: <ImageIcon className="w-5 h-5" />, fields: [
      { key: "photoUrls", label: "Image URLs (comma separated)", type: "textarea", placeholder: "https://... , https://..." },
      { key: "videoUrl", label: "Video URL (optional)", type: "text", placeholder: "https://..." },
    ] },
  { key: "pricing", title: "Target Pricing", icon: <DollarSign className="w-5 h-5" />, fields: [
      { key: "weekdayRate", label: "Weekday target (USD)", type: "number", placeholder: "150" },
      { key: "weekendRate", label: "Weekend target (USD)", type: "number", placeholder: "175" },
      { key: "longTerm", label: "Open to long-term stays?", type: "switch", defaultValue: true },
    ] },
  { key: "policies", title: "Policies", icon: <ShieldCheck className="w-5 h-5" />, fields: [
      { key: "pets", label: "Pet friendly?", type: "switch", defaultValue: false },
      { key: "smoking", label: "No smoking", type: "switch", defaultValue: true },
      { key: "notes", label: "Anything else we should know?", type: "textarea", placeholder: "Damage deposit, special features, etc." },
    ] },
  { key: "review", title: "Review & Submit", icon: <CheckCircle2 className="w-5 h-5" />, fields: [] },
];

function TypeformModal({ open, onClose }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ deliveryRadius: 50 });
  const total = stepsSchema.length;
  const current = stepsSchema[step];

  const progress = ((step + 1) / total) * 100;

  const handleFieldChange = (key, value) => setData((d)=>({ ...d, [key]: value }));
  const next = () => setStep((s)=> Math.min(s+1, total-1));
  const prev = () => setStep((s)=> Math.max(s-1, 0));

  const submit = () => {
    setStep(total); // success view
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div className="relative z-[101] w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <Pill><Sparkles className="w-4 h-4"/> Add Asset</Pill>
                <div className="text-sm text-zinc-500">No login required</div>
              </div>
              <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800" onClick={onClose}><X className="w-5 h-5"/></button>
            </div>

            {/* Progress */}
            <div className="px-6 pt-4">
              <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-2 bg-black dark:bg-white" style={{ width: `${Math.min(progress,100)}%` }} />
              </div>
              <div className="mt-2 text-xs text-zinc-500">{step < total ? `${current.title}` : "Submitted"}</div>
            </div>

            {/* Content */}
            <div className="px-6 py-6 space-y-6">
              {step < total && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800">{current.icon}</div>
                    <h3 className="text-xl font-semibold">{current.title}</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {current.fields.map((f)=>{
                      const common = {
                        id: f.key,
                        value: typeof data[f.key] === "undefined" ? (f.type === "switch" ? f.defaultValue : "") : data[f.key],
                        onChange: (e)=> handleFieldChange(f.key, e?.target ? e.target.value : e),
                      };

                      if (f.type === "textarea") return (
                        <div key={f.key} className="sm:col-span-2">
                          <Label htmlFor={f.key}>{f.label}</Label>
                          <Textarea id={f.key} placeholder={f.placeholder} value={data[f.key]||""} onChange={(e)=>handleFieldChange(f.key, e.target.value)} className="mt-1" />
                        </div>
                      );

                      if (f.type === "switch") return (
                        <div key={f.key} className="flex items-center justify-between p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                          <div className="text-sm font-medium">{f.label}</div>
                          <Switch checked={!!data[f.key]} onCheckedChange={(v)=>handleFieldChange(f.key, v)} />
                        </div>
                      );

                      if (f.type === "range") return (
                        <div key={f.key} className="sm:col-span-2">
                          <Label htmlFor={f.key}>{f.label}</Label>
                          <div className="mt-2">
                            <Slider defaultValue={[f.defaultValue||50]} min={f.min} max={f.max} step={f.step} onValueChange={(arr)=>handleFieldChange(f.key, arr[0])} />
                          </div>
                          <div className="text-xs text-zinc-500 mt-1">{data[f.key] ?? f.defaultValue} miles</div>
                        </div>
                      );

                      if (f.type === "select") return (
                        <div key={f.key}>
                          <Label htmlFor={f.key}>{f.label}</Label>
                          <select id={f.key} className="mt-1 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2" value={data[f.key]||""} onChange={(e)=>handleFieldChange(f.key, e.target.value)}>
                            <option value="">{f.placeholder||"Select"}</option>
                            {f.options.map((o)=>(<option key={o} value={o}>{o}</option>))}
                          </select>
                        </div>
                      );

                      return (
                        <div key={f.key}>
                          <Label htmlFor={f.key}>{f.label}</Label>
                          <Input id={f.key} type={f.type||"text"} placeholder={f.placeholder} className="mt-1" {...common} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {step >= total && (
                <div className="text-center py-10">
                  <CheckCircle2 className="w-14 h-14 mx-auto" />
                  <h3 className="mt-4 text-2xl font-semibold">Submission received!</h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-300">Our team will review your asset and email you next steps. Once approved, you’ll get secure access to your Owner Portal.</p>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <a className="underline text-sm" href="#owner-portal-preview">See Owner Portal preview</a>
                    <span className="text-zinc-400">•</span>
                    <a className="underline text-sm" href="#venture-partner">Explore Venture Partner</a>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {step < total && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-200 dark:border-zinc-800">
                <Button variant="ghost" onClick={prev} disabled={step===0}>Back</Button>
                {step === total-1 ? (
                  <Button onClick={submit} className="gap-2">Submit <ArrowRight className="w-4 h-4"/></Button>
                ): (
                  <Button onClick={next} className="gap-2">Next <ArrowRight className="w-4 h-4"/></Button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------------------------------------------
// Main Page
// ---------------------------------------------
export default function VenturePartnerOnboarding() {
  const [modalOpen, setModalOpen] = useState(false);
  const [route, setRoute] = useState('home');

  const navTo = (r) => setRoute(r);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900 text-zinc-900 dark:text-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800">
        <Section className="py-3 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-black text-white">RV</span>
            RVEEDOM
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-600 dark:text-zinc-300">
            <a href="#how-it-works">How it works</a>
            <a href="#owner-portal-preview">Owner Portal</a>
            <a href="#venture-partner">Venture Partner</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex" asChild>
              <a href="https://www.figma.com/proto/fpWtSpw77c06jFqKoBpRc1/RVEEDOM-Landing-Page?node-id=0-1" target="_blank" rel="noreferrer">Figma</a>
            </Button>
            <Button className="gap-2" onClick={()=>setModalOpen(true)}>
              <Plus className="w-4 h-4"/> Add Asset
            </Button>
          </div>
        </Section>
      </header>

      {route === 'home' && (
        <main>
          {/* Hero */}
          <Section className="pt-16 pb-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <Pill><Stars className="w-4 h-4"/> List your RV or Boat in minutes</Pill>
                <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight">Earn more, stress less.<br/>We bring the bookings, you keep the profits.</h1>
                <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">Start with a simple asset submission. We review and, if approved, unlock your Owner Portal for full transparency, pricing intelligence, and hands-off management options.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button className="gap-2" onClick={()=>setModalOpen(true)}>
                    <Plus className="w-4 h-4"/> Add Asset
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={()=>navTo('vp')}>
                    <Handshake className="w-4 h-4"/> Apply to Become a VP
                  </Button>
                </div>
                <div className="mt-6 flex items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
                  <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Insurance guidance</div>
                  <div className="flex items-center gap-2"><BarChart3 className="w-4 h-4"/> Smart pricing</div>
                  <div className="flex items-center gap-2"><Rocket className="w-4 h-4"/> Fast onboarding</div>
                </div>
              </div>
              <div>
                <Card className="rounded-3xl shadow-xl">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      <Kpi label="Avg. Occupancy" value="68%" sub="Rolling 90 days"/>
                      <Kpi label="Owner Payout" value="93.7%" sub="Flex+ eligible"/>
                      <Kpi label="Avg. Review" value="4.9★" sub="Guest ratings"/>
                      <Kpi label="Setup Time" value="< 5 min" sub="To submit"/>
                    </div>
                    <div className="mt-6 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm">
                      <div className="font-medium mb-2">What you’re signing up for</div>
                      <ul className="list-disc ml-5 space-y-1 text-zinc-600 dark:text-zinc-300">
                        <li>Simple asset submission — no login required.</li>
                        <li>We review fit & quality. If approved, you receive Owner Portal access.</li>
                        <li>Start receiving booking opportunities (opt into full-service management anytime).</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Section>

          {/* How it works */}
          <Section id="how-it-works" className="py-14">
            <h2 className="text-3xl font-bold">How it works</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {[{
                icon: <ClipboardList className="w-5 h-5"/>,
                title: "1) Submit your asset",
                desc: "Tell us about your RV/boat, location, and availability. Add photos or a quick video.",
              },{
                icon: <ShieldCheck className="w-5 h-5"/>,
                title: "2) Review & approval",
                desc: "We check quality, safety, and market fit. If approved, we enable your Owner Portal.",
              },{
                icon: <Rocket className="w-5 h-5"/>,
                title: "3) Start getting bookings",
                desc: "We match you to demand and can manage everything end-to-end if you prefer.",
              }].map((s,i)=> (
                <Card key={i} className="rounded-2xl">
                  <CardContent className="p-6">
                    <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 inline-flex">{s.icon}</div>
                    <h3 className="mt-4 font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{s.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="gap-2" onClick={()=>setModalOpen(true)}><Plus className="w-4 h-4"/> Add Asset</Button>
              <Button variant="outline" onClick={()=>navTo('vp')} className="gap-2"><Handshake className="w-4 h-4"/> Apply to Become a VP</Button>
            </div>
          </Section>

          {/* Owner Portal Preview */}
          <Section id="owner-portal-preview" className="py-14">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold">Owner Portal preview</h2>
              <a className="text-sm underline" href="https://chatgpt.com/canvas/shared/68b81d917d088191a5053d1798bf9b5b" target="_blank" rel="noreferrer">Open tentative dashboard</a>
            </div>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <Card className="rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3"><BarChart3 className="w-5 h-5"/><h3 className="font-semibold">Performance</h3></div>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Occupancy, revenue, ADR, and pipeline. Export-ready reports.</p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Kpi label="This month" value="$4,320"/>
                    <Kpi label="Occupancy" value="72%"/>
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3"><CalendarClock className="w-5 h-5"/><h3 className="font-semibold">Calendar & Jobs</h3></div>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Accept/auto-accept bookings, delivery windows, and maintenance holds.</p>
                  <ul className="mt-3 text-sm list-disc ml-5 space-y-1 text-zinc-600 dark:text-zinc-300">
                    <li>Smart matching via Flex+ tiers</li>
                    <li>Driver logistics & proof-of-setup</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3"><DollarSign className="w-5 h-5"/><h3 className="font-semibold">Financials</h3></div>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">Transparent payouts, statements, and tax-ready exports.</p>
                  <ul className="mt-3 text-sm list-disc ml-5 space-y-1 text-zinc-600 dark:text-zinc-300">
                    <li>Owner share up to 93.7% with Flex+</li>
                    <li>Real-time ledger and balance</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </Section>

          {/* Venture Partner Promo */}
          <Section id="venture-partner" className="py-14">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <Pill><Handshake className="w-4 h-4"/> Venture Partner (VP)</Pill>
                <h2 className="mt-3 text-3xl font-bold">Full-service management & premium perks</h2>
                <p className="mt-3 text-zinc-600 dark:text-zinc-300">When you’re ready, level up to VP. We handle marketing, pricing, delivery logistics, guest support, and lifecycle management — from purchase power to resale.</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                  <li className="flex gap-2"><ShieldCheck className="w-4 h-4 mt-0.5"/> Priority bookings and quality controls</li>
                  <li className="flex gap-2"><Rocket className="w-4 h-4 mt-0.5"/> Dedicated success manager</li>
                  <li className="flex gap-2"><BarChart3 className="w-4 h-4 mt-0.5"/> AI-powered pricing & demand insights</li>
                  <li className="flex gap-2"><Building2 className="w-4 h-4 mt-0.5"/> Purchase → Operate → Resell lifecycle support</li>
                </ul>
                <div className="mt-6 flex gap-3">
                  <Button className="gap-2" onClick={()=>navTo('vp')}>
                    Apply to Become a VP <ArrowRight className="w-4 h-4"/>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="https://chatgpt.com/canvas/shared/68b0a72e5dcc81919336e55eeb94e45c" target="_blank" rel="noreferrer">See sample content</a>
                  </Button>
                </div>
              </div>
              <div>
                <Card className="rounded-3xl">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3"><Globe2 className="w-5 h-5"/><h3 className="font-semibold">What’s included</h3></div>
                    <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800">Marketing engine & SEO</div>
                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800">Distribution to OTAs</div>
                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800">Disaster relief funnels</div>
                      <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800">Driver network & QA</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Section>

          {/* FAQ */}
          <Section id="faq" className="py-14">
            <h2 className="text-3xl font-bold">Owner FAQ</h2>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              {[{
                q: "Do I need an account to submit my asset?",
                a: "No. Click ‘Add Asset’, complete the quick Typeform-style flow, and we’ll email you next steps.",
              },{
                q: "What happens after I submit?",
                a: "We review quality, safety, and market fit within a few business days. If approved, we’ll provision your Owner Portal.",
              },{
                q: "Can you handle everything for me?",
                a: "Yes. Our full-service Venture Partner program can manage your listing end-to-end, including logistics and guest support.",
              },{
                q: "How much do I earn?",
                a: "Flex+ owners can receive up to 93.7% of booking revenue. Final payout varies by program and services selected.",
              }].map((f,i)=> (
                <Card key={i} className="rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3"><HelpCircle className="w-5 h-5"/><h3 className="font-semibold">{f.q}</h3></div>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{f.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>

          {/* Footer */}
          <footer className="border-t border-zinc-200 dark:border-zinc-800">
            <Section className="py-10 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2"><Lock className="w-4 h-4"/> We value your privacy</div>
                <div className="flex items-center gap-4">
                  <a className="underline" href="https://devinesailing.com/" target="_blank" rel="noreferrer">Devine Sailing (sample exp)</a>
                  <a className="underline" href="https://www.figma.com/design/fpWtSpw77c06jFqKoBpRc1/RVEEDOM-Landing-Page?node-id=0-1&m=dev" target="_blank" rel="noreferrer">Design file</a>
                </div>
              </div>
            </Section>
          </footer>
        </main>
      )}

      {route === 'vp' && (
        <main>
          <Section className="pt-16 pb-12">
            <button className="text-sm underline" onClick={()=>navTo('home')}>← Back to listing</button>
            <div className="mt-4 grid md:grid-cols-2 gap-10 items-start">
              <div>
                <Pill><Handshake className="w-4 h-4"/> Venture Partner Application</Pill>
                <h1 className="mt-4 text-4xl font-extrabold leading-tight">Partner with RVEEDOM for premium, hands-off returns</h1>
                <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-300">We combine purchase power, marketing, and full lifecycle management. You focus on ownership; we handle the operations.</p>
                <div className="mt-6 grid gap-4">
                  {[{
                    t: "Acquisition assistance",
                    d: "Leverage our network to source, inspect, and negotiate your next RV/boat.",
                  },{
                    t: "Operations & logistics",
                    d: "Delivery, setup, drivers, and QA — monitored with photo/video verification.",
                  },{
                    t: "Demand generation",
                    d: "Own the funnel with SEO, content, disaster relief campaigns, and OTA distribution.",
                  },{
                    t: "Lifecycle & resale",
                    d: "We optimize throughout ownership and help you exit at top value.",
                  }].map((x,i)=> (
                    <div key={i} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 mt-0.5"/>
                      <div>
                        <div className="font-medium">{x.t}</div>
                        <div className="text-sm text-zinc-600 dark:text-zinc-300">{x.d}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex gap-3">
                  <Button className="gap-2" onClick={()=>setModalOpen(true)}>Start by Listing an Asset <ArrowRight className="w-4 h-4"/></Button>
                  <Button variant="outline" asChild>
                    <a href="#vp-apply">Apply to Become a VP</a>
                  </Button>
                </div>
              </div>
              <Card className="rounded-3xl">
                <CardContent className="p-6">
                  <div className="font-semibold">VP Application (short form)</div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">No commitment. We’ll follow up with a strategy call.</p>
                  <div className="mt-4 grid gap-3">
                    <Label htmlFor="vp-name">Full name</Label>
                    <Input id="vp-name" placeholder="Alex Rivera"/>
                    <Label htmlFor="vp-email">Email</Label>
                    <Input id="vp-email" type="email" placeholder="alex@domain.com"/>
                    <Label htmlFor="vp-assets"># of assets (current/planned)</Label>
                    <Input id="vp-assets" type="number" placeholder="1"/>
                    <Label htmlFor="vp-notes">Notes</Label>
                    <Textarea id="vp-notes" placeholder="Tell us your goals..."/>
                    <Button id="vp-apply" className="mt-2">Submit application</Button>
                    <div className="text-xs text-zinc-500">Submitting this form does not create an account. We’ll email you next steps.</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </Section>
        </main>
      )}

      {/* Modal */}
      <TypeformModal open={modalOpen} onClose={()=>setModalOpen(false)} />
    </div>
  );
}
