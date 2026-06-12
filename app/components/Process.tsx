"use client";

import { motion } from "framer-motion";
import { MessageSquare, Search, Send, ShieldCheck } from "lucide-react";
import { EASE } from "../lib/motion";

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Nos contás qué necesitás",
    desc: "Contactanos por WhatsApp o completá el formulario. Nos contás qué querés proteger y respondemos rápido.",
    color: "#0F3D91",
  },
  {
    number: "02",
    icon: Search,
    title: "Analizamos las mejores opciones",
    desc: "Comparamos coberturas y precios de las principales aseguradoras para encontrar la más conveniente para vos.",
    color: "#2563EB",
  },
  {
    number: "03",
    icon: Send,
    title: "Te enviamos la propuesta",
    desc: "Recibís la cotización con todos los detalles de cobertura, precio y condiciones. Sin letra chica.",
    color: "#3B82F6",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Quedás protegido",
    desc: "Gestionamos la emisión de tu póliza y te acompañamos durante toda la vigencia del seguro.",
    color: "#22C55E",
  },
];

export default function Process() {
  return (
    <section
      className="py-24 md:py-32"
      style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #F8FAFC 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block text-[#2563EB] text-sm font-semibold tracking-widest uppercase mb-4">
            Simple y rápido
          </span>
          <h2 className="section-title mb-4">¿Cómo funciona?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            En 4 pasos simples, pasás de la consulta a tener tu seguro activo.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ number, icon: Icon, title, desc, color }, idx) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: EASE,
                }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step circle */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-24 h-24 rounded-full flex items-center justify-center mb-6 bg-white shadow-lg shadow-blue-900/10 border-2"
                  style={{ borderColor: `${color}30` }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: `${color}12` }}
                  >
                    <Icon size={28} style={{ color }} strokeWidth={1.7} />
                  </div>
                  {/* Number badge */}
                  <div
                    className="absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md"
                    style={{ background: color }}
                  >
                    {idx + 1}
                  </div>
                </motion.div>

                <h3 className="text-base font-bold text-[#0F172A] mb-2">
                  {title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed max-w-[220px]">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
