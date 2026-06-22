import {
  Layers,
  BookOpenCheck,
  Boxes,
  FileSpreadsheet,
  Brain,
  ShieldCheck,
  ArrowLeftRight,
  ReceiptText,
} from "lucide-react";

const FEATURES = [
  {
    icon: BookOpenCheck,
    title: "Kardex valorado automático",
    desc: "Genera el Kardex por producto con entradas, salidas y saldos en cantidad y valor, aplicando PEPS/FIFO. Exporta a Excel y PDF.",
  },
  {
    icon: Layers,
    title: "Capas de costo histórico",
    desc: "Cada compra crea una capa con su costo. Las salidas consumen primero las unidades más antiguas, conservando el costo real.",
  },
  {
    icon: Boxes,
    title: "Inventario en tiempo real",
    desc: "El stock se calcula desde las capas disponibles. Compras, ventas, bajas y ajustes lo actualizan de forma atómica.",
  },
  {
    icon: ArrowLeftRight,
    title: "Compras y ventas",
    desc: "Registro de compras con proveedor y factura, ventas y dispensaciones con descuento FIFO y anulación con reversión.",
  },
  {
    icon: ReceiptText,
    title: "Bajas, ajustes y reportes",
    desc: "Bajas por vencimiento/deterioro, ajustes positivos y negativos, y reportes de compras, ventas, inventario y trazabilidad.",
  },
  {
    icon: FileSpreadsheet,
    title: "Importación desde Excel",
    desc: "Carga histórica de inventario, compras y ventas con validación por fila y vista previa antes de confirmar.",
  },
  {
    icon: Brain,
    title: "Análisis con K-means",
    desc: "Segmenta medicamentos por rotación, consumo, costo y stock para apoyar decisiones de abastecimiento.",
  },
  {
    icon: ShieldCheck,
    title: "Roles, permisos y bitácora",
    desc: "Control de acceso por rol y trazabilidad de cada operación crítica con usuario, fecha y datos afectados.",
  },
];

export default function Sistema() {
  return (
    <section id="sistema" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-guindo">
            El Sistema
          </span>
          <h2 className="mt-2 text-3xl lg:text-4xl font-extrabold text-guindo-dark">
            Adiós al Kardex manual en Excel
          </h2>
          <p className="mt-4 text-gray-600">
            La farmacia elaboraba el Kardex valorado a mano, con desfases cuando un
            producto ingresaba a distintos costos. El sistema lo automatiza por
            completo, conservando los costos históricos.
          </p>
        </div>

        {/* Problema -> Solución */}
        <div className="mt-12 grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="rounded-2xl border border-red-100 bg-red-50/60 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-red-600">
              Antes
            </div>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li>• Un Kardex por producto, mes a mes, en planillas Excel.</li>
              <li>• Saldos antiguos revalorizados con el costo más reciente.</li>
              <li>• Hasta 2 días para cuadrar un pedido de 19–20 ítems.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-green-100 bg-green-50/60 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-green-700">
              Ahora
            </div>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li>• Kardex valorado generado al instante por producto y periodo.</li>
              <li>• PEPS/FIFO con capas de costo: cada unidad sale a su costo real.</li>
              <li>• Continuidad de saldos y consistencia con contabilidad.</li>
            </ul>
          </div>
        </div>

        {/* Features grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:border-guindo/20 transition"
              >
                <div className="w-11 h-11 rounded-lg bg-guindo/10 flex items-center justify-center">
                  <Icon className="text-guindo" size={22} />
                </div>
                <h3 className="mt-4 font-bold text-guindo-dark">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Stack */}
        <div className="mt-14 text-center">
          <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">
            Construido con
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {["Django REST", "Angular", "PostgreSQL", "Python", "scikit-learn", "Bootstrap"].map(
              (t) => (
                <span
                  key={t}
                  className="px-4 py-1.5 rounded-full border border-gray-200 text-sm text-gray-600 bg-gray-50"
                >
                  {t}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
