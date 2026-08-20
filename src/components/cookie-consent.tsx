"use client";

import { useState, useEffect, useCallback } from "react";
import { Cookie, X, Settings2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

// ─── Types ────────────────────────────────────────────────────────
type ConsentState = {
  essential: boolean;
  analytics: boolean;
  accepted: boolean;
  timestamp: string | null;
};

const STORAGE_KEY = "embes-cookie-consent";

// ─── Default state ───────────────────────────────────────────────
function getDefaultState(): ConsentState {
  return {
    essential: true,
    analytics: false,
    accepted: false,
    timestamp: null,
  };
}

function loadState(): ConsentState {
  if (typeof window === "undefined") return getDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    return JSON.parse(raw) as ConsentState;
  } catch {
    return getDefaultState();
  }
}

function saveState(state: ConsentState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable */
  }
}

// ─── Cookie categories ───────────────────────────────────────────
const cookieCategories = [
  {
    id: "essential" as const,
    name: "Cookies esenciales",
    description:
      "Son necesarias para el funcionamiento básico del sitio web. Permiten la navegación y el uso de funciones como el cambio de tema claro/oscuro. No se pueden desactivar.",
    locked: true,
    examples: ["embes-theme (preferencia de tema)", "Identificador de sesión de Next.js"],
  },
  {
    id: "analytics" as const,
    name: "Cookies analíticas",
    description:
      "Nos ayudan a entender cómo los visitantes interactúan con el sitio web, recogiendo información de forma anónima. Utilizamos Umami, una herramienta de analítica respetuosa con la privacidad que no utiliza cookies propias ni identificadores persistentes.",
    locked: false,
    examples: [
      "Datos de páginas visitadas",
      "Tipo de dispositivo y navegador",
      "País de origen (anonimizado)",
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────
export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [state, setState] = useState<ConsentState>(getDefaultState());

  // Check if user already gave consent
  useEffect(() => {
    const saved = loadState();
    if (!saved.accepted) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate mount-time check of localStorage to decide banner visibility
      setShowBanner(true);
    }
  }, []);

  const acceptAll = useCallback(() => {
    const newState: ConsentState = {
      essential: true,
      analytics: true,
      accepted: true,
      timestamp: new Date().toISOString(),
    };
    saveState(newState);
    setState(newState);
    setShowBanner(false);
    setShowSettings(false);

    // Dispatch event for analytics to pick up
    window.dispatchEvent(
      new CustomEvent("embes-consent", { detail: newState })
    );
  }, []);

  const rejectNonEssential = useCallback(() => {
    const newState: ConsentState = {
      essential: true,
      analytics: false,
      accepted: true,
      timestamp: new Date().toISOString(),
    };
    saveState(newState);
    setState(newState);
    setShowBanner(false);
    setShowSettings(false);

    window.dispatchEvent(
      new CustomEvent("embes-consent", { detail: newState })
    );
  }, []);

  const saveCustomSettings = useCallback(() => {
    const newState: ConsentState = {
      ...state,
      accepted: true,
      timestamp: new Date().toISOString(),
    };
    saveState(newState);
    setState(newState);
    setShowBanner(false);
    setShowSettings(false);

    window.dispatchEvent(
      new CustomEvent("embes-consent", { detail: newState })
    );
  }, [state]);

  const toggleAnalytics = useCallback(() => {
    setState((prev) => ({ ...prev, analytics: !prev.analytics }));
  }, []);

  if (!showBanner) return null;

  // ─── Settings Panel ─────────────────────────────────────────────
  if (showSettings) {
    return (
      <div
        role="dialog"
        aria-label="Configuración de cookies"
        className="fixed bottom-0 inset-x-0 z-[100] p-4 sm:p-6"
      >
        <div className="mx-auto max-w-2xl bg-background border border-border rounded-xl shadow-2xl p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Cookie className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Configuración de cookies</h2>
                <p className="text-sm text-muted-foreground">
                  Elige qué categorías de cookies quieres aceptar
                </p>
              </div>
            </div>
            <button
              onClick={rejectNonEssential}
              className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md"
              aria-label="Cerrar configuración de cookies"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <Separator className="mb-6" />

          {/* Categories */}
          <Accordion type="multiple" defaultValue={["essential", "analytics"]}>
            {cookieCategories.map((cat) => (
              <AccordionItem key={cat.id} value={cat.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3 text-left">
                    <div
                      className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                        state[cat.id]
                          ? "bg-primary"
                          : "bg-muted"
                      }`}
                    >
                      <div
                        className={`h-4 w-4 rounded-full bg-background shadow-sm transition-transform ${
                          state[cat.id] ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </div>
                    <span className="font-medium text-sm">{cat.name}</span>
                    {cat.locked && (
                      <span className="text-xs text-muted-foreground">
                        (siempre activas)
                      </span>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {cat.description}
                  </p>
                  <ul className="space-y-1 mb-4">
                    {cat.examples.map((ex) => (
                      <li
                        key={ex}
                        className="text-xs text-muted-foreground flex items-center gap-2"
                      >
                        <span className="h-1 w-1 rounded-full bg-muted-foreground/50 shrink-0" />
                        {ex}
                      </li>
                    ))}
                  </ul>
                  {!cat.locked && (
                    <button
                      onClick={toggleAnalytics}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      {state[cat.id] ? "Desactivar" : "Activar"}{" "}{cat.name.replace("Cookies ", "")}
                    </button>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <Separator className="my-6" />

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end">
            <Button variant="outline" size="sm" onClick={rejectNonEssential}>
              Solo las esenciales
            </Button>
            <Button size="sm" onClick={saveCustomSettings}>
              Guardar preferencias
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ─── Banner ──────────────────────────────────────────────────────
  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-0 inset-x-0 z-[100] p-4 sm:p-6"
    >
      <div className="mx-auto max-w-4xl bg-background/95 backdrop-blur-lg border border-border rounded-xl shadow-2xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Icon + Text */}
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0 mt-0.5">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Utilizamos cookies esenciales para el funcionamiento del sitio y, si lo
              aceptas, cookies analíticas (Umami) para comprender cómo usas nuestro
              directorio. Puedes configurar tus preferencias en cualquier momento.
              {" "}
              <a
                href="/politica-cookies"
                className="text-primary hover:underline font-medium"
              >
                Más información
              </a>
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSettings(true)}
              className="gap-1.5"
            >
              <Settings2 className="h-3.5 w-3.5" />
              Configurar
            </Button>
            <Button size="sm" onClick={acceptAll}>
              Aceptar todas
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
