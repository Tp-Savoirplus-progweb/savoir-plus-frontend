import { chapitres3e } from "./donnees-fictives";
import type { StatistiquesAdmin } from "./types";
import { utilisateursFictifs } from "./utilisateurs-fictifs";

/** Chiffres inventés, en attendant que le back-end réponde. */

// Du plus récent au plus ancien (les dates AAAA-MM-JJ se comparent comme du texte).
const parDate = [...utilisateursFictifs].sort((a, b) => b.inscritLe.localeCompare(a.inscritLe));

// La « semaine en cours » fictive se termine le jour de la dernière inscription.
const dernierJour = new Date(parDate[0].inscritLe);
const debutSemaine = new Date(dernierJour);
debutSemaine.setUTCDate(debutSemaine.getUTCDate() - 6);

const lecons = chapitres3e.flatMap((c) => c.lecons);

/** Retrouve une leçon par son titre. */
function lecon(titre: string) {
  const trouvee = lecons.find((l) => l.titre === titre);
  if (!trouvee) throw new Error(`Leçon fictive introuvable : ${titre}`);
  return trouvee;
}

export const statistiquesFictives: StatistiquesAdmin = {
  vuesTotales: 1240,
  vuesParJour: [
    { date: "2026-12-12", vues: 52 },
    { date: "2026-12-13", vues: 61 },
    { date: "2026-12-14", vues: 34 },
    { date: "2026-12-15", vues: 29 },
    { date: "2026-12-16", vues: 45 },
    { date: "2026-12-17", vues: 38 },
    { date: "2026-12-18", vues: 41 },
  ],
  vuesSemainePrecedente: 265,
  elevesInscrits: utilisateursFictifs.length,
  nouveauxCetteSemaine: utilisateursFictifs.filter((u) => new Date(u.inscritLe) >= debutSemaine)
    .length,
  // Un compte désactivé ne compte pas comme abonné actif.
  abonnesActifs: utilisateursFictifs.filter((u) => u.abonne && u.actif).length,
  leconsPubliees: lecons.length,
  leconsNonPubliees: 2,
  nouveauxInscrits: parDate.slice(0, 4),
  // Chaque élève aime une leçon une seule fois : jamais plus de j'aime que d'élèves.
  leconsPopulaires: [
    { lecon: lecon("Découvrir le théorème"), classe: "3e", vues: 186, jaimes: 9 },
    { lecon: lecon("Les fractions"), classe: "3e", vues: 154, jaimes: 7 },
    { lecon: lecon("La loi d’Ohm"), classe: "3e", vues: 131, jaimes: 6 },
  ],
};
