import { Target, Eye, Building2, HeartPulse } from "lucide-react";

export default function Hospital() {
  return (
    <section id="hospital" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Bienvenida */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-guindo">
              El Hospital
            </span>
            <h2 className="mt-2 text-3xl lg:text-4xl font-extrabold text-guindo-dark">
              Hospital Escuela de Veterinaria
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed">
              Fundado el <strong>12 de junio de 1960</strong> con el objetivo de
              convertirse en un centro veterinario de referencia nacional. En 2012 se
              inauguraron las nuevas instalaciones con amplia y completa
              infraestructura para una mejor atención.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Es una unidad pedagógica y científica que atiende principalmente caninos
              y felinos, así como otras especies, con un conjunto de servicios
              veterinarios completo: consulta, internación, emergencias, cirugías,
              pruebas diagnósticas por imagen y análisis de cualquier tipo.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-crema p-4">
                <Building2 className="text-guindo shrink-0" />
                <div>
                  <div className="font-semibold text-gray-800">Unidad académica</div>
                  <div className="text-sm text-gray-500">
                    Forma médicos veterinarios zootecnistas
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-crema p-4">
                <HeartPulse className="text-guindo shrink-0" />
                <div>
                  <div className="font-semibold text-gray-800">Atención integral</div>
                  <div className="text-sm text-gray-500">
                    Laboratorios clínicos, serología, PCR y patología
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-guindo to-guindo-light p-8 text-white">
              <div className="text-sm uppercase tracking-wider text-dorado font-bold">
                Dirección
              </div>
              <p className="mt-2 text-2xl font-bold">Dr. Emilio Arze T.</p>
              <p className="text-white/70">Director — F.C.V. / HEV</p>
              <div className="mt-6 h-px bg-white/15" />
              <blockquote className="mt-6 italic text-white/90">
                “Un hospital donde atendemos casos derivados de otros centros
                veterinarios, con atención especializada en consulta, internación y
                emergencias.”
              </blockquote>
            </div>
            <div className="absolute -z-10 -bottom-6 -right-6 w-40 h-40 rounded-2xl bg-dorado/20" />
          </div>
        </div>

        {/* Misión y Visión */}
        <div className="mt-20 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition bg-white">
            <div className="w-12 h-12 rounded-xl bg-guindo/10 flex items-center justify-center">
              <Target className="text-guindo" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-guindo-dark">Misión</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              Contribuir con el desarrollo armónico de la medicina veterinaria y
              zootecnia, mediante la formación de profesionales médicos veterinarios
              zootecnistas de alta calidad con espíritu ético, científico y
              humanístico, desarrollando la interacción social e investigación aplicada
              a la realidad sociocultural y productiva para mejorar la calidad de vida
              de la población.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-md transition bg-white">
            <div className="w-12 h-12 rounded-xl bg-azul/10 flex items-center justify-center">
              <Eye className="text-azul" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-guindo-dark">Visión</h3>
            <p className="mt-3 text-gray-600 leading-relaxed">
              El Hospital Escuela Veterinaria se visualiza como un centro referencial
              departamental, nacional e internacional de medicina integral de alta
              calidad que aporta al desarrollo sostenible de la ciencia animal en sus
              potenciales y vocaciones, mediante procesos de formación profesional,
              interacción social e investigación.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
