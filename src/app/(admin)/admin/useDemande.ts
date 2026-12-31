import { useEffect, useState } from "react";
import { estRefus } from "@/components/admin/ReserveAdmin";

/** Une partie du tableau de bord : ses données, son chargement et son bouton « Réessayer ». */
export type Partie<T> = {
  /** undefined après le chargement : le service n'a pas répondu. */
  donnees?: T;
  chargement: boolean;
  reessayer: () => void;
};

/** Demande des données à un service, sans dépendre des autres demandes. */
export function useDemande<T>(
  demander: (signal: AbortSignal) => Promise<T>,
  surRefus: () => void,
): Partie<T> {
  /** Augmente à chaque « Réessayer ». */
  const [essai, setEssai] = useState(0);
  const [reponse, setReponse] = useState<{ essai: number; donnees?: T }>({ essai: -1 });

  useEffect(() => {
    const annulation = new AbortController();
    demander(annulation.signal)
      .then((donnees) => {
        if (!annulation.signal.aborted) setReponse({ essai, donnees });
      })
      .catch((erreur) => {
        if (annulation.signal.aborted) return;
        if (estRefus(erreur)) surRefus();
        else setReponse({ essai });
      });
    return () => annulation.abort();
    // On ne redemande que si « essai » change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [essai]);

  return {
    donnees: reponse.donnees,
    chargement: reponse.essai !== essai,
    reessayer: () => setEssai((n) => n + 1),
  };
}
