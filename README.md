# EMBES Rank & Rent

Directorio público de profesionales y servicios locales en España. La aplicación
genera páginas SEO para combinaciones de servicio y localidad, además de páginas
de localidad, buscador, solicitudes de profesionales, contenidos legales y
espacios publicitarios opcionales.

## Stack

- Next.js 16 con App Router y salida `standalone`
- React 19 y TypeScript estricto
- Tailwind CSS 4 y componentes Radix UI
- Bun como runtime y gestor de dependencias
- Prisma con SQLite para funcionalidades que requieran persistencia
- Umami para analítica agregada sin cookies

## Puesta en marcha

Requisitos: Bun 1.3 o posterior y Git.

```bash
bun install --frozen-lockfile
cp .env.example .env
bun run dev
```

La aplicación queda disponible en `http://localhost:3000`.

## Comprobaciones

```bash
bun run lint
bun run typecheck
bun run build
```

El build genera la aplicación autónoma en `.next/standalone` e incluye los
directorios `public` y `.next/static` necesarios para ejecutarla.

## Configuración

Las variables públicas de Next.js se incorporan durante la compilación. Si se
modifican, hay que volver a ejecutar `bun run build`.

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | Base de datos SQLite local |
| `NEXT_PUBLIC_UMAMI_SCRIPT_URL` | URL del tracker de Umami |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Identificador del sitio en Umami |
| `NEXT_PUBLIC_UMAMI_DOMAINS` | Dominios permitidos, separados por comas |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Activa AdSense cuando tiene valor |
| `NEXT_PUBLIC_ADSENSE_CMP_READY` | Confirma que la CMP certificada está publicada |
| `NEXT_PUBLIC_LEGAL_NIF` | NIF público del titular |
| `NEXT_PUBLIC_LEGAL_REGISTRATION_NUMBER` | Número registral público |

Umami queda desactivado si faltan su URL o identificador. AdSense queda
desactivado si no se configura su cliente y `NEXT_PUBLIC_ADSENSE_CMP_READY=true`.
Consulta [Analítica y
privacidad](docs/analytics.md) antes de activar publicidad.

## Estructura principal

```text
src/app/                 Rutas, layout y páginas legales
src/components/          Componentes compartidos y vistas
src/lib/                 Datos, contenido SEO y configuración
prisma/                  Esquema de base de datos
public/                  Recursos públicos utilizados por la web
docs/                    Documentación operativa
```

La ruta dinámica `src/app/[...slug]/page.tsx` genera páginas de localidad y de
servicio por localidad. Las rutas legales son estáticas y deben mantenerse fuera
del dispatcher dinámico.

El sitemap se genera en `/sitemap.xml`. La disponibilidad real por combinación
se mantiene en `src/lib/professional-availability.ts`; la existencia de una
página de cobertura no debe interpretarse como disponibilidad inmediata.

## Documentación

- [Analítica, privacidad y publicidad](docs/analytics.md)
- [SEO local y captación de solicitudes](docs/local-seo.md)
- [Compilación y despliegue](docs/deployment.md)
- [Instrucciones para agentes y colaboradores](AGENTS.md)

## Licencia

Proyecto privado de EMBES. Todos los derechos reservados.
