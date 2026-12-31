import type { Metadata } from "next";
import { lireTextes } from "@/langues/serveur";
import { TaxonomieClient } from "./TaxonomieClient";

export async function generateMetadata(): Promise<Metadata> {
  const t = await lireTextes();
  return { title: t.admin.taxonomie.titre };
}

export default function PageAdminTaxonomie() {
  return <TaxonomieClient />;
}

