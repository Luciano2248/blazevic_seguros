"use client";

import { motion } from "framer-motion";
import { MessageCircle, ChevronDown, Shield, Zap, Users, Award } from "lucide-react";
import { EASE } from "../lib/motion";

const WA_LINK =
  "https://wa.me/542284471095?text=Hola%20Fabian%2C%20quiero%20recibir%20una%20cotizaci%C3%B3n.";

const badges = [
  { icon: Shield, label: "Atención personalizada" },
  { icon: Zap, label: "Respuesta rápida" },
  { icon: Users, label: "Múltiples aseguradoras" },
  { icon: Award, label: "+10 años de experiencia" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

export default function Hero() {
  const scrollToCoberturas = () => {
    const el = document.querySelector("#coberturas");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background image via CSS */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1920&q=85&auto=format&fit=crop')`,
        }}
        aria-hidden="true"
      />

      {/* Overlay */}
      <div className="absolute inset-0 hero-gradient" aria-hidden="true" />

      {/* Decorative blobs */}
      <div
        className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{ background: "#3B82F6" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-32 left-10 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "#0F3D91" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Label */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Asesor productor de seguros · Olavarría
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6"
            style={{ letterSpacing: "-0.03em" }}
          >
            Tu tranquilidad empieza con el{" "}
            <span className="relative">
              <span className="text-blue-300">seguro correcto</span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl"
          >
            Te asesoramos de forma personalizada para proteger tu auto, hogar,
            comercio y familia con las mejores compañías del mercado.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#22c55e] text-white font-bold text-base px-8 py-4 rounded-2xl shadow-2xl shadow-green-500/30 transition-all duration-300 hover:scale-105 hover:shadow-green-500/40"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 shrink-0"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.563 4.14 1.547 5.871L.057 23.882l6.195-1.467A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.031-1.381l-.36-.214-3.735.883.934-3.638-.235-.375A9.818 9.818 0 012.182 12C2.182 6.587 6.587 2.182 12 2.182S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
              </svg>
              Cotizar por WhatsApp
            </a>

            <button
              onClick={scrollToCoberturas}
              className="flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm hover:bg-white/25 border border-white/30 text-white font-semibold text-base px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105"
            >
              Ver coberturas
            </button>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3"
          >
            {badges.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-white/12 backdrop-blur-sm border border-white/20 text-white/90 text-sm px-3.5 py-2 rounded-xl"
              >
                <Icon size={15} className="text-blue-300 shrink-0" />
                <span className="font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollToCoberturas}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-white/90 transition-colors animate-float"
        aria-label="Ir a coberturas"
      >
        <ChevronDown size={32} strokeWidth={1.5} />
      </motion.button>
    </section>
  );
}
