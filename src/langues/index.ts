import { en } from "./en";
import { fr } from "./fr";

export type { Textes } from "./fr";

export const dictionnaires = { fr, en };
export type Langue = keyof typeof dictionnaires;

/** Langue affichée tant que l'élève n'a rien choisi. */
export const langueParDefaut: Langue = "fr";

/** Nom du cookie qui retient le choix dans le navigateur. */
export const cookieLangue = "langue";

export function estLangue(valeur: unknown): valeur is Langue {
  return valeur === "fr" || valeur === "en";
}
