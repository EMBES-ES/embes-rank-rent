"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "embes-privacy-notice-dismissed";
const CHANGE_EVENT = "embes-privacy-notice-change";
let dismissedInMemory = false;
const advertisingEnabled = Boolean(
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() &&
    process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === "true"
);

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot() {
  if (dismissedInMemory) return true;

  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function PrivacyNotice() {
  const dismissed = useSyncExternalStore(subscribe, getSnapshot, () => true);

  function dismiss() {
    dismissedInMemory = true;
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // In-memory state still dismisses the notice for this page lifecycle.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  if (dismissed) return null;

  return (
    <aside
      role="region"
      aria-labelledby="privacy-notice-title"
      aria-describedby="privacy-notice-description"
      className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6"
    >
      <div className="mx-auto max-w-3xl rounded-xl border border-border bg-background/95 p-5 shadow-2xl backdrop-blur-lg sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-start gap-3">
            <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h2 id="privacy-notice-title" className="text-sm font-semibold">
                Respetamos tu privacidad
              </h2>
              <p
                id="privacy-notice-description"
                className="mt-1 text-sm leading-relaxed text-muted-foreground"
              >
                {advertisingEnabled
                  ? "Tú decides cómo se utilizan las cookies publicitarias. Puedes cambiar tus preferencias desde el panel de consentimiento."
                  : "No utilizamos cookies de seguimiento ni creamos perfiles sobre tu actividad."}
              </p>
              <Link
                href="/politica-cookies"
                className="mt-2 inline-flex text-sm font-medium text-primary hover:underline"
              >
                Privacidad y cookies
              </Link>
            </div>
          </div>
          <Button size="sm" onClick={dismiss} className="w-full sm:w-auto">
            Entendido
          </Button>
        </div>
      </div>
    </aside>
  );
}
