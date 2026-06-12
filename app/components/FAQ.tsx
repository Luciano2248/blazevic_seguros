"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { EASE } from "../lib/motion";

const faqs = [
  {
    q: "¿Cuánto tarda una cotización?",
    a: "Las cotizaciones suelen estar listas en menos de 24 horas hábiles. En muchos casos, podemos darte una respuesta el mismo día. Solo contactanos por WhatsApp y empezamos de inmediato.",
  },
  {
    q: "¿Qué documentación necesito?",
    a: "Depende del tipo de seguro. Para autos necesitás título, cédula y datos del vehículo. Para hogar, los datos del inmueble. Para vida o accidentes, tus datos personales. Nosotros te guiamos en cada caso, sin complicaciones.",
  },
  {
    q: "¿Puedo cambiar de compañía?",
    a: "Sí, podés cambiar de aseguradora en cualquier momento. Te ayudamos a gestionar la baja de tu póliza anterior y conseguir la mejor opción del mercado, sin que pierdas cobertura en el proceso.",
  },
  {
    q: "¿Qué hago ante un siniestro?",
    a: "Comunicanos de inmediato y te acompañamos en todo el proceso. Desde la denuncia hasta la resolución del siniestro. Nuestro rol es ser tu intermediario y defensor ante la compañía aseguradora.",
  },
  {
    q: "¿Trabajan con empresas?",
    a: "Sí, asesoramos a empresas de todos los tamaños. Ofrecemos seguros integrales de comercio, responsabilidad civil, flota vehicular, ART y vida colectivo, entre otros. Armamos la solución integral que tu empresa necesita.",
  },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className="border border-slate-200 rounded-2xl overflow-hidden bg-white transition-all duration-200"
      style={{
        boxShadow: isOpen
          ? "0 8px 24px -6px rgba(15,61,145,0.10)"
          : "0 2px 4px -2px rgba(15,61,145,0.04)",
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
        aria-expanded={isOpen}
      >
        <span
          className="text-base font-semibold text-[#0F172A] leading-snug"
          style={{ fontWeight: 600 }}
        >
          {q}
        </span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors"
          style={{
            background: isOpen ? "#0F3D91" : "#EFF6FF",
          }}
        >
          {isOpen ? (
            <Minus size={15} className="text-white" />
          ) : (
            <Plus size={15} className="text-[#0F3D91]" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5">
              <div className="h-px bg-slate-100 mb-4" />
              <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#2563EB] text-sm font-semibold tracking-widest uppercase mb-4">
            Preguntas frecuentes
          </span>
          <h2 className="section-title mb-4">FAQ</h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Resolvemos las dudas más comunes. Si no encontrás lo que buscás,
            contactanos directamente.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col gap-3"
        >
          {faqs.map((item, i) => (
            <FAQItem
              key={item.q}
              {...item}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
