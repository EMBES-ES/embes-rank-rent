import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { PrivacyNotice } from "@/components/privacy-notice";
import { UmamiAnalytics } from "@/components/umami-analytics";
import { AdSenseScript } from "@/components/adsense-script";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EMBES · Solicitudes de servicios profesionales en España",
    template: "%s | EMBES",
  },
  description:
    "Solicita profesionales por servicio y localidad. EMBES revisa tu necesidad y busca opciones entre colaboradores que atienden tu zona.",
  authors: [{ name: "EMBES", url: "https://embes.es" }],
  creator: "EMBES - Empowering Modern Business & Everyday Services",
  metadataBase: new URL("https://embes.es"),
  openGraph: {
    title: "EMBES · Servicios profesionales por localidad",
    description:
      "Solicita el servicio que necesitas y EMBES buscará profesionales que atiendan tu localidad.",
    siteName: "EMBES",
    locale: "es_ES",
    type: "website",
    images: [{
      url: "/hero-profesionales.png",
      width: 1344,
      height: 768,
      alt: "EMBES — Servicios profesionales por localidad",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EMBES · Servicios profesionales por localidad",
    description:
      "Solicita profesionales para servicios disponibles en tu localidad.",
    images: ["/hero-profesionales.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="dark">
      <head>
        {/* Structured Data: Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "EMBES",
              legalName:
                "Asociación Juvenil EMBES - Empowering Modern Business & Everyday Services",
              url: "https://embes.es",
              logo: "https://embes.es/logo.svg",
              email: "hola@embes.es",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Castellón de la Plana",
                addressRegion: "Castellón",
                postalCode: "12006",
                addressCountry: "ES",
              },
            }),
          }}
        />
        {/* Structured Data: WebSite with SearchAction */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "EMBES Directorio",
              url: "https://embes.es",
            }),
          }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <AdSenseScript />
          <UmamiAnalytics />
          {children}
          <Toaster />
          <PrivacyNotice />
        </ThemeProvider>
      </body>
    </html>
  );
}
