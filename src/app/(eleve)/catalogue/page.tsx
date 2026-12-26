import { lireTextes, titreDePage } from "@/langues/serveur";
import { matieres } from "@/lib/matieres";
import type { CodeMatiere } from "@/lib/types";
import { ExplorateurCatalogue } from "./ExplorateurCatalogue";

export const generateMetadata = titreDePage("catalogue");

type Props = { searchParams: Promise<{ matiere?: string }> };

/** /catalogue?matiere=francais ouvre directement les chapitres de français. */
export default async function PageCatalogue({ searchParams }: Props) {
  const { matiere } = await searchParams;
  const t = await lireTextes();
  const ouverte = matiere && matiere in matieres ? (matiere as CodeMatiere) : "maths";

  return (
    <>
      {/* Sur téléphone, le titre est déjà dans la barre du haut. */}
      <h1 className="sr-only font-extrabold tracking-[-0.04em] md:not-sr-only md:!mb-7 md:text-[2.6rem] md:leading-tight">
        {t.titres.catalogue}
      </h1>
      <ExplorateurCatalogue matiereOuverte={ouverte} />
    </>
  );
}
