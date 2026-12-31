"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { estRefus } from "@/components/admin/ReserveAdmin";
import { useTextes } from "@/langues/client";
import { useNotifications } from "@/lib/notifications";
import {
  listerNotifications,
  type LeconApi,
  type NotificationApi,
} from "@/lib/notifications-api";
import { sessionCourante } from "@/lib/session";

/** La session est dans le navigateur : rien à surveiller ici. */
const sansAbonnement = () => () => {};

export function ListeNotifications() {
  const t = useTextes();
  // Le serveur Next.js ne voit pas la session : il répond « null », puis le navigateur regarde.
  const connecte = useSyncExternalStore(
    sansAbonnement,
    () => sessionCourante() !== null,
    () => null,
  );
  const [refuse, setRefuse] = useState(false);

  if (connecte === null) {
    return <p className="carte p-5 text-discret">{t.notifications.chargement}</p>;
  }
  if (!connecte || refuse) {
    return (
      <section className="carte mx-auto max-w-md p-6">
        <p className="font-semibold">{t.notifications.connexion}</p>
        <Link
          href="/connexion"
          className="mt-4 inline-flex h-11 items-center rounded-xl bg-bleu px-5 text-sm font-bold text-white"
        >
          {t.notifications.seConnecter}
        </Link>
      </section>
    );
  }
  return <Contenu surRefus={() => setRefuse(true)} />;
}

/** Une leçon demandée : ses informations, « retiree » (404) ou « panne ». */
type EtatLecon = LeconApi | "retiree" | "panne";

