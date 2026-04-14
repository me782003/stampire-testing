"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINKS = ["Features", "How It Works", "Showcase", "Download"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#080d1a]/85 backdrop-blur-2xl border-b border-white/5 shadow-xl shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div whileHover={{ scale: 1.04 }} className="flex items-center gap-2.5 cursor-pointer">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg"
            style={{
              background: "linear-gradient(135deg, #56E1E8, #112C71)",
              boxShadow: "0 0 20px rgba(86,225,232,0.4)",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="7" height="7" rx="1.5" fill="white" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" fill="white" opacity="0.6" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" fill="white" opacity="0.6" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" fill="white" />
            </svg>
          </div>
          <span className="font-black text-xl tracking-tight text-white">
            Stamp<span className="text-[#56E1E8]">ire</span>
          </span>
        </motion.div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              whileHover={{ y: -2 }}
              className="text-white/60 text-sm font-medium hover:text-[#56E1E8] transition-colors duration-200"
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#download"
          whileHover={{ scale: 1.06, boxShadow: "0 0 35px rgba(86,225,232,0.5)" }}
          whileTap={{ scale: 0.96 }}
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold cursor-pointer"
          style={{
            background: "linear-gradient(135deg, #56E1E8, #112C71)",
            boxShadow: "0 0 20px rgba(86,225,232,0.25)",
          }}
        >
          Get the App
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.a>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1.5 p-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block h-0.5 bg-white rounded transition-all duration-300 ${
                open && i === 0 ? "w-6 rotate-45 translate-y-2" :
                open && i === 1 ? "w-6 opacity-0" :
                open && i === 2 ? "w-6 -rotate-45 -translate-y-2" : "w-6"
              }`}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#080d1a]/95 backdrop-blur-2xl border-t border-white/5 px-6 py-5 flex flex-col gap-4"
        >
          {LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setOpen(false)}
              className="text-white/70 text-sm font-medium hover:text-[#56E1E8] transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href="#download"
            onClick={() => setOpen(false)}
            className="text-center py-3 rounded-2xl font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #56E1E8, #112C71)" }}
          >
            Get the App
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
