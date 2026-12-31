"use client";

import Link from "next/link";
import { ReserveAdmin } from "@/components/admin/ReserveAdmin";
import { useLangue, useTextes } from "@/langues/client";
import { nomClasseParId } from "@/lib/classes";
import {
  statistiquesAbonnements,
  statistiquesEleves,
  statistiquesLecons,
} from "@/lib/statistiques-api";
import { CartesChiffres } from "./CartesChiffres";
import { EtatPartie } from "./EtatPartie";
import { useDemande } from "./useDemande";

export function TableauDeBord() {
  // Les chiffres ne sont demandés que pour un admin.
  return <ReserveAdmin>{(surRefus) => <Contenu surRefus={surRefus} />}</ReserveAdmin>;
}

function Contenu({ surRefus }: { surRefus: () => void }) {
  const t = useTextes();
  const locale = useLangue() === "en" ? "en-GB" : "fr-FR";

  // Les trois demandes partent en même temps, chacune de son côté.
  const eleves = useDemande(statistiquesEleves, surRefus);
  const lecons = useDemande(statistiquesLecons, surRefus);
  const abonnements = useDemande(statistiquesAbonnements, surRefus);

  return (
    <div className="grid grid-cols-1 gap-5">
      <h1 className="text-2xl font-extrabold">{t.tableauDeBord.titre}</h1>

      <CartesChiffres eleves={eleves} lecons={lecons} abonnements={abonnements} />

      {/* Une colonne sur téléphone, deux sur grand écran. */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <section className="carte p-4 md:p-5">
          <h2 className="mb-2 font-bold">{t.tableauDeBord.nouveauxInscrits}</h2>
          {eleves.chargement || !eleves.donnees ? (
            <EtatPartie {...eleves} />
          ) : eleves.donnees.latestStudents.length === 0 ? (
            <p className="py-3 text-sm text-discret">{t.tableauDeBord.aucunEleve}</p>
          ) : (
            <ul>
              {eleves.donnees.latestStudents.map((eleve) => (
                <li
                  key={eleve.id}
                  className="flex items-center justify-between gap-3 border-b border-ligne py-3 last:border-0"
                >
                  <div className="min-w-0">
                    <p className="font-semibold">{eleve.fullName}</p>
                    <p className="text-[13px] text-discret">
                      {nomClasseParId(eleve.classId) ?? "—"}
                    </p>
                  </div>
                  <p className="shrink-0 text-[13px] text-discret">
                    {eleve.createdAt
                      ? new Date(eleve.createdAt).toLocaleDateString(locale, {
                          timeZone: "Africa/Douala",
                        })
                      : "—"}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/admin/utilisateurs"
            className="inline-block py-2 text-sm font-semibold text-bleu hover:underline"
          >
            {t.tableauDeBord.voirUtilisateurs}
          </Link>
        </section>

        <section className="carte p-4 md:p-5">
          <h2 className="mb-2 font-bold">{t.tableauDeBord.leconsPopulaires}</h2>
          {lecons.chargement || !lecons.donnees ? (
            <EtatPartie {...lecons} />
          ) : lecons.donnees.popularLessons.length === 0 ? (
            <p className="py-3 text-sm text-discret">{t.tableauDeBord.aucuneLecon}</p>
          ) : (
            <ol>
              {lecons.donnees.popularLessons.map((lecon, position) => (
                <li key={lecon.id} className="flex gap-3 border-b border-ligne py-3 last:border-0">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-bleu-pale text-sm font-bold text-bleu">
                    {position + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{lecon.title}</p>
                    <p className="flex flex-wrap items-center gap-x-2 text-[13px] text-discret">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-marine">
                        {/* La couleur de la matière vient de la base de données. */}
                        <span
                          aria-hidden="true"
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: lecon.subjectColorHex }}
                        />
                        {lecon.subjectName}
                      </span>
                      <span>{lecon.className}</span>
                    </p>
                    <p className="text-[13px] text-discret">
                      {t.tableauDeBord.vues(lecon.viewCount.toLocaleString(locale))}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
}
