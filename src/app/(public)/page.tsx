import {
  ArrowRight,
  Check,
  ChevronRight,
  GraduationCap,
  Maximize,
  Play,
  Search,
  Volume2,
} from "lucide-react";
import { Figure } from "@/components/lecon/Figure";
import { LienBouton } from "@/components/ui/LienBouton";
import { TitreSection } from "@/components/ui/TitreSection";
import { lireLangue, lireTextes } from "@/langues/serveur";
import { prixAbonnement } from "@/lib/donnees-fictives";
import { enFrancs } from "@/lib/format";
import { matieres } from "@/lib/matieres";
import type { CodeMatiere } from "@/lib/types";

const largeur = "mx-auto w-full max-w-[1264px] px-4 md:px-8";

export default async function PagePresentation() {
  const t = await lireTextes();
  const langue = await lireLangue();
  const p = t.presentation;
  return (
    <>
      <section className="overflow-hidden bg-papier">
        <div
          className={`${largeur} grid items-center gap-12 pb-14 pt-8 md:py-20 lg:grid-cols-[1fr_46%]`}
        >
          <div>
            <p className="flex items-center gap-2 text-[13px] font-semibold tracking-tight text-bleu md:text-[15px]">
              <GraduationCap size={24} aria-hidden="true" className="shrink-0" />
              {p.public}
            </p>
            <h1 className="mt-4 text-[clamp(2.1rem,9.7vw,3.5rem)] font-extrabold leading-[1.085] tracking-[-0.045em] lg:text-[clamp(2.6rem,4.5vw,4rem)]">
              {p.titreDebut}
              <br />
              <span className="relative inline-block text-bleu">
                {p.titreFin}
                <svg
                  viewBox="0 0 250 18"
                  aria-hidden="true"
                  className="absolute -bottom-[13%] right-0 w-[55%] text-abonne"
                >
                  <path
                    fill="currentColor"
                    d="M2 12Q107 -8 249 10Q249 14 244 13Q121 6 4 18Q0 17 2 12"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-[520px] leading-relaxed text-discret md:text-lg">{p.texte}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8">
              <LienBouton href="/inscription" taille="grand">
                {p.creerCompteGratuit}
                <ArrowRight size={21} aria-hidden="true" />
              </LienBouton>
              <LienBouton href="/connexion" variante="contour" taille="grand">
                {t.menu.seConnecter}
              </LienBouton>
            </div>
          </div>
          <ApercuLecon figure={p.apercu} />
        </div>
      </section>

      <section className="bg-white">
        <div className={`${largeur} py-11 md:py-16`}>
          <TitreSection grand>{p.atouts}</TitreSection>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <Atout matiere="maths" {...p.classe}>
              <span className="font-bold">{p.classe.exemple[0]}</span>
              <ChevronRight size={14} className="shrink-0 text-bleu" />
              {p.classe.exemple[1]}
              <ChevronRight size={14} className="shrink-0 text-bleu" />
              {p.classe.exemple[2]}
            </Atout>
            <Atout matiere="francais" {...p.reprise}>
              <Play size={15} fill="currentColor" className="shrink-0 text-bleu" />
              <Barre pourcentage={60} />
              4:12
            </Atout>
            <Atout matiere="physique" {...p.recherche}>
              <Search size={16} className="shrink-0 text-bleu" />
              {p.recherche.exemple}
            </Atout>
            <Atout matiere="svt" {...p.suivi}>
              {p.suivi.exemple}
              <Barre pourcentage={75} />
              {t.commun.pourcent(75)}
            </Atout>
          </div>
        </div>
      </section>

      <section id="comment-ca-marche" className="scroll-mt-16 bg-bleu-pale lg:scroll-mt-20">
        <div className={`${largeur} py-11 md:py-16`}>
          <TitreSection grand>{t.menu.commentCaMarche}</TitreSection>
          <ol className="grid gap-6 md:grid-cols-3 md:gap-8">
            {p.etapes.map(({ titre, texte }, i) => (
              <Etape key={titre} numero={i + 1} titre={titre} texte={texte} />
            ))}
          </ol>
        </div>
      </section>

      <section id="abonnement" className="scroll-mt-16 bg-white lg:scroll-mt-20">
        <div className={`${largeur} py-11 md:py-16`}>
          <TitreSection grand>{p.formules}</TitreSection>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <Formule
              nom={p.gratuit.nom}
              prix={enFrancs(0, langue)}
              avantages={p.gratuit.avantages}
            />
            <Formule
              nom={p.abonne.nom}
              prix={enFrancs(prixAbonnement, langue)}
              precision={p.abonne.precision}
              avantages={p.abonne.avantages}
              badge={t.commun.abonnes}
            />
          </div>
        </div>
      </section>

      <section className="bg-bleu-pale">
        <div
          className={`${largeur} flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between md:py-12`}
        >
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.035em] md:text-[2.1rem]">{p.pret}</h2>
            <p className="mt-1 text-discret">{p.pretTexte}</p>
          </div>
          <LienBouton href="/inscription" taille="grand">
            {p.creerMonCompte}
            <ArrowRight size={21} aria-hidden="true" />
          </LienBouton>
        </div>
      </section>
    </>
  );
}

