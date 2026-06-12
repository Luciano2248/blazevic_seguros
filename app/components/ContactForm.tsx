"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { EASE } from "../lib/motion";

const INSURANCE_TYPES = [
  "Seleccionar...",
  "Seguro Automotor",
  "Seguro de Hogar",
  "Seguro para Comercios",
  "Seguro Integral",
  "Seguro de Vida",
  "Accidentes Personales",
  "Seguro para Empresas",
  "Otro",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: INSURANCE_TYPES[0],
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Hola Fabian, soy ${form.name}.\nQuiero cotizar: ${form.type}\nTeléfono: ${form.phone}\nEmail: ${form.email}`
    );
    window.open(`https://wa.me/542284471095?text=${msg}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section className="py-24 md:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <span className="inline-block text-[#2563EB] text-sm font-semibold tracking-widest uppercase mb-5">
              Contacto rápido
            </span>
            <h2 className="section-title mb-4">
              ¿Querés que te llamemos?
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8 text-base">
              Completá el formulario con tus datos y el tipo de seguro que necesitás.
              Te contactaremos a la brevedad con la mejor opción para vos.
            </p>

            <div className="space-y-5">
              {[
                { label: "Horario de atención", value: "Lunes a viernes · 9:00 a 15:00 hs" },
                { label: "Dirección", value: "Av del Valle 2886, Olavarría 7400" },
                { label: "WhatsApp", value: "+54 2284 471095" },
                { label: "Email", value: "blazevicfabian@gmail.com" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col">
                  <span className="text-xs text-slate-400 uppercase tracking-widest font-medium mb-0.5">{label}</span>
                  <span className="text-slate-700 font-medium text-sm">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-blue-900/8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle size={52} className="text-green-500 mb-4" />
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                    ¡Redirigiendo a WhatsApp!
                  </h3>
                  <p className="text-slate-500 text-sm">
                    En breve Fabian estará en contacto con vos.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-[#0F172A] mb-6">
                    Solicitar cotización
                  </h3>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Tu nombre"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all bg-slate-50/50"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Tu número de teléfono"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all bg-slate-50/50"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="tu@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all bg-slate-50/50"
                    />
                  </div>

                  {/* Type */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Tipo de seguro *
                    </label>
                    <select
                      required
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-900 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition-all bg-slate-50/50 appearance-none cursor-pointer"
                    >
                      {INSURANCE_TYPES.map((t) => (
                        <option key={t} value={t} disabled={t === INSURANCE_TYPES[0]}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2.5 bg-[#0F3D91] hover:bg-[#2563EB] text-white font-semibold py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-blue-900/20 mt-2"
                  >
                    <Send size={16} />
                    Enviar por WhatsApp
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
