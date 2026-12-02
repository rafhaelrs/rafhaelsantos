import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { SHARED_CONTACT } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rafhaelsantos.vercel.app"
  ),
  title: "Rafhael Santos | Gestor de Tecnologia, Governança, P&D e IA",
  description:
    "Mais de 26 anos em liderança de TI, governança de processos e BPO (Omino Tech), gestão de contratos públicos críticos, P&D, Inteligência Artificial e formação de talentos (Senai SP).",
  keywords: [
    "Rafhael Rodrigo Santos",
    "Rafhael Santos",
    "Gestor de TI",
    "Governança de Processos",
    "Omino Tech",
    "Senai São Paulo",
    "Transformação Digital",
    "Inteligência Artificial",
    "ITIL 4",
    "Gestão de Contratos",
  ],
  authors: [{ name: SHARED_CONTACT.fullName }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US", "es_ES"],
    title: "Rafhael Santos | Gestor de Tecnologia, Governança, P&D e IA",
    description:
      "Mais de 26 anos conectando pessoas, processos e tecnologia para transformar operações complexas em resultados mensuráveis.",
    images: [
      {
        url: "/images/rafhael.png",
        width: 1000,
        height: 1120,
        alt: "Rafhael Rodrigo Santos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafhael Santos | Gestor de Tecnologia, Governança, P&D e IA",
    description:
      "Liderança de TI, Governança & BPO (Omino Tech), Automação com IA e Educação Tecnológica (Senai SP).",
    images: ["/images/rafhael.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SHARED_CONTACT.fullName,
  jobTitle:
    "Gestor de Tecnologia, Governança, P&D, Inteligência Artificial e Instrutor de Formação Profissional III",
  email: `mailto:${SHARED_CONTACT.email}`,
  telephone: "+55-17-99745-6653",
  address: {
    "@type": "PostalAddress",
    addressLocality: "São José do Rio Preto",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [SHARED_CONTACT.linkedinUrl],
  worksFor: [
    { "@type": "Organization", name: "Senai São Paulo" },
    { "@type": "Organization", name: "Omino Tech" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('rs-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-[family-name:var(--font-inter)] antialiased min-h-screen">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
