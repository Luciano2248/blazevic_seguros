"use client";

import { motion } from "framer-motion";
import { EASE } from "../lib/motion";

const insurers = [
  { name: "Allianz", abbr: "AL" },
  { name: "Zurich", abbr: "ZU" },
  { name: "Federación Patronal", abbr: "FP" },
  { name: "La Segunda", abbr: "LS" },
  { name: "Sancor", abbr: "SN" },
  { name: "Rivadavia", abbr: "RV" },
  { name: "Mercantil Andina", abbr: "MA" },
  { name: "Mapfre", abbr: "MF" },
  { name: "Galicia Seguros", abbr: "GS" },
];

const colorPairs: [string, string][] = [
  ["#0F3D91", "#EFF6FF"],
  ["#1e4d9a", "#EFF6FF"],
  ["#2563EB", "#EFF6FF"],
  ["#3B82F6", "#EFF6FF"],
  ["#0F3D91", "#EFF6FF"],
  ["#1e4d9a", "#EFF6FF"],
  ["#2563EB", "#EFF6FF"],
  ["#3B82F6", "#EFF6FF"],
  ["#0F3D91", "#EFF6FF"],
];

const InsurerCard = ({
  name,
  abbr,
  i,
}: {
  name: string;
  abbr: string;
  i: number;
}) => {
  const [text, bg] = colorPairs[i % colorPairs.length];
  return (
    <div
      className="group flex-none mx-5 w-44 h-20 rounded-2xl border border-slate-200/80 bg-white flex items-center justify-center gap-3 px-4 cursor-default transition-all duration-300 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-100"
    >
      {/* Avatar placeholder */}
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 transition-colors"
        style={{ background: bg, color: text }}
      >
        {abbr}
      </div>
      <span className="text-sm font-semibold text-slate-400 group-hover:text-[#0F3D91] transition-colors">
        {name}
      </span>
    </div>
  );
};

export default function Insurers() {
  const doubled = [...insurers, ...insurers];

  return (
    <section
      id="empresas"
      className="py-24 md:py-28 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center"
        >
          <span className="inline-block text-[#2563EB] text-sm font-semibold tracking-widest uppercase mb-4">
            Con quiénes trabajamos
          </span>
          <h2 className="section-title mb-4">Compañías aseguradoras</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Comparamos las principales aseguradoras del mercado para ofrecerte
            la mejor relación precio-cobertura.
          </p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="marquee-wrapper relative">
        {/* Fade masks */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(90deg, white 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(270deg, white 0%, transparent 100%)",
          }}
        />

        <div className="animate-marquee">
          {doubled.map((ins, i) => (
            <InsurerCard key={`${ins.name}-${i}`} {...ins} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
