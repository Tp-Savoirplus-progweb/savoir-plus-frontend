"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, Info, Lock, Pencil, Play, Plus, Search, Trash2 } from "lucide-react";
import { useTextes } from "@/langues/client";
import {
  catalogueApi,
  type ClasseDto,
  type LeconAdminDto,
  type MatiereDto,
  type StatutLecon,
} from "@/lib/catalogue-api";
import { ErreurApi } from "@/lib/api";

type OngletStatut = "toutes" | "publiee" | "brouillon";

export function LeconsClient() {
  const t = useTextes();
  const [lecons, setLecons] = useState<LeconAdminDto[]>([]);
  const [classes, setClasses] = useState<ClasseDto[]>([]);
  const [matieres, setMatieres] = useState<MatiereDto[]>([]);

  const [onglet, setOnglet] = useState<OngletStatut>("toutes");
  const [recherche, setRecherche] = useState("");
  const [classeId, setClasseId] = useState<number | "">("");
  const [matiereId, setMatiereId] = useState<number | "">("");
  const [acces, setAcces] = useState<"" | "gratuit" | "abonne">("");

  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  const [aSupprimer, setASupprimer] = useState<LeconAdminDto | null>(null);
  const [envoi, setEnvoi] = useState(false);

  const charger = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    try {
      const [liste, cls, mats] = await Promise.all([
        catalogueApi.listerLeconsAdmin(),
        catalogueApi.listerClasses(),
        catalogueApi.listerMatieres(),
      ]);
      setLecons(liste);
      setClasses(cls);
      setMatieres(mats);
    } catch (e) {
      setErreur(e instanceof ErreurApi ? e.message : "Erreur de chargement");
    } finally {
      setChargement(false);
    }
  }, []);

  useEffect(() => {
    let actif = true;
    (async () => {
      try {
        const [liste, cls, mats] = await Promise.all([
          catalogueApi.listerLeconsAdmin(),
          catalogueApi.listerClasses(),
          catalogueApi.listerMatieres(),
        ]);
        if (!actif) return;
        setLecons(liste);
        setClasses(cls);
        setMatieres(mats);
      } catch (e) {
        if (actif) setErreur(e instanceof ErreurApi ? e.message : "Erreur de chargement");
      } finally {
        if (actif) setChargement(false);
      }
    })();
    return () => {
      actif = false;
    };
  }, []);

  const nbPubliees = useMemo(() => lecons.filter((l) => l.status === "publiee").length, [lecons]);
  const nbBrouillons = useMemo(() => lecons.filter((l) => l.status === "brouillon").length, [lecons]);

  const leconsFiltrees = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return lecons.filter((l) => {
      if (onglet !== "toutes" && l.status !== onglet) return false;
      if (classeId && l.classId !== classeId) return false;
      if (matiereId && l.subjectId !== matiereId) return false;
      if (acces === "gratuit" && l.isPremium) return false;
      if (acces === "abonne" && !l.isPremium) return false;
      if (
        q &&
        !l.title.toLowerCase().includes(q) &&
        !l.chapterTitle.toLowerCase().includes(q) &&
        !l.subjectName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [lecons, onglet, classeId, matiereId, acces, recherche]);

  const basculerStatut = async (lecon: LeconAdminDto) => {
    const nouveauStatut: StatutLecon = lecon.status === "publiee" ? "brouillon" : "publiee";
    setErreur(null);
    try {
      await catalogueApi.changerStatutLecon(lecon.id, nouveauStatut);
      await charger();
    } catch (e) {
      setErreur(e instanceof ErreurApi ? e.message : "Impossible de modifier le statut");
    }
  };

  const confirmerSuppression = async () => {
    if (!aSupprimer) return;
    setEnvoi(true);
    setErreur(null);
    try {
      await catalogueApi.supprimerLecon(aSupprimer.id);
      setASupprimer(null);
      await charger();
    } catch (e) {
      setErreur(e instanceof ErreurApi ? e.message : "Erreur lors de la suppression");
    } finally {
      setEnvoi(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* En-tête */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-marine">{t.admin.lecons.titre}</h1>
        <Link
          href="/admin/lecons/nouvelle"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-bleu px-4 text-sm font-semibold text-white hover:opacity-95"
        >
          <Plus className="h-4 w-4" />
          <span>{t.admin.lecons.ajouter.replace(/^\+\s*/, "")}</span>
        </Link>
      </div>

      {/* Onglets statut */}
      <div className="flex overflow-x-auto border-b border-ligne">
        {(
          [
            { cle: "toutes", label: `${t.admin.lecons.onglets.toutes} (${lecons.length})` },
            { cle: "publiee", label: `${t.admin.lecons.onglets.publiees} (${nbPubliees})` },
            { cle: "brouillon", label: `${t.admin.lecons.onglets.nonPubliees} (${nbBrouillons})` },
          ] as const
        ).map((tab) => {
          const actif = onglet === tab.cle;
          return (
            <button
              key={tab.cle}
              type="button"
              onClick={() => setOnglet(tab.cle)}
              className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm transition-colors ${
                actif
                  ? "border-bleu font-bold text-bleu"
                  : "border-transparent font-medium text-discret hover:text-marine"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Barre de recherche & filtres */}
      <div className="flex flex-wrap gap-2.5">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-discret" />
          <input
            type="search"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            placeholder={t.admin.lecons.filtres.rechercher}
            className="h-10 w-full rounded-lg border border-ligne bg-white pl-9 pr-3 text-sm"
          />
        </div>

        <select
          aria-label={t.admin.lecons.filtres.classe}
          value={classeId}
          onChange={(e) => setClasseId(e.target.value ? Number(e.target.value) : "")}
          className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
        >
          <option value="">
            {t.admin.lecons.filtres.classe} : {t.admin.lecons.filtres.toutes}
          </option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          aria-label={t.admin.lecons.filtres.matiere}
          value={matiereId}
          onChange={(e) => setMatiereId(e.target.value ? Number(e.target.value) : "")}
          className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
        >
          <option value="">
            {t.admin.lecons.filtres.matiere} : {t.admin.lecons.filtres.toutes}
          </option>
          {matieres.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>

        <select
          aria-label={t.admin.lecons.filtres.acces}
          value={acces}
          onChange={(e) => setAcces(e.target.value as "" | "gratuit" | "abonne")}
          className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
        >
          <option value="">
            {t.admin.lecons.filtres.acces} : {t.admin.lecons.filtres.tous}
          </option>
          <option value="gratuit">{t.admin.lecons.filtres.gratuite}</option>
          <option value="abonne">{t.admin.lecons.filtres.abonnes}</option>
        </select>
      </div>

      {erreur && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {erreur}
        </div>
      )}

      {/* Tableau des leçons */}
      <div className="carte overflow-x-auto">
        {chargement ? (
          <div className="p-8 text-center text-sm text-discret">{t.admin.actions.chargement}</div>
        ) : leconsFiltrees.length === 0 ? (
          <div className="p-8 text-center text-sm text-discret">{t.admin.lecons.vide}</div>
        ) : (
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ligne bg-fond text-xs font-semibold text-discret">
                <th className="px-4 py-3">{t.admin.lecons.colonnes.lecon}</th>
                <th className="px-4 py-3">{t.admin.lecons.colonnes.acces}</th>
                <th className="px-4 py-3">{t.admin.lecons.colonnes.statut}</th>
                <th className="px-4 py-3">{t.admin.lecons.colonnes.vues}</th>
                <th className="px-4 py-3 text-right">{t.admin.lecons.colonnes.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ligne">
              {leconsFiltrees.map((lecon) => (
                <tr key={lecon.id} className="hover:bg-fond/60">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded-md bg-bleu-pale text-bleu">
                        <Play className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-marine">{lecon.title}</div>
                        <div className="truncate text-xs text-discret">
                          {[lecon.className, lecon.subjectName, lecon.chapterTitle]
                            .filter(Boolean)
                            .join(" › ")}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {lecon.isPremium ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                        <Lock className="h-3 w-3" />
                        {t.admin.lecons.filtres.abonnes}
                      </span>
                    ) : (
                      <span className="inline-block rounded-md bg-bleu-pale px-2 py-0.5 text-xs font-semibold text-bleu">
                        {t.admin.lecons.filtres.gratuite}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {lecon.status === "publiee" ? (
                      <span className="inline-block rounded-md bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                        ● {t.admin.lecons.statuts.publiee}
                      </span>
                    ) : (
                      <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                        ● {t.admin.lecons.statuts.brouillon}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-marine">
                    {lecon.status === "publiee" ? lecon.viewCount.toLocaleString() : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => basculerStatut(lecon)}
                        className={`text-xs font-semibold ${
                          lecon.status === "publiee"
                            ? "text-amber-700 hover:underline"
                            : "text-green-700 hover:underline"
                        }`}
                      >
                        {lecon.status === "publiee"
                          ? t.admin.lecons.actions.retirer
                          : t.admin.lecons.actions.publier}
                      </button>
                      <Link
                        href={`/admin/lecons/${lecon.id}/modifier`}
                        aria-label={t.admin.actions.modifier}
                        title={t.admin.actions.modifier}
                        className="rounded-lg p-1.5 text-discret hover:bg-bleu-pale hover:text-bleu"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setASupprimer(lecon)}
                        aria-label={t.admin.actions.supprimer}
                        title={t.admin.actions.supprimer}
                        className="rounded-lg p-1.5 text-discret hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Note d'information */}
      <div className="flex items-center gap-2.5 rounded-lg bg-bleu-pale px-4 py-2.5 text-xs font-medium text-marine">
        <Info className="h-4 w-4 shrink-0 text-bleu" />
        <span>{t.admin.lecons.infoBrouillon}</span>
      </div>

      {/* Modale suppression */}
      {aSupprimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-marine/60 p-4">
          <div className="carte w-full max-w-md p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2 className="mt-3.5 text-lg font-bold text-marine">
              {t.admin.lecons.suppressionTitre}
            </h2>
            <p className="mt-2 text-sm text-texte">
              {t.admin.lecons.suppressionTexte(aSupprimer.title)}
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setASupprimer(null)}
                className="h-10 rounded-lg border border-ligne px-4 text-sm font-semibold text-marine"
              >
                {t.admin.actions.annuler}
              </button>
              <button
                type="button"
                disabled={envoi}
                onClick={confirmerSuppression}
                className="h-10 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
              >
                {t.admin.actions.supprimer}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

