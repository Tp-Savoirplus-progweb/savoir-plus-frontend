import type { Metadata } from "next";
import { lireTextes } from "@/langues/serveur";
import { FormulaireLecon } from "../FormulaireLecon";

export async function generateMetadata(): Promise<Metadata> {
  const t = await lireTextes();
  return { title: t.admin.formulaireLecon.titreAjout };
}

export default function PageAjouterLecon() {
  return <FormulaireLecon />;
}

