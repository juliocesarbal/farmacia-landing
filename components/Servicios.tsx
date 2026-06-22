import {
  Stethoscope,
  HeartPulse,
  ScanLine,
  Ambulance,
  BedDouble,
  Scissors,
  Pill,
} from "lucide-react";

const SERVICIOS = [
  {
    icon: Stethoscope,
    title: "Consulta Externa",
    desc: "Atención clínica general para animales menores y otras especies.",
  },
  {
    icon: HeartPulse,
    title: "Especialidades",
    desc: "Cardiología, dermatología y oftalmología veterinaria.",
  },
  {
    icon: ScanLine,
    title: "Imagenología",
    desc: "Ecografías, servicio de rayos X y endoscopías.",
  },
  {
    icon: Ambulance,
    title: "Emergencias",
    desc: "Atención de urgencias y casos derivados de otros centros.",
  },
  {
    icon: BedDouble,
    title: "Internación",
    desc: "Hospitalización y seguimiento de pacientes.",
  },
  {
    icon: Scissors,
    title: "Cirugías",
    desc: "Cirugías en general con equipamiento completo.",
  },
  {
    icon: Pill,
    title: "Farmacia",
    desc: "Dispensación de medicamentos e insumos con control de inventario.",
    destacado: true,
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="py-20 lg:py-28 bg-crema">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-guindo">
            Nuestros Servicios
          </span>
          <h2 className="mt-2 text-3xl lg:text-4xl font-extrabold text-guindo-dark">
            Atención veterinaria integral
          </h2>
          <p className="mt-4 text-gray-600">
            El HEV ofrece un conjunto completo de servicios clínicos, diagnósticos y
            quirúrgicos para el cuidado de los animales.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICIOS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`group rounded-2xl p-6 border transition-all hover:-translate-y-1 ${
                  s.destacado
                    ? "bg-gradient-to-br from-guindo to-guindo-light text-white border-transparent shadow-lg lg:col-span-1"
                    : "bg-white border-gray-100 hover:shadow-md"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    s.destacado ? "bg-white/15" : "bg-guindo/10"
                  }`}
                >
                  <Icon className={s.destacado ? "text-dorado" : "text-guindo"} />
                </div>
                <h3
                  className={`mt-4 text-lg font-bold ${
                    s.destacado ? "text-white" : "text-guindo-dark"
                  }`}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-2 text-sm ${
                    s.destacado ? "text-white/85" : "text-gray-600"
                  }`}
                >
                  {s.desc}
                </p>
                {s.destacado && (
                  <span className="mt-3 inline-block text-xs font-semibold text-dorado">
                    ★ Módulo gestionado por el sistema
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
