import {
  ShieldCheck,
  Clock,
  FileText,
  MapPin,
  KeyRound,
  Zap,
  Droplets,
  Hammer,
  PaintBucket,
  Wrench,
  ToolCase,
  Heart,
  Smile,
  Sparkles,
  GraduationCap,
  Dumbbell,
  BookOpen,
  Music,
  Scissors,
  Pencil,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/search-bar";
import { AdUnit } from "@/components/ad-unit";
import { featuredServices, topLocations } from "@/lib/data";
import { AD_SLOTS } from "@/lib/ads-config";
import type { Service } from "@/lib/data";

// ─── Icon lookup: map string names from data.ts → Lucide components ───
const iconMap: Record<string, LucideIcon> = {
  KeyRound,
  Zap,
  Droplets,
  Hammer,
  PaintBucket,
  Wrench,
  ToolCase,
  Heart,
  Smile,
  Sparkles,
  GraduationCap,
  Dumbbell,
  BookOpen,
  Music,
  Scissors,
  Pencil,
};

// ─── Trust section data ─────────────────────────────────────────────
const trustItems = [
  {
    icon: ShieldCheck,
    title: "Profesionales Verificados",
    description:
      "Todos los profesionales de nuestro directorio están verificados y cuentan con valoraciones reales de clientes.",
  },
  {
    icon: Clock,
    title: "Atención 24h / Urgencias",
    description:
      "Servicios de emergencia disponibles las 24 horas. Respuesta rápida para cerrajeros, electricistas y fontaneros.",
  },
  {
    icon: FileText,
    title: "Presupuestos sin compromiso",
    description:
      "Solicita presupuestos gratuitos y compara opciones sin compromiso antes de decidirte.",
  },
  {
    icon: MapPin,
    title: "Cobertura en 30+ ciudades",
    description:
      "Profesionales disponibles en las principales ciudades de España y sus zonas metropolitanas.",
  },
] as const;

// ─── Component ──────────────────────────────────────────────────────
export function HomeView() {
  return (
    <main>
      {/* ── 1. Hero Section ───────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1
            id="hero-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Encuentra Profesionales Verificados{" "}
            <span className="text-primary">Cerca de Ti</span> en España
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            El directorio de profesionales de confianza. Compara, elige y
            contacta con los mejores expertos en servicios
            profesionales en toda España.
          </p>

          {/* Search bar */}
          <SearchBar />

          {/* Hero Image — LCP optimization with fetchPriority */}
          <div className="mt-12 max-w-5xl mx-auto overflow-hidden rounded-xl">
            <Image
              src="/hero-profesionales.png"
              alt="Profesionales verificados trabajando en España: electricistas, fontaneros, pintores y carpinteros colaborando en un espacio moderno"
              title="Profesionales verificados en España — Directorio EMBES"
              width={1344}
              height={768}
              className="w-full h-auto object-cover"
              fetchPriority="high"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1024px"
            />
          </div>
        </div>
        {/* Ad: below hero — highest visibility */}
        <div className="max-w-4xl mx-auto">
          <AdUnit slot={AD_SLOTS.HOME_HERO} />
        </div>
      </section>

      {/* ── 2. Trust / Confianza Section ──────────────────────────── */}
      <section
        aria-labelledby="trust-heading"
        className="py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="trust-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl text-center"
          >
            ¿Por qué elegir EMBES?
          </h2>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-center">
            {/* Trust Image — left column */}
            <div className="lg:col-span-2 overflow-hidden rounded-xl">
              <Image
                src="/trust-verificacion.png"
                alt="Profesional verificado con credenciales y certificado en el directorio EMBES"
                title="Verificación de profesionales en EMBES — Solo profesionales de confianza"
                width={1024}
                height={1024}
                className="w-full h-auto object-cover rounded-xl"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>

            {/* Trust Items — right column */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {trustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title}>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Featured Services Section ───────────────────────────── */}
      <section
        aria-labelledby="services-heading"
        className="py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="services-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl text-center"
          >
            Servicios Destacados
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {featuredServices.map((service: Service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card
                  key={service.slug}
                  className="card-hover transition-all duration-200 cursor-pointer"
                >
                  <CardContent className="p-6">
                    {Icon && (
                      <Icon className="h-8 w-8 text-primary" />
                    )}
                    <h3 className="mt-3 text-base font-semibold">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ad: between services and locations */}
      <div className="max-w-4xl mx-auto">
        <AdUnit slot={AD_SLOTS.HOME_MID} />
      </div>

      {/* ── 4. Top Locations Section ───────────────────────────────── */}
      <section
        aria-labelledby="locations-heading"
        className="py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="locations-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl text-center"
          >
            Localidades Principales
          </h2>
          <p className="mt-3 text-center text-muted-foreground max-w-2xl mx-auto">
            Encuentra profesionales en las principales ciudades de España y
            sus alrededores.
          </p>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {topLocations.map((location) => (
              <Link
                key={location.slug}
                href={`/${location.slug}`}
                className="rounded-lg border p-3 text-center text-sm font-medium hover:text-primary hover:border-primary transition-colors duration-200"
              >
                {location.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. CTA Section ─────────────────────────────────────────── */}
      <section
        aria-labelledby="cta-heading"
        className="py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="bg-primary/10 border-primary/20 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* CTA Image */}
              <div className="relative hidden lg:block min-h-[320px]">
                <Image
                  src="/cta-profesional.png"
                  alt="Profesional autónomo con su furgoneta de herramientas listo para trabajar en España"
                  title="Únete como profesional verificado al directorio EMBES"
                  fill
                  className="object-cover"
                  loading="lazy"
                  sizes="50vw"
                />
              </div>
              <CardContent className="p-8 sm:p-12 flex flex-col justify-center text-center lg:text-left">
                <h2
                  id="cta-heading"
                  className="text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  ¿Eres profesional?
                </h2>
                <p className="mt-4 text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Únete al mayor directorio de profesionales verificados de
                  España. Aumenta tu visibilidad, recibe solicitudes de
                  clientes reales y haz crecer tu negocio con EMBES.
                </p>
                <Button size="lg" className="mt-6 self-center lg:self-start">
                  Solicita tu perfil
                </Button>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}