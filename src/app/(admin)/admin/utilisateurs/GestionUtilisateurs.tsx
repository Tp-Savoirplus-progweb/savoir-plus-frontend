"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLangue, useTextes } from "@/langues/client";
import { ErreurApi } from "@/lib/api";
import { CLASSES_DEMO, nomClasseParId } from "@/lib/classes";
import { sessionCourante } from "@/lib/session";
import {
  changerStatutEleve,
  listerEleves,
  type EleveApi,
  type PageEleves,
} from "@/lib/utilisateurs-api";

const styleChamp = "h-11 w-full rounded-xl border border-ligne bg-white px-3 text-sm";

/** « Amina Njoya » → « AN » */
function initiales(nom: string) {
  return nom
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((mot) => mot[0])
    .join("")
    .toUpperCase();
}

/** 401 : pas connecté. 403 : pas le droit. */
function estRefus(erreur: unknown) {
  return erreur instanceof ErreurApi && (erreur.statut === 401 || erreur.statut === 403);
}

/** La session est dans le navigateur : rien à surveiller ici. */
const sansAbonnement = () => () => {};

export function GestionUtilisateurs() {
  const t = useTextes();
  // Le serveur Next.js ne voit pas la session : il répond « inconnu », puis le navigateur lit le rôle.
  const role = useSyncExternalStore(
    sansAbonnement,
    () => sessionCourante()?.utilisateur.role ?? "visiteur",
    () => "inconnu",
  );
  const [refuse, setRefuse] = useState(false);

  if (role === "inconnu") {
    return <p className="carte p-5 text-discret">{t.utilisateurs.chargement}</p>;
  }
  if (role !== "admin" || refuse) {
    return (
      <section className="carte max-w-md p-6">
        <p className="font-semibold">{t.utilisateurs.reserve}</p>
        <Link
          href="/connexion"
          className="mt-4 inline-flex h-11 items-center rounded-xl bg-bleu px-5 text-sm font-bold text-white"
        >
          {t.utilisateurs.seConnecter}
        </Link>
      </section>
    );
  }
  // La liste n'est affichée (et l'API appelée) que pour un admin.
  return <ListeEleves surRefus={() => setRefuse(true)} />;
}

/** Ce que le serveur a répondu, et à quelle demande (« cle »). */
type Reponse = { cle: string; donnees?: PageEleves };

