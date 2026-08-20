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
  title: 'Política de cookies | EMBES',
  description:
    'Política de cookies de EMBES. Información sobre las cookies utilizadas en nuestro sitio web, sus finalidades y cómo gestionarlas.',
};

export default function PoliticaCookiesPage() {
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
                <BreadcrumbPage>Política de cookies</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Page header */}
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Política de cookies
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Última actualización: julio de 2025
          </p>

          <div className="mt-10 space-y-10 text-muted-foreground leading-relaxed">
            {/* 1. ¿Qué son las cookies? */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">1. ¿Qué son las cookies?</h2>
              <p className="mt-4">
                Las cookies son pequeños archivos de texto que se almacenan en tu
                dispositivo (ordenador, tableta o móvil) cuando visitas un sitio
                web. Permiten que el sitio recuerde tus acciones y preferencias
                durante un periodo de tiempo, para que no tengas que volver a
                configurarlos cada vez que visites el sitio o navegues entre sus
                páginas.
              </p>
            </section>

            {/* 2. Cookies que utilizamos */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">2. Cookies que utilizamos</h2>
              <p className="mt-4">
                El sitio web de EMBES utiliza los siguientes tipos de cookies:
              </p>

              {/* 2.1 Cookies esenciales */}
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                2.1. Cookies esenciales
              </h3>
              <p className="mt-3">
                Son necesarias para el funcionamiento básico del sitio web. No
                pueden desactivarse, ya que sin ellas el sitio no funcionaría
                correctamente.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-2 pr-4 font-semibold text-foreground whitespace-nowrap">
                        Cookie
                      </th>
                      <th className="pb-2 pr-4 font-semibold text-foreground whitespace-nowrap">
                        Finalidad
                      </th>
                      <th className="pb-2 font-semibold text-foreground whitespace-nowrap">
                        Duración
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    <tr>
                      <td className="py-3 pr-4 align-top font-mono text-xs">embes-theme</td>
                      <td className="py-3 pr-4 align-top">
                        Almacena la preferencia de tema (claro/oscuro) del
                        usuario en localStorage para ofrecer una experiencia
                        coherente entre visitas.
                      </td>
                      <td className="py-3 align-top whitespace-nowrap">Persistente</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 align-top font-mono text-xs">__next*</td>
                      <td className="py-3 pr-4 align-top">
                        Cookies internas de Next.js necesarias para el
                        funcionamiento del framework, incluyendo la gestión de
                        sesiones y el enrutamiento.
                      </td>
                      <td className="py-3 align-top whitespace-nowrap">Sesión</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 2.2 Cookies analíticas */}
              <h3 className="mt-8 text-lg font-semibold text-foreground">
                2.2. Cookies analíticas
              </h3>
              <p className="mt-3">
                EMBES utiliza <strong className="text-foreground">Umami</strong> como
                servicio de analítica web. A diferencia de otras herramientas de
                analítica, Umami recopila únicamente datos agregados y
                anonimizados:
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-1.5">
                <li>Páginas visitadas y frecuencia de visitas.</li>
                <li>Tipo de dispositivo y navegador utilizado.</li>
                <li>País y región aproximada del visitante.</li>
                <li>Idioma del navegador.</li>
              </ul>
              <p className="mt-4">
                Umami <strong className="text-foreground">no utiliza cookies
                persistentes</strong>, no identifica a usuarios individuales, no
                realiza seguimiento entre sitios y no comparte datos con
                terceros ni con fines publicitarios.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-2 pr-4 font-semibold text-foreground whitespace-nowrap">
                        Cookie
                      </th>
                      <th className="pb-2 pr-4 font-semibold text-foreground whitespace-nowrap">
                        Finalidad
                      </th>
                      <th className="pb-2 font-semibold text-foreground whitespace-nowrap">
                        Duración
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    <tr>
                      <td className="py-3 pr-4 align-top font-mono text-xs">umami*</td>
                      <td className="py-3 pr-4 align-top">
                        Cookies de sesión de Umami para el seguimiento
                        analítico anónimo. No permiten la identificación
                        personal del visitante.
                      </td>
                      <td className="py-3 align-top whitespace-nowrap">Sesión</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 3. ¿Cómo gestionar las cookies? */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">3. ¿Cómo gestionar las cookies?</h2>
              <p className="mt-4">
                Puedes gestionar y eliminar las cookies a través de la
                configuración de tu navegador. Ten en cuenta que la eliminación
                o bloqueo de cookies puede afectar la funcionalidad del sitio
                web. A continuación, te indicamos cómo acceder a la
                configuración de cookies en los navegadores más comunes:
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-1.5">
                <li>
                  <strong className="text-foreground">Google Chrome:</strong>{' '}
                  Configuración → Privacidad y seguridad → Cookies y otros datos
                  de sitios.
                </li>
                <li>
                  <strong className="text-foreground">Mozilla Firefox:</strong>{' '}
                  Ajustes → Privacidad y seguridad → Cookies y datos del sitio.
                </li>
                <li>
                  <strong className="text-foreground">Safari:</strong>{' '}
                  Preferencias → Privacidad → Cookies y datos de sitios web.
                </li>
                <li>
                  <strong className="text-foreground">Microsoft Edge:</strong>{' '}
                  Configuración → Cookies y permisos del sitio → Cookies y datos
                  almacenados.
                </li>
              </ul>
              <p className="mt-4">
                Para obtener más información sobre las cookies y cómo gestionarlas,
                puedes visitar{' '}
                <a
                  href="https://www.allaboutcookies.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  www.allaboutcookies.org
                </a>
                .
              </p>
            </section>

            {/* 4. Datos del responsable */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">4. Datos del responsable</h2>
              <p className="mt-4">
                Para cualquier consulta relacionada con el uso de cookies en este
                sitio web, puedes contactar con el responsable del tratamiento:
              </p>
              <ul className="mt-3 list-none space-y-1.5 pl-0">
                <li>
                  <strong className="text-foreground">Denominación:</strong>{' '}
                  Asociación Juvenil EMBES — Empowering Modern Business &amp;
                  Everyday Services
                </li>
                <li>
                  <strong className="text-foreground">Domicilio:</strong>{' '}
                  Calle Río Adra 24, 5.º C, puerta 9, 12006 Castellón de la
                  Plana (Castellón), España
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
              </ul>
            </section>

            {/* 5. Reclamaciones */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">5. Reclamaciones</h2>
              <p className="mt-4">
                Si consideras que el tratamiento de tus datos a través de cookies
                vulnera la normativa vigente, puedes presentar una reclamación
                ante la Agencia Española de Protección de Datos (AEPD) a través
                de su sede electrónica:{' '}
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

            {/* 6. Modificaciones */}
            <section>
              <h2 className="text-2xl font-bold text-foreground">6. Modificaciones de la política</h2>
              <p className="mt-4">
                EMBES se reserva el derecho de modificar esta política de cookies
                para adaptarla a cambios legislativos, actualizaciones técnicas o
                variaciones en los servicios de analítica utilizados. Cualquier
                modificación será publicada en esta misma página con la fecha de
                actualización correspondiente.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
