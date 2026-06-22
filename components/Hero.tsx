import Image from "next/image";
import { ArrowRight, FileSpreadsheet, BarChart3 } from "lucide-react";

const STATS = [
  { num: "66", label: "Años de trayectoria", sub: "Fundado en 1960" },
  { num: "506+", label: "Productos en catálogo", sub: "Medicamentos e insumos" },
  { num: "PEPS", label: "Kardex valorado", sub: "Método FIFO automático" },
  { num: "K-means", label: "Análisis inteligente", sub: "Segmentación de stock" },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-guindo-dark via-guindo to-guindo-light text-white"
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-dorado/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-azul/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-dorado" />
              Universidad Autónoma Gabriel René Moreno
            </span>

            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Sistema de Gestión
              <span className="block text-dorado">Farmacéutica</span>
            </h1>

            <p className="mt-5 text-lg text-white/85 max-w-xl">
              Para la Farmacia del <strong>Hospital Escuela de Veterinaria</strong> de
              la UAGRM. Automatiza el <strong>Kardex valorado</strong> con costos
              históricos PEPS/FIFO, controla el inventario por capas de costo y
              analiza medicamentos con K-means.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="http://localhost:4200"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-dorado text-guindo-dark font-semibold hover:brightness-110 transition shadow-lg"
              >
                Acceder al Sistema <ArrowRight size={18} />
              </a>
              <a
                href="#sistema"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition"
              >
                Conocer más
              </a>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <FileSpreadsheet size={16} className="text-dorado" /> Importación Excel
              </span>
              <span className="inline-flex items-center gap-2">
                <BarChart3 size={16} className="text-dorado" /> Reportes y trazabilidad
              </span>
            </div>
          </div>

          <div className="relative flex justify-center animate-fade-up">
            <div className="absolute inset-0 m-auto w-72 h-72 rounded-full bg-white/5 blur-2xl" />
            <Image
              src="/logo-hev.png"
              alt="Logo Hospital Escuela de Veterinaria UAGRM"
              width={340}
              height={340}
              className="relative animate-float drop-shadow-2xl rounded-full border-4 border-white/20"
              priority
            />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm px-5 py-4"
            >
              <div className="text-3xl font-extrabold text-dorado">{s.num}</div>
              <div className="text-sm font-semibold mt-1">{s.label}</div>
              <div className="text-xs text-white/60">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* onda inferior */}
      <div className="relative">
        <svg viewBox="0 0 1440 80" className="w-full block" preserveAspectRatio="none">
          <path fill="#ffffff" d="M0,40 C360,90 1080,-10 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
