"use client";

import { useRef, useState } from "react";
import { useLangue, useTextes } from "@/langues/client";
import { taxonomie } from "@/lib/donnees-fictives";
import { nomDuPays } from "@/lib/format";
import type { UtilisateurAdmin } from "@/lib/types";
import { utilisateursFictifs } from "@/lib/utilisateurs-fictifs";

const parPage = 5;

/** Toutes les classes, francophones puis anglophones. */
const classes = taxonomie[0].systemes.flatMap((s) => s.cycles.flatMap((c) => c.classes));

const styleChamp = "h-11 w-full rounded-xl border border-ligne bg-white px-3 text-sm";

/** « Désiré » → « desire » : sans majuscules ni accents, pour comparer. */
function simplifier(texte: string) {
  return texte.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

/** « Amina Njoya » → « AN » */
function initiales(nom: string) {
  return nom
    .split(" ")
    .slice(0, 2)
    .map((mot) => mot[0])
    .join("")
    .toUpperCase();
}

export function GestionUtilisateurs() {
  const t = useTextes();
  const langue = useLangue();

  const [utilisateurs, setUtilisateurs] = useState(utilisateursFictifs);
  const [recherche, setRecherche] = useState("");
  const [classe, setClasse] = useState("toutes");
  const [abonnement, setAbonnement] = useState("tous");
  const [statut, setStatut] = useState("tous");
  const [page, setPage] = useState(1);
  /** Élève dont on demande la désactivation. */
  const [aDesactiver, setADesactiver] = useState<UtilisateurAdmin | null>(null);
  const fenetre = useRef<HTMLDialogElement>(null);

  // Un élève est gardé s'il respecte la recherche ET les trois filtres.
  const cherche = simplifier(recherche.trim());
  const trouves = utilisateurs.filter(
    (u) =>
      (simplifier(u.nomComplet).includes(cherche) || simplifier(u.email).includes(cherche)) &&
      (classe === "toutes" || u.classe === classe) &&
      (abonnement === "tous" || u.abonne === (abonnement === "abonne")) &&
      (statut === "tous" || u.actif === (statut === "actif")),
  );

  const nombrePages = Math.max(1, Math.ceil(trouves.length / parPage));
  // Après une désactivation, la dernière page peut disparaître : on ne la dépasse pas.
  const pageActuelle = Math.min(page, nombrePages);
  const affiches = trouves.slice((pageActuelle - 1) * parPage, pageActuelle * parPage);

  /** Change la recherche ou un filtre, puis revient à la page 1. */
  function filtrer(changer: (valeur: string) => void, valeur: string) {
    changer(valeur);
    setPage(1);
  }

  function changerStatut(id: number, actif: boolean) {
    setUtilisateurs((liste) => liste.map((u) => (u.id === id ? { ...u, actif } : u)));
  }

  function demanderDesactivation(u: UtilisateurAdmin) {
    setADesactiver(u);
    fenetre.current?.showModal();
  }

  function confirmer() {
    if (aDesactiver) changerStatut(aDesactiver.id, false);
    fenetre.current?.close();
  }

  // Les morceaux ci-dessous servent à la fois au tableau et aux cartes.
  const identite = (u: UtilisateurAdmin) => (
    <div className="flex min-w-0 items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-full bg-bleu-pale text-sm font-bold text-bleu"
      >
        {initiales(u.nomComplet)}
      </span>
      <div className="min-w-0">
        <p className="font-semibold">{u.nomComplet}</p>
        <p className="break-all text-[13px] text-discret">{u.email}</p>
      </div>
    </div>
  );

  const paysEtClasse = (u: UtilisateurAdmin) => `${nomDuPays(u.pays, langue)} · ${u.classe}`;

  const badgeAbonnement = (u: UtilisateurAdmin) => (
    <span
      className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${
        u.abonne ? "bg-abonne text-marine" : "bg-fond text-discret"
      }`}
    >
      {u.abonne ? t.utilisateurs.abonne : t.utilisateurs.gratuit}
    </span>
  );

  const badgeStatut = (u: UtilisateurAdmin) => (
    <span className={`text-sm font-semibold ${u.actif ? "text-succes" : "text-erreur"}`}>
      {u.actif ? t.utilisateurs.actif : t.utilisateurs.desactive}
    </span>
  );

  const dateInscription = (u: UtilisateurAdmin) =>
    new Date(u.inscritLe).toLocaleDateString(langue === "en" ? "en-GB" : "fr-FR", {
      timeZone: "UTC",
    });

  const boutonAction = (u: UtilisateurAdmin) => (
    <button
      type="button"
      onClick={() => (u.actif ? demanderDesactivation(u) : changerStatut(u.id, true))}
      aria-label={
        u.actif
          ? t.utilisateurs.desactiverNom(u.nomComplet)
          : t.utilisateurs.reactiverNom(u.nomComplet)
      }
      className={`h-10 rounded-lg border px-3 text-sm font-semibold ${
        u.actif
          ? "border-erreur text-erreur hover:bg-erreur-pale"
          : "border-succes text-succes hover:bg-fond"
      }`}
    >
      {u.actif ? t.utilisateurs.desactiver : t.utilisateurs.reactiver}
    </button>
  );

  return (
    <div className="grid grid-cols-1 gap-5">
      <h1 className="text-2xl font-extrabold">{t.utilisateurs.titre}</h1>

      {/* Recherche et filtres */}
      <div className="carte grid gap-3 p-4 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="grid gap-1 text-sm font-semibold">
          {t.utilisateurs.rechercher}
          <input
            type="search"
            value={recherche}
            onChange={(e) => filtrer(setRecherche, e.target.value)}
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
            {classes.map((nom) => (
              <option key={nom} value={nom}>
                {nom}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold">
          {t.utilisateurs.abonnement}
          <select
            value={abonnement}
            onChange={(e) => filtrer(setAbonnement, e.target.value)}
            className={styleChamp}
          >
            <option value="tous">{t.utilisateurs.tous}</option>
            <option value="abonne">{t.utilisateurs.abonne}</option>
            <option value="gratuit">{t.utilisateurs.gratuit}</option>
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

      <p role="status" className="text-sm text-discret">
        {t.utilisateurs.nombreTrouves(trouves.length)}
      </p>

      {trouves.length === 0 ? (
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
                    t.utilisateurs.paysClasse,
                    t.utilisateurs.abonnement,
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
                {affiches.map((u) => (
                  <tr key={u.id} className="border-b border-ligne last:border-0">
                    <td className="px-4 py-3">{identite(u)}</td>
                    <td className="px-4 py-3">{paysEtClasse(u)}</td>
                    <td className="px-4 py-3">{badgeAbonnement(u)}</td>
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
            {affiches.map((u) => (
              <li key={u.id} className="carte grid gap-3 p-4">
                {identite(u)}
                <p className="text-sm">{paysEtClasse(u)}</p>
                <div className="flex flex-wrap items-center gap-3">
                  {badgeAbonnement(u)}
                  {badgeStatut(u)}
                </div>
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
              onClick={() => setPage(pageActuelle - 1)}
              disabled={pageActuelle === 1}
              className="h-10 rounded-lg border border-ligne bg-white px-3 font-semibold disabled:opacity-50"
            >
              {t.utilisateurs.precedent}
            </button>
            <span>{t.utilisateurs.page(pageActuelle, nombrePages)}</span>
            <button
              type="button"
              onClick={() => setPage(pageActuelle + 1)}
              disabled={pageActuelle === nombrePages}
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
          {t.utilisateurs.confirmerTexte(aDesactiver?.nomComplet ?? "")}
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
