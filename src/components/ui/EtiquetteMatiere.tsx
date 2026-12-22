import { matieres } from "@/lib/matieres";
import type { CodeMatiere } from "@/lib/types";

/** Nom de la matière précédé d'une pastille de sa couleur. */
export function EtiquetteMatiere({ matiere }: { matiere: CodeMatiere }) {
  const { nom, pastille } = matieres[matiere];
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-marine">
      <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${pastille}`} />
      {nom}
    </span>
  );
}
