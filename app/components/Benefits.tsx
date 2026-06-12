"use client";

import { motion } from "framer-motion";
import { UserCheck, Zap, Target, HeartHandshake } from "lucide-react";
import { EASE } from "../lib/motion";

const benefits = [
  {
    icon: UserCheck,
    color: "#0F3D91",
    bg: "#EFF6FF",
    title: "Atención personalizada",
    desc: "Cada cliente recibe asesoramiento a medida, pensado según su situación y necesidades reales.",
  },
  {
    icon: Zap,
    color: "#2563EB",
    bg: "#EFF6FF",
    title: "Respuesta rápida",
    desc: "Cotizaciones ágiles y gestión eficiente. Tu tiempo vale y lo respetamos.",
  },
  {
    icon: Target,
    color: "#3B82F6",
    bg: "#EFF6FF",
    title: "Cobertura ideal",
    desc: "Buscamos la mejor opción según tus necesidades y presupuesto, comparando múltiples compañías.",
  },
  {
    icon: HeartHandshake,
    color: "#0F3D91",
    bg: "#EFF6FF",
    title: "Acompañamiento real",
    desc: "Te ayudamos antes, durante y después del siniestro. No te dejamos solo en los momentos difíciles.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export default function Benefits() {
  return (
    <section className="py-24 md:py-32 bg-white">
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
            Nuestros diferenciales
          </span>
          <h2 className="section-title mb-4">¿Por qué elegirnos?</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Trabajamos para que tengas la protección correcta con el mejor servicio
            del mercado.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map(({ icon: Icon, color, bg, title, desc }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative bg-white rounded-2xl p-7 border border-slate-100 card-hover"
              style={{
                boxShadow:
                  "0 4px 6px -1px rgba(15,61,145,0.06), 0 2px 4px -2px rgba(15,61,145,0.04)",
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: bg }}
              >
                <Icon size={26} style={{ color }} strokeWidth={1.8} />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{
                  background: `linear-gradient(90deg, ${color}, #3B82F6)`,
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
