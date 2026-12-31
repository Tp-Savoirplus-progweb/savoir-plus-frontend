/** Formes des données échangées avec l'API. À accorder avec le back-end. */

export type CodeMatiere = "maths" | "francais" | "physique" | "svt";

export type Lecon = {
  id: number;
  titre: string;
  matiere: CodeMatiere;
  /** Durée en secondes. */
  duree: number;
  /** Vrai si la leçon est réservée aux abonnés. */
  abonnes: boolean;
  /** Nom du dessin, dans public/figures. */
  figure: string;
};

export type Chapitre = {
  id: number;
  numero: number;
  titre: string;
  matiere: CodeMatiere;
  lecons: Lecon[];
};

export type Notification = {
  id: number;
  lecon: Lecon;
  /** Nombre d'heures depuis la publication de la leçon. */
  heuresDepuis: number;
  lue: boolean;
};

export type CleCycle = "premier" | "second";

export type Pays = {
  /** Code du pays : CM pour le Cameroun. */
  pays: string;
  systemes: { nom: string; cycles: { cle: CleCycle; classes: string[] }[] }[];
};

/** Un élève tel que l'admin le voit. */
export type UtilisateurAdmin = {
  id: number;
  nomComplet: string;
  email: string;
  /** Code du pays : CM pour le Cameroun. */
  pays: string;
  classe: string;
  abonne: boolean;
  /** Faux si le compte est désactivé. */
  actif: boolean;
  /** Date d'inscription, au format AAAA-MM-JJ. */
  inscritLe: string;
};

/** Chiffres affichés sur le tableau de bord de l'admin. */
export type StatistiquesAdmin = {
  vuesTotales: number;
  /** Les 7 derniers jours, du plus ancien au plus récent. Date au format AAAA-MM-JJ. */
  vuesParJour: { date: string; vues: number }[];
  /** Total des vues des 7 jours d'avant, pour calculer l'évolution. */
  vuesSemainePrecedente: number;
  elevesInscrits: number;
  nouveauxCetteSemaine: number;
  abonnesActifs: number;
  leconsPubliees: number;
  leconsNonPubliees: number;
  /** Du plus récent au plus ancien. */
  nouveauxInscrits: UtilisateurAdmin[];
  /** De la plus vue à la moins vue. */
  leconsPopulaires: { lecon: Lecon; classe: string; vues: number; jaimes: number }[];
};
