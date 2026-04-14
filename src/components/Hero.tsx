"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

/* ─── Stamp data ─────────────────────────────────────────────────── */
const STAMPS = [
  { place: "Cairo, Egypt",      date: "MAR 2025", emoji: "🏛️", from: "#b45309", to: "#92400e", rot: -14, x: -190, y: -60,  delay: 0.9  },
  { place: "Paris, France",     date: "FEB 2025", emoji: "🗼", from: "#1d4ed8", to: "#1e1b4b", rot:  10, x:  190, y: -80,  delay: 1.1  },
  { place: "Tokyo, Japan",      date: "JAN 2025", emoji: "⛩️", from: "#be123c", to: "#831843", rot:  -7, x: -210, y:  170, delay: 1.25 },
  { place: "New York, USA",     date: "DEC 2024", emoji: "🗽", from: "#065f46", to: "#134e4a", rot:  12, x:  200, y:  150, delay: 1.4  },
];

/* ─── Single floating stamp card ─────────────────────────────────── */
function StampCard({
  place, date, emoji, from, to, rot, x, y, delay,
}: (typeof STAMPS)[0]) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4, rotate: rot - 20, x, y }}
      animate={{ opacity: 1, scale: 1,   rotate: rot,      x, y }}
      transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.12, rotate: 0, zIndex: 20 }}
      className="absolute cursor-pointer select-none"
      style={{ translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="w-[120px] h-[148px] rounded-2xl relative overflow-hidden shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${from}, ${to})`,
          boxShadow: `0 24px 60px rgba(0,0,0,0.5), 0 0 30px rgba(86,225,232,0.15)`,
          border: "1.5px solid rgba(255,255,255,0.15)",
        }}
      >
        {/* perforated inner border */}
        <div className="absolute inset-[7px] rounded-xl border-2 border-dashed border-white/25 pointer-events-none" />
        {/* watermark text */}
        <div className="absolute bottom-2 left-0 right-0 text-center text-[7px] text-white/20 font-bold tracking-widest uppercase">
          Stampire
        </div>
        <div className="relative h-full flex flex-col items-center justify-center gap-1 px-3">
          <span className="text-3xl drop-shadow-lg">{emoji}</span>
          <span className="text-white text-[10px] font-bold text-center leading-tight mt-1 drop-shadow">{place}</span>
          <span className="text-white/50 text-[9px] mt-0.5">{date}</span>
          <span className="text-white/30 text-[7px] font-semibold tracking-widest mt-1">VISIT STAMP</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Floating particle ───────────────────────────────────────────── */
