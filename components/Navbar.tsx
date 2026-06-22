"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#hospital", label: "El Hospital" },
  { href: "#servicios", label: "Servicios" },
  { href: "#doctores", label: "Doctores" },
  { href: "#sistema", label: "El Sistema" },
  { href: "#academico", label: "Académico" },
  { href: "#soporte", label: "Ayuda" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-guindo/95 backdrop-blur-md shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 text-white">
          <Image
            src="/logo-hev.png"
            alt="Hospital Escuela de Veterinaria"
            width={44}
            height={44}
            className="rounded-full border-2 border-white/30 bg-white/10"
          />
          <div className="leading-tight">
            <div className="font-bold text-sm sm:text-base">Farmacia HEV</div>
            <div className="text-[10px] sm:text-xs text-white/70">UAGRM</div>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-semibold text-white rounded-md hover:bg-white/15 transition drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="http://localhost:4200"
            target="_blank"
            rel="noreferrer"
            className="ml-2 px-4 py-2 text-sm font-semibold rounded-md bg-dorado text-guindo-dark hover:brightness-110 transition shadow"
          >
            Acceder al Sistema
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-guindo-dark/98 backdrop-blur px-4 pb-4 pt-2 space-y-1">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-white/90 hover:bg-white/10 rounded-md"
            >
              {l.label}
            </a>
          ))}
          <a
            href="http://localhost:4200"
            target="_blank"
            rel="noreferrer"
            className="block text-center mt-2 px-4 py-2 font-semibold rounded-md bg-dorado text-guindo-dark"
          >
            Acceder al Sistema
          </a>
        </div>
      )}
    </header>
  );
}
