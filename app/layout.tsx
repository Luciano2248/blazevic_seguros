import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fabian Blazevic Seguros | Asesor de Seguros en Olavarría",
  description:
    "Fabian Blazevic Seguros — Asesor productor de seguros en Olavarría. Seguros de auto, hogar, comercio, vida, accidentes personales y empresas. Cotizá por WhatsApp. Atención personalizada.",
  keywords: [
    "seguros olavarría",
    "asesor de seguros",
    "productor de seguros",
    "seguro automotor olavarría",
    "seguro hogar",
    "seguro comercio",
    "Fabian Blazevic",
    "cotizar seguro",
    "seguros buenos aires",
  ],
  authors: [{ name: "Fabian Blazevic Seguros" }],
  creator: "Fabian Blazevic Seguros",
  publisher: "Fabian Blazevic Seguros",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://fabianblazevicseguros.com.ar",
    siteName: "Fabian Blazevic Seguros",
    title: "Fabian Blazevic Seguros | Asesor de Seguros en Olavarría",
    description:
      "Asesor productor de seguros en Olavarría. Cotizá por WhatsApp y recibí atención personalizada para proteger lo que más importa.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fabian Blazevic Seguros",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabian Blazevic Seguros | Olavarría",
    description: "Asesor de seguros en Olavarría. Cotizá por WhatsApp.",
  },
  alternates: {
    canonical: "https://fabianblazevicseguros.com.ar",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://fabianblazevicseguros.com.ar",
  name: "Fabian Blazevic Seguros",
  description:
    "Productor asesor de seguros en Olavarría. Auto, hogar, comercio, vida, empresas.",
  url: "https://fabianblazevicseguros.com.ar",
  telephone: "+542284471095",
  email: "blazevicfabian@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av del Valle 2886",
    addressLocality: "Olavarría",
    postalCode: "7400",
    addressCountry: "AR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -36.8927,
    longitude: -60.3225,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "15:00",
    },
  ],
  sameAs: [],
  priceRange: "$$",
  currenciesAccepted: "ARS",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "¿Cuánto tarda una cotización?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Las cotizaciones suelen estar listas en menos de 24 horas hábiles. En muchos casos, podemos darte una respuesta el mismo día.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué documentación necesito?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Depende del tipo de seguro. Para autos necesitás título, cédula y datos del vehículo. Para hogar, los datos del inmueble. Para vida o accidentes, tus datos personales. Nosotros te guiamos en cada caso.",
      },
    },
    {
      "@type": "Question",
      name: "¿Puedo cambiar de compañía?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, podés cambiar de aseguradora en cualquier momento. Te ayudamos a gestionar la baja de tu póliza anterior y conseguir la mejor opción en el mercado.",
      },
    },
    {
      "@type": "Question",
      name: "¿Qué hago ante un siniestro?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Comunicanos de inmediato y te acompañamos en todo el proceso. Desde la denuncia hasta la resolución del siniestro, estamos con vos.",
      },
    },
    {
      "@type": "Question",
      name: "¿Trabajan con empresas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sí, asesoramos a empresas de todos los tamaños. Ofrecemos seguros integrales de comercio, responsabilidad civil, flota vehicular, ART y más.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0F3D91" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
