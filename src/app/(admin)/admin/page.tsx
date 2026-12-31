import type { Metadata } from "next";
import Link from "next/link";
import { EtiquetteMatiere } from "@/components/ui/EtiquetteMatiere";
import { lireLangue, lireTextes } from "@/langues/serveur";
import { statistiquesFictives } from "@/lib/statistiques-fictives";
import { CartesChiffres } from "./CartesChiffres";
import { GraphiqueVues } from "./GraphiqueVues";

/** Titre de l'onglet du navigateur. */
export async function generateMetadata(): Promise<Metadata> {
  return { title: (await lireTextes()).tableauDeBord.titre };
}

/** /admin : le tableau de bord. Le menu et les marges viendront de (admin)/layout.tsx. */
export default async function Page() {
  const t = await lireTextes();
  const locale = (await lireLangue()) === "en" ? "en-GB" : "fr-FR";
  const stats = statistiquesFictives;

  return (
    <div className="grid grid-cols-1 gap-5">
      <h1 className="text-2xl font-extrabold">{t.tableauDeBord.titre}</h1>

      <CartesChiffres stats={stats} />
      <GraphiqueVues jours={stats.vuesParJour} />

      {/* Une colonne sur téléphone, deux sur grand écran. */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <section className="carte p-4 md:p-5">
          <h2 className="mb-2 font-bold">{t.tableauDeBord.nouveauxInscrits}</h2>
          <ul>
            {stats.nouveauxInscrits.map((eleve) => (
              <li
                key={eleve.id}
                className="flex items-center justify-between gap-3 border-b border-ligne py-3 last:border-0"
              >
                <div className="min-w-0">
                  <p className="font-semibold">{eleve.nomComplet}</p>
                  <p className="text-[13px] text-discret">{eleve.classe}</p>
                </div>
                <p className="shrink-0 text-[13px] text-discret">
                  {new Date(eleve.inscritLe).toLocaleDateString(locale, { timeZone: "UTC" })}
                </p>
              </li>
            ))}
          </ul>
          <Link
            href="/admin/utilisateurs"
            className="inline-block py-2 text-sm font-semibold text-bleu hover:underline"
          >
            {t.tableauDeBord.voirUtilisateurs}
          </Link>
        </section>

        <section className="carte p-4 md:p-5">
          <h2 className="mb-2 font-bold">{t.tableauDeBord.leconsPopulaires}</h2>
          <ol>
            {stats.leconsPopulaires.map(({ lecon, classe, vues, jaimes }, position) => (
              <li key={lecon.id} className="flex gap-3 border-b border-ligne py-3 last:border-0">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-bleu-pale text-sm font-bold text-bleu">
                  {position + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{lecon.titre}</p>
                  <p className="flex flex-wrap items-center gap-x-2 text-[13px] text-discret">
                    <EtiquetteMatiere matiere={lecon.matiere} />
                    <span>{classe}</span>
                  </p>
                  <p className="text-[13px] text-discret">
                    {t.tableauDeBord.vues(vues.toLocaleString(locale))} ·{" "}
                    {t.tableauDeBord.jaimes(jaimes.toLocaleString(locale))}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
