"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-[37px] left-0 right-0 z-[100] flex items-center justify-between transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-xl py-4 px-6 md:px-14 shadow-[0_1px_40px_rgba(14,58,95,0.08)]"
          : "py-6 px-6 md:px-14"
      }`}
    >
      <a
        href="#"
        className={`font-display text-xl tracking-[0.12em] transition-colors duration-400 ${
          scrolled ? "text-deep-ocean" : "text-white"
        }`}
      >
        AZUREAN
      </a>

      <ul className="hidden md:flex gap-10">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className={`text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 hover:text-sunset ${
                scrolled ? "text-ink-light" : "text-white/85"
              }`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#booking"
        className={`hidden md:inline-block text-[10px] tracking-[0.2em] uppercase border rounded-full py-2.5 px-6 transition-all duration-400 hover:bg-sunset hover:border-sunset hover:text-white ${
          scrolled ? "text-deep-ocean border-deep-ocean" : "text-white border-white/50"
        }`}
      >
        Reserve Your Stay
      </a>

      <button
        className="md:hidden p-1"
        aria-label="Toggle menu"
        onClick={() => setMobileOpen((o) => !o)}
      >
        {mobileOpen ? (
          <X size={22} className={scrolled ? "text-ink" : "text-white"} />
        ) : (
          <Menu size={22} className={scrolled ? "text-ink" : "text-white"} />
        )}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[72px] left-0 right-0 bg-deep-ocean/97 backdrop-blur-xl p-10 flex flex-col gap-7 z-[99] md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-white/80 text-base"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMobileOpen(false)}
              className="text-sand text-base"
            >
              Reserve Your Stay
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
