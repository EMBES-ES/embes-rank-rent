import {
  type Location,
  type Service,
  clusters,
  locations,
  services,
} from "@/lib/data";

function truncate(value: string, maxLength: number): string {
  if (value.length <= maxLength) return value;
  return `${value.slice(0, maxLength - 1).trimEnd()}…`;
}

function getClusterServices(service: Service): Service[] {
  return (
    clusters.find((cluster) => cluster.id === service.cluster)?.services ?? []
  );
}

function generateFAQ(
  service: Service,
  location: Location,
  hasAvailableProfessionals = false
): { question: string; answer: string }[] {
  const serviceName = service.shortName.toLowerCase();
  const availabilityAnswer = hasAvailableProfessionals
    ? `Hay profesionales preparados para recibir solicitudes de ${serviceName} en ${location.name}. La disponibilidad concreta depende del trabajo, la zona y el horario, por lo que EMBES confirmará las opciones después de revisar tu petición.`
    : `Ahora mismo no hay un profesional asignado de ${serviceName} en ${location.name}. Puedes enviar tu solicitud igualmente: EMBES ampliará la búsqueda entre profesionales de ${location.province} y te contactará si encuentra una opción adecuada.`;

  return [
    {
      question: `¿Qué trabajos de ${serviceName} puedo solicitar en ${location.name}?`,
      answer: `${service.description} Describe el trabajo con el mayor detalle posible para que EMBES pueda localizar un profesional adecuado en ${location.name} o en municipios cercanos.`,
    },
    {
      question: `¿Hay ${serviceName} disponibles ahora en ${location.name}?`,
      answer: availabilityAnswer,
    },
    {
      question: `¿Cómo funciona la solicitud de ${serviceName} en ${location.name}?`,
      answer: `Envía el formulario de esta página con tus datos de contacto y una breve descripción. EMBES revisará la necesidad, buscará profesionales que atiendan ${location.name} y te informará de las opciones disponibles. Enviar la solicitud no te obliga a contratar.`,
    },
    {
      question: `¿Quién fija el precio del servicio en ${location.name}?`,
      answer: `El precio, los plazos y las condiciones los determina cada profesional después de conocer el trabajo. EMBES actúa como intermediario en la búsqueda y no publica una tarifa cerrada sin disponer de la información necesaria.`,
    },
  ];
}

function generateIntro(
  service: Service,
  location: Location,
  hasAvailableProfessionals = false
): string {
  const status = hasAvailableProfessionals
    ? "Hay profesionales que pueden valorar nuevas solicitudes, sujeto a su disponibilidad concreta."
    : "Aunque ahora mismo no haya un profesional asignado, puedes enviarnos tu solicitud y ampliaremos la búsqueda en la zona.";

  return `¿Buscas ${service.shortName.toLowerCase()} en ${location.name}? EMBES recoge tu necesidad y busca opciones entre profesionales que trabajan en ${location.province} y municipios cercanos. ${status}`;
}

function generateBenefits(
  service: Service,
  location: Location
): { title: string; description: string }[] {
  return [
    {
      title: `Solicitud para ${location.name}`,
      description: `La petición queda asociada a ${location.name} y al servicio de ${service.shortName.toLowerCase()}, evitando búsquedas genéricas que no tengan en cuenta tu zona.`,
    },
    {
      title: "Búsqueda gestionada por EMBES",
      description:
        "Revisamos lo que necesitas y buscamos profesionales cuya actividad y desplazamiento encajen con la solicitud.",
    },
    {
      title: "Sin compromiso de contratación",
      description:
        "Enviar la solicitud no implica aceptar un presupuesto. Podrás valorar las condiciones antes de decidir.",
    },
    {
      title: "Disponibilidad transparente",
      description:
        "Si no hay nadie asignado en este momento, te lo indicamos y ampliamos la búsqueda en lugar de mostrar perfiles inexistentes.",
    },
  ];
}

function generateMeta(
  service: Service,
  location: Location
): { title: string; description: string } {
  return {
    title: truncate(
      `${service.shortName} en ${location.name} | Solicita un profesional`,
      60
    ),
    description: truncate(
      `¿Buscas ${service.shortName.toLowerCase()} en ${location.name}? Cuéntanos qué necesitas y EMBES buscará profesionales que trabajen en ${location.province}. Solicitud sin compromiso.`,
      160
    ),
  };
}

function generateStructuredData(
  service: Service,
  location: Location
): object {
  const url = `https://embes.es/${service.slug}/${location.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://embes.es/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `Profesionales en ${location.name}`,
            item: `https://embes.es/${location.slug}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${service.shortName} en ${location.name}`,
            item: url,
          },
        ],
      },
      {
        "@type": "WebPage",
        name: `${service.shortName} en ${location.name}`,
        url,
        inLanguage: "es",
        description: generateMeta(service, location).description,
        about: {
          "@type": "Service",
          serviceType: service.name,
          areaServed: {
            "@type": "City",
            name: location.name,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: location.province,
            },
          },
        },
        isPartOf: {
          "@type": "WebSite",
          name: "EMBES",
          url: "https://embes.es/",
        },
      },
    ],
  };
}

function serializeJsonLd(value: object): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function getRelatedServices(service: Service): Service[] {
  return getClusterServices(service)
    .filter((candidate) => candidate.slug !== service.slug)
    .slice(0, 6);
}

function getNearbyLocations(location: Location, limit = 6): Location[] {
  return locations
    .filter(
      (candidate) =>
        candidate.community === location.community &&
        candidate.slug !== location.slug
    )
    .slice(0, limit);
}

function getLocationServices(_location: Location): Service[] {
  return services;
}

function generateLocationMeta(
  location: Location
): { title: string; description: string } {
  return {
    title: truncate(`Profesionales en ${location.name} | EMBES`, 60),
    description: truncate(
      `Solicita profesionales para servicios del hogar, salud, formación y bienestar en ${location.name}, ${location.province}. EMBES busca opciones en tu zona.`,
      160
    ),
  };
}

function generateLocationIntro(location: Location): string {
  return `Consulta los servicios que EMBES cubre en ${location.name}, ${location.province}. Puedes abrir la página de cada especialidad y enviar una solicitud adaptada a tu necesidad. Si no hay un profesional asignado en ese momento, ampliaremos la búsqueda entre colaboradores de ${location.community} y te informaremos cuando encontremos una opción adecuada.`;
}

function generateLocationStructuredData(location: Location): object {
  const url = `https://embes.es/${location.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: "https://embes.es/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `Profesionales en ${location.name}`,
            item: url,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: `Servicios profesionales en ${location.name}`,
        url,
        inLanguage: "es",
        description: generateLocationMeta(location).description,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${service.shortName} en ${location.name}`,
            url: `https://embes.es/${service.slug}/${location.slug}`,
          })),
        },
      },
    ],
  };
}

export {
  generateFAQ,
  generateIntro,
  generateBenefits,
  generateMeta,
  generateStructuredData,
  serializeJsonLd,
  getRelatedServices,
  getNearbyLocations,
  getLocationServices,
  generateLocationMeta,
  generateLocationIntro,
  generateLocationStructuredData,
};
