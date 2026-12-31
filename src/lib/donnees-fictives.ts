import type { Textes } from "@/langues";
import type { Chapitre, CodeMatiere, Lecon, Notification, Pays } from "./types";

/** Données provisoires, en attendant que le back-end réponde. */

export const eleveFictif = {
  prenom: "Paul",
  nom: "Ngono",
  classe: "3e",
  systeme: "Francophone",
  pays: "CM",
};

export const prixAbonnement = 5000;

let prochaineLecon = 1;
function lecon(
  titre: string,
  matiere: CodeMatiere,
  minutes: number,
  figure: string,
  abonnes = false,
): Lecon {
  return { id: prochaineLecon++, titre, matiere, duree: minutes * 60, figure, abonnes };
}

/** Programme de la 3e francophone. */
export const chapitres3e: Chapitre[] = [
  {
    id: 1,
    numero: 1,
    titre: "Les nombres relatifs",
    matiere: "maths",
    lecons: [
      lecon("Comparer des nombres relatifs", "maths", 6, "courbe"),
      lecon("Additionner et soustraire", "maths", 8, "courbe"),
      lecon("Multiplier et diviser", "maths", 7, "courbe"),
    ],
  },
  {
    id: 2,
    numero: 2,
    titre: "Les fractions",
    matiere: "maths",
    lecons: [
      lecon("Les fractions", "maths", 6, "fractions"),
      lecon("Additionner deux fractions", "maths", 9, "fractions"),
    ],
  },
  {
    id: 3,
    numero: 3,
    titre: "Le théorème de Pythagore",
    matiere: "maths",
    lecons: [
      lecon("Découvrir le théorème", "maths", 7, "pythagore"),
      lecon("Calculer l’hypoténuse", "maths", 9, "pythagore"),
      lecon("Calculer un côté de l’angle droit", "maths", 8, "pythagore"),
      lecon("La réciproque du théorème", "maths", 9, "triangle", true),
    ],
  },
  {
    id: 4,
    numero: 4,
    titre: "Les statistiques",
    matiere: "maths",
    lecons: [lecon("Calculer une moyenne", "maths", 8, "courbe")],
  },
  {
    id: 5,
    numero: 1,
    titre: "L’analyse de la phrase",
    matiere: "francais",
    lecons: [lecon("Sujet, verbe et COD", "francais", 8, "phrase")],
  },
  {
    id: 6,
    numero: 2,
    titre: "La conjugaison",
    matiere: "francais",
    lecons: [
      lecon("Le passé simple", "francais", 11, "phrase"),
      lecon("L’imparfait de l’indicatif", "francais", 7, "imparfait"),
    ],
  },
  {
    id: 7,
    numero: 3,
    titre: "L’accord du participe passé",
    matiere: "francais",
    lecons: [lecon("L’accord avec avoir", "francais", 11, "accord", true)],
  },
  {
    id: 8,
    numero: 1,
    titre: "L’électricité",
    matiere: "physique",
    lecons: [
      lecon("Tension et intensité", "physique", 8, "droite"),
      lecon("La loi d’Ohm", "physique", 8, "circuit", true),
    ],
  },
  {
    id: 9,
    numero: 2,
    titre: "Les circuits",
    matiere: "physique",
    lecons: [lecon("Circuit en série", "physique", 7, "circuit")],
  },
];

function leconNommee(titre: string): Lecon {
  const trouvee = chapitres3e.flatMap((c) => c.lecons).find((l) => l.titre === titre);
  if (!trouvee) throw new Error(`Leçon fictive introuvable : ${titre}`);
  return trouvee;
}

/** Ce que renverra l'API de l'accueil. */
export const accueilFictif = {
  reprendre: {
    lecon: leconNommee("Calculer un côté de l’angle droit"),
    chapitre: "Le théorème de Pythagore",
    position: 252,
  },
  recommandees: [
    { lecon: leconNommee("La réciproque du théorème"), raison: "suite" },
    { lecon: leconNommee("Le passé simple"), raison: "populaire" },
    { lecon: leconNommee("Tension et intensité"), raison: "programme" },
  ] satisfies { lecon: Lecon; raison: keyof Textes["accueil"]["raisons"] }[],
  nouveautes: [
    { lecon: leconNommee("La loi d’Ohm"), joursDepuis: 1 },
    { lecon: leconNommee("Les fractions"), joursDepuis: 2 },
  ],
};

/** Nouvelles leçons annoncées à l'élève, de la plus récente à la plus ancienne. */
export const notificationsFictives: Notification[] = [
  { id: 1, lecon: leconNommee("L’accord avec avoir"), heuresDepuis: 5, lue: false },
  { id: 2, lecon: leconNommee("Circuit en série"), heuresDepuis: 20, lue: false },
  { id: 3, lecon: leconNommee("La loi d’Ohm"), heuresDepuis: 24, lue: true },
  { id: 4, lecon: leconNommee("Les fractions"), heuresDepuis: 48, lue: true },
];

/** Leçons déjà terminées par l'élève. */
export const leconsTerminees = [
  leconNommee("Découvrir le théorème").id,
  leconNommee("Calculer l’hypoténuse").id,
];

/** Pays → système → cycle → classes. */
export const taxonomie: Pays[] = [
  {
    pays: "CM",
    systemes: [
      {
        nom: "Francophone",
        cycles: [
          { cle: "premier", classes: ["6e", "5e", "4e", "3e"] },
          { cle: "second", classes: ["2nde", "1re", "Tle"] },
        ],
      },
      {
        nom: "Anglophone",
        cycles: [
          { cle: "premier", classes: ["Form 1", "Form 2", "Form 3", "Form 4", "Form 5"] },
          { cle: "second", classes: ["Lower Sixth", "Upper Sixth"] },
        ],
      },
    ],
  },
];
