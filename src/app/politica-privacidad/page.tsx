import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb';

export const metadata: Metadata = {
  title: 'Política de privacidad | EMBES',
  description:
    'Política de privacidad de EMBES. Información sobre el tratamiento de datos personales, derechos del usuario y contacto.',
};

export default function PoliticaPrivacidadPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <Breadcrumb className="mb-8">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Inicio</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Política de privacidad</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Page header */}
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Política de privacidad
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Última actualización: julio de 2025
          </p>

          <div className="mt-10 space-y-10 text-muted-foreground leading-relaxed">
            {/* 1. Responsable del tratamiento */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">1. Responsable del tratamiento</h2>
              <p className="mt-4">
                El responsable del tratamiento de los datos personales recogidos en
                esta web es:
              </p>
              <ul className="mt-3 list-none space-y-1.5 pl-0">
                <li>
                  <strong className="text-foreground">Denominación:</strong>{' '}
                  Asociación Juvenil EMBES — Empowering Modern Business &amp; Everyday Services
                </li>
                <li>
                  <strong className="text-foreground">Domicilio:</strong>{' '}
                  Calle Río Adra 24, 5.º C, puerta 9, 12006 Castellón de la Plana (Castellón), España
                </li>
                <li>
                  <strong className="text-foreground">Correo electrónico:</strong>{' '}
                  <a
                    href="mailto:hola@embes.es"
                    className="text-primary hover:underline"
                  >
                    hola@embes.es
                  </a>
                </li>
                <li>
                  <strong className="text-foreground">Registro:</strong>{' '}
                  Registro de Asociaciones de la Comunitat Valenciana
                </li>
              </ul>
            </section>

            {/* 2. Datos que recogemos */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">2. Datos que recogemos</h2>
              <p className="mt-4">
                EMBES no dispone de formularios de registro ni de recogida
                deliberada de datos personales a través de su sitio web. La
                única información de contacto que manejamos es la dirección de
                correo electrónico{' '}
                <a
                  href="mailto:hola@embes.es"
                  className="text-primary hover:underline"
                >
                  hola@embes.es
                </a>{' '}
                que los usuarios pueden utilizar voluntariamente para ponerse en
                contacto con nosotros.
              </p>
            </section>

            {/* 3. Finalidad del tratamiento */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">3. Finalidad del tratamiento</h2>
              <p className="mt-4">
                Los datos de contacto (correo electrónico) recibidos a través de
                comunicaciones voluntarias de los usuarios se utilizan
                exclusivamente para:
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-1.5">
                <li>Responder a consultas y solicitudes de información.</li>
                <li>Gestionar la relación con el usuario cuando sea necesario.</li>
              </ul>
            </section>

            {/* 4. Base jurídica */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">4. Base jurídica del tratamiento</h2>
              <p className="mt-4">
                El tratamiento de los datos personales se fundamenta en las
                siguientes bases jurídicas previstas en el Reglamento General de
                Protección de Datos (RGPD):
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-1.5">
                <li>
                  <strong className="text-foreground">Art. 6.1.a RGPD</strong> —
                  Consentimiento del interesado para el tratamiento de sus datos
                  personales cuando nos contacta voluntariamente.
                </li>
                <li>
                  <strong className="text-foreground">Art. 6.1.f RGPD</strong> —
                  Interés legítimo del responsable para gestionar comunicaciones
                  entrantes y mantener la operativa del servicio.
                </li>
              </ul>
            </section>

            {/* 5. Plazo de conservación */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">5. Plazo de conservación de los datos</h2>
              <p className="mt-4">
                Los datos personales se conservarán durante el tiempo necesario
                para cumplir con la finalidad para la que fueron recogidos y
                para atender las posibles responsabilidades legales que pudieran
                derivarse del tratamiento. Una vez cesada la necesidad de
                conservación, los datos serán suprimidos de forma segura.
              </p>
            </section>

            {/* 6. Cesión a terceros */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">6. Cesión a terceros</h2>
              <p className="mt-4">
                EMBES no cede, comunica ni comparte los datos personales de los
                usuarios con terceros, salvo obligación legal.
              </p>
            </section>

            {/* 7. Derechos del interesado */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">7. Derechos del interesado</h2>
              <p className="mt-4">
                De acuerdo con el RGPD y la LOPDGDD, puedes ejercer los
                siguientes derechos en cualquier momento dirigiéndote a{' '}
                <a
                  href="mailto:hola@embes.es"
                  className="text-primary hover:underline"
                >
                  hola@embes.es
                </a>
                :
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-1.5">
                <li>
                  <strong className="text-foreground">Acceso:</strong>{' '}
                  solicitar información sobre los datos personales que tratamos
                  sobre ti.
                </li>
                <li>
                  <strong className="text-foreground">Rectificación:</strong>{' '}
                  solicitar la corrección de datos inexactos o incompletos.
                </li>
                <li>
                  <strong className="text-foreground">Supresión:</strong>{' '}
                  solicitar la eliminación de tus datos personales cuando ya no
                  sean necesarios.
                </li>
                <li>
                  <strong className="text-foreground">Oposición:</strong>{' '}
                  oponerte al tratamiento de tus datos por motivos legítimos.
                </li>
                <li>
                  <strong className="text-foreground">Limitación:</strong>{' '}
                  solicitar la limitación del tratamiento de tus datos en
                  determinadas circunstancias.
                </li>
                <li>
                  <strong className="text-foreground">Portabilidad:</strong>{' '}
                  solicitar la recepción de tus datos en formato estructurado,
                  de uso común y lectura mecánica.
                </li>
              </ul>
            </section>

            {/* 8. Reclamaciones */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">8. Derecho a presentar reclamaciones</h2>
              <p className="mt-4">
                Si consideras que el tratamiento de tus datos personales
                vulnera la normativa vigente, tienes derecho a presentar una
                reclamación ante la Agencia Española de Protección de Datos
                (AEPD) a través de su sede electrónica:{' '}
                <a
                  href="https://www.aepd.es"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  www.aepd.es
                </a>
                .
              </p>
            </section>

            {/* 9. Analítica */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">9. Analítica web</h2>
              <p className="mt-4">
                EMBES utiliza el servicio de analítica web Umami para obtener
                información sobre el uso del sitio web. Umami recopila datos
                agregados y anonimizados, como:
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-1.5">
                <li>Páginas visitadas y frecuencia de visitas.</li>
                <li>Tipo de dispositivo y navegador utilizado.</li>
                <li>País y región aproximada del visitante.</li>
              </ul>
              <p className="mt-4">
                Estos datos no permiten identificar a ningún usuario individual y
                se utilizan exclusivamente para mejorar la experiencia y el
                contenido del sitio web. No se comparten con terceros ni se
                utilizan con fines publicitarios.
              </p>
            </section>

            {/* 10. Modificaciones */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">10. Modificaciones de la política</h2>
              <p className="mt-4">
                EMBES se reserva el derecho de modificar esta política de
                privacidad para adaptarla a novedades legislativas o cambios en
                la operativa del sitio. Cualquier modificación será publicada en
                esta misma página con la fecha de actualización correspondiente.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
