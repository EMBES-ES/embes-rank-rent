import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { LocalidadesView } from "@/components/views/localidades-view";

export const metadata: Metadata = {
  title: "Localidades cubiertas",
  description:
    "Consulta las localidades en las que EMBES gestiona solicitudes de servicios profesionales.",
  alternates: { canonical: "/localidades" },
};

export default function LocationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <LocalidadesView />
      </main>
      <Footer />
    </div>
  );
}