function ListeEleves({ surRefus }: { surRefus: () => void }) {
  const t = useTextes();
  const langue = useLangue();

  /** Ce qui est écrit dans le champ. */
  const [saisie, setSaisie] = useState("");
  /** Ce qui est envoyé au serveur, 300 ms après la dernière lettre. */
  const [recherche, setRecherche] = useState("");
  const [classe, setClasse] = useState("toutes");
  const [statut, setStatut] = useState("tous");
  const [page, setPage] = useState(0);
  /** Augmente pour redemander la même liste. */
  const [essai, setEssai] = useState(0);
  const [reponse, setReponse] = useState<Reponse>({ cle: "" });
  /** Affichage (« cle ») où une désactivation ou réactivation a échoué. */
  const [erreurAction, setErreurAction] = useState("");
  const [actionEnCours, setActionEnCours] = useState(false);
  /** Élève dont on demande la désactivation. */
  const [aDesactiver, setADesactiver] = useState<EleveApi | null>(null);
  const fenetre = useRef<HTMLDialogElement>(null);
  const minuterie = useRef<ReturnType<typeof setTimeout>>(undefined);

  // On charge tant que la réponse ne correspond pas à la demande actuelle.
  const cle = JSON.stringify([recherche, classe, statut, page, essai]);
  const chargement = reponse.cle !== cle;
  const donnees = reponse.donnees;

  useEffect(() => {
    // Si la demande change, on annule l'ancienne : une réponse en retard est ignorée.
    const annulation = new AbortController();
    listerEleves(
      {
        search: recherche,
        classId: classe === "toutes" ? null : Number(classe),
        active: statut === "tous" ? null : statut === "actif",
        page,
      },
      annulation.signal,
    )
      .then((resultat) => {
        if (annulation.signal.aborted) return;
        // La page demandée n'existe plus (après une désactivation) : on revient à la dernière.
        if (page > 0 && resultat.items.length === 0) {
          setPage(Math.max(resultat.totalPages - 1, 0));
          return;
        }
        setReponse({ cle, donnees: resultat });
      })
      .catch((erreur) => {
        if (annulation.signal.aborted) return;
        if (estRefus(erreur)) surRefus();
        else setReponse({ cle });
      });
    return () => annulation.abort();
    // « cle » résume la recherche, les filtres, la page et le numéro d'essai.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle]);

  function taper(texte: string) {
    setSaisie(texte);
    clearTimeout(minuterie.current);
    minuterie.current = setTimeout(() => {
      setRecherche(texte.trim());
      setPage(0);
    }, 300);
  }

  /** Change un filtre, puis revient à la première page. */
  function filtrer(changer: (valeur: string) => void, valeur: string) {
    changer(valeur);
    setPage(0);
  }

  async function changerStatut(id: number, actif: boolean) {
    setErreurAction("");
    setActionEnCours(true);
    try {
      await changerStatutEleve(id, actif);
      setEssai((n) => n + 1); // recharge la liste
    } catch (erreur) {
      if (estRefus(erreur)) surRefus();
      else setErreurAction(cle);
    } finally {
      setActionEnCours(false);
    }
  }

  function demanderDesactivation(u: EleveApi) {
    setADesactiver(u);
    fenetre.current?.showModal();
  }

  function confirmer() {
    fenetre.current?.close();
    if (aDesactiver) changerStatut(aDesactiver.id, false);
  }

  // Les morceaux ci-dessous servent à la fois au tableau et aux cartes.
  const identite = (u: EleveApi) => (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-full bg-bleu-pale text-sm font-bold text-bleu"
      >
        {initiales(u.fullName)}
      </span>
      <div className="min-w-0">
        <p className="font-semibold">{u.fullName}</p>
        <p className="break-all text-[13px] text-discret">{u.email}</p>
      </div>
    </div>
  );

  const nomClasse = (u: EleveApi) => nomClasseParId(u.classId) ?? "—";

  const badgeStatut = (u: EleveApi) => (
    <span className={`text-sm font-semibold ${u.active ? "text-succes" : "text-erreur"}`}>
      {u.active ? t.utilisateurs.actif : t.utilisateurs.desactive}
    </span>
  );

  const dateInscription = (u: EleveApi) =>
    u.createdAt
      ? new Date(u.createdAt).toLocaleDateString(langue === "en" ? "en-GB" : "fr-FR", {
          timeZone: "Africa/Douala",
        })
      : "—";

  const boutonAction = (u: EleveApi) => (
    <button
      type="button"
      disabled={actionEnCours}
      onClick={() => (u.active ? demanderDesactivation(u) : changerStatut(u.id, true))}
      aria-label={
        u.active
          ? t.utilisateurs.desactiverNom(u.fullName)
          : t.utilisateurs.reactiverNom(u.fullName)
      }
      className={`h-10 rounded-lg border px-3 text-sm font-semibold disabled:opacity-50 ${
        u.active
          ? "border-erreur text-erreur hover:bg-erreur-pale"
          : "border-succes text-succes hover:bg-fond"
      }`}
    >
      {u.active ? t.utilisateurs.desactiver : t.utilisateurs.reactiver}
    </button>
  );

  return (
    <div className="grid grid-cols-1 gap-5">
      <h1 className="text-2xl font-extrabold">{t.utilisateurs.titre}</h1>

      {/* Recherche et filtres */}
      <div className="carte grid gap-3 p-4 md:grid-cols-[2fr_1fr_1fr]">
        <label className="grid gap-1 text-sm font-semibold">
          {t.utilisateurs.rechercher}
          <input
            type="search"
            value={saisie}
            onChange={(e) => taper(e.target.value)}
            placeholder={t.utilisateurs.nomOuEmail}
            className={styleChamp}
          />
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          {t.utilisateurs.classe}
          <select
            value={classe}
            onChange={(e) => filtrer(setClasse, e.target.value)}
            className={styleChamp}
          >
            <option value="toutes">{t.utilisateurs.toutes}</option>
            {CLASSES_DEMO.map(({ nom, id }) => (
              <option key={id} value={id}>
                {nom}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          {t.utilisateurs.statut}
          <select
            value={statut}
            onChange={(e) => filtrer(setStatut, e.target.value)}
            className={styleChamp}
          >
            <option value="tous">{t.utilisateurs.tous}</option>
            <option value="actif">{t.utilisateurs.actif}</option>
            <option value="desactive">{t.utilisateurs.desactive}</option>
          </select>
        </label>
      </div>

      {/* Le message disparaît dès qu’on change de recherche, de filtre ou de page. */}
      {erreurAction === cle && (
        <p role="alert" className="rounded-lg bg-erreur-pale px-3 py-2 text-sm font-medium text-erreur">
          {t.utilisateurs.erreurStatut}
        </p>
      )}

      <p role="status" className="text-sm text-discret">
        {chargement
          ? t.utilisateurs.chargement
          : donnees && t.utilisateurs.nombreTrouves(donnees.total)}
      </p>

      {chargement ? null : !donnees ? (
        <div role="alert" className="carte p-5">
          <p className="text-erreur">{t.utilisateurs.erreurServeur}</p>
          <button
            type="button"
            onClick={() => setEssai((n) => n + 1)}
            className="mt-3 h-10 rounded-lg bg-bleu px-4 text-sm font-semibold text-white"
          >
            {t.utilisateurs.reessayer}
          </button>
        </div>
      ) : donnees.items.length === 0 ? (
        <p className="carte p-5 text-discret">{t.utilisateurs.personne}</p>
      ) : (
        <>
          {/* Grand écran : un tableau */}
          <div className="carte hidden overflow-x-auto lg:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-ligne bg-fond text-discret">
                <tr>
                  {[
                    t.utilisateurs.eleve,
                    t.utilisateurs.classe,
                    t.utilisateurs.statut,
                    t.utilisateurs.inscription,
                    t.utilisateurs.action,
                  ].map((titre) => (
                    <th key={titre} scope="col" className="px-4 py-3 font-semibold">
                      {titre}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {donnees.items.map((u) => (
                  <tr key={u.id} className="border-b border-ligne last:border-0">
                    <td className="px-4 py-3">{identite(u)}</td>
                    <td className="px-4 py-3">{nomClasse(u)}</td>
                    <td className="px-4 py-3">{badgeStatut(u)}</td>
                    <td className="px-4 py-3">{dateInscription(u)}</td>
                    <td className="px-4 py-3">{boutonAction(u)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Téléphone et tablette : une liste de cartes */}
          <ul className="grid gap-3 lg:hidden">
            {donnees.items.map((u) => (
              <li key={u.id} className="carte grid gap-3 p-4">
                {identite(u)}
                <p className="text-sm">
                  {t.utilisateurs.classe} : {nomClasse(u)}
                </p>
                <div>{badgeStatut(u)}</div>
                <p className="text-[13px] text-discret">
                  {t.utilisateurs.inscription} : {dateInscription(u)}
                </p>
                {boutonAction(u)}
              </li>
            ))}
          </ul>

          {/* Pagination */}
          <nav
            aria-label={t.utilisateurs.pagination}
            className="flex flex-wrap items-center justify-center gap-3 text-sm"
          >
            <button
              type="button"
              onClick={() => setPage(page - 1)}
              disabled={page === 0}
              className="h-10 rounded-lg border border-ligne bg-white px-3 font-semibold disabled:opacity-50"
            >
              {t.utilisateurs.precedent}
            </button>
            <span>{t.utilisateurs.page(page + 1, donnees.totalPages)}</span>
            <button
              type="button"
              onClick={() => setPage(page + 1)}
              disabled={page + 1 >= donnees.totalPages}
              className="h-10 rounded-lg border border-ligne bg-white px-3 font-semibold disabled:opacity-50"
            >
              {t.utilisateurs.suivant}
            </button>
          </nav>
        </>
      )}

      {/* Fenêtre de confirmation : <dialog> est fourni par le navigateur, Échap la ferme. */}
      <dialog
        ref={fenetre}
        aria-labelledby="titre-confirmation"
        className="carte m-auto w-[min(24rem,calc(100%-2rem))] p-5 text-texte backdrop:bg-marine/50"
      >
        <h2 id="titre-confirmation" className="text-lg font-bold">
          {t.utilisateurs.confirmerTitre}
        </h2>
        <p className="mt-2 text-sm text-discret">
          {t.utilisateurs.confirmerTexte(aDesactiver?.fullName ?? "")}
        </p>
        <div className="mt-5 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => fenetre.current?.close()}
            className="h-10 rounded-lg border border-ligne px-4 text-sm font-semibold"
          >
            {t.utilisateurs.annuler}
          </button>
          <button
            type="button"
            onClick={confirmer}
            className="h-10 rounded-lg bg-erreur px-4 text-sm font-semibold text-white"
          >
            {t.utilisateurs.desactiver}
          </button>
        </div>
      </dialog>
    </div>
  );
}
