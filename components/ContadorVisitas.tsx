"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export default function ContadorVisitas() {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let cancelado = false;
    async function init() {
      try {
        // Incrementa una sola vez por sesion de navegador
        const yaContado = sessionStorage.getItem("visita_contada");
        const metodo = yaContado ? "GET" : "POST";
        const res = await fetch("/api/visitas", { method: metodo });
        const data = await res.json();
        if (!cancelado && typeof data?.total === "number") {
          setTotal(data.total);
          if (!yaContado) sessionStorage.setItem("visita_contada", "1");
        }
      } catch {
        /* silencioso */
      }
    }
    init();
    return () => {
      cancelado = true;
    };
  }, []);

  if (total === null) return null;

  return (
    <span className="inline-flex items-center gap-1.5 text-white/60 text-xs">
      <Eye size={14} />
      {total.toLocaleString("es-BO")} visitas
    </span>
  );
}
