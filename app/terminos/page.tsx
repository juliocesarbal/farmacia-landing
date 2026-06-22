import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Términos y Condiciones · Farmacia HEV — UAGRM",
  description:
    "Términos y Condiciones de uso del Sistema de Gestión Farmacéutica del Hospital Escuela de Veterinaria de la UAGRM.",
};

export default function TerminosPage() {
  return (
    <LegalShell
      titulo="Términos y Condiciones"
      resumen="Reglas que rigen el acceso y uso del Sistema de Gestión Farmacéutica del Hospital Escuela de Veterinaria de la UAGRM."
      actualizado="22 de junio de 2026"
      secciones={[
        {
          titulo: "Aceptación de los términos",
          parrafos: [
            "Al acceder o utilizar el Sistema de Gestión Farmacéutica (en adelante, “el Sistema”), el usuario declara haber leído, comprendido y aceptado íntegramente estos Términos y Condiciones, así como la Política de Privacidad y el Acuerdo de Licencia de Usuario Final (EULA).",
            "Si el usuario no está de acuerdo con alguna de las disposiciones, deberá abstenerse de utilizar el Sistema.",
          ],
        },
        {
          titulo: "Objeto y alcance",
          parrafos: [
            "El Sistema es una herramienta institucional destinada a la gestión farmacéutica de la Farmacia del Hospital Escuela de Veterinaria de la Universidad Autónoma Gabriel René Moreno: administración de productos, compras, ventas, bajas, ajustes, inventario, Kardex valorado, reportes e importación de datos históricos.",
          ],
        },
        {
          titulo: "Cuentas y credenciales de acceso",
          parrafos: [
            "El acceso al Sistema requiere autenticación mediante usuario y contraseña. Las credenciales son personales e intransferibles.",
          ],
          lista: [
            "El usuario es responsable de mantener la confidencialidad de sus credenciales.",
            "Toda operación realizada con una cuenta se presume efectuada por su titular.",
            "El usuario debe notificar de inmediato cualquier uso no autorizado de su cuenta.",
          ],
        },
        {
          titulo: "Uso permitido",
          parrafos: [
            "El usuario se compromete a utilizar el Sistema únicamente para fines lícitos y conforme a las funciones asignadas a su rol dentro de la institución.",
          ],
          lista: [
            "No alterar, dañar o sobrecargar la infraestructura del Sistema.",
            "No acceder a módulos o datos para los que no tenga permiso.",
            "No registrar información falsa que afecte el inventario, los costos o el Kardex.",
          ],
        },
        {
          titulo: "Trazabilidad y responsabilidad",
          parrafos: [
            "Toda operación crítica (compras, ventas, bajas, ajustes, anulaciones, generación de Kardex e importaciones) queda registrada en la bitácora del Sistema con usuario, fecha y datos afectados, con fines de control y auditoría.",
            "El usuario es responsable de la veracidad y exactitud de la información que ingresa.",
          ],
        },
        {
          titulo: "Propiedad intelectual",
          parrafos: [
            "El Sistema, su código fuente, diseño, marcas e identidad visual pertenecen a sus autores y a la institución. Queda prohibida su reproducción o distribución no autorizada.",
          ],
        },
        {
          titulo: "Limitación de responsabilidad",
          parrafos: [
            "El Sistema se proporciona “tal cual”, en el marco de un proyecto académico. La institución no garantiza disponibilidad ininterrumpida ni se responsabiliza por decisiones tomadas únicamente con base en la información del Sistema sin la debida validación humana.",
          ],
        },
        {
          titulo: "Modificaciones",
          parrafos: [
            "La institución podrá actualizar estos Términos en cualquier momento. El uso continuado del Sistema tras una actualización implica la aceptación de la versión vigente.",
          ],
        },
        {
          titulo: "Naturaleza del acuerdo",
          parrafos: [
            "Estos Términos constituyen un contrato de adhesión: el usuario solo puede aceptarlos o rechazarlos en su totalidad, sin negociar sus cláusulas.",
          ],
        },
      ]}
    />
  );
}
