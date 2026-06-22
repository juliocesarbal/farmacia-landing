import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sistema de Gestión Farmacéutica · Hospital Escuela de Veterinaria — UAGRM",
  description:
    "Sistema web de gestión farmacéutica para el Hospital Escuela de Veterinaria de la UAGRM, con automatización de Kardex valorado PEPS/FIFO, control de inventario por capas de costo y análisis de medicamentos con K-means.",
  keywords: [
    "farmacia hospitalaria",
    "Kardex valorado",
    "UAGRM",
    "Hospital Escuela de Veterinaria",
    "inventario",
    "PEPS FIFO",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#1a1a1a]">
        {children}
      </body>
    </html>
  );
}
