import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { FournisseurLangue } from "@/langues/client";
import { lireLangue, lireTextes } from "@/langues/serveur";

export async function generateMetadata(): Promise<Metadata> {
  const t = await lireTextes();
  return {
    title: { default: "Savoir+", template: "%s · Savoir+" },
    description: t.site.description,
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/** Gabarit racine : commun à toutes les pages du site. */
export default async function GabaritRacine({ children }: { children: React.ReactNode }) {
  const langue = await lireLangue();
  return (
    <html lang={langue}>
      <body className="font-sans antialiased">
        <FournisseurLangue langue={langue}>{children}</FournisseurLangue>
      </body>
    </html>
  );
}
