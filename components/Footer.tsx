import Image from "next/image";
import Link from "next/link";
import ContadorVisitas from "./ContadorVisitas";

export default function Footer() {
  return (
    <footer className="bg-guindo-dark text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo-hev.png"
                alt="HEV UAGRM"
                width={48}
                height={48}
                className="rounded-full border-2 border-white/20"
              />
              <div>
                <div className="font-bold text-white">Farmacia HEV</div>
                <div className="text-xs text-white/60">UAGRM</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/60 max-w-xs">
              Sistema de gestión farmacéutica con Kardex valorado y análisis de
              medicamentos para el Hospital Escuela de Veterinaria.
            </p>
          </div>

          <div>
            <div className="font-semibold text-white">Navegación</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#hospital" className="hover:text-white">El Hospital</a></li>
              <li><a href="#servicios" className="hover:text-white">Servicios</a></li>
              <li><a href="#doctores" className="hover:text-white">Doctores</a></li>
              <li><a href="#sistema" className="hover:text-white">El Sistema</a></li>
              <li><a href="#soporte" className="hover:text-white">Ayuda / FAQ</a></li>
              <li><a href="#contacto" className="hover:text-white">Contacto</a></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-white">Legal</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/terminos" className="hover:text-white">Términos y Condiciones</Link></li>
              <li><Link href="/privacidad" className="hover:text-white">Política de Privacidad</Link></li>
              <li><Link href="/eula" className="hover:text-white">Licencia de Uso (EULA)</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-white">Institución</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Universidad Autónoma Gabriel René Moreno</li>
              <li>Facultad de Ciencias Veterinarias</li>
              <li>Santa Cruz de la Sierra — Bolivia</li>
              <li>hospital.fcv@uagrm.edu.bo</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <span>
            © {new Date().getFullYear()} Hospital Escuela de Veterinaria — UAGRM. Todos
            los derechos reservados.
          </span>
          <div className="flex items-center gap-4">
            <ContadorVisitas />
            <span>Proyecto de Taller de Grado · Baldiviezo · Cuéllar</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
