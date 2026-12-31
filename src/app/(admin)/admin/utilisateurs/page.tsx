import type { Metadata } from "next";
import { lireTextes } from "@/langues/serveur";
import { GestionUtilisateurs } from "./GestionUtilisateurs";

/** Titre de l'onglet du navigateur. */
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await lireTextes()).utilisateurs.titre };
}

/** /admin/utilisateurs. Le menu admin viendra du gabarit (admin)/layout.tsx. */
export default function Page() {
  return <GestionUtilisateurs />;
}