/** Aperçu d'une leçon ouverte, légèrement penché. Purement décoratif. */
function ApercuLecon({ figure }: { figure: string }) {
  return (
    <div aria-hidden="true" className="relative mx-2 sm:mx-auto sm:w-full sm:max-w-[560px]">
      <div className="absolute inset-0 rotate-[5deg] rounded-2xl bg-bleu md:rounded-3xl" />
      <div className="relative -rotate-2 overflow-hidden rounded-2xl border-[3px] border-marine bg-marine text-white md:rounded-3xl">
        <Figure nom={figure} className="aspect-[560/304] bg-white" bordABord prioritaire />
        <div className="flex h-10 items-center gap-3 px-3.5 text-[13px] font-medium tabular-nums md:h-13 md:px-4.5 md:text-sm">
          <Play size={18} fill="currentColor" className="shrink-0" />
          <div className="relative h-1.5 flex-1 rounded-full bg-white/25">
            <div className="h-full w-3/5 rounded-full bg-abonne" />
            <div className="absolute left-[calc(60%-6px)] top-1/2 size-3 -translate-y-1/2 rounded-full bg-white" />
          </div>
          4:12 / 7:00
          <Volume2 size={18} className="shrink-0" />
          <Maximize size={17} className="shrink-0" />
        </div>
      </div>
    </div>
  );
}

function Barre({ pourcentage }: { pourcentage: number }) {
  return (
    <span className="h-1.5 flex-1 rounded-full bg-bleu/20">
      <span className="block h-full rounded-full bg-bleu" style={{ width: `${pourcentage}%` }} />
    </span>
  );
}

type PropsAtout = {
  matiere: CodeMatiere;
  titre: string;
  texte: string;
  children: React.ReactNode;
};

/** Un dessin de cours, avec dessous un petit bout d'écran qui montre la fonction. */
function Atout({ matiere, titre, texte, children }: PropsAtout) {
  return (
    <div>
      <div aria-hidden="true" className={`rounded-2xl p-3 ${matieres[matiere].fond}`}>
        <Figure nom={matieres[matiere].figure} className="aspect-[2.1]" />
        <div className="mt-2 flex h-9 items-center gap-2 rounded-lg bg-white px-3 text-[13px] font-semibold">
          {children}
        </div>
      </div>
      <h3 className="mb-1 mt-4 text-lg font-bold tracking-[-0.025em]">{titre}</h3>
      <p className="text-[15px] leading-relaxed text-discret">{texte}</p>
    </div>
  );
}

function Etape({ numero, titre, texte }: { numero: number; titre: string; texte: string }) {
  return (
    <li className="flex gap-4">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-full bg-bleu text-lg font-bold text-white"
      >
        {numero}
      </span>
      <div>
        <h3 className="text-lg font-bold tracking-[-0.025em]">{titre}</h3>
        <p className="mt-1 text-[15px] text-discret">{texte}</p>
      </div>
    </li>
  );
}

type PropsFormule = {
  nom: string;
  prix: string;
  precision?: string;
  avantages: string[];
  /** Étiquette de la formule mise en avant. */
  badge?: string;
};

function Formule({ nom, prix, precision, avantages, badge }: PropsFormule) {
  return (
    <div className={`carte p-6 ${badge ? "!border-2 !border-bleu !bg-papier" : ""}`}>
      <h3 className="flex items-center gap-2 text-xl font-bold tracking-tight md:text-2xl">
        {nom}
        {badge && (
          <span className="rounded-md bg-abonne px-2 py-0.5 text-xs font-semibold tracking-normal">
            {badge}
          </span>
        )}
      </h3>
      <p className="mt-3 text-discret">
        <span className="text-3xl font-extrabold tracking-tight text-marine">{prix}</span>{" "}
        {precision}
      </p>
      <ul className="mt-5 grid gap-2.5 border-t border-ligne pt-5">
        {avantages.map((avantage) => (
          <li key={avantage} className="flex gap-2.5">
            <Check
              size={20}
              strokeWidth={2.6}
              className="mt-0.5 shrink-0 text-bleu"
              aria-hidden="true"
            />
            {avantage}
          </li>
        ))}
      </ul>
    </div>
  );
}
