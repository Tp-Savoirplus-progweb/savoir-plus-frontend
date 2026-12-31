"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { ErreurApi } from "./api";
import {
  chargerLecon,
  compterNonLues,
  envoyerLue,
  envoyerToutLu,
  type LeconApi,
} from "./notifications-api";
import { sessionCourante } from "./session";

type ValeurNotifications = {
  /** Nombre de non lues ; null tant qu'on ne le connaît pas (ou en cas d'erreur). */
  nonLues: number | null;
  /** Change la cloche tout de suite ; si le serveur refuse, revient en arrière et lance l'erreur. */
  marquerLue: (id: number) => Promise<void>;
  toutMarquerLu: () => Promise<void>;
  /** La leçon, ou null si elle n'existe plus. Chaque leçon n'est demandée qu'une fois. */
  lireLecon: (lessonId: number) => Promise<LeconApi | null>;
};

const ContexteNotifications = createContext<ValeurNotifications | null>(null);

/** Partage le compteur entre la cloche et la page Notifications. */
export function FournisseurNotifications({ children }: { children: React.ReactNode }) {
  const chemin = usePathname();
  const [nonLues, setNonLues] = useState<number | null>(null);
  /** Augmente après un changement accepté par le serveur, pour recompter. */
  const [version, setVersion] = useState(0);
  /** Nombre de changements pas encore confirmés par le serveur. */
  const enAttente = useRef(0);
  const lecons = useRef(new Map<number, Promise<LeconApi | null>>());

  // À l'ouverture et à chaque changement de page : on demande seulement le nombre.
  useEffect(() => {
    // Pendant un changement, le serveur donnerait encore l'ancien nombre.
    if (enAttente.current > 0 || !sessionCourante()) return;
    const annulation = new AbortController();
    compterNonLues(annulation.signal)
      .then(({ count }) => {
        if (!annulation.signal.aborted) setNonLues(count);
      })
      .catch(() => {
        // En cas d'erreur, la cloche n'affiche rien.
        if (!annulation.signal.aborted) setNonLues(null);
      });
    return () => annulation.abort();
  }, [chemin, version]);

  async function envoyer(demande: () => Promise<void>, annuler: () => void) {
    enAttente.current++;
    try {
      await demande();
      enAttente.current--;
      setVersion((v) => v + 1);
    } catch (erreur) {
      enAttente.current--;
      annuler();
      throw erreur;
    }
  }

  function marquerLue(id: number) {
    const connu = nonLues !== null && nonLues > 0;
    if (connu) setNonLues((n) => (n === null ? n : n - 1));
    return envoyer(
      () => envoyerLue(id),
      () => {
        if (connu) setNonLues((n) => (n === null ? n : n + 1));
      },
    );
  }

  function toutMarquerLu() {
    const avant = nonLues;
    setNonLues((n) => (n === null ? n : 0));
    return envoyer(envoyerToutLu, () => setNonLues(avant));
  }

  function lireLecon(lessonId: number) {
    let demande = lecons.current.get(lessonId);
    if (!demande) {
      demande = chargerLecon(lessonId).catch((erreur) => {
        if (erreur instanceof ErreurApi && erreur.statut === 404) return null;
        // Catalogue en panne : on oublie, pour réessayer une prochaine fois.
        lecons.current.delete(lessonId);
        throw erreur;
      });
      lecons.current.set(lessonId, demande);
    }
    return demande;
  }

  return (
    <ContexteNotifications value={{ nonLues, marquerLue, toutMarquerLu, lireLecon }}>
      {children}
    </ContexteNotifications>
  );
}

/** À utiliser dans un composant « use client » : const { nonLues } = useNotifications(); */
export function useNotifications() {
  const contexte = useContext(ContexteNotifications);
  if (!contexte) {
    throw new Error("useNotifications doit être utilisé dans FournisseurNotifications");
  }
  return contexte;
}
