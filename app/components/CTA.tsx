"use client";

import { motion } from "framer-motion";
import { EASE } from "../lib/motion";

const WA_LINK =
  "https://wa.me/542284471095?text=Hola%20Fabian%2C%20quiero%20recibir%20una%20cotizaci%C3%B3n.";

export default function CTA() {
  return (
    <section
      id="contacto"
      className="py-24 md:py-32 relative overflow-hidden"
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0F3D91 0%, #1e52b0 40%, #2563EB 70%, #3B82F6 100%)",
        }}
      />

      {/* Decorative elements */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
        style={{ background: "#3B82F6", transform: "translate(30%, -30%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-15"
        style={{ background: "#0F3D91", transform: "translate(-30%, 30%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="inline-block bg-white/15 border border-white/25 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Sin compromisos
          </span>

          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-5"
            style={{ letterSpacing: "-0.025em" }}
          >
            ¿Necesitás una cotización?
          </h2>

          <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl mx-auto">
            Recibí asesoramiento personalizado y encontrá la mejor cobertura para
            vos. Respondemos en menos de 24 horas.
          </p>

          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-4 bg-white text-[#0F3D91] font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl shadow-black/20 hover:shadow-black/30 transition-shadow"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6 shrink-0 text-green-500"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.563 4.14 1.547 5.871L.057 23.882l6.195-1.467A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.031-1.381l-.36-.214-3.735.883.934-3.638-.235-.375A9.818 9.818 0 012.182 12C2.182 6.587 6.587 2.182 12 2.182S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
            </svg>
            Hablar por WhatsApp
          </motion.a>

          <p className="mt-5 text-white/50 text-sm">
            Lunes a viernes · 9:00 a 15:00 hs · Olavarría
          </p>
        </motion.div>
      </div>
    </section>
  );
}
