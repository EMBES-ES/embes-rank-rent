import type { Metadata } from "next";
import {
  LegalPageLayout,
  LegalSection,
  legalLinkClassName,
} from "@/components/legal/legal-page-layout";
import { legalIdentity } from "@/lib/legal-config";

export const metadata: Metadata = {
  title: "Aviso legal",
  description:
    "Información legal, condiciones de uso y responsabilidades del sitio web de EMBES.",
};

export default function AvisoLegalPage() {
  return (
    <LegalPageLayout title="Aviso legal">
      <LegalSection title="1. Información general">
        <p>
          En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la
          Información y del Comercio Electrónico, se informa de que el sitio web
          {" "}
          <a href={legalIdentity.website} className={legalLinkClassName}>
            embes.es
          </a>{" "}
          es titularidad de {legalIdentity.name}.
        </p>
        <dl className="grid gap-2 rounded-xl border border-border bg-muted/20 p-5 text-sm">
          {legalIdentity.nif && (
            <div>
              <dt className="inline font-semibold text-foreground">NIF: </dt>
              <dd className="inline">{legalIdentity.nif}</dd>
            </div>
          )}
          <div>
            <dt className="inline font-semibold text-foreground">Domicilio: </dt>
            <dd className="inline">{legalIdentity.address}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-foreground">Registro: </dt>
            <dd className="inline">
              {legalIdentity.registry}
              {legalIdentity.registrationNumber
                ? `, número ${legalIdentity.registrationNumber}`
                : ""}
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-foreground">Contacto: </dt>
            <dd className="inline">
              <a
                href={`mailto:${legalIdentity.email}`}
                className={legalLinkClassName}
              >
                {legalIdentity.email}
              </a>
            </dd>
          </div>
        </dl>
      </LegalSection>

      <LegalSection title="2. Objeto y condiciones de uso">
        <p>
          El sitio facilita información sobre servicios por localidad y permite
          solicitar que EMBES busque profesionales que puedan atender una
          necesidad concreta. El acceso es gratuito, sin perjuicio del coste de
          conexión contratado por cada persona usuaria.
        </p>
        <p>
          Quien navegue por el sitio se compromete a utilizar sus contenidos de
          forma lícita, diligente y respetuosa, y a no realizar actuaciones que
          dañen, saturen o interfieran con el funcionamiento del servicio.
        </p>
      </LegalSection>

      <LegalSection title="3. Alcance del directorio">
        <p>
          EMBES ofrece un servicio de intermediación y conexión. Salvo que se
          indique expresamente lo contrario, no presta los trabajos solicitados,
          no es parte de los acuerdos entre usuarios y profesionales y no
          garantiza precios, disponibilidad ni resultados concretos.
        </p>
        <p>
          La información de perfiles y servicios puede proceder de sus titulares
          o de fuentes públicas. Si detectas datos inexactos o contenido que deba
          retirarse, puedes comunicarlo a {legalIdentity.email}.
        </p>
      </LegalSection>

      <LegalSection title="4. Disponibilidad y responsabilidad">
        <p>
          EMBES procura mantener información correcta y un servicio disponible,
          pero no garantiza la ausencia de errores, interrupciones o elementos
          dañinos. No responde de decisiones tomadas exclusivamente a partir del
          contenido del sitio ni de daños causados por un uso contrario a estas
          condiciones.
        </p>
      </LegalSection>

      <LegalSection title="5. Propiedad intelectual e industrial">
        <p>
          Los textos, diseños, código, marcas, logotipos e imágenes del sitio
          pertenecen a EMBES o se utilizan con autorización o licencia. No se
          permite su explotación comercial, reproducción o distribución fuera de
          los límites legales sin autorización previa.
        </p>
      </LegalSection>

      <LegalSection title="6. Enlaces externos">
        <p>
          Los enlaces a sitios de terceros se ofrecen como referencia. EMBES no
          controla sus contenidos, disponibilidad ni políticas de privacidad, que
          corresponden a sus respectivos responsables.
        </p>
      </LegalSection>

      <LegalSection title="7. Legislación aplicable">
        <p>
          Estas condiciones se rigen por la legislación española. Las
          controversias se someterán a los juzgados y tribunales que resulten
          competentes conforme a la normativa aplicable, respetando en todo caso
          los fueros imperativos de consumidores y usuarios.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
