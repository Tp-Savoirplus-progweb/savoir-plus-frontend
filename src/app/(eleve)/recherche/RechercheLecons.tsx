"use client";

import { useEffect, useMemo, useState } from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { LigneLecon } from "@/components/lecon/CarteLecon";
import { useTextes } from "@/langues/client";
import { appelApi } from "@/lib/api";
import { chapitres3e } from "@/lib/donnees-fictives";
import { matieres } from "@/lib/matieres";
import type { CodeMatiere, Lecon } from "@/lib/types";

type ResultatApi = {
  id: number;
  title: string;
  description: string | null;
  durationSeconds: number;
  isPremium: boolean;
  chapterId: number;
  chapterTitle: string;
  subjectId: number;
  subjectName: string;
};

type ReponseRechercheApi = {
  query: string;
  items: ResultatApi[];
  totalElements: number;
};

type ResultatAffiche = {
  lecon: Lecon;
  chapitreTitre: string;
};

const CORRESPONDANCE_MATIERE: Record<number, CodeMatiere> = {
  1: "maths",
  2: "physique",
  3: "francais",
  4: "svt",
};

const ID_MATIERE: Record<CodeMatiere, number> = {
  maths: 1,
  physique: 2,
  francais: 3,
  svt: 4,
};

function normaliser(texte: string): string {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function versCodeMatiere(subjectId: number, subjectName: string): CodeMatiere {
  if (CORRESPONDANCE_MATIERE[subjectId]) return CORRESPONDANCE_MATIERE[subjectId];
  const nom = normaliser(subjectName);
  if (nom.includes("phys")) return "physique";
  if (nom.includes("fran")) return "francais";
  if (nom.includes("svt")) return "svt";
  return "maths";
}

function convertirResultatApi(item: ResultatApi): ResultatAffiche {
  const matiere = versCodeMatiere(item.subjectId, item.subjectName);
  return {
    lecon: {
      id: item.id,
      titre: item.title,
      matiere,
      duree: item.durationSeconds,
      abonnes: item.isPremium,
      figure: matieres[matiere].figure,
    },
    chapitreTitre: item.chapterTitle,
  };
}

export function RechercheLecons() {
  const textes = useTextes();
  const [motCle, setMotCle] = useState("");
  const [requeteActive, setRequeteActive] = useState("");
  const [matiereChoisie, setMatiereChoisie] = useState<CodeMatiere | "">("");
  const [chapitreChoisi, setChapitreChoisi] = useState<number | "">("");
  const [resultats, setResultats] = useState<ResultatAffiche[]>([]);
  const [chargement, setChargement] = useState(false);
  const [modeDemo, setModeDemo] = useState(false);

  const toutesLesLeconsDemo = useMemo<ResultatAffiche[]>(
    () =>
      chapitres3e.flatMap((chapitre) =>
        chapitre.lecons.map((lecon) => ({
          lecon,
          chapitreTitre: chapitre.titre,
        })),
      ),
    [],
  );

  const chapitresDisponibles = useMemo(
    () =>
      matiereChoisie
        ? chapitres3e.filter((c) => c.matiere === matiereChoisie)
        : chapitres3e,
    [matiereChoisie],
  );

  // Petit délai pour éviter d'envoyer une requête à chaque touche.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setRequeteActive(motCle.trim());
    }, 250);
    return () => window.clearTimeout(timer);
  }, [motCle]);

  useEffect(() => {
    const controleur = new AbortController();
    const filtrerDemo = (): ResultatAffiche[] => {
      const q = normaliser(requeteActive);
      return toutesLesLeconsDemo.filter(({ lecon, chapitreTitre }) => {
        if (matiereChoisie && lecon.matiere !== matiereChoisie) return false;
        if (chapitreChoisi !== "") {
          const ch = chapitres3e.find((c) => c.id === chapitreChoisi);
          if (!ch || ch.titre !== chapitreTitre) return false;
        }
        if (!q) return true;
        return (
          normaliser(lecon.titre).includes(q) ||
          normaliser(chapitreTitre).includes(q) ||
          normaliser(matieres[lecon.matiere].nom).includes(q)
        );
      });
    };

    const charger = async () => {
      setChargement(true);
      const params = new URLSearchParams();
      if (requeteActive) params.set("q", requeteActive);
      if (matiereChoisie) params.set("subjectId", String(ID_MATIERE[matiereChoisie]));
      if (chapitreChoisi !== "") params.set("chapterId", String(chapitreChoisi));

      try {
        const qs = params.toString();
        const chemin = (
          qs ? `/api/catalog/lessons/search?${qs}` : "/api/catalog/lessons/search"
        ) as `/${string}`;
        const reponse = await appelApi<ReponseRechercheApi>(chemin, {
          signal: controleur.signal,
        });
        setResultats(reponse.items.map(convertirResultatApi));
        setModeDemo(false);
      } catch (erreur) {
        if (controleur.signal.aborted) return;
        setResultats(filtrerDemo());
        setModeDemo(true);
      } finally {
        if (!controleur.signal.aborted) setChargement(false);
      }
    };

    charger();
    return () => controleur.abort();
  }, [requeteActive, matiereChoisie, chapitreChoisi, toutesLesLeconsDemo]);

  const filtresActifs = Boolean(motCle.trim() || matiereChoisie || chapitreChoisi !== "");

  function reinitialiser() {
    setMotCle("");
    setRequeteActive("");
    setMatiereChoisie("");
    setChapitreChoisi("");
  }

  function choisirMatiere(code: CodeMatiere | "") {
    setMatiereChoisie(code);
    setChapitreChoisi("");
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-10">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          {textes.titres.recherche}
        </h1>
        <p className="mt-2 text-base text-discret">{textes.recherche.sousTitre}</p>
      </header>

      <div className="carte mb-6 p-4 md:p-6">
        <label htmlFor="champ-recherche" className="sr-only">
          {textes.recherche.labelChamp}
        </label>
        <div className="relative">
          <Search
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-discret"
          />
          <input
            id="champ-recherche"
            type="search"
            value={motCle}
            onChange={(e) => setMotCle(e.target.value)}
            placeholder={textes.recherche.placeholder}
            className="w-full rounded-xl border border-trait bg-white py-3.5 pl-12 pr-11 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
          />
          {motCle && (
            <button
              type="button"
              onClick={() => {
                setMotCle("");
                setRequeteActive("");
              }}
              aria-label={textes.recherche.effacer}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-discret transition hover:bg-surface hover:text-marine"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-2 text-sm font-semibold text-marine">{textes.recherche.matiere}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => choisirMatiere("")}
                className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                  matiereChoisie === ""
                    ? "bg-marine text-white"
                    : "border border-trait bg-white text-marine hover:border-bleu"
                }`}
              >
                {textes.recherche.toutesMatieres}
              </button>
              {(Object.keys(matieres) as CodeMatiere[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => choisirMatiere(code)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                    matiereChoisie === code
                      ? "bg-marine text-white"
                      : "border border-trait bg-white text-marine hover:border-bleu"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${matieres[code].pastille}`}
                    aria-hidden="true"
                  />
                  {matieres[code].nom}
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-[220px]">
            <label
              htmlFor="filtre-chapitre"
              className="mb-2 block text-sm font-semibold text-marine"
            >
              {textes.recherche.chapitre}
            </label>
            <select
              id="filtre-chapitre"
              value={chapitreChoisi}
              onChange={(e) =>
                setChapitreChoisi(e.target.value === "" ? "" : Number(e.target.value))
              }
              className="w-full rounded-xl border border-trait bg-white px-3.5 py-2 text-sm font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
            >
              <option value="">{textes.recherche.tousChapitres}</option>
              {chapitresDisponibles.map((chapitre) => (
                <option key={chapitre.id} value={chapitre.id}>
                  {chapitre.titre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtresActifs && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={reinitialiser}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-bleu hover:underline"
            >
              <RotateCcw size={15} aria-hidden="true" />
              {textes.recherche.reinitialiser}
            </button>
          </div>
        )}
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-discret">
          {chargement ? textes.recherche.chargement : textes.recherche.resultats(resultats.length)}
        </p>
        {modeDemo && (
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-discret">
            {textes.recherche.modeDemo}
          </span>
        )}
      </div>

      {!chargement && resultats.length === 0 ? (
        <div className="carte p-10 text-center">
          <p className="text-lg font-bold text-marine">{textes.recherche.aucunResultat}</p>
          <p className="mt-1 text-sm text-discret">{textes.recherche.aucunConseil}</p>
          {filtresActifs && (
            <button
              type="button"
              onClick={reinitialiser}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-bleu px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
            >
              <RotateCcw size={16} aria-hidden="true" />
              {textes.recherche.reinitialiser}
            </button>
          )}
        </div>
      ) : (
        <ul className="carte divide-y divide-trait px-4 md:px-6">
          {resultats.map(({ lecon, chapitreTitre }) => (
            <li key={lecon.id}>
              <LigneLecon lecon={lecon} detail={chapitreTitre} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
