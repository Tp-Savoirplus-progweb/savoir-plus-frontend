import { useLangue, useTextes } from "@/langues/client";
import type {
  StatistiquesAbonnements,
  StatistiquesEleves,
  StatistiquesLecons,
} from "@/lib/statistiques-api";
import { EtatPartie } from "./EtatPartie";
import type { Partie } from "./useDemande";

type Props = {
  eleves: Partie<StatistiquesEleves>;
  lecons: Partie<StatistiquesLecons>;
  abonnements: Partie<StatistiquesAbonnements>;
};

/** Les 4 chiffres importants, en haut du tableau de bord. */
export function CartesChiffres({ eleves, lecons, abonnements }: Props) {
  const t = useTextes();
  const locale = useLangue() === "en" ? "en-GB" : "fr-FR";

  const nombre = (n: number) => n.toLocaleString(locale);
  /** 0.13 → « 13 % » */
  const pourcent = (part: number) =>
    part.toLocaleString(locale, { style: "percent", maximumFractionDigits: 0 });

  const actifs = abonnements.donnees?.activeSubscriptions;
  const total = eleves.donnees?.totalStudents;

  // « valeur » reste undefined tant qu'on ne la connaît pas : on n'affiche jamais 0 à la place.
  const cartes = [
    {
      titre: t.tableauDeBord.vuesTotales,
      partie: lecons,
      valeur: lecons.donnees?.totalViews,
      detail: null,
    },
    {
      titre: t.tableauDeBord.elevesInscrits,
      partie: eleves,
      valeur: total,
      detail:
        eleves.donnees &&
        t.tableauDeBord.nouveauxSemaine(eleves.donnees.newStudentsThisWeek),
    },
    {
      titre: t.tableauDeBord.abonnesActifs,
      partie: abonnements,
      valeur: actifs,
      // Pourcentage : seulement si les deux chiffres sont connus, et s'il y a des élèves.
      detail:
        actifs !== undefined && total !== undefined && total > 0
          ? t.tableauDeBord.partDesEleves(pourcent(actifs / total))
          : null,
    },
    {
      titre: t.tableauDeBord.leconsPubliees,
      partie: lecons,
      valeur: lecons.donnees?.publishedLessons,
      detail: lecons.donnees && t.tableauDeBord.nonPubliees(lecons.donnees.draftLessons),
    },
  ];

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cartes.map((carte) => (
        <li key={carte.titre} className="carte p-4">
          <p className="text-sm font-semibold text-discret">{carte.titre}</p>
          {carte.partie.chargement || carte.valeur === undefined ? (
            <EtatPartie {...carte.partie} />
          ) : (
            <>
              <p className="mt-1 text-3xl font-extrabold">{nombre(carte.valeur)}</p>
              {carte.detail && <p className="mt-1 text-[13px] text-discret">{carte.detail}</p>}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
