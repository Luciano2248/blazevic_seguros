"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import { EASE } from "../lib/motion";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Coberturas", href: "#coberturas" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

const WA_LINK =
  "https://wa.me/542284471095?text=Hola%20Fabian%2C%20quiero%20recibir%20una%20cotizaci%C3%B3n.";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-blue-900/6 border-b border-white/60"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo("#inicio")}
              className="flex items-center gap-3 group"
              aria-label="Inicio"
            >
              <div className="transition-transform duration-300 group-hover:scale-105">
                <Logo scrolled={scrolled} size={38} />
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className={`text-sm md:text-base tracking-tight transition-colors duration-300 ${
                    scrolled ? "text-[#0F172A]" : "text-white"
                  }`}
                  style={{ fontWeight: 800, letterSpacing: "-0.02em" }}
                >
                  Fabian Blazevic
                </span>
                <span
                  className={`text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ${
                    scrolled ? "text-[#2563EB]" : "text-blue-200"
                  }`}
                >
                  Seguros
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-blue-600/10 ${
                    scrolled
                      ? "text-slate-700 hover:text-blue-700"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 bg-[#0F3D91] hover:bg-[#2563EB] text-white text-sm font-600 px-5 py-2.5 rounded-full shadow-lg shadow-blue-900/25 hover:shadow-blue-600/35 transition-all duration-300 hover:scale-105"
                style={{ fontWeight: 600 }}
              >
                <Phone size={15} />
                Cotizá ahora
              </a>
              <button
                onClick={() => setOpen(!open)}
                className={`md:hidden p-2 rounded-lg transition-colors ${
                  scrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
                }`}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 z-40 md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="text-left px-4 py-3 rounded-xl text-slate-700 font-medium hover:bg-blue-50 hover:text-blue-700 transition-colors text-base"
                >
                  {item.label}
                </button>
              ))}
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 bg-[#0F3D91] text-white font-semibold py-3.5 rounded-xl"
              >
                <Phone size={16} />
                Cotizá ahora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
