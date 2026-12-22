import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name}, Fotografía`,
  description: site.intro,
  openGraph: {
    title: `${site.name}, Fotografía`,
    description: site.intro,
    locale: "es_AR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5efe4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JS antes de pintar, para que las animaciones de aparición no parpadeen. */}
        <script
          dangerouslySetInnerHTML={{
            // Si por algún motivo el JS no arranca en 4s, se muestra todo sin animación.
            __html:
              "var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.remove('js')},4000)",
          }}
        />
      </head>
      <body className="grain">{children}</body>
    </html>
  );
}
