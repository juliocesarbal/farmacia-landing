import Image from "next/image";

type Medico = {
  nombre: string;
  cargo: string;
  area: string;
  img: string;
};

const MEDICOS: Medico[] = [
  { nombre: "Dr. Ezequiel Jiménez", cargo: "Jefe Médico", area: "Responsable Consultorio N.º 4", img: "/doctores/jimenez.jpeg" },
  { nombre: "Dr. Pedro Saavedra", cargo: "Cardiología", area: "Responsable Consultorio N.º 6", img: "/doctores/saavedra.jpeg" },
  { nombre: "Dra. Alejandra Zambrana", cargo: "Emergencias", area: "Responsable de Emergencia", img: "/doctores/zambrana.jpeg" },
  { nombre: "Dr. Alexander Montenegro", cargo: "Consulta Externa", area: "Atención clínica general", img: "/doctores/montenegro.jpeg" },
  { nombre: "Dra. Evy Becerra", cargo: "Consultorio N.º 2", area: "Responsable de consultorio", img: "/doctores/becerra.jpeg" },
  { nombre: "Dr. Roger Manrique", cargo: "Consultorio N.º 3", area: "Responsable de consultorio", img: "/doctores/manrique.jpeg" },
  { nombre: "Dra. Eliana Pérez", cargo: "Consultorio N.º 5", area: "Responsable de consultorio", img: "/doctores/perez.jpeg" },
  { nombre: "Dr. Armando Gutiérrez", cargo: "Médico Cirujano", area: "Cirugía", img: "/doctores/gutierrez.jpeg" },
  { nombre: "Dr. Rudy Méndez", cargo: "Médico Cirujano", area: "Cirugía", img: "/doctores/mendez.jpeg" },
  { nombre: "Dra. Yaqueline Bazán", cargo: "Anestesista", area: "Anestesiología", img: "/doctores/bazan.jpeg" },
  { nombre: "Téc. Hugo Hurtado", cargo: "Radiólogo", area: "Imagenología", img: "/doctores/hurtado.jpeg" },
];

export default function Equipo() {
  return (
    <section id="doctores" className="py-20 lg:py-28 bg-crema">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-guindo">
            Equipo de Profesionales
          </span>
          <h2 className="mt-2 text-3xl lg:text-4xl font-extrabold text-guindo-dark">
            Nuestros Doctores
          </h2>
          <p className="mt-4 text-gray-600">
            Un equipo de médicos veterinarios especialistas comprometidos con la salud
            de los animales y la formación académica en el Hospital Escuela de
            Veterinaria.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {MEDICOS.map((m) => (
            <article
              key={m.nombre}
              className="group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                <Image
                  src={m.img}
                  alt={m.nombre}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-guindo-dark/80 to-transparent" />
                <span className="absolute bottom-2 left-3 text-xs font-semibold text-white px-2 py-0.5 rounded-full bg-guindo/80 backdrop-blur">
                  {m.cargo}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-guindo-dark text-sm leading-tight">
                  {m.nombre}
                </h3>
                <p className="mt-1 text-xs text-gray-500">{m.area}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
