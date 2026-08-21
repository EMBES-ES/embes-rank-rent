'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { services, locations } from '@/lib/data';

type SuggestionType = 'service' | 'location';

interface Suggestion {
  type: SuggestionType;
  slug: string;
  label: string;
  sub?: string;
}

interface SearchErrors {
  service?: string;
  location?: string;
}

// ─── Fuzzy helpers ─────────────────────────────────────────────────
function normalize(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function includes(haystack: string, needle: string) {
  return normalize(haystack).includes(normalize(needle));
}

function matchScore(haystack: string, needle: string): number {
  const h = normalize(haystack);
  const n = normalize(needle);
  const idx = h.indexOf(n);
  if (idx === -1) return -1;
  // Prefer starts-with, then shorter haystack
  return idx === 0 ? 1000 - h.length : 500 - idx;
}

function getServiceSuggestions(query: string): Suggestion[] {
  if (!query.trim()) return [];
  const scored = services
    .map((s) => {
      const nameScore = matchScore(s.name, query);
      const shortScore = matchScore(s.shortName, query);
      const slugScore = matchScore(s.slug.replace(/-/g, ' '), query);
      const descScore = includes(s.description, query) ? 0 : -1;
      const best = Math.max(nameScore, shortScore, slugScore, descScore);
      return { service: s, score: best };
    })
    .filter((r) => r.score >= 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 5).map((r) => ({
    type: 'service' as const,
    slug: r.service.slug,
    label: r.service.shortName,
  }));
}

function getLocationSuggestions(query: string): Suggestion[] {
  if (!query.trim()) return [];
  const scored = locations
    .map((l) => {
      const nameScore = matchScore(l.name, query);
      const slugScore = matchScore(l.slug.replace(/-/g, ' '), query);
      const provScore = matchScore(l.province, query);
      const commScore = includes(l.community, query) ? 0 : -1;
      const best = Math.max(nameScore, slugScore, provScore, commScore);
      return { location: l, score: best };
    })
    .filter((r) => r.score >= 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 6).map((r) => ({
    type: 'location' as const,
    slug: r.location.slug,
    label: r.location.name,
    sub: r.location.province !== r.location.name ? r.location.province : r.location.community,
  }));
}

// ─── Component ─────────────────────────────────────────────────────
export function SearchBar() {
  const router = useRouter();
  const [serviceQuery, setServiceQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [activeServiceIdx, setActiveServiceIdx] = useState(-1);
  const [activeLocationIdx, setActiveLocationIdx] = useState(-1);
  const [showServiceDrop, setShowServiceDrop] = useState(false);
  const [showLocationDrop, setShowLocationDrop] = useState(false);
  const [errors, setErrors] = useState<SearchErrors>({});

  const serviceRef = useRef<HTMLDivElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  // Derived suggestions via useMemo (no setState-in-effect)
  const serviceSuggestions = useMemo(() => getServiceSuggestions(serviceQuery), [serviceQuery]);
  const locationSuggestions = useMemo(() => getLocationSuggestions(locationQuery), [locationQuery]);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (serviceRef.current && !serviceRef.current.contains(e.target as Node)) {
        setShowServiceDrop(false);
      }
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setShowLocationDrop(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selectService = useCallback((s: Suggestion) => {
    setServiceQuery(s.label);
    setShowServiceDrop(false);
  }, []);

  const selectLocation = useCallback((s: Suggestion) => {
    setLocationQuery(s.label);
    setShowLocationDrop(false);
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      const serviceValue = serviceQuery.trim();
      const locationValue = locationQuery.trim();

      if (!serviceValue || !locationValue) {
        setErrors({
          service: serviceValue ? undefined : 'Indica qué servicio necesitas.',
          location: locationValue ? undefined : 'Indica una localidad.',
        });
        return;
      }

      // Find best service match
      const svc = services.find(
        (s) =>
          normalize(s.name) === normalize(serviceValue) ||
          normalize(s.shortName) === normalize(serviceValue) ||
          normalize(s.slug.replace(/-/g, ' ')) === normalize(serviceValue)
      ) ?? services.find((s) => s.slug === serviceSuggestions[0]?.slug);

      // Find best location match
      const loc = locations.find(
        (l) =>
          normalize(l.name) === normalize(locationValue) ||
          normalize(l.slug.replace(/-/g, ' ')) === normalize(locationValue)
      ) ?? locations.find((l) => l.slug === locationSuggestions[0]?.slug);

      const nextErrors: SearchErrors = {
        service: svc ? undefined : 'Selecciona un servicio de la lista.',
        location: loc ? undefined : 'Selecciona una localidad cubierta.',
      };

      if (!svc || !loc) {
        setErrors(nextErrors);
        return;
      }

      setErrors({});
      router.push(`/${svc.slug}/${loc.slug}`);
    },
    [serviceQuery, locationQuery, serviceSuggestions, locationSuggestions, router]
  );

  // Keyboard nav for service dropdown
  const handleServiceKeyDown = (e: React.KeyboardEvent) => {
    if (!showServiceDrop || serviceSuggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveServiceIdx((i) => Math.min(i + 1, serviceSuggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveServiceIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeServiceIdx >= 0) selectService(serviceSuggestions[activeServiceIdx]);
    } else if (e.key === 'Escape') {
      setShowServiceDrop(false);
    }
  };

  // Keyboard nav for location dropdown
  const handleLocationKeyDown = (e: React.KeyboardEvent) => {
    if (!showLocationDrop || locationSuggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveLocationIdx((i) => Math.min(i + 1, locationSuggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveLocationIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeLocationIdx >= 0) selectLocation(locationSuggestions[activeLocationIdx]);
    } else if (e.key === 'Escape') {
      setShowLocationDrop(false);
    }
  };

  return (
    <Card className="mt-8 max-w-3xl mx-auto p-2">
      <CardContent className="p-0">
        <form
          className="flex flex-col md:flex-row gap-2"
          onSubmit={handleSubmit}
          role="search"
          aria-label="Buscar profesionales"
        >
          {/* Service input + dropdown */}
          <div className="relative flex-1" ref={serviceRef}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
            <Input
              type="text"
              placeholder="¿Qué necesitas?"
              className="pl-9 h-11"
              value={serviceQuery}
              onChange={(e) => {
                setServiceQuery(e.target.value);
                setErrors((current) => ({ ...current, service: undefined }));
                setActiveServiceIdx(-1);
                setShowServiceDrop(true);
              }}
              onFocus={() => serviceSuggestions.length > 0 && setShowServiceDrop(true)}
              onKeyDown={handleServiceKeyDown}
              autoComplete="off"
              aria-label="Tipo de servicio"
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-search-error" : undefined}
              aria-expanded={showServiceDrop}
              aria-autocomplete="list"
              aria-activedescendant={activeServiceIdx >= 0 ? `service-sug-${activeServiceIdx}` : undefined}
            />
            {errors.service && (
              <p id="service-search-error" className="mt-1 px-1 text-xs text-destructive">
                {errors.service}
              </p>
            )}
            {showServiceDrop && serviceSuggestions.length > 0 && (
              <ul
                className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-y-auto rounded-lg border bg-popover p-1 shadow-lg"
                role="listbox"
              >
                {serviceSuggestions.map((s, i) => (
                  <li
                    key={s.slug}
                    id={`service-sug-${i}`}
                    role="option"
                    aria-selected={i === activeServiceIdx}
                    className={`cursor-pointer rounded-md px-3 py-2 text-sm transition-colors ${
                      i === activeServiceIdx
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-accent/50'
                    }`}
                    onMouseDown={() => selectService(s)}
                  >
                    {s.label}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Location input + dropdown */}
          <div className="relative flex-1" ref={locationRef}>
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
            <Input
              type="text"
              placeholder="¿Dónde?"
              className="pl-9 h-11"
              value={locationQuery}
              onChange={(e) => {
                setLocationQuery(e.target.value);
                setErrors((current) => ({ ...current, location: undefined }));
                setActiveLocationIdx(-1);
                setShowLocationDrop(true);
              }}
              onFocus={() => locationSuggestions.length > 0 && setShowLocationDrop(true)}
              onKeyDown={handleLocationKeyDown}
              autoComplete="off"
              aria-label="Ciudad o localidad"
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "location-search-error" : undefined}
              aria-expanded={showLocationDrop}
              aria-autocomplete="list"
              aria-activedescendant={activeLocationIdx >= 0 ? `location-sug-${activeLocationIdx}` : undefined}
            />
            {errors.location && (
              <p id="location-search-error" className="mt-1 px-1 text-xs text-destructive">
                {errors.location}
              </p>
            )}
            {showLocationDrop && locationSuggestions.length > 0 && (
              <ul
                className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-y-auto rounded-lg border bg-popover p-1 shadow-lg"
                role="listbox"
              >
                {locationSuggestions.map((s, i) => (
                  <li
                    key={s.slug}
                    id={`location-sug-${i}`}
                    role="option"
                    aria-selected={i === activeLocationIdx}
                    className={`cursor-pointer rounded-md px-3 py-2 text-sm transition-colors ${
                      i === activeLocationIdx
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-accent/50'
                    }`}
                    onMouseDown={() => selectLocation(s)}
                  >
                    <span>{s.label}</span>
                    {s.sub && (
                      <span className="ml-2 text-muted-foreground text-xs">{s.sub}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Button type="submit" className="h-11 px-6 shrink-0">
            Buscar profesionales
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
