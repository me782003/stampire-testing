"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STAMPS_ROW_1 = [
  { place: "Grand Egyptian Museum",  country: "Egypt",       emoji: "🏛️", flag: "🇪🇬", date: "MAR 2025", from: "#b45309", to: "#78350f" },
  { place: "Eiffel Tower",           country: "France",      emoji: "🗼", flag: "🇫🇷", date: "FEB 2025", from: "#1d4ed8", to: "#1e1b4b" },
  { place: "Shibuya Crossing",       country: "Japan",       emoji: "🌸", flag: "🇯🇵", date: "JAN 2025", from: "#be123c", to: "#831843" },
  { place: "Colosseum",              country: "Italy",       emoji: "🏟️", flag: "🇮🇹", date: "DEC 2024", from: "#c2410c", to: "#7c2d12" },
  { place: "Machu Picchu",           country: "Peru",        emoji: "🏔️", flag: "🇵🇪", date: "NOV 2024", from: "#15803d", to: "#14532d" },
  { place: "Santorini",              country: "Greece",      emoji: "🏝️", flag: "🇬🇷", date: "OCT 2024", from: "#0369a1", to: "#1e3a5f" },
  { place: "Great Wall",             country: "China",       emoji: "🐉", flag: "🇨🇳", date: "SEP 2024", from: "#9a3412", to: "#7c2d12" },
];

const STAMPS_ROW_2 = [
  { place: "Burj Khalifa",           country: "UAE",         emoji: "🌆", flag: "🇦🇪", date: "AUG 2024", from: "#1e40af", to: "#1e3a8a" },
  { place: "Karnak Temple",          country: "Egypt",       emoji: "🏺", flag: "🇪🇬", date: "JUL 2024", from: "#a16207", to: "#713f12" },
  { place: "Angkor Wat",             country: "Cambodia",    emoji: "🛕", flag: "🇰🇭", date: "JUN 2024", from: "#065f46", to: "#134e4a" },
  { place: "Petra",                  country: "Jordan",      emoji: "🗿", flag: "🇯🇴", date: "MAY 2024", from: "#7c2d12", to: "#450a0a" },
  { place: "Niagara Falls",          country: "Canada",      emoji: "💧", flag: "🇨🇦", date: "APR 2024", from: "#0e7490", to: "#155e75" },
  { place: "Safari Park",            country: "Kenya",       emoji: "🦁", flag: "🇰🇪", date: "MAR 2024", from: "#16a34a", to: "#14532d" },
  { place: "Valley of the Kings",    country: "Egypt",       emoji: "👑", flag: "🇪🇬", date: "FEB 2024", from: "#d97706", to: "#92400e" },
];

type Stamp = (typeof STAMPS_ROW_1)[0];

function StampTile({ place, country, emoji, flag, date, from, to }: Stamp) {
  return (
    <motion.div
      whileHover={{ scale: 1.06, y: -6, zIndex: 10 }}
      className="relative flex-shrink-0 w-[160px] h-[200px] rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: `linear-gradient(135deg, ${from}, ${to})`,
        border: "1.5px solid rgba(255,255,255,0.12)",
        boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
      }}
    >
      {/* dot grid overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)",
          backgroundSize: "10px 10px",
        }}
      />
      {/* inner perforated border */}
      <div className="absolute inset-[8px] rounded-xl border-2 border-dashed border-white/20 pointer-events-none" />
      {/* corner triangles */}
      <div className="absolute top-0 right-0 w-0 h-0 border-t-[28px] border-r-[28px] border-t-black/20 border-r-transparent" />
      <div className="absolute bottom-0 left-0 w-0 h-0 border-b-[28px] border-l-[28px] border-b-black/20 border-l-transparent" />

      {/* content */}
      <div className="relative h-full flex flex-col items-center justify-center gap-1.5 p-4">
        <div className="text-4xl drop-shadow-lg">{emoji}</div>
        <div className="text-lg">{flag}</div>
        <div className="text-white text-[11px] font-bold text-center leading-tight">{place}</div>
        <div className="text-white/50 text-[9px] uppercase tracking-wider">{country}</div>
        <div className="text-white/35 text-[9px] mt-0.5">{date}</div>
      </div>

      {/* stamp watermark */}
      <div className="absolute bottom-2.5 right-3 text-white/15 text-[7px] font-black tracking-widest rotate-[-10deg]">
        VISIT STAMP
      </div>
    </motion.div>
  );
}

function MarqueeRow({ stamps, reverse }: { stamps: Stamp[]; reverse?: boolean }) {
  const doubled = [...stamps, ...stamps];
  return (
    <div className="overflow-hidden">
      <div className={`flex gap-4 ${reverse ? "marquee-right" : "marquee-left"}`} style={{ width: "max-content" }}>
        {doubled.map((s, i) => (
          <StampTile key={i} {...s} />
        ))}
      </div>
    </div>
  );
}

export default function StampShowcase() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section id="showcase" className="py-36 relative overflow-hidden">
      {/* background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent 0%, rgba(17,44,113,0.08) 50%, transparent 100%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div ref={headRef} className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{ background: "rgba(86,225,232,0.07)", border: "1px solid rgba(86,225,232,0.2)" }}
          >
            <span className="text-[#56E1E8] text-xs font-semibold tracking-widest uppercase">Stamp Gallery</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black text-white leading-tight"
          >
            Millions of{" "}
            <span className="text-gradient">stamps</span>
            {" "}waiting
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg mt-5 max-w-md mx-auto"
          >
            From ancient wonders to modern marvels — every destination has its own stamp.
          </motion.p>
        </div>
      </div>

      {/* Marquee rows */}
      <div className="marquee-wrap flex flex-col gap-5">
        <MarqueeRow stamps={STAMPS_ROW_1} />
        <MarqueeRow stamps={STAMPS_ROW_2} reverse />
      </div>

      {/* fade edges */}
      <div className="absolute inset-y-0 left-0  w-32 pointer-events-none" style={{ background: "linear-gradient(90deg, #080d1a, transparent)" }} />
      <div className="absolute inset-y-0 right-0 w-32 pointer-events-none" style={{ background: "linear-gradient(-90deg, #080d1a, transparent)" }} />
    </section>
  );
}
