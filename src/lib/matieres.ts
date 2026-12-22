import type { CodeMatiere } from "./types";

/**
 * Nom, dessin et couleurs de chaque matière.
 * Les couleurs elles-mêmes sont définies dans globals.css.
 */
export const matieres: Record<
  CodeMatiere,
  { nom: string; figure: string; pastille: string; fond: string }
> = {
  maths: {
    nom: "Mathématiques",
    figure: "courbe",
    pastille: "bg-maths",
    fond: "bg-maths-pale",
  },
  francais: {
    nom: "Français",
    figure: "phrase",
    pastille: "bg-francais",
    fond: "bg-francais-pale",
  },
  physique: {
    nom: "Physique-Chimie",
    figure: "circuit",
    pastille: "bg-physique",
    fond: "bg-physique-pale",
  },
  svt: {
    nom: "SVT",
    figure: "cellule",
    pastille: "bg-svt",
    fond: "bg-svt-pale",
  },
};
