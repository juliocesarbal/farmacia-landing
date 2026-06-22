import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Política de Privacidad · Farmacia HEV — UAGRM",
  description:
    "Política de Privacidad del Sistema de Gestión Farmacéutica del Hospital Escuela de Veterinaria de la UAGRM: qué datos se recopilan y cómo se usan.",
};

export default function PrivacidadPage() {
  return (
    <LegalShell
      titulo="Política de Privacidad"
      resumen="Detalla qué datos recopila el Sistema, con qué finalidad y cómo se protegen."
      actualizado="22 de junio de 2026"
      secciones={[
        {
          titulo: "Datos que recopilamos",
          parrafos: [
            "El Sistema recopila únicamente la información necesaria para su funcionamiento operativo, administrativo y contable.",
          ],
          lista: [
            "Datos de cuenta: nombre de usuario, nombre, apellido, correo y rol asignado.",
            "Datos de operación: compras, ventas, bajas, ajustes y movimientos de inventario registrados por el usuario.",
            "Datos de trazabilidad: usuario, fecha, hora, módulo, acción y valores afectados de cada operación crítica.",
            "Datos técnicos mínimos: dirección IP de origen para fines de auditoría y seguridad.",
          ],
        },
        {
          titulo: "Finalidad del tratamiento",
          parrafos: [
            "Los datos se utilizan exclusivamente para operar la farmacia, generar el Kardex valorado y los reportes, controlar el acceso por roles y permitir la revisión posterior por farmacia, contabilidad o auditoría.",
          ],
        },
        {
          titulo: "Base y legitimidad",
          parrafos: [
            "El tratamiento se fundamenta en la relación institucional entre el usuario y el Hospital Escuela de Veterinaria, y en el interés legítimo de mantener un control farmacéutico confiable y trazable.",
          ],
        },
        {
          titulo: "Conservación de la información",
          parrafos: [
            "Los registros de inventario, Kardex, importaciones, anulaciones y bitácora se conservan mientras sean necesarios para el control contable y de auditoría de la institución.",
          ],
        },
        {
          titulo: "Seguridad de los datos",
          parrafos: [
            "Las contraseñas se almacenan cifradas (hash). El acceso se restringe por roles y permisos. La información viaja sobre conexiones autenticadas mediante tokens.",
          ],
        },
        {
          titulo: "Compartición con terceros",
          parrafos: [
            "El Sistema no vende ni cede datos personales a terceros. La información solo es accesible para el personal autorizado de la institución según su rol.",
          ],
        },
        {
          titulo: "Derechos del usuario",
          parrafos: [
            "El usuario puede solicitar el acceso, la corrección o la actualización de sus datos de cuenta a través del Administrador del Sistema de la institución.",
          ],
        },
        {
          titulo: "Aceptación",
          parrafos: [
            "Al utilizar el Sistema, el usuario acepta esta Política de Privacidad, que forma parte integral de los Términos y Condiciones.",
          ],
        },
      ]}
    />
  );
}
