"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { EASE } from "../lib/motion";

const testimonials = [
  {
    name: "María González",
    role: "Comerciante, Olavarría",
    initials: "MG",
    color: "#0F3D91",
    rating: 5,
    text: "Fabian me asesoró de manera excelente para el seguro de mi local. Rápido, claro y muy profesional. En menos de 24hs tenía mi póliza lista.",
  },
  {
    name: "Carlos Rodríguez",
    role: "Propietario de auto",
    initials: "CR",
    color: "#2563EB",
    rating: 5,
    text: "Me ayudó a encontrar la mejor cobertura para mi auto. Muy buena relación precio-calidad y la gestión fue impecable. Lo recomiendo totalmente.",
  },
  {
    name: "Laura Martínez",
    role: "Dueña de vivienda",
    initials: "LM",
    color: "#3B82F6",
    rating: 5,
    text: "Cuando tuve un problema en mi casa, Fabian estuvo en todo momento para ayudarme con el siniestro. Un acompañamiento real y cercano.",
  },
  {
    name: "Roberto Sánchez",
    role: "Empresario local",
    initials: "RS",
    color: "#0F3D91",
    rating: 5,
    text: "Tenía varias unidades de mi empresa sin el seguro correcto. Fabian analizó todo y nos armó un plan integral a medida. Muy conforme.",
  },
  {
    name: "Ana Fernández",
    role: "Familia asegurada",
    initials: "AF",
    color: "#2563EB",
    rating: 5,
    text: "Nos asesoró para el seguro de vida y hogar. Explicó todo sin tecnicismos. Se nota que realmente trabaja para el cliente, no para la compañía.",
  },
  {
    name: "Diego López",
    role: "Profesional independiente",
    initials: "DL",
    color: "#3B82F6",
    rating: 5,
    text: "Excelente atención desde el primer contacto. Me cotizó tres compañías diferentes y me ayudó a elegir la mejor para mi situación. 10 puntos.",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} fill="#FBBF24" stroke="none" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const first = testimonials.slice(0, 3);
  const second = testimonials.slice(3);

  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#2563EB] text-sm font-semibold tracking-widest uppercase mb-4">
            Lo que dicen nuestros clientes
          </span>
          <h2 className="section-title mb-4">Testimonios reales</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            La confianza de nuestros clientes es el mayor reconocimiento a nuestro
            trabajo.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...first, ...second].map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: (idx % 3) * 0.1,
                ease: EASE,
              }}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              className="relative bg-white rounded-2xl p-7 border border-slate-100"
              style={{
                boxShadow:
                  "0 4px 6px -1px rgba(15,61,145,0.06), 0 2px 4px -2px rgba(15,61,145,0.04)",
              }}
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="absolute top-5 right-5 opacity-8"
                style={{ color: t.color, opacity: 0.08 }}
                fill="currentColor"
                stroke="none"
              />

              {/* Stars */}
              <StarRating count={t.rating} />

              {/* Text */}
              <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, #3B82F6)` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0F172A]">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 text-center"
        >
          <div className="flex flex-col items-center">
            <span className="text-5xl font-extrabold gradient-text">5.0</span>
            <StarRating count={5} />
            <span className="text-xs text-slate-400 mt-1">Calificación promedio</span>
          </div>
          <div className="h-12 w-px bg-slate-200 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-4xl font-extrabold text-[#0F172A]">100%</span>
            <span className="text-sm text-slate-500 mt-1">Clientes satisfechos</span>
          </div>
          <div className="h-12 w-px bg-slate-200 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-4xl font-extrabold text-[#0F172A]">+10</span>
            <span className="text-sm text-slate-500 mt-1">Años de experiencia</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
