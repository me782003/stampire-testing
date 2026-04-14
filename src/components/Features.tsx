"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const FEATURES = [
  {
    icon: "🗺️",
    title: "Explore the World",
    desc: "Discover thousands of iconic landmarks and hidden gems. Every location has a unique stamp waiting for you to claim.",
    accentColor: "#56E1E8",
    gradientFrom: "rgba(86,225,232,0.08)",
    gradientTo: "rgba(86,225,232,0.02)",
    tag: "Discovery",
  },
  {
    icon: "📮",
    title: "Collect Rare Stamps",
    desc: "Build a one-of-a-kind collection. Limited editions, seasonal stamps and special events make every page unique.",
    accentColor: "#a78bfa",
    gradientFrom: "rgba(167,139,250,0.08)",
    gradientTo: "rgba(167,139,250,0.02)",
    tag: "Collection",
  },
  {
    icon: "🌍",
    title: "Share & Connect",
    desc: "Show off your passport to a global community. Trade stamps, follow top collectors and build friendships worldwide.",
    accentColor: "#34d399",
    gradientFrom: "rgba(52,211,153,0.08)",
    gradientTo: "rgba(52,211,153,0.02)",
    tag: "Community",
  },
];

function Card({ icon, title, desc, accentColor, gradientFrom, gradientTo, tag, index }: (typeof FEATURES)[0] & { index: number }) {
  const ref  = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative rounded-3xl p-8 overflow-hidden cursor-pointer"
      style={{
        background: `linear-gradient(145deg, ${gradientFrom}, ${gradientTo})`,
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(24px)",
      }}
    >
      {/* Hover top-border glow */}
      <div
        className="absolute top-0 left-1/4 right-1/4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }}
      />
      {/* Background radial glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% -10%, ${accentColor}18, transparent 65%)` }}
      />

      {/* Tag */}
      <span
        className="inline-block text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-6"
        style={{ background: `${accentColor}18`, color: accentColor }}
      >
        {tag}
      </span>

      {/* Icon bubble */}
      <motion.div
        whileHover={{ rotate: 12, scale: 1.15 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
        style={{ background: `${accentColor}14`, border: `1px solid ${accentColor}30` }}
      >
        {icon}
      </motion.div>

      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/50 text-sm leading-[1.75]">{desc}</p>

      {/* Animated arrow */}
      <motion.div
        className="flex items-center gap-1.5 mt-7 text-sm font-semibold"
        style={{ color: accentColor }}
        whileHover={{ x: 5 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        Learn more
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

export default function Features() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-80px" });

  return (
    <section id="features" className="py-36 relative overflow-hidden">
      {/* centre glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] rounded-full bg-[#112C71]/15 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{ background: "rgba(86,225,232,0.07)", border: "1px solid rgba(86,225,232,0.2)" }}
          >
            <span className="text-[#56E1E8] text-xs font-semibold tracking-widest uppercase">
              Why Stampire
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black text-white leading-tight"
          >
            Your passport to{" "}
            <span className="text-gradient">extraordinary</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg mt-5 max-w-lg mx-auto leading-relaxed"
          >
            Stampire transforms how you experience, remember, and share your adventures.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <Card key={i} {...f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
