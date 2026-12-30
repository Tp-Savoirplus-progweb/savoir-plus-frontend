import Link from "next/link";
import { ChevronRight, Play } from "lucide-react";
import { CarteLecon, LigneLecon } from "@/components/lecon/CarteLecon";
import { Figure } from "@/components/lecon/Figure";
import { BarreProgression } from "@/components/ui/BarreProgression";
import { EtiquetteMatiere } from "@/components/ui/EtiquetteMatiere";
import { LienBouton } from "@/components/ui/LienBouton";
import { TitreSection } from "@/components/ui/TitreSection";
import { lireLangue, lireTextes, titreDePage } from "@/langues/serveur";
import { accueilFictif, eleveFictif } from "@/lib/donnees-fictives";
import { enMinutesSecondes, nomDuPays } from "@/lib/format";
import { matieres } from "@/lib/matieres";
import type { CodeMatiere } from "@/lib/types";

export const generateMetadata = titreDePage("accueil");

export default async function PageAccueil() {
  const t = await lireTextes();
  const langue = await lireLangue();
  // À remplacer par l'API de l'accueil.
  const eleve = eleveFictif;
  const { reprendre, recommandees, nouveautes } = accueilFictif;
  const avancement = Math.round((reprendre.position / reprendre.lecon.duree) * 100);
  const mesMatieres: CodeMatiere[] = ["maths", "francais", "physique"];

  return (
    <div className="grid grid-cols-1 gap-7 md:gap-9">
      <div>
        <h1 className="text-[1.8rem] font-extrabold leading-tight tracking-[-0.04em] md:text-[2.6rem]">
          {t.accueil.bonjour(eleve.prenom)}
        </h1>
        <p className="mt-1 flex flex-wrap items-center gap-x-4 text-[15px]">
          <span className="text-discret">
            {eleve.classe} · {eleve.systeme} · {nomDuPays(eleve.pays, langue)}
          </span>
          <Link
            href="/profil"
            aria-label={t.accueil.changerClasse}
            className="py-2 font-semibold text-bleu hover:underline"
          >
            {t.accueil.changer}
          </Link>
        </p>
      </div>

      <section>
        <TitreSection>{t.accueil.reprendre}</TitreSection>
        <article className="carte md:grid md:grid-cols-[42%_1fr]">
          <Figure
            nom={reprendre.lecon.figure}
            className="aspect-[560/304] border-b border-ligne md:border-b-0 md:border-r"
            bordABord
            prioritaire
          />
          <div className="flex flex-col justify-center p-4 md:px-12">
            <EtiquetteMatiere matiere={reprendre.lecon.matiere} />
            <h3 className="mt-1.5 text-xl font-bold tracking-[-0.035em] md:mt-2.5 md:text-3xl">
              {reprendre.chapitre}
            </h3>
            <p className="mb-3 mt-1 text-[15px] text-discret md:mb-5 md:mt-2">
              {reprendre.lecon.titre}
            </p>
            <BarreProgression valeur={avancement} libelle={t.accueil.avancement} />
            <div className="mt-4 md:mt-6">
              <LienBouton href={`/lecons/${reprendre.lecon.id}`}>
                <Play size={18} fill="currentColor" aria-hidden="true" />
                {t.accueil.reprendreA(enMinutesSecondes(reprendre.position))}
              </LienBouton>
            </div>
          </div>
        </article>
      </section>

      <section>
        <TitreSection toutVoir="/catalogue">{t.accueil.recommande}</TitreSection>
        {/* Sur téléphone, les cartes défilent sur le côté. */}
        <ul className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
          {recommandees.map(({ lecon, raison }) => (
            <li key={lecon.id} className="w-60 shrink-0 snap-start scroll-ml-4 sm:w-auto">
              <CarteLecon lecon={lecon} detail={t.accueil.raisons[raison](eleve.classe)} />
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1.45fr_1fr] lg:gap-6">
        <section>
          <TitreSection toutVoir="/catalogue">{t.accueil.nouveautes}</TitreSection>
          <ul className="carte divide-y divide-ligne px-3 md:px-5">
            {nouveautes.map(({ lecon, joursDepuis }) => (
              <li key={lecon.id}>
                <LigneLecon lecon={lecon} detail={t.accueil.publiee(joursDepuis)} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <TitreSection>{t.accueil.matieres}</TitreSection>
          {/* Trois cartes côte à côte, puis une liste sur grand écran. */}
          <ul className="grid grid-cols-3 gap-2.5 lg:grid-cols-1">
            {mesMatieres.map((code) => (
              <li key={code}>
                <Link
                  href={`/catalogue?matiere=${code}`}
                  className="carte carte-cliquable flex h-full flex-col lg:flex-row lg:items-center"
                >
                  <Figure
                    nom={matieres[code].figure}
                    mini
                    className={`h-16 lg:h-[72px] lg:w-32 ${matieres[code].fond}`}
                  />
                  <span className="flex flex-1 items-center justify-center px-1 py-3 text-center text-xs font-semibold leading-tight tracking-tight sm:text-sm lg:justify-between lg:px-5 lg:text-base">
                    {matieres[code].nom}
                    <ChevronRight
                      size={20}
                      aria-hidden="true"
                      className="hidden text-bleu lg:block"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
