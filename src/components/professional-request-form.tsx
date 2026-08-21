"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ProfessionalRequestFormProps {
  serviceSlug: string;
  serviceName: string;
  locationSlug: string;
  locationName: string;
  hasAvailableProfessionals: boolean;
}

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

export function ProfessionalRequestForm({
  serviceSlug,
  serviceName,
  locationSlug,
  locationName,
  hasAvailableProfessionals,
}: ProfessionalRequestFormProps) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const startedAt = useRef(Date.now());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/professional-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: crypto.randomUUID(),
          serviceSlug,
          locationSlug,
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          details: formData.get("details"),
          privacyAccepted: formData.get("privacy") === "on",
          company: formData.get("company"),
          startedAt: startedAt.current,
        }),
      });

      if (!response.ok) {
        throw new Error("Request delivery failed");
      }

      form.reset();
      startedAt.current = Date.now();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">
          Solicita {serviceName.toLowerCase()} en {locationName}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {hasAvailableProfessionals
            ? "Cuéntanos qué necesitas y comprobaremos qué profesional puede atenderte."
            : "Ahora mismo no tenemos un profesional asignado. Déjanos tu solicitud y buscaremos una opción en la zona."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="request-name" className="text-sm font-medium">
            Nombre
          </label>
          <Input
            id="request-name"
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="request-phone" className="text-sm font-medium">
            Teléfono <span className="text-muted-foreground">(opcional)</span>
          </label>
          <Input
            id="request-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="request-email" className="text-sm font-medium">
          Correo electrónico
        </label>
        <Input
          id="request-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="request-details" className="text-sm font-medium">
          ¿Qué necesitas?
        </label>
        <Textarea
          id="request-details"
          name="details"
          rows={5}
          minLength={20}
          maxLength={1500}
          placeholder="Describe el trabajo, la zona y cuándo lo necesitas."
          required
        />
        <p className="text-xs text-muted-foreground">
          No incluyas contraseñas, datos bancarios ni información médica.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="request-company">Empresa</label>
        <input
          id="request-company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          name="privacy"
          required
          className="mt-1 size-4 rounded border-border accent-primary"
        />
        <span>
          He leído la{" "}
          <Link href="/politica-privacidad" className="text-primary hover:underline">
            política de privacidad
          </Link>{" "}
          y acepto que EMBES utilice estos datos para atender mi solicitud.
        </span>
      </label>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            Enviando solicitud…
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" />
            Pedir que busquemos un profesional
          </>
        )}
      </Button>

      <div aria-live="polite" className="text-sm">
        {status === "success" && (
          <p className="text-emerald-600 dark:text-emerald-400">
            Hemos recibido tu solicitud. Te contactaremos cuando tengamos
            información sobre la búsqueda.
          </p>
        )}
        {status === "error" && (
          <p className="text-destructive">
            No hemos podido enviar la solicitud. Inténtalo de nuevo o escribe a{" "}
            <a href="mailto:hola@embes.es" className="underline">
              hola@embes.es
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
