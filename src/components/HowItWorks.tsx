"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STEPS = [
  {
    num: "01",
    icon: "🗺️",
    title: "Explore a Location",
    desc: "Visit iconic places around the world — from ancient temples to modern skylines. Every pin on the map is a story waiting to happen.",
    color: "#56E1E8",
  },
  {
    num: "02",
    icon: "📍",
    title: "Claim Your Stamp",
    desc: "Tap 'Visit Stamp' when you arrive. Each stamp is timestamped, geotagged, and permanently added to your digital passport.",
    color: "#a78bfa",
  },
  {
    num: "03",
    icon: "🏆",
    title: "Build Your Legacy",
    desc: "Watch your collection grow into a living map of your life. Unlock rare stamps, earn badges, and inspire the next explorer.",
    color: "#34d399",
  },
];

function Step({ num, icon, title, desc, color, index }: (typeof STEPS)[0] & { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center group"
    >
      {/* Circle */}
      <motion.div
        whileHover={{ scale: 1.08, rotate: 6 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="relative mb-8"
      >
        {/* Outer ring */}
        <div
          className="w-[120px] h-[120px] rounded-full flex items-center justify-center text-4xl relative"
          style={{
            background: `radial-gradient(circle, ${color}18 0%, ${color}06 100%)`,
            border: `2px solid ${color}35`,
            boxShadow: `0 0 40px ${color}20`,
          }}
        >
          {icon}
          {/* Pulsing ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: `2px solid ${color}25` }}
            animate={{ scale: [1, 1.25, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
          />
        </div>
        {/* Step badge */}
        <div
          className="absolute -top-2 -right-2 w-9 h-9 rounded-full flex items-center justify-center text-xs font-black shadow-lg"
          style={{ background: color, color: "#080d1a" }}
        >
          {num.slice(-1)}
        </div>
      </motion.div>

      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/50 text-sm leading-[1.75] max-w-[260px]">{desc}</p>
    </motion.div>
  );
}

export default function HowItWorks() {
  const headRef  = useRef<HTMLDivElement>(null);
  const lineRef  = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef,  { once: true, margin: "-80px" });
  const lineInView = useInView(lineRef,  { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="py-36 relative overflow-hidden">
      {/* subtle side glows */}
      <div className="absolute top-1/2 -left-32  w-72 h-72 rounded-full bg-[#56E1E8]/6  blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-72 h-72 rounded-full bg-[#112C71]/20 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headRef} className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{ background: "rgba(86,225,232,0.07)", border: "1px solid rgba(86,225,232,0.2)" }}
          >
            <span className="text-[#56E1E8] text-xs font-semibold tracking-widest uppercase">How It Works</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black text-white leading-tight"
          >
            Three steps to{" "}
            <span className="text-gradient">stamp history</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div ref={lineRef} className="relative grid lg:grid-cols-3 gap-16">
          {/* Animated connector line */}
          <div className="hidden lg:block absolute top-[58px] left-[calc(16.6%+60px)] right-[calc(16.6%+60px)] h-px bg-white/5" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={lineInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 1.4, ease: "easeOut" }}
            style={{ originX: 0, background: "linear-gradient(90deg, #56E1E8, #a78bfa, #34d399)" }}
            className="hidden lg:block absolute top-[58px] left-[calc(16.6%+60px)] right-[calc(16.6%+60px)] h-px"
          />

          {STEPS.map((s, i) => (
            <Step key={i} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
