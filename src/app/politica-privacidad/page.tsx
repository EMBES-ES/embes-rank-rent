import type { Metadata } from "next";
import {
  LegalPageLayout,
  LegalSection,
  legalLinkClassName,
} from "@/components/legal/legal-page-layout";
import { legalIdentity } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Información sobre el tratamiento de datos personales y la analítica sin cookies de EMBES.",
};

const adsenseEnabled = Boolean(
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() &&
    process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === "true"
);

export default function PoliticaPrivacidadPage() {
  return (
    <LegalPageLayout title="Política de privacidad">
      <LegalSection title="1. Responsable del tratamiento">
        <p>
          El responsable es {legalIdentity.name}, con domicilio en {legalIdentity.address}
          {legalIdentity.nif ? ` y NIF ${legalIdentity.nif}` : ""}. Puedes contactar
          mediante {" "}
          <a
            href={`mailto:${legalIdentity.email}`}
            className={legalLinkClassName}
          >
            {legalIdentity.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="2. Datos, finalidades y bases jurídicas">
        <p>
          El sitio no ofrece actualmente registro público de usuarios. Cuando
          solicitas que busquemos un profesional, tratamos tu nombre, correo
          electrónico, teléfono si decides indicarlo, servicio, localidad y la
          descripción de la necesidad. También tratamos los datos que envíes
          voluntariamente por correo electrónico.
        </p>
        <p>
          Utilizamos estos datos para estudiar la solicitud, buscar profesionales
          que puedan atenderla, facilitar el contacto y responder a tus
          consultas. La base jurídica es la atención de tu petición y la
          aplicación de medidas precontractuales; el consentimiento se aplicará
          cuando sea necesario para una finalidad adicional.
        </p>
      </LegalSection>

      <LegalSection title="3. Analítica agregada con Umami">
        <p>
          EMBES mide el uso básico y el rendimiento del sitio mediante Umami,
          configurado sin cookies, identificadores persistentes, fingerprinting
          ni seguimiento entre sitios. Puede registrar URL y título de página,
          procedencia, idioma, navegador, sistema operativo, dispositivo,
          resolución, parámetros de campaña y ubicación aproximada.
        </p>
        <p>
          La dirección IP puede utilizarse de forma transitoria para procesar la
          solicitud y estimar la ubicación, pero Umami no la almacena. La
          finalidad es obtener métricas agregadas para mejorar contenidos,
          rendimiento y detección de incidencias. EMBES aplica su interés
          legítimo en realizar esta medición limitada y respetuosa con la
          privacidad.
        </p>
      </LegalSection>

      <LegalSection title="4. Conservación y destinatarios">
        <p>
          Las solicitudes y comunicaciones se conservan durante el tiempo
          necesario para gestionarlas y, después, durante los plazos exigidos
          para atender posibles responsabilidades. Los datos no se venden. Solo
          se comunican al profesional que pueda atender la petición cuando sea
          necesario para facilitar el contacto, además de proveedores técnicos
          o de correo que actúen por cuenta de EMBES y obligaciones legales.
        </p>
      </LegalSection>

      <LegalSection title="5. Publicidad">
        <p>
          {adsenseEnabled
            ? "EMBES utiliza Google AdSense. Google y sus proveedores pueden tratar identificadores, datos del dispositivo y actividad relacionada con anuncios conforme a las preferencias recogidas por una plataforma de consentimiento certificada."
            : "Google AdSense está desactivado en esta versión del sitio, por lo que EMBES no carga sus etiquetas ni solicita anuncios a Google."}
        </p>
      </LegalSection>

      <LegalSection title="6. Derechos de las personas interesadas">
        <p>
          Puedes solicitar acceso, rectificación, supresión, oposición,
          limitación y portabilidad cuando resulten aplicables, escribiendo a {" "}
          <a
            href={`mailto:${legalIdentity.email}`}
            className={legalLinkClassName}
          >
            {legalIdentity.email}
          </a>{" "}
          e indicando tu solicitud. También puedes reclamar ante la {" "}
          <a
            href="https://www.aepd.es"
            target="_blank"
            rel="noopener noreferrer"
            className={legalLinkClassName}
          >
            Agencia Española de Protección de Datos
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="7. Seguridad, menores y terceros">
        <p>
          EMBES aplica medidas técnicas y organizativas proporcionadas al riesgo,
          incluido cifrado TLS en tránsito. Las personas menores de 14 años no
          deben enviar datos personales sin autorización de quienes ejerzan su
          patria potestad o tutela. Los sitios enlazados son responsables de sus
          propias prácticas de privacidad.
        </p>
      </LegalSection>

      <LegalSection title="8. Cambios en esta política">
        <p>
          La política podrá actualizarse por cambios técnicos, organizativos o
          normativos. La versión vigente y su fecha de actualización permanecerán
          disponibles en esta página.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
