import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Licencia de Uso (EULA) · Farmacia HEV — UAGRM",
  description:
    "Acuerdo de Licencia de Usuario Final (EULA) del Sistema de Gestión Farmacéutica del Hospital Escuela de Veterinaria de la UAGRM.",
};

export default function EulaPage() {
  return (
    <LegalShell
      titulo="Acuerdo de Licencia de Usuario Final (EULA)"
      resumen="Contrato de licencia entre el usuario final y los desarrolladores del Sistema de Gestión Farmacéutica."
      actualizado="22 de junio de 2026"
      secciones={[
        {
          titulo: "Concesión de licencia",
          parrafos: [
            "Se concede al usuario una licencia limitada, no exclusiva, intransferible y revocable para utilizar el Sistema de Gestión Farmacéutica con fines internos de la Farmacia del Hospital Escuela de Veterinaria de la UAGRM.",
          ],
        },
        {
          titulo: "Restricciones de uso",
          parrafos: ["El usuario no está autorizado a:"],
          lista: [
            "Copiar, modificar, distribuir, vender o sublicenciar el Sistema o su código fuente.",
            "Realizar ingeniería inversa, descompilar o desensamblar el software, salvo lo permitido por la ley.",
            "Eliminar o alterar avisos de propiedad, marcas o créditos de autoría.",
            "Utilizar el Sistema fuera del ámbito institucional autorizado.",
          ],
        },
        {
          titulo: "Propiedad",
          parrafos: [
            "El Sistema es y seguirá siendo propiedad de sus autores. Esta licencia no transfiere ningún derecho de propiedad intelectual; únicamente otorga un derecho de uso bajo las condiciones aquí descritas.",
          ],
        },
        {
          titulo: "Actualizaciones y soporte",
          parrafos: [
            "Cualquier actualización, corrección o nueva versión del Sistema queda sujeta a este mismo EULA, salvo que se acompañe de términos específicos. El soporte se brinda en el marco del proyecto académico, sin garantía de continuidad.",
          ],
        },
        {
          titulo: "Garantía limitada",
          parrafos: [
            "El Sistema se entrega “tal cual” y “según disponibilidad”, sin garantías expresas o implícitas de comerciabilidad o idoneidad para un fin particular. El uso del Sistema es bajo responsabilidad del usuario y de la institución.",
          ],
        },
        {
          titulo: "Terminación",
          parrafos: [
            "Esta licencia se extingue automáticamente si el usuario incumple cualquiera de sus términos. Al terminar, el usuario debe cesar todo uso del Sistema.",
          ],
        },
        {
          titulo: "Naturaleza del acuerdo",
          parrafos: [
            "Este EULA es un contrato de adhesión: el usuario solo puede aceptarlo o rechazarlo en su totalidad. La instalación o el uso del Sistema constituye la aceptación de estos términos.",
          ],
        },
      ]}
    />
  );
}