/** Notifications de l'élève : d'abord les nouvelles, puis les plus anciennes. */
function Contenu({ surRefus }: { surRefus: () => void }) {
  const t = useTextes();
  const { nonLues, marquerLue, toutMarquerLu, lireLecon } = useNotifications();

  const [liste, setListe] = useState<NotificationApi[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  /** Augmente à chaque « Réessayer ». */
  const [essai, setEssai] = useState(0);
  const [recue, setRecue] = useState({ cle: "", erreur: false });
  /** Heure de la dernière réponse, pour calculer « il y a … ». */
  const [maintenant, setMaintenant] = useState(0);
  const [lecons, setLecons] = useState<Record<number, EtatLecon>>({});
  const [erreurLecture, setErreurLecture] = useState(false);

  const cle = `${page}-${essai}`;
  const chargement = recue.cle !== cle;
  const erreur = !chargement && recue.erreur;

  useEffect(() => {
    const annulation = new AbortController();
    listerNotifications(page, annulation.signal)
      .then((resultat) => {
        if (annulation.signal.aborted) return;
        setListe((avant) => {
          if (page === 0) return resultat.content;
          // « Voir plus » : on ajoute à la suite, sans doublon.
          const connues = new Set(avant.map((n) => n.id));
          return [...avant, ...resultat.content.filter((n) => !connues.has(n.id))];
        });
        setTotalPages(resultat.totalPages);
        setMaintenant(Date.now());
        setRecue({ cle, erreur: false });
      })
      .catch((e) => {
        if (annulation.signal.aborted) return;
        if (estRefus(e)) surRefus();
        else setRecue({ cle, erreur: true });
      });
    return () => annulation.abort();
    // « cle » résume la page et le numéro d'essai.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);

  // Après la liste : les leçons qu'on ne connaît pas encore.
  useEffect(() => {
    for (const { lessonId } of liste) {
      if (lecons[lessonId]) continue;
      lireLecon(lessonId)
        .then((lecon) => setLecons((l) => ({ ...l, [lessonId]: lecon ?? "retiree" })))
        .catch(() => setLecons((l) => ({ ...l, [lessonId]: "panne" })));
    }
    // On ne recommence que quand la liste change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liste]);

  /** Met « read » à la valeur voulue pour ces notifications. */
  function changerLecture(ids: number[], read: boolean) {
    setListe((l) => l.map((n) => (ids.includes(n.id) ? { ...n, read } : n)));
  }

  /** Change l'écran tout de suite ; revient en arrière si le serveur refuse. */
  async function lire(ids: number[], demande: () => Promise<void>) {
    setErreurLecture(false);
    changerLecture(ids, true);
    try {
      await demande();
    } catch (e) {
      changerLecture(ids, false);
      if (estRefus(e)) surRefus();
      else setErreurLecture(true);
    }
  }

  const resteNonLues = liste.some((n) => !n.read) || (nonLues ?? 0) > 0;

  const groupes = [
    { titre: t.notifications.nouvelles, liste: liste.filter((n) => !n.read) },
    { titre: t.notifications.anciennes, liste: liste.filter((n) => n.read) },
  ];

  const carte = (n: NotificationApi) => {
    const lecon = lecons[n.lessonId];
    const connue = typeof lecon === "object" ? lecon : null;
    const heures = Math.floor((maintenant - Date.parse(n.createdAt)) / 3_600_000);

    let titre = t.notifications.sansDetail;
    if (connue) titre = connue.title;
    if (lecon === "retiree") titre = t.notifications.retiree;

    const contenu = (
      <>
        {/* Point bleu si non lue. Sinon la place reste vide, pour garder l'alignement. */}
        <span
          aria-hidden="true"
          className={`mt-1.5 size-2.5 shrink-0 rounded-full ${n.read ? "" : "bg-bleu"}`}
        />
        <span className="block min-w-0 flex-1">
          {connue && (
            <span className="block text-sm text-discret">
              {t.notifications.nouvelleLecon(connue.className)}
            </span>
          )}
          <span className="mb-1 block font-bold leading-snug">{titre}</span>
          <span className="flex flex-wrap items-center justify-between gap-2">
            {connue && (
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-marine">
                {/* La couleur de la matière vient de la base de données. */}
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: connue.subjectColorHex }}
                />
                {connue.subjectName}
              </span>
            )}
            <span className="ml-auto text-[13px] text-discret">{t.notifications.ilYa(heures)}</span>
          </span>
        </span>
      </>
    );

    // Leçon retirée ou supprimée : pas de lien.
    if (lecon === "retiree") return <div className="carte flex gap-3 p-4">{contenu}</div>;
    return (
      <Link
        href={`/lecons/${n.lessonId}`}
        onClick={() => {
          if (!n.read) lire([n.id], () => marquerLue(n.id));
        }}
        className="carte carte-cliquable flex gap-3 p-4"
      >
        {contenu}
      </Link>
    );
  };

  return (
    <div className="mx-auto grid max-w-2xl gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Sur téléphone, le titre est déjà dans la barre du haut. */}
        <h1 className="sr-only text-2xl font-extrabold md:not-sr-only">{t.titres.notifications}</h1>
        {resteNonLues && (
          <button
            type="button"
            onClick={() =>
              lire(
                liste.filter((n) => !n.read).map((n) => n.id),
                toutMarquerLu,
              )
            }
            className="ml-auto min-h-11 text-sm font-semibold text-bleu hover:underline"
          >
            {t.notifications.toutMarquerLu}
          </button>
        )}
      </div>

      {erreurLecture && (
        <p role="alert" className="rounded-lg bg-erreur-pale px-3 py-2 text-sm font-medium text-erreur">
          {t.notifications.erreurLecture}
        </p>
      )}

      {!chargement && !erreur && liste.length === 0 && (
        <p className="carte p-5 text-discret">{t.notifications.vide}</p>
      )}

      {groupes.map(
        (groupe) =>
          // Un groupe sans notification n'est pas affiché.
          groupe.liste.length > 0 && (
            <section key={groupe.titre}>
              <h2 className="mb-3 text-lg font-bold">{groupe.titre}</h2>
              <ul className="grid gap-3">
                {groupe.liste.map((n) => (
                  <li key={n.id}>{carte(n)}</li>
                ))}
              </ul>
            </section>
          ),
      )}

      {chargement && <p className="carte p-5 text-discret">{t.notifications.chargement}</p>}

      {erreur && (
        <div role="alert" className="carte p-5">
          <p className="text-erreur">{t.notifications.erreur}</p>
          <button
            type="button"
            onClick={() => setEssai((n) => n + 1)}
            className="mt-3 h-10 rounded-lg bg-bleu px-4 text-sm font-semibold text-white"
          >
            {t.notifications.reessayer}
          </button>
        </div>
      )}

      {!chargement && !erreur && page + 1 < totalPages && (
        <button
          type="button"
          onClick={() => setPage(page + 1)}
          className="h-11 rounded-xl border border-bleu bg-white text-sm font-semibold text-bleu"
        >
          {t.notifications.voirPlus}
        </button>
      )}
    </div>
  );
}
