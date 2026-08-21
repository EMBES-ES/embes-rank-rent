import type { Metadata } from "next";
import {
  LegalPageLayout,
  LegalSection,
  legalLinkClassName,
} from "@/components/legal/legal-page-layout";
import { legalIdentity } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Política de cookies y almacenamiento local",
  description:
    "Información sobre cookies, almacenamiento técnico, Umami y publicidad en EMBES.",
};

const adsenseEnabled = Boolean(
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() &&
    process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === "true"
);

export default function PoliticaCookiesPage() {
  return (
    <LegalPageLayout title="Política de cookies y almacenamiento local">
      <LegalSection title="1. Tecnologías utilizadas">
        <p>
          El sitio público utiliza almacenamiento local estrictamente técnico
          para recordar la preferencia de tema y que el aviso informativo ya ha
          sido leído. Esta información permanece en el navegador y no se emplea
          para crear perfiles ni seguir la actividad entre sitios.
        </p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-muted/40 text-foreground">
              <tr>
                <th className="p-3 font-semibold">Clave</th>
                <th className="p-3 font-semibold">Finalidad</th>
                <th className="p-3 font-semibold">Tipo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="p-3 font-mono text-xs">theme</td>
                <td className="p-3">Recordar el modo claro, oscuro o del sistema.</td>
                <td className="p-3">localStorage</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-xs">
                  embes-privacy-notice-dismissed
                </td>
                <td className="p-3">Evitar repetir el aviso en cada visita.</td>
                <td className="p-3">localStorage</td>
              </tr>
            </tbody>
          </table>
        </div>
      </LegalSection>

      <LegalSection title="2. Analítica web sin cookies">
        <p>
          EMBES utiliza Umami para obtener estadísticas agregadas de uso. Umami
          está configurado sin cookies, identificadores persistentes,
          fingerprinting ni seguimiento entre sitios, por lo que no depende de
          una opción de aceptación de cookies analíticas.
        </p>
        <p>
          La medición puede incluir la URL y el título visitados, procedencia,
          idioma, navegador, sistema operativo, tipo de dispositivo, resolución
          y ubicación aproximada. La dirección IP utilizada para procesar la
          solicitud no se almacena. Puedes consultar la {" "}
          <a
            href="https://docs.umami.is/docs"
            target="_blank"
            rel="noopener noreferrer"
            className={legalLinkClassName}
          >
            documentación oficial de Umami
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="3. Publicidad de Google">
        <p>
          {adsenseEnabled
            ? "EMBES utiliza Google AdSense. Google y sus proveedores pueden utilizar cookies u otros mecanismos de almacenamiento para publicidad, medición y prevención del fraude."
            : "La integración con Google AdSense está desactivada en esta versión del sitio. Si se activa, Google y sus proveedores pueden utilizar cookies u otros mecanismos de almacenamiento para publicidad, medición y prevención del fraude."}
        </p>
        <p>
          {adsenseEnabled ? "La gestión de las decisiones publicitarias se realiza mediante una plataforma de consentimiento certificada por Google, que permite aceptar, rechazar y revisar las preferencias." : "Antes de activar anuncios para visitantes del Espacio Económico Europeo, Reino Unido o Suiza, EMBES configurará una plataforma de gestión del consentimiento certificada por Google."}
        </p>
      </LegalSection>

      <LegalSection title="4. Gestión desde el navegador">
        <p>
          Puedes eliminar el almacenamiento local y las cookies desde la
          configuración del navegador. Si bloqueas almacenamiento técnico,
          algunas preferencias podrían no conservarse. Los enlaces externos
          tienen sus propias políticas y pueden utilizar tecnologías ajenas a
          EMBES cuando accedes a ellos.
        </p>
      </LegalSection>

      <LegalSection title="5. Contacto y cambios">
        <p>
          Para consultas sobre estas tecnologías puedes escribir a {" "}
          <a
            href={`mailto:${legalIdentity.email}`}
            className={legalLinkClassName}
          >
            {legalIdentity.email}
          </a>
          . Esta política se actualizará si cambian las herramientas o sus
          finalidades.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
