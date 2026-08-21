import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ServiciosView } from "@/components/views/servicios-view";

export const metadata: Metadata = {
  title: "Servicios profesionales",
  description:
    "Consulta los servicios que cubre EMBES y accede a páginas específicas por especialidad y localidad.",
  alternates: { canonical: "/servicios" },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <ServiciosView />
      </main>
      <Footer />
    </div>
  );
}
