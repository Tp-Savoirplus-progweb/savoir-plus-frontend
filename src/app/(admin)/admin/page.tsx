import type { Metadata } from "next";
import { lireTextes } from "@/langues/serveur";
import { TableauDeBord } from "./TableauDeBord";

/** Titre de l'onglet du navigateur. */
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await lireTextes()).tableauDeBord.titre };
}

/** /admin : le tableau de bord. Le menu et les marges viendront de (admin)/layout.tsx. */
export default function Page() {
  return <TableauDeBord />;
}
