import { lireLangue, lireTextes } from "@/langues/serveur";
import type { StatistiquesAdmin } from "@/lib/types";

/** Les 4 chiffres importants, en haut du tableau de bord. */
export async function CartesChiffres({ stats }: { stats: StatistiquesAdmin }) {
  const t = await lireTextes();
  const locale = (await lireLangue()) === "en" ? "en-GB" : "fr-FR";

  const nombre = (n: number) => n.toLocaleString(locale);
  /** 0.13 → « 13 % » */
  const pourcent = (part: number) =>
    part.toLocaleString(locale, { style: "percent", maximumFractionDigits: 0 });

  // Évolution : (cette semaine - semaine d'avant) / semaine d'avant.
  const vuesSemaine = stats.vuesParJour.reduce((total, jour) => total + jour.vues, 0);
  const evolution = (vuesSemaine - stats.vuesSemainePrecedente) / stats.vuesSemainePrecedente;
  const signe = evolution > 0 ? "+" : "";

  const cartes = [
    {
      titre: t.tableauDeBord.vuesTotales,
      valeur: stats.vuesTotales,
      detail: t.tableauDeBord.evolution(signe + pourcent(evolution)),
    },
    {
      titre: t.tableauDeBord.elevesInscrits,
      valeur: stats.elevesInscrits,
      detail: t.tableauDeBord.nouveauxSemaine(stats.nouveauxCetteSemaine),
    },
    {
      titre: t.tableauDeBord.abonnesActifs,
      valeur: stats.abonnesActifs,
      detail: t.tableauDeBord.partDesEleves(
        pourcent(stats.abonnesActifs / stats.elevesInscrits),
      ),
    },
    {
      titre: t.tableauDeBord.leconsPubliees,
      valeur: stats.leconsPubliees,
      detail: t.tableauDeBord.nonPubliees(stats.leconsNonPubliees),
    },
  ];

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cartes.map((carte) => (
        <li key={carte.titre} className="carte p-4">
          <p className="text-sm font-semibold text-discret">{carte.titre}</p>
          <p className="mt-1 text-3xl font-extrabold">{nombre(carte.valeur)}</p>
          <p className="mt-1 text-[13px] text-discret">{carte.detail}</p>
        </li>
      ))}
    </ul>
  );
}
