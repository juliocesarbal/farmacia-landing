import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Seccion = { titulo: string; parrafos: string[]; lista?: string[] };

export default function LegalShell({
  titulo,
  resumen,
  actualizado,
  secciones,
}: {
  titulo: string;
  resumen: string;
  actualizado: string;
  secciones: Seccion[];
}) {
  return (
    <div className="flex flex-col min-h-screen bg-crema">
      {/* Topbar */}
      <header className="bg-gradient-to-r from-guindo-dark to-guindo text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo-hev.png"
              alt="HEV UAGRM"
              width={40}
              height={40}
              className="rounded-full border-2 border-white/30"
            />
            <div className="leading-tight">
              <div className="font-bold text-sm">Farmacia HEV</div>
              <div className="text-[10px] text-white/70">UAGRM</div>
            </div>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 transition"
          >
            <ArrowLeft size={16} /> Volver al inicio
          </Link>
        </div>
      </header>

      {/* Contenido */}
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12">
            <span className="text-xs font-bold uppercase tracking-wider text-guindo">
              Documento legal
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-guindo-dark">
              {titulo}
            </h1>
            <p className="mt-3 text-gray-600">{resumen}</p>
            <p className="mt-2 text-xs text-gray-400">
              Última actualización: {actualizado}
            </p>

            <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50/60 p-4 text-sm text-amber-900">
              Este documento es un <strong>contrato de adhesión</strong>: al usar el
              sistema, el usuario acepta íntegramente estas condiciones, redactadas por
              la institución, sin posibilidad de negociar sus cláusulas.
            </div>

            <div className="mt-10 space-y-8">
              {secciones.map((s, i) => (
                <section key={s.titulo}>
                  <h2 className="text-lg font-bold text-guindo-dark">
                    {i + 1}. {s.titulo}
                  </h2>
                  {s.parrafos.map((p, j) => (
                    <p key={j} className="mt-2 text-gray-600 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {s.lista && (
                    <ul className="mt-3 space-y-1.5 text-gray-600">
                      {s.lista.map((li) => (
                        <li key={li} className="flex gap-2">
                          <span className="text-guindo mt-1">•</span>
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 pt-6 border-t border-gray-100 flex flex-wrap gap-3 text-sm">
              <Link href="/terminos" className="text-guindo hover:underline">
                Términos y Condiciones
              </Link>
              <span className="text-gray-300">·</span>
              <Link href="/privacidad" className="text-guindo hover:underline">
                Política de Privacidad
              </Link>
              <span className="text-gray-300">·</span>
              <Link href="/eula" className="text-guindo hover:underline">
                Licencia de Uso (EULA)
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-guindo-dark text-white/60 text-center text-xs py-6">
        © {new Date().getFullYear()} Hospital Escuela de Veterinaria — UAGRM · Facultad
        de Ciencias Veterinarias
      </footer>
    </div>
  );
}