function Particle({ cx, cy, r, d, dur }: { cx: number; cy: number; r: number; d: number; dur: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-[#56E1E8] pointer-events-none"
      style={{ left: `${cx}%`, top: `${cy}%`, width: r, height: r }}
      animate={{ y: [0, -90, 0], opacity: [0, 0.5, 0], scale: [0, 1, 0] }}
      transition={{ duration: dur, delay: d, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ─── Word list for headline animation ───────────────────────────── */
const WORDS = [
  { text: "Collect", highlight: false },
  { text: "the", highlight: false },
  { text: "World,", highlight: false },
  { text: "One", highlight: false },
  { text: "Stamp", highlight: true },
  { text: "at", highlight: false },
  { text: "a", highlight: false },
  { text: "Time.", highlight: false },
];

const particles = Array.from({ length: 28 }, (_, i) => ({
  cx: Math.sin(i * 137.5) * 50 + 50,
  cy: Math.cos(i * 137.5) * 50 + 50,
  r: Math.random() * 3.5 + 1,
  d: (i * 0.37) % 9,
  dur: Math.random() * 5 + 5,
}));

/* ─── Phone mock-up ──────────────────────────────────────────────── */
function PhoneMockup() {
  const CARDS = [
    { name: "Grand Egyptian Museum", from: "#b45309", to: "#78350f", flag: "🇪🇬" },
    { name: "Karnak Temple Complex",  from: "#a16207", to: "#713f12", flag: "🇪🇬" },
    { name: "Valley of the Kings",    from: "#ca8a04", to: "#92400e", flag: "🇪🇬" },
  ];
  return (
    <div
      className="relative w-[270px] h-[540px] rounded-[3rem] overflow-hidden"
      style={{
        background: "#0b1224",
        boxShadow:
          "0 0 0 2px rgba(255,255,255,0.1), 0 50px 100px rgba(0,0,0,0.7), 0 0 80px rgba(86,225,232,0.18)",
      }}
    >
      {/* dynamic island */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#0b1224] rounded-full z-10 flex items-center justify-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-[#56E1E8]/60" />
        <div className="w-12 h-1 rounded-full bg-white/10" />
      </div>

      {/* App body */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #112C71 0%, #091a40 45%, #080d1a 100%)" }}
      >
        {/* status bar */}
        <div className="flex justify-between items-center px-6 pt-10 pb-1">
          <span className="text-white text-[11px] font-semibold">9:41</span>
          <div className="flex gap-1 items-center">
            <div className="w-3 h-1.5 bg-white/60 rounded-sm" />
            <div className="w-2 h-2 bg-white/60 rounded-full" />
          </div>
        </div>

        {/* greeting */}
        <div className="flex items-center justify-between px-5 py-3">
          <div>
            <p className="text-white/50 text-[10px]">Welcome,</p>
            <p className="text-white font-bold text-[13px]">Nasr Mahshamy</p>
          </div>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "rgba(86,225,232,0.15)", border: "1px solid rgba(86,225,232,0.3)" }}
          >
            <span className="text-sm">🔔</span>
          </div>
        </div>

        {/* search */}
        <div className="px-5 mb-3">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <span className="text-white/30 text-xs">🔍</span>
            <span className="text-white/25 text-[11px]">Stamp Search...</span>
          </div>
        </div>

        {/* tabs */}
        <div className="flex gap-2 px-5 mb-4">
          <div className="text-[#112C71] text-[10px] font-bold px-3 py-1 rounded-lg bg-[#56E1E8]">Stamps</div>
          {["Collections", "Special"].map((t) => (
            <div key={t} className="text-white/30 text-[10px] px-3 py-1 rounded-lg border border-white/8">{t}</div>
          ))}
        </div>

        {/* stamp cards */}
        <div className="px-5 flex flex-col gap-2">
          {CARDS.map((c, i) => (
            <motion.div
              key={i}
              animate={{ x: [0, 2, 0] }}
              transition={{ delay: i * 0.6, duration: 3, repeat: Infinity }}
              className="h-[58px] rounded-xl relative overflow-hidden flex items-center px-3 gap-2.5 border border-white/8"
              style={{ background: `linear-gradient(120deg, ${c.from}, ${c.to})` }}
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                  backgroundSize: "8px 8px",
                }}
              />
              <span className="text-lg relative">{c.flag}</span>
              <div className="relative">
                <p className="text-white text-[10px] font-bold leading-tight">{c.name}</p>
                <p className="text-white/40 text-[8px] mt-0.5">VISIT STAMP • MAR 2025</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* bottom nav */}
        <div
          className="absolute bottom-0 inset-x-0 h-16 flex items-center justify-around px-4"
          style={{ background: "linear-gradient(to top, #080d1a 60%, transparent)" }}
        >
          {[
            { icon: "🏠", active: true },
            { icon: "🔭", active: false },
            { icon: "➕", active: false },
            { icon: "👥", active: false },
            { icon: "👤", active: false },
          ].map(({ icon, active }, i) => (
            <div key={i} className={`flex flex-col items-center gap-0.5 ${active ? "" : "opacity-35"}`}>
              <span className="text-sm">{icon}</span>
              {active && <div className="w-1 h-1 rounded-full bg-[#56E1E8]" />}
            </div>
          ))}
        </div>
      </div>

      {/* side buttons */}
      <div className="absolute -right-1 top-32 w-1 h-10 bg-white/10 rounded-l-sm" />
      <div className="absolute -left-1 top-28 w-1 h-8  bg-white/10 rounded-r-sm" />
      <div className="absolute -left-1 top-40 w-1 h-8  bg-white/10 rounded-r-sm" />
    </div>
  );
}

/* ─── Hero section ───────────────────────────────────────────────── */
export default function Hero() {
  const areaRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotX = useSpring(useTransform(mouseY, [-400, 400], [12, -12]), { stiffness: 80, damping: 25 });
  const rotY = useSpring(useTransform(mouseX, [-400, 400], [-12, 12]), { stiffness: 80, damping: 25 });

  function onMove(e: React.MouseEvent) {
    const r = areaRef.current?.getBoundingClientRect();
    if (!r) return;
    mouseX.set(e.clientX - (r.left + r.width  / 2));
    mouseY.set(e.clientY - (r.top  + r.height / 2));
  }

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 55% at 50% -5%, rgba(17,44,113,0.65) 0%, #080d1a 65%)",
      }}
      onMouseMove={onMove}
    >
      {/* Grid */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-60" />

      {/* Glowing orbs */}
      <div className="absolute top-1/3 left-1/4  w-[600px] h-[600px] rounded-full bg-[#112C71]/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#56E1E8]/10 blur-[100px] pointer-events-none" />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => <Particle key={i} {...p} />)}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-16 items-center w-full">

        {/* ── Left: Copy ────────────────────────────────────────── */}
        <div className="flex flex-col gap-7">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 w-fit rounded-full px-4 py-1.5"
            style={{
              background: "rgba(86,225,232,0.08)",
              border: "1px solid rgba(86,225,232,0.3)",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#56E1E8] animate-pulse" />
            <span className="text-[#56E1E8] text-xs font-semibold tracking-widest uppercase">
              Your Digital Passport
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl lg:text-[4.25rem] font-black leading-[1.08] tracking-tight">
            {WORDS.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 55, rotateX: -45 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block mr-[0.25em] ${w.highlight ? "text-gradient" : "text-white"}`}
              >
                {w.text}
              </motion.span>
            ))}
          </h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.6 }}
            className="text-white/55 text-lg leading-relaxed max-w-[440px]"
          >
            Explore iconic landmarks, claim digital stamps, and build a one-of-a-kind travel
            story. Every journey deserves to be immortalised.
          </motion.p>

          {/* Mini stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="flex gap-8"
          >
            {[["50K+", "Collectors"], ["120+", "Countries"], ["1M+", "Stamps"]].map(([val, label]) => (
              <div key={label}>
                <div className="text-2xl font-black text-[#56E1E8]">{val}</div>
                <div className="text-white/45 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#download"
              whileHover={{ scale: 1.05, boxShadow: "0 0 45px rgba(86,225,232,0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm cursor-pointer text-white"
              style={{
                background: "linear-gradient(135deg, #56E1E8, #112C71)",
                boxShadow: "0 0 25px rgba(86,225,232,0.3)",
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              App Store
            </motion.a>

            <motion.a
              href="#download"
              whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm cursor-pointer text-white"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                backdropFilter: "blur(12px)",
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="m3.609 1.814-9.865 20.831c-.24.506.262 1.045.78.844l22.01-8.554c.501-.194.501-.894 0-1.088L4.389 5.293c-.518-.201-1.02.337-.78.844l3.09 6.52-3.09 6.52" />
              </svg>
              Google Play
            </motion.a>
          </motion.div>
        </div>

        {/* ── Right: Phone + floating stamps ───────────────────── */}
        <div
          ref={areaRef}
          className="relative flex items-center justify-center h-[620px]"
        >
          {/* Stamps */}
          {STAMPS.map((s, i) => (
            <StampCard key={i} {...s} />
          ))}

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 70, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX: rotX, rotateY: rotY, perspective: 1200, transformStyle: "preserve-3d" }}
            className="relative z-10"
          >
            {/* glow halo */}
            <div className="absolute -inset-10 rounded-full bg-[#56E1E8]/12 blur-[60px] pointer-events-none" />
            <PhoneMockup />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-white/25 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-[#56E1E8] to-transparent"
        />
      </motion.div>
    </section>
  );
}
