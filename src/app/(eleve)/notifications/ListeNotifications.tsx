"use client";

import Link from "next/link";
import { EtiquetteMatiere } from "@/components/ui/EtiquetteMatiere";
import { useTextes } from "@/langues/client";
import { eleveFictif } from "@/lib/donnees-fictives";
import { useNotifications } from "@/lib/notifications";

/** Notifications de l'élève : d'abord les nouvelles, puis les plus anciennes. */
export function ListeNotifications() {
  const t = useTextes();
  const { notifications, nonLues, marquerLue, toutMarquerLu } = useNotifications();

  const groupes = [
    { titre: t.notifications.nouvelles, liste: notifications.filter((n) => !n.lue) },
    { titre: t.notifications.anciennes, liste: notifications.filter((n) => n.lue) },
  ];

  return (
    <div className="mx-auto grid max-w-2xl gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Sur téléphone, le titre est déjà dans la barre du haut. */}
        <h1 className="sr-only text-2xl font-extrabold md:not-sr-only">{t.titres.notifications}</h1>
        {nonLues > 0 && (
          <button
            type="button"
            onClick={toutMarquerLu}
            className="ml-auto min-h-11 text-sm font-semibold text-bleu hover:underline"
          >
            {t.notifications.toutMarquerLu}
          </button>
        )}
      </div>

      {notifications.length === 0 && (
        <p className="carte p-5 text-discret">{t.notifications.vide}</p>
      )}

      {groupes.map(
        ({ titre, liste }) =>
          // Un groupe sans notification n'est pas affiché.
          liste.length > 0 && (
            <section key={titre}>
              <h2 className="mb-3 text-lg font-bold">{titre}</h2>
              <ul className="grid gap-3">
                {liste.map((n) => (
                  <li key={n.id}>
                    <Link
                      href={`/lecons/${n.lecon.id}`}
                      onClick={() => marquerLue(n.id)}
                      className="carte carte-cliquable flex gap-3 p-4"
                    >
                      {/* Point bleu si non lue. Sinon la place reste vide, pour garder l'alignement. */}
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 size-2.5 shrink-0 rounded-full ${n.lue ? "" : "bg-bleu"}`}
                      />
                      <span className="block min-w-0 flex-1">
                        <span className="block text-sm text-discret">
                          {t.notifications.nouvelleLecon(eleveFictif.classe)}
                        </span>
                        <span className="mb-1 block font-bold leading-snug">{n.lecon.titre}</span>
                        <span className="flex flex-wrap items-center justify-between gap-2">
                          <EtiquetteMatiere matiere={n.lecon.matiere} />
                          <span className="text-[13px] text-discret">
                            {t.notifications.ilYa(n.heuresDepuis)}
                          </span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ),
      )}
    </div>
  );
}
