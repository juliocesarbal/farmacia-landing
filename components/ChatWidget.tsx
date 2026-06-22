"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MessageCircle, Minus, Send } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const SALUDO: Msg = {
  role: "assistant",
  content:
    "Hola! Soy el asistente del Sistema de Gestion Farmaceutica del HEV-UAGRM. Preguntame sobre el hospital, los servicios o el sistema (Kardex, inventario, K-means, etc.).",
};

// Convierte **texto** en negrita real (markdown basico)
function renderTexto(texto: string) {
  return texto.split(/(\*\*[^*]+\*\*)/g).map((parte, i) =>
    parte.startsWith("**") && parte.endsWith("**") ? (
      <strong key={i}>{parte.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{parte}</span>
    ),
  );
}

const SUGERENCIAS = [
  "Que es el Kardex valorado?",
  "Que servicios ofrece el hospital?",
  "Como funciona el metodo PEPS/FIFO?",
];

export default function ChatWidget() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Msg[]>([SALUDO]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const finRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensajes, abierto]);

  async function enviar(pregunta?: string) {
    const contenido = (pregunta ?? texto).trim();
    if (!contenido || cargando) return;

    const historial = [...mensajes, { role: "user", content: contenido } as Msg];
    setMensajes([...historial, { role: "assistant", content: "" }]);
    setTexto("");
    setCargando(true);

    try {
      // Enviamos solo los turnos user/assistant (sin el saludo inicial fijo)
      const payload = historial.filter((m, i) => !(i === 0 && m === SALUDO));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });

      if (!res.body) throw new Error("sin cuerpo");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acumulado = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acumulado += decoder.decode(value, { stream: true });
        setMensajes((prev) => {
          const copia = [...prev];
          copia[copia.length - 1] = { role: "assistant", content: acumulado };
          return copia;
        });
      }
    } catch {
      setMensajes((prev) => {
        const copia = [...prev];
        copia[copia.length - 1] = {
          role: "assistant",
          content: "Lo siento, hubo un problema. Intenta de nuevo o usa la seccion de contacto.",
        };
        return copia;
      });
    } finally {
      setCargando(false);
    }
  }

  return (
    <>
      {/* Boton flotante (solo cuando el chat esta cerrado) */}
      {!abierto && (
        <button
          aria-label="Abrir chat"
          onClick={() => setAbierto(true)}
          className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-guindo text-white shadow-xl flex items-center justify-center hover:bg-guindo-dark transition hover:scale-105"
        >
          <MessageCircle size={26} />
        </button>
      )}

      {/* Panel */}
      {abierto && (
        <div className="fixed bottom-5 right-5 z-50 w-[92vw] max-w-sm h-[70vh] max-h-[560px] flex flex-col rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-guindo-dark to-guindo text-white">
            <Image
              src="/logo-hev.png"
              alt="HEV"
              width={36}
              height={36}
              className="rounded-full border-2 border-white/30"
            />
            <div className="leading-tight">
              <div className="font-bold text-sm">Asistente Farmacia HEV</div>
              <div className="text-[11px] text-white/70">En linea</div>
            </div>
            <button
              aria-label="Minimizar chat"
              onClick={() => setAbierto(false)}
              className="ml-auto w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/15 transition"
            >
              <Minus size={20} />
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-crema">
            {mensajes.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-guindo text-white rounded-br-sm"
                      : "bg-white text-gray-800 border border-gray-100 rounded-bl-sm"
                  }`}
                >
                  {m.content ? renderTexto(m.content) : cargando ? "…" : ""}
                </div>
              </div>
            ))}

            {mensajes.length === 1 && (
              <div className="space-y-2 pt-1">
                {SUGERENCIAS.map((s) => (
                  <button
                    key={s}
                    onClick={() => enviar(s)}
                    className="block w-full text-left text-xs px-3 py-2 rounded-lg bg-white border border-gray-200 text-guindo hover:border-guindo transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={finRef} />
          </div>

          {/* Input */}
          <div className="p-2 border-t border-gray-100 bg-white">
            <div className="flex items-end gap-2">
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    enviar();
                  }
                }}
                rows={1}
                placeholder="Escribe tu pregunta…"
                className="flex-1 resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-guindo max-h-24"
              />
              <button
                onClick={() => enviar()}
                disabled={cargando || !texto.trim()}
                className="w-10 h-10 shrink-0 rounded-xl bg-guindo text-white flex items-center justify-center hover:bg-guindo-dark transition disabled:opacity-40"
                aria-label="Enviar"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="text-[10px] text-gray-400 text-center mt-1">
              El asistente puede equivocarse. Verifica datos importantes.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
