"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { LigneLecon } from "@/components/lecon/CarteLecon";
import { useLangue, useTextes } from "@/langues/client";
import { ErreurApi } from "@/lib/api";
import { chapitres3e } from "@/lib/donnees-fictives";
import { enDateCourte } from "@/lib/format";
import {
  lireEnregistrees,
  retirerEnregistrement,
  type EnregistrementApi,
  utilisateurCourant,
} from "@/lib/interactions";

const enregistrementsDemo: EnregistrementApi[] = [
  { lessonId: 2, addedAt: "2026-12-28T14:00:00Z" },
  { lessonId: 11, addedAt: "2026-12-27T10:00:00Z" },
  { lessonId: 8, addedAt: "2026-12-26T09:00:00Z" },
  { lessonId: 4, addedAt: "2026-12-25T16:00:00Z" },
];

function detailsLecon(leconId: number) {
  for (const chapitre of chapitres3e) {
    const lecon = chapitre.lecons.find((l) => l.id === leconId);
    if (lecon) {
      return {
        lecon,
        chapitreNumero: chapitre.numero,
        chapitreTitre: chapitre.titre,
      };
    }
  }
  return null;
}

export function ListeEnregistrees() {
  const t = useTextes();
  const langue = useLangue();
  const [elements, setElements] = useState<EnregistrementApi[]>([]);
  const [chargement, setChargement] = useState(true);
  const [modeDemo, setModeDemo] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [retraitEnCours, setRetraitEnCours] = useState<number | null>(null);

  useEffect(() => {
    const controleur = new AbortController();
    const charger = async () => {
      try {
        const reponse = await lireEnregistrees(controleur.signal);
        if (controleur.signal.aborted) return;
        setElements(reponse);
        setModeDemo(false);
      } catch {
        if (controleur.signal.aborted) return;
        setElements(enregistrementsDemo);
        setModeDemo(true);
      } finally {
        if (!controleur.signal.aborted) setChargement(false);
      }
    };
    charger();
    return () => controleur.abort();
  }, []);

  async function retirer(leconId: number) {
    if (retraitEnCours !== null) return;
    setErreur(null);
    setRetraitEnCours(leconId);
    try {
      await retirerEnregistrement(leconId);
      setElements((precedents) => precedents.filter((e) => e.lessonId !== leconId));
    } catch (err) {
      if (modeDemo && !(err instanceof ErreurApi && err.statut === 401)) {
        setElements((precedents) => precedents.filter((e) => e.lessonId !== leconId));
      } else if (err instanceof ErreurApi && err.statut === 401 && !utilisateurCourant()) {
        setErreur(t.lecon.connexionRequise);
      } else {
        setErreur(t.enregistrees.erreurChargement);
      }
    } finally {
      setRetraitEnCours(null);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          {t.titres.enregistrees}
        </h1>
        <p className="mt-2 text-base text-discret">{t.enregistrees.sousTitre}</p>
      </header>

      {chargement ? (
        <p className="text-sm text-discret">{t.lecon.chargement}</p>
      ) : (
        <>
          <p className="mb-4 flex flex-wrap items-center gap-3 text-sm font-semibold text-discret">
            {t.enregistrees.compte(elements.length)}
            {modeDemo && (
              <span className="rounded-full bg-bleu-pale px-3 py-1 text-xs font-semibold text-bleu">
                {t.enregistrees.demonstration}
              </span>
            )}
          </p>

          {erreur && (
            <p role="alert" className="mb-4 rounded-xl bg-bleu-pale px-4 py-3 text-sm text-marine">
              {erreur}{" "}
              <Link href="/connexion" className="font-bold text-bleu hover:underline">
                {t.lecon.seConnecter}
              </Link>
            </p>
          )}

          {elements.length === 0 ? (
            <div className="carte grid gap-3 p-8 text-center">
              <p className="font-bold text-marine">{t.enregistrees.vide}</p>
              <p className="text-sm text-discret">{t.enregistrees.videTexte}</p>
              <Link
                href="/catalogue"
                className="mx-auto mt-2 inline-flex h-11 items-center rounded-xl bg-bleu px-5 text-sm font-bold text-white transition hover:opacity-90"
              >
                {t.enregistrees.parcourir}
              </Link>
            </div>
          ) : (
            <ul className="grid gap-3">
              {elements.map((element) => {
                const details = detailsLecon(element.lessonId);
                const date = enDateCourte(element.addedAt, langue);
                return (
                  <li key={element.lessonId} className="carte p-3 md:p-4">
                    <div className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        {details ? (
                          <LigneLecon
                            lecon={details.lecon}
                            detail={t.catalogue.chapitre(details.chapitreNumero, details.chapitreTitre)}
                          />
                        ) : (
                          <Link
                            href={`/lecons/${element.lessonId}`}
                            className="block py-3 font-bold text-marine hover:text-bleu"
                          >
                            {t.titres.lecon} #{element.lessonId}
                          </Link>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => retirer(element.lessonId)}
                        disabled={retraitEnCours === element.lessonId}
                        className="mt-3 flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold text-discret transition hover:bg-bleu-pale hover:text-bleu disabled:opacity-60"
                      >
                        <X size={15} aria-hidden="true" />
                        <span className="hidden sm:inline">{t.enregistrees.retirer}</span>
                      </button>
                    </div>
                    {date && (
                      <p className="mt-1 border-t border-ligne px-1 pt-2 text-xs text-discret">
                        {t.enregistrees.enregistreeLe(date)}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
