"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STORE_BUTTONS = [
  {
    label: "App Store",
    sub: "Download on the",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
    gradient: "linear-gradient(135deg, #56E1E8, #112C71)",
    glow: "rgba(86,225,232,0.4)",
  },
  {
    label: "Google Play",
    sub: "Get it on",
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
        <path d="M3.18 23.76c.37.21.8.27 1.21.17l12.48-12.48L13 7.58 3.18 23.76zm17.46-10.37-3.43-1.97-3.79 3.79 3.79 3.79 3.44-1.97a1.97 1.97 0 000-3.64zM2.02 1.71A1.97 1.97 0 002 2.4v19.2c0 .24.04.46.13.65L13 11.24 2.02 1.71zm11.78 9.53l3.87-3.87-12.47-7.2a1.97 1.97 0 00-1.18-.17l9.78 11.24z" />
      </svg>
    ),
    gradient: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    glow: "rgba(255,255,255,0.1)",
  },
];

export default function Download() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="download" className="py-36 relative overflow-hidden">
      {/* large glowing orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(17,44,113,0.5) 0%, rgba(86,225,232,0.08) 50%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* decorative perforated horizontal line */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(86,225,232,0.2), transparent)" }}
      />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8"
          style={{ background: "rgba(86,225,232,0.07)", border: "1px solid rgba(86,225,232,0.2)" }}
        >
          <span className="w-2 h-2 rounded-full bg-[#56E1E8] animate-pulse" />
          <span className="text-[#56E1E8] text-xs font-semibold tracking-widest uppercase">Available Now</span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-5xl lg:text-7xl font-black text-white leading-[1.05] mb-6"
        >
          Start your{" "}
          <span className="text-gradient">journey</span>
          {" "}today.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-white/50 text-xl leading-relaxed mb-14 max-w-xl mx-auto"
        >
          Download Stampire for free and start collecting memories that last a lifetime.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-5 mb-20"
        >
          {STORE_BUTTONS.map((btn, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{
                scale: 1.06,
                boxShadow: `0 0 50px ${btn.glow}`,
              }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-4 px-7 py-4 rounded-2xl cursor-pointer"
              style={{
                background: btn.gradient,
                border: btn.border ?? "none",
                backdropFilter: "blur(12px)",
                minWidth: "200px",
              }}
            >
              <div className="text-white">{btn.icon}</div>
              <div className="text-left">
                <div className="text-white/60 text-[11px] leading-none mb-0.5">{btn.sub}</div>
                <div className="text-white font-bold text-lg leading-none">{btn.label}</div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-10"
        >
          {[
            ["⭐⭐⭐⭐⭐", "4.9/5 on App Store", "#fbbf24"],
            ["🏆", "#1 Travel App 2025", "#56E1E8"],
            ["🔒", "Your data, your stamps", "#34d399"],
          ].map(([icon, text, color], i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-lg">{icon}</span>
              <span className="text-sm font-medium" style={{ color }}>{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
