"use client";

import { motion } from "framer-motion";

const LINKS = {
  Product:   ["Features", "How It Works", "Stamp Gallery", "Pricing"],
  Community: ["Collectors Hub", "Events", "Blog", "Ambassadors"],
  Company:   ["About", "Careers", "Press", "Contact"],
  Legal:     ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const SOCIALS = [
  { label: "Twitter", icon: "𝕏" },
  { label: "Instagram", icon: "📸" },
  { label: "TikTok", icon: "🎵" },
  { label: "Discord", icon: "💬" },
];

export default function Footer() {
  return (
    <footer
      className="relative border-t overflow-hidden"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      {/* top glow */}
      <div
        className="absolute top-0 inset-x-0 h-px pointer-events-none"
        style={{ background: "linear-gradient(90deg, transparent, rgba(86,225,232,0.25), transparent)" }}
      />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-32 rounded-full bg-[#112C71]/20 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        {/* top row */}
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #56E1E8, #112C71)", boxShadow: "0 0 20px rgba(86,225,232,0.35)" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" fill="white" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" fill="white" opacity="0.6" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" fill="white" />
                </svg>
              </div>
              <span className="font-black text-xl text-white">
                Stamp<span className="text-[#56E1E8]">ire</span>
              </span>
            </div>
            <p className="text-white/45 text-sm leading-[1.8] max-w-[280px] mb-6">
              The world&apos;s leading digital stamp collection platform. Explore, collect, and share your adventures.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm cursor-pointer"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-bold text-sm mb-4">{section}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/45 text-sm hover:text-[#56E1E8] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div
          className="pt-8 flex flex-wrap items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-white/30 text-xs">
            © 2025 Stampire Inc. All rights reserved.
          </p>
          <p className="text-white/20 text-xs flex items-center gap-1.5">
            Made with <span className="text-[#56E1E8]">♥</span> for explorers everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
