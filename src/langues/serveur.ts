import "server-only";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { cookieLangue, dictionnaires, estLangue, langueParDefaut, type Textes } from ".";

/** Langue choisie par l'élève, lue dans le cookie. */
export async function lireLangue() {
  const valeur = (await cookies()).get(cookieLangue)?.value;
  return estLangue(valeur) ? valeur : langueParDefaut;
}

/** Textes à utiliser dans une page : const t = await lireTextes(); */
export async function lireTextes() {
  return dictionnaires[await lireLangue()];
}

/** Titre de l'onglet : export const generateMetadata = titreDePage("recherche"); */
export function titreDePage(page: keyof Textes["titres"]) {
  return async (): Promise<Metadata> => ({ title: (await lireTextes()).titres[page] });
}
