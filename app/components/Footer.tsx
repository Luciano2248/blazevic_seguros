"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const WA_LINK =
  "https://wa.me/542284471095?text=Hola%20Fabian%2C%20quiero%20recibir%20una%20cotizaci%C3%B3n.";

const navGroups = [
  {
    title: "Coberturas",
    items: [
      "Seguro Automotor",
      "Seguro de Hogar",
      "Seguro para Comercios",
      "Seguro de Vida",
      "Accidentes Personales",
      "Seguro para Empresas",
    ],
  },
  {
    title: "Empresa",
    items: ["Inicio", "Nosotros", "Coberturas", "Contacto"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A0F1E] text-white">
      {/* Map */}
      <div className="w-full h-48 sm:h-64 overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3157.4!2d-60.3225!3d-36.8927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDUzJzMzLjciUyA2MMKwMTknMjEuMCJX!5e0!3m2!1ses!2sar!4v1700000000000"
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(80%) brightness(0.85)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación Fabian Blazevic Seguros"
        />
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-2 ring-white/15">
                <Image
                  src="/fabian.jpg"
                  alt="Fabian Blazevic Seguros"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-base">Fabian Blazevic</p>
                <p className="text-blue-300 text-xs font-medium tracking-widest uppercase">Seguros</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              Productor asesor de seguros en Olavarría. Más de una década
              protegiendo lo que más importa: tu familia, tu auto, tu hogar y tu
              negocio.
            </p>

            {/* Contact info */}
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-blue-400 mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm">
                  Av del Valle 2886, Olavarría 7400
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-blue-400 shrink-0" />
                <a
                  href={WA_LINK}
                  className="text-slate-400 text-sm hover:text-white transition-colors"
                >
                  +54 2284 471095
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-blue-400 shrink-0" />
                <a
                  href="mailto:blazevicfabian@gmail.com"
                  className="text-slate-400 text-sm hover:text-white transition-colors"
                >
                  blazevicfabian@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={15} className="text-blue-400 shrink-0" />
                <span className="text-slate-400 text-sm">
                  Lunes a viernes · 9:00 a 15:00 hs
                </span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/8 hover:bg-pink-600 flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/8 hover:bg-blue-700 flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-white/8 hover:bg-green-600 flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.563 4.14 1.547 5.871L.057 23.882l6.195-1.467A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.809 9.809 0 01-5.031-1.381l-.36-.214-3.735.883.934-3.638-.235-.375A9.818 9.818 0 012.182 12C2.182 6.587 6.587 2.182 12 2.182S21.818 6.587 21.818 12 17.413 21.818 12 21.818z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Nav groups */}
          {navGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white mb-5 tracking-wider uppercase">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item}>
                    <span className="text-slate-400 text-sm hover:text-white transition-colors cursor-pointer">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Fabian Blazevic Seguros. Todos los derechos reservados.
          </p>
          <p className="text-slate-600 text-xs">
            Productor Asesor de Seguros · Superintendencia de Seguros de la Nación
          </p>
        </div>
      </div>
    </footer>
  );
}
