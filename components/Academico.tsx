import { GraduationCap, Users, FlaskConical, MapPin } from "lucide-react";

const ITEMS = [
  {
    icon: GraduationCap,
    title: "Prácticas de pregrado",
    desc: "Estudiantes de 10º semestre realizan trabajo dirigido en clínica de animales menores.",
  },
  {
    icon: FlaskConical,
    title: "Apoyo a tesistas",
    desc: "Orientación a estudiantes de pre y posgrado en diseño experimental e investigación.",
  },
  {
    icon: Users,
    title: "Pasantes del interior",
    desc: "Capacitación a estudiantes de otros departamentos en las distintas áreas del HEV.",
  },
  {
    icon: MapPin,
    title: "Visitas guiadas",
    desc: "Recorridos para universidades, institutos y centros de investigación del país.",
  },
];

export default function Academico() {
  return (
    <section
      id="academico"
      className="py-20 lg:py-28 bg-gradient-to-br from-guindo-dark to-guindo text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-dorado">
            Actividades Académicas
          </span>
          <h2 className="mt-2 text-3xl lg:text-4xl font-extrabold">
            Formación, investigación y extensión
          </h2>
          <p className="mt-4 text-white/80">
            Como unidad pedagógica y científica, el HEV forma profesionales y aporta a
            la comunidad mediante prácticas, investigación y servicio social.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ITEMS.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.title}
                className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm p-6 hover:bg-white/15 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-dorado/20 flex items-center justify-center">
                  <Icon className="text-dorado" />
                </div>
                <h3 className="mt-4 font-bold">{it.title}</h3>
                <p className="mt-2 text-sm text-white/75">{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
