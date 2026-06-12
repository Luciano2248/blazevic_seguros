"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, Award, Users, Clock } from "lucide-react";
import { EASE } from "../lib/motion";

const WA_LINK =
  "https://wa.me/542284471095?text=Hola%20Fabian%2C%20quiero%20recibir%20una%20cotizaci%C3%B3n.";

const highlights = [
  { icon: Award, label: "+10 años de experiencia en seguros" },
  { icon: Users, label: "Cientos de familias y empresas asesoradas" },
  { icon: Clock, label: "Atención rápida y personalizada" },
  { icon: CheckCircle2, label: "Acompañamiento en siniestros" },
];

export default function About() {
  return (
    <section
      id="nosotros"
      className="py-24 md:py-32"
      style={{ background: "linear-gradient(180deg, #F8FAFC 0%, #EFF6FF 50%, #F8FAFC 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-sm mx-auto lg:mx-0 rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/15">
              <Image
                src="/fabian.jpg"
                alt="Fabian Blazevic — Asesor de Seguros"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D91]/60 via-transparent to-transparent" />

              {/* Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                <p className="font-bold text-[#0F172A] text-sm">Fabian Blazevic</p>
                <p className="text-[#2563EB] text-xs font-medium">
                  Productor Asesor de Seguros · Mat. SSN
                </p>
              </div>
            </div>

            {/* Floating card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-16 bg-white rounded-2xl px-5 py-4 shadow-xl shadow-blue-900/12 border border-slate-100 hidden lg:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 size={20} className="text-green-500" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0F172A]">Habilitado SSN</p>
                  <p className="text-xs text-slate-400">Superintendencia de Seguros</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="inline-block text-[#2563EB] text-sm font-semibold tracking-widest uppercase mb-5">
              Quiénes somos
            </span>

            <h2 className="section-title mb-4">
              Más que vender seguros,{" "}
              <span className="gradient-text">acompañamos personas</span>
            </h2>

            <p className="text-slate-600 leading-relaxed mb-5 text-base">
              Soy Fabian Blazevic, productor asesor de seguros matriculado, con más
              de una década de experiencia en el rubro. Mi trabajo no termina con la
              venta de la póliza: estoy con vos en cada renovación, en cada cambio
              y, sobre todo, cuando más me necesitás — ante un siniestro.
            </p>

            <p className="text-slate-600 leading-relaxed mb-8 text-base">
              Trabajo con las principales compañías del mercado para garantizarte
              las mejores coberturas al precio más conveniente. Cada cliente es
              único y merece una solución a su medida.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-9">
              {highlights.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#2563EB]" />
                  </div>
                  <span className="text-slate-700 text-sm font-medium">{label}</span>
                </li>
              ))}
            </ul>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#0F3D91] hover:bg-[#2563EB] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-blue-900/25 transition-all duration-300 hover:scale-105"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.563 4.14 1.547 5.871L.057 23.882l6.195-1.467A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.031-1.381l-.36-.214-3.735.883.934-3.638-.235-.375A9.818 9.818 0 012.182 12C2.182 6.587 6.587 2.182 12 2.182S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
              </svg>
              Hablá con Fabian
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
