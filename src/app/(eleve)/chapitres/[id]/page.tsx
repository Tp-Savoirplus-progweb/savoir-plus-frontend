import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Figure } from "@/components/lecon/Figure";
import { BadgeAbonnes } from "@/components/ui/BadgeAbonnes";
import { BarreProgression } from "@/components/ui/BarreProgression";
import { EtiquetteMatiere } from "@/components/ui/EtiquetteMatiere";
import { TitreSection } from "@/components/ui/TitreSection";
import { lireTextes } from "@/langues/serveur";
import { accueilFictif, chapitres3e, leconsTerminees } from "@/lib/donnees-fictives";
import { enMinutes, enMinutesSecondes } from "@/lib/format";
import { matieres } from "@/lib/matieres";

type Props = { params: Promise<{ id: string }> };

async function chargerChapitre(params: Props["params"]) {
  const { id } = await params;
  return chapitres3e.find((c) => String(c.id) === id);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const chapitre = await chargerChapitre(params);
  return { title: chapitre?.titre ?? (await lireTextes()).chapitre.introuvable };
}

export default async function PageChapitre({ params }: Props) {
  const chapitre = await chargerChapitre(params);
  if (!chapitre) notFound();
  const t = await lireTextes();

  const total = chapitre.lecons.length;
  const faites = chapitre.lecons.filter((l) => leconsTerminees.includes(l.id)).length;
  const pourcentage = Math.round((faites / total) * 100);

  return (
    <div className="mx-auto max-w-3xl">
      <p className="mb-4 hidden text-sm text-discret md:block">
        <Link href="/catalogue" className="font-semibold text-bleu hover:underline">
          {t.titres.catalogue}
        </Link>{" "}
        › 3e › {matieres[chapitre.matiere].nom}
      </p>
      <EtiquetteMatiere matiere={chapitre.matiere} />
      <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.035em] md:text-[2.1rem]">
        {t.catalogue.chapitre(chapitre.numero, chapitre.titre)}
      </h1>

      <div className="carte mb-8 mt-5 p-4">
        <p className="mb-2.5 flex justify-between text-sm font-bold">
          {t.chapitre.progression}{" "}
          <span className="text-bleu">{t.commun.pourcent(pourcentage)}</span>
        </p>
        <BarreProgression valeur={pourcentage} libelle={t.chapitre.progressionChapitre} />
        <p className="mt-2.5 text-[13px] text-discret">{t.chapitre.terminees(faites, total)}</p>
      </div>

      <TitreSection>{t.chapitre.lecons}</TitreSection>
      <ol className="grid gap-3">
        {chapitre.lecons.map((lecon, i) => {
          const terminee = leconsTerminees.includes(lecon.id);
          const enCours = accueilFictif.reprendre.lecon.id === lecon.id;
          return (
            <li key={lecon.id}>
              <Link
                href={`/lecons/${lecon.id}`}
                className={`carte carte-cliquable flex items-center gap-3.5 p-2.5 ${
                  enCours ? "!border-bleu" : ""
                }`}
              >
                <Figure
                  nom={lecon.figure}
                  mini
                  className={`h-16 w-20 md:w-28 shrink-0 rounded-lg ${matieres[lecon.matiere].fond}`}
                />
                <span className="block min-w-0 flex-1">
                  <span className="block font-semibold leading-snug">
                    {i + 1}. {lecon.titre}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-discret">
                    {enMinutes(lecon.duree)}
                    {terminee && (
                      <span className="flex items-center gap-1 font-semibold text-succes">
                        <Check size={15} strokeWidth={3} aria-hidden="true" />
                        {t.chapitre.terminee}
                      </span>
                    )}
                    {enCours && (
                      <span className="font-semibold text-bleu">
                        {t.chapitre.enCours(enMinutesSecondes(accueilFictif.reprendre.position))}
                      </span>
                    )}
                    {lecon.abonnes && <BadgeAbonnes />}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
