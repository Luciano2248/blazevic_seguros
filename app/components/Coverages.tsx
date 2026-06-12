"use client";

import { motion } from "framer-motion";
import { EASE } from "../lib/motion";
import {
  Car,
  Home,
  Store,
  ShieldCheck,
  Heart,
  UserX,
  Building2,
  ArrowRight,
} from "lucide-react";

const WA_BASE =
  "https://wa.me/542284471095?text=Hola%20Fabian%2C%20quiero%20cotizar%20";

const coverages = [
  {
    icon: Car,
    title: "Seguro Automotor",
    desc: "Cobertura completa para tu vehículo: responsabilidad civil, robo, incendio, granizo y más. Terceros, terceros completo o todo riesgo.",
    color: "#0F3D91",
    gradient: "from-blue-50 to-blue-100/50",
    wa: WA_BASE + "un%20seguro%20automotor.",
  },
  {
    icon: Home,
    title: "Seguro de Hogar",
    desc: "Protegé tu vivienda, mobiliario y electrodomésticos. Coberturas contra incendio, robo, daños y responsabilidad civil.",
    color: "#2563EB",
    gradient: "from-indigo-50 to-indigo-100/50",
    wa: WA_BASE + "un%20seguro%20de%20hogar.",
  },
  {
    icon: Store,
    title: "Seguro para Comercios",
    desc: "Asegurá tu negocio ante imprevistos. Mercadería, instalaciones, maquinaria, incendio y responsabilidad civil.",
    color: "#3B82F6",
    gradient: "from-sky-50 to-sky-100/50",
    wa: WA_BASE + "un%20seguro%20para%20mi%20comercio.",
  },
  {
    icon: ShieldCheck,
    title: "Seguro Integral",
    desc: "Cobertura completa que combina hogar, contenidos y responsabilidad civil en una única póliza conveniente.",
    color: "#0F3D91",
    gradient: "from-blue-50 to-blue-100/50",
    wa: WA_BASE + "un%20seguro%20integral.",
  },
  {
    icon: Heart,
    title: "Seguro de Vida",
    desc: "Protegé el futuro de tu familia. Capital de fallecimiento, invalidez total y permanente y asistencia funeraria.",
    color: "#2563EB",
    gradient: "from-indigo-50 to-indigo-100/50",
    wa: WA_BASE + "un%20seguro%20de%20vida.",
  },
  {
    icon: UserX,
    title: "Accidentes Personales",
    desc: "Cobertura ante accidentes que generen incapacidad temporal o permanente, gastos médicos y fallecimiento accidental.",
    color: "#3B82F6",
    gradient: "from-sky-50 to-sky-100/50",
    wa: WA_BASE + "un%20seguro%20de%20accidentes%20personales.",
  },
  {
    icon: Building2,
    title: "Seguro para Empresas",
    desc: "Soluciones integrales para empresas: flota vehicular, RC, patrimonial, ART y seguros de vida colectivo.",
    color: "#0F3D91",
    gradient: "from-blue-50 to-blue-100/50",
    wa: WA_BASE + "seguros%20para%20mi%20empresa.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export default function Coverages() {
  return (
    <section
      id="coberturas"
      className="py-24 md:py-32"
      style={{ background: "linear-gradient(180deg, #F8FAFC 0%, #EFF6FF 100%)" }}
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
            Lo que cubrimos
          </span>
          <h2 className="section-title mb-4">Nuestras coberturas</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Protección para cada etapa de tu vida, adaptada a tus necesidades y
            presupuesto.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {coverages.map(({ icon: Icon, title, desc, color, gradient, wa }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              className="group bg-white rounded-2xl p-7 border border-slate-100 flex flex-col"
              style={{
                boxShadow:
                  "0 4px 6px -1px rgba(15,61,145,0.06), 0 2px 4px -2px rgba(15,61,145,0.04)",
              }}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon size={26} style={{ color }} strokeWidth={1.8} />
              </div>

              <h3 className="text-lg font-bold text-[#0F172A] mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-6">
                {desc}
              </p>

              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200"
                style={{ color }}
              >
                Solicitar cotización
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover/btn:translate-x-1"
                />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
