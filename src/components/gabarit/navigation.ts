import { Bookmark, CircleUser, House, LayoutGrid, Search } from "lucide-react";
import type { Textes } from "@/langues";

/** Les cinq entrées du menu élève. Leur texte est dans src/langues, rubrique « menu ». */
export const liensEleve = [
  { href: "/accueil", cle: "accueil", Icone: House },
  { href: "/catalogue", cle: "catalogue", Icone: LayoutGrid },
  { href: "/recherche", cle: "recherche", Icone: Search },
  { href: "/enregistrees", cle: "enregistrees", Icone: Bookmark },
  { href: "/profil", cle: "profil", Icone: CircleUser },
] as const;

/** Titre affiché dans la barre du haut sur téléphone (l'accueil garde le logo). */
export const titresTelephone: {
  href: string;
  cle: keyof Textes["titres"];
  retour?: string;
  recherche?: boolean;
}[] = [
  { href: "/catalogue", cle: "catalogue", recherche: true },
  { href: "/recherche", cle: "recherche" },
  { href: "/enregistrees", cle: "enregistrees" },
  { href: "/profil", cle: "profil" },
  { href: "/notifications", cle: "notifications", retour: "/accueil" },
  { href: "/abonnement", cle: "abonnement", retour: "/profil" },
  { href: "/chapitres", cle: "chapitre", retour: "/catalogue" },
  { href: "/lecons", cle: "lecon", retour: "/catalogue" },
];

/** Vrai si l'on est sur la page du lien ou sur une de ses sous-pages. */
export function estActif(chemin: string, href: string) {
  return chemin === href || chemin.startsWith(href + "/");
}

/** Onglet à mettre en couleur : un chapitre ou une leçon fait partie du catalogue. */
export function ongletActif(chemin: string, href: string) {
  if (href !== "/catalogue") return estActif(chemin, href);
  return ["/catalogue", "/chapitres", "/lecons"].some((page) => estActif(chemin, page));
}
