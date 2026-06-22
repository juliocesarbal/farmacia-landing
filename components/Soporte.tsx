"use client";

import { useState } from "react";
import { ChevronDown, LifeBuoy, Mail, MessageCircle, Code2 } from "lucide-react";

const DEVS = [
  {
    nombre: "Julio Cesar Baldiviezo Morón",
    iniciales: "JB",
    rol: "Full-stack",
    correo: "juliocesarbaldiviezomoron@gmail.com",
  },
  {
    nombre: "Joel Cuéllar Domínguez",
    iniciales: "JC",
    rol: "Full-stack",
    correo: "joelcuellar2311@gmail.com",
  },
];

const FAQS = [
  {
    q: "Que es el Kardex valorado y por que es importante?",
    a: "Es el registro de entradas, salidas y saldos de cada producto, en cantidad y en valor monetario. El sistema lo genera automaticamente por producto y periodo usando el metodo PEPS/FIFO, evitando los desfases del calculo manual en Excel.",
  },
  {
    q: "Como maneja el sistema los costos historicos (PEPS/FIFO)?",
    a: "Cada compra crea una 'capa de costo' con su costo unitario y fecha. Cuando se vende o da de baja, el sistema consume primero las unidades mas antiguas (las primeras en entrar), conservando el costo real de cada lote en lugar de revalorizar todo al ultimo precio.",
  },
  {
    q: "Quien puede usar el sistema y como obtengo acceso?",
    a: "Es de uso interno de la farmacia del HEV. Existen roles como Administrador, Encargado/a de Farmacia, Personal de Farmacia, Contabilidad, Auditoria y Direccion. Para obtener credenciales, solicitalas al Administrador del Sistema de la farmacia.",
  },
  {
    q: "Puedo importar datos historicos desde Excel?",
    a: "Si. El modulo de importacion permite cargar inventario inicial, compras y ventas desde archivos Excel, con validacion por fila y una vista previa antes de confirmar. Solo las filas validas afectan el inventario.",
  },
  {
    q: "Que hace el modulo de analisis con K-means?",
    a: "Segmenta los medicamentos en grupos segun su rotacion, consumo, costo y stock. Esto ayuda a identificar productos de alta rotacion, de bajo movimiento o con riesgo de sobrestock, para apoyar las decisiones de compra.",
  },
  {
    q: "Que pasa si anulo una venta o boleta?",
    a: "El sistema revierte el movimiento: restaura las unidades a sus capas de costo originales, marca la venta como anulada (no la elimina) y registra el motivo, usuario y fecha en la bitacora de trazabilidad.",
  },
  {
    q: "La informacion esta segura?",
    a: "El acceso requiere usuario y contrasena; las contrasenas se guardan cifradas. Cada usuario solo ve lo que su rol permite, y toda operacion critica queda registrada en la bitacora. Revisa la Politica de Privacidad para mas detalle.",
  },
];

export default function Soporte() {
  const [abierto, setAbierto] = useState<number | null>(0);

  return (
    <section id="soporte" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-guindo">
            Soporte y Ayuda
          </span>
          <h2 className="mt-2 text-3xl lg:text-4xl font-extrabold text-guindo-dark">
            Preguntas frecuentes
          </h2>
          <p className="mt-4 text-gray-600">
            Resolvemos las dudas mas comunes sobre el sistema y el hospital. Tambien
            puedes preguntarle al asistente virtual abajo a la derecha.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-8">
          {/* Acordeon FAQ */}
          <div className="lg:col-span-2 space-y-3">
            {FAQS.map((f, i) => {
              const activo = abierto === i;
              return (
                <div
                  key={i}
                  className="rounded-xl border border-gray-100 bg-white overflow-hidden"
                >
                  <button
                    onClick={() => setAbierto(activo ? null : i)}
                    className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left hover:bg-crema transition"
                  >
                    <span className="font-semibold text-gray-800 text-sm">{f.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-guindo transition-transform ${
                        activo ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activo && (
                    <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Columna de soporte */}
          <div className="space-y-6 h-fit">
            {/* Soporte institucional */}
            <div className="rounded-2xl bg-gradient-to-br from-guindo to-guindo-light text-white p-6">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                <LifeBuoy />
              </div>
              <h3 className="mt-4 text-lg font-bold">No encontraste tu respuesta?</h3>
              <p className="mt-2 text-sm text-white/80">
                El equipo del hospital y el asistente virtual estan para ayudarte.
              </p>
              <div className="mt-5 space-y-3">
                <a
                  href="mailto:hospital.fcv@uagrm.edu.bo"
                  className="flex items-center gap-3 rounded-lg bg-white/10 hover:bg-white/15 transition px-3 py-2.5"
                >
                  <Mail size={18} className="text-dorado" />
                  <span className="text-sm">hospital.fcv@uagrm.edu.bo</span>
                </a>
                <a
                  href="#contacto"
                  className="flex items-center gap-3 rounded-lg bg-white/10 hover:bg-white/15 transition px-3 py-2.5"
                >
                  <MessageCircle size={18} className="text-dorado" />
                  <span className="text-sm">Ver datos de contacto</span>
                </a>
              </div>
              <div className="mt-5 text-xs text-white/60">
                Tip: usa el chat <strong>abajo a la derecha</strong> para preguntar al
                asistente en cualquier momento.
              </div>
            </div>

            {/* Soporte tecnico - Desarrolladores */}
            <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-azul/5 to-transparent">
                <div className="w-11 h-11 rounded-xl bg-azul/10 flex items-center justify-center">
                  <Code2 size={20} className="text-azul" />
                </div>
                <div>
                  <h3 className="font-bold text-guindo-dark">Soporte técnico</h3>
                  <p className="text-xs text-gray-500">Equipo de desarrollo · UAGRM</p>
                </div>
              </div>

              <div className="p-4 space-y-2.5">
                {DEVS.map((d) => (
                  <a
                    key={d.correo}
                    href={`mailto:${d.correo}`}
                    className="group flex items-center gap-3 rounded-xl border border-gray-100 hover:border-azul/40 hover:shadow-sm transition px-3 py-3"
                  >
                    <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-guindo to-azul text-white flex items-center justify-center font-bold text-sm">
                      {d.iniciales}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-gray-800 truncate">
                        {d.nombre}
                      </div>
                      <div className="text-xs text-gray-500 truncate flex items-center gap-1">
                        <Mail size={11} className="text-azul shrink-0" />
                        {d.correo}
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-azul bg-azul/10 px-2 py-0.5 rounded-full shrink-0">
                      {d.rol}
                    </span>
                  </a>
                ))}
              </div>

              <div className="px-6 pb-5 -mt-1 text-xs text-gray-400 leading-relaxed">
                Proyecto de Taller de Grado · Facultad de Ingeniería en Ciencias de la
                Computación y Telecomunicaciones.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
