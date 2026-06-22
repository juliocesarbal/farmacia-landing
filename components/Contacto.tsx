import { Clock, Phone, Mail, MapPin } from "lucide-react";

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z" />
    </svg>
  );
}

export default function Contacto() {
  return (
    <section id="contacto" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-guindo">
            Contacto y Ubicación
          </span>
          <h2 className="mt-2 text-3xl lg:text-4xl font-extrabold text-guindo-dark">
            Visítanos o escríbenos
          </h2>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Info */}
          <div className="space-y-4">
            <InfoRow
              icon={MapPin}
              title="Dirección"
              lines={[
                "Av. 26 de Febrero entre Av. Bush y Centenario",
                "Ciudad Universitaria — Módulo 246, Av. Hernando Sanabria",
                "Santa Cruz de la Sierra, Bolivia",
              ]}
            />
            <InfoRow
              icon={Clock}
              title="Horario de atención"
              lines={["Lunes a Viernes", "07:00 — 19:00 hrs."]}
            />
            <InfoRow
              icon={Phone}
              title="Teléfonos"
              lines={["+591 69077710", "+591 76097651"]}
            />
            <InfoRow
              icon={Mail}
              title="Correo electrónico"
              lines={["hospital.fcv@uagrm.edu.bo"]}
            />
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-azul text-white text-sm font-semibold hover:brightness-110 transition"
            >
              <FacebookIcon size={16} /> Hospital Escuela de Veterinaria FCV
            </a>
          </div>

          {/* Mapa */}
          <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100 min-h-[380px]">
            <iframe
              title="Ubicación Hospital Escuela de Veterinaria UAGRM"
              src="https://www.google.com/maps?q=-17.7766637,-63.1957486&z=16&output=embed"
              width="100%"
              height="100%"
              className="min-h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  title,
  lines,
}: {
  icon: React.ElementType;
  title: string;
  lines: string[];
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-gray-100 p-5 hover:shadow-sm transition">
      <div className="w-11 h-11 rounded-lg bg-guindo/10 flex items-center justify-center shrink-0">
        <Icon className="text-guindo" size={22} />
      </div>
      <div>
        <div className="font-bold text-guindo-dark">{title}</div>
        {lines.map((l) => (
          <div key={l} className="text-sm text-gray-600">
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}
