import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Katun Arivia | Impresoras Multifuncionales A3 - La Nueva Era de Impresión Rentable",
  description: "Impresoras multifuncionales A3 con tecnología LED avanzada. Mejor TCO del mercado, 3 años de garantía, KDFM incluido. 11 modelos para empresas. Soluciones de impresión rentables y confiables.",
  keywords: "impresoras multifuncionales A3, Katun Arivia, soluciones de impresión empresas, tecnología LED, bajo TCO impresión, impresoras rentables negocios, KDFM, impresión banners etiquetas, resolución 1200x2400 dpi, distribuidor impresoras A3",
  openGraph: {
    title: "Katun Arivia - Impresoras Multifuncionales Rentables",
    description: "No estamos reinventando la industria, solo la hacemos más rentable, confiable y accesible para tu negocio.",
    type: "website",
    locale: "es_ES",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
