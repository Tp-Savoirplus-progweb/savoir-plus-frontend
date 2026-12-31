"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useTextes } from "@/langues/client";
import { ErreurApi } from "@/lib/api";
import { sessionCourante } from "@/lib/session";

/** 401 : pas connecté. 403 : pas le droit. */
export function estRefus(erreur: unknown) {
  return erreur instanceof ErreurApi && (erreur.statut === 401 || erreur.statut === 403);
}

/** La session est dans le navigateur : rien à surveiller ici. */
const sansAbonnement = () => () => {};

/**
 * N'affiche son contenu qu'à l'administrateur.
 * Le contenu reçoit « surRefus », à appeler si l'API répond 401 ou 403.
 */
export function ReserveAdmin({
  children,
}: {
  children: (surRefus: () => void) => React.ReactNode;
}) {
  const t = useTextes();
  // Le serveur Next.js ne voit pas la session : il répond « inconnu », puis le navigateur lit le rôle.
  const role = useSyncExternalStore(
    sansAbonnement,
    () => sessionCourante()?.utilisateur.role ?? "visiteur",
    () => "inconnu",
  );
  const [refuse, setRefuse] = useState(false);

  if (role === "inconnu") {
    return <p className="carte p-5 text-discret">{t.reserveAdmin.verification}</p>;
  }
  if (role !== "admin" || refuse) {
    return (
      <section className="carte max-w-md p-6">
        <p className="font-semibold">{t.reserveAdmin.message}</p>
        <Link
          href="/connexion"
          className="mt-4 inline-flex h-11 items-center rounded-xl bg-bleu px-5 text-sm font-bold text-white"
        >
          {t.reserveAdmin.seConnecter}
        </Link>
      </section>
    );
  }
  return children(() => setRefuse(true));
}
