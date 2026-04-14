"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const STATS = [
  { value: 50000, display: "50K+",  label: "Active Collectors", icon: "🎒", color: "#56E1E8" },
  { value: 120,   display: "120+",  label: "Countries Covered", icon: "🌍", color: "#a78bfa" },
  { value: 1000,  display: "1M+",   label: "Stamps Collected",  icon: "📮", color: "#34d399" },
  { value: 4.9,   display: "4.9★",  label: "App Store Rating",  icon: "⭐", color: "#fbbf24" },
];

function Counter({ to, display, color }: { to: number; display: string; color: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: "easeOut",
      onUpdate(v) {
        if (!ref.current) return;
        if (to < 200) {
          ref.current.textContent = v.toFixed(1);
        } else if (to >= 1000) {
          ref.current.textContent = (v / 1000).toFixed(v < to ? 0 : 0) + "K";
        } else {
          ref.current.textContent = Math.round(v).toString();
        }
      },
      onComplete() {
        if (ref.current) ref.current.textContent = display.replace("★", "").replace("+", "").replace("M", "K");
      },
    });
    return controls.stop;
  }, [inView, to, display]);

  return (
    <span
      ref={ref}
      className="text-6xl lg:text-7xl font-black tabular-nums"
      style={{ color }}
    >
      0
    </span>
  );
}

function StatCard({ value, display, label, icon, color, index }: (typeof STATS)[0] & { index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="relative rounded-3xl p-8 text-center overflow-hidden group"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(24px)",
      }}
    >
      {/* top glow on hover */}
      <div
        className="absolute top-0 left-1/4 right-1/4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
      {/* bg glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% -10%, ${color}12, transparent 65%)` }}
      />

      <div className="text-3xl mb-4">{icon}</div>

      {/* animated number */}
      <div className="flex items-baseline justify-center gap-0.5 mb-3">
        <Counter to={value} display={display} color={color} />
        <span className="text-3xl font-black" style={{ color }}>
          {display.includes("K") ? "+" : display.includes("★") ? "★" : "+"}
        </span>
      </div>

      <p className="text-white/50 text-sm font-medium">{label}</p>

      {/* subtle bottom bar */}
      <div
        className="absolute bottom-0 left-1/3 right-1/3 h-[2px] rounded-full opacity-30"
        style={{ background: color }}
      />
    </motion.div>
  );
}

export default function Stats() {
  const headRef  = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true });

  return (
    <section className="py-36 relative overflow-hidden">
      {/* big glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[900px] h-[400px] rounded-full bg-[#112C71]/20 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div ref={headRef} className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6"
            style={{ background: "rgba(86,225,232,0.07)", border: "1px solid rgba(86,225,232,0.2)" }}
          >
            <span className="text-[#56E1E8] text-xs font-semibold tracking-widest uppercase">By the Numbers</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-black text-white leading-tight"
          >
            Trusted by{" "}
            <span className="text-gradient">explorers</span>
            {" "}worldwide
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <StatCard key={i} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
