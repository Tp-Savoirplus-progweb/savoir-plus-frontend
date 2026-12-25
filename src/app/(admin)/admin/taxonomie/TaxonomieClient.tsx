"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Pencil, Plus, Trash2, X } from "lucide-react";
import { useTextes } from "@/langues/client";
import {
  catalogueApi,
  type ChapitreDto,
  type ClasseDto,
  type CycleDto,
  type MatiereDto,
  type PaysDto,
  type SystemeDto,
} from "@/lib/catalogue-api";
import { ErreurApi } from "@/lib/api";

type OngletTaxonomie = "pays" | "systemes" | "cycles" | "classes" | "matieres" | "chapitres";

type ElementASupprimer = {
  onglet: OngletTaxonomie;
  id: number;
  libelle: string;
  nbLecons?: number;
};

export function TaxonomieClient() {
  const t = useTextes();
  const [onglet, setOnglet] = useState<OngletTaxonomie>("chapitres");

  const [pays, setPays] = useState<PaysDto[]>([]);
  const [systemes, setSystemes] = useState<SystemeDto[]>([]);
  const [cycles, setCycles] = useState<CycleDto[]>([]);
  const [classes, setClasses] = useState<ClasseDto[]>([]);
  const [matieres, setMatieres] = useState<MatiereDto[]>([]);
  const [chapitres, setChapitres] = useState<ChapitreDto[]>([]);

  const [paysId, setPaysId] = useState<number | "">("");
  const [systemeId, setSystemeId] = useState<number | "">("");
  const [cycleId, setCycleId] = useState<number | "">("");
  const [classeId, setClasseId] = useState<number | "">("");
  const [matiereId, setMatiereId] = useState<number | "">("");

  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);

  // Modale ajout / édition
  const [modaleFormOuverte, setModaleFormOuverte] = useState(false);
  const [editionId, setEditionId] = useState<number | null>(null);
  const [formCode, setFormCode] = useState("");
  const [formNom, setFormNom] = useState("");
  const [formNomEn, setFormNomEn] = useState("");
  const [formPosition, setFormPosition] = useState("1");
  const [formCouleur, setFormCouleur] = useState("#2A5CAA");
  const [envoi, setEnvoi] = useState(false);

  // Modale suppression en cascade
  const [aSupprimer, setASupprimer] = useState<ElementASupprimer | null>(null);

  const chargerTout = useCallback(async () => {
    setChargement(true);
    setErreur(null);
    try {
      const [p, s, cy, cl, m, ch] = await Promise.all([
        catalogueApi.listerPays(),
        catalogueApi.listerSystemes(),
        catalogueApi.listerCycles(),
        catalogueApi.listerClasses(),
        catalogueApi.listerMatieres(),
        catalogueApi.listerChapitres(),
      ]);
      setPays(p);
      setSystemes(s);
      setCycles(cy);
      setClasses(cl);
      setMatieres(m);
      setChapitres(ch);

      setPaysId((prev) => (prev === "" && p[0] ? p[0].id : prev));
      setMatiereId((prev) => (prev === "" && m[0] ? m[0].id : prev));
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
        const [p, s, cy, cl, m, ch] = await Promise.all([
          catalogueApi.listerPays(),
          catalogueApi.listerSystemes(),
          catalogueApi.listerCycles(),
          catalogueApi.listerClasses(),
          catalogueApi.listerMatieres(),
          catalogueApi.listerChapitres(),
        ]);
        if (!actif) return;
        setPays(p);
        setSystemes(s);
        setCycles(cy);
        setClasses(cl);
        setMatieres(m);
        setChapitres(ch);
        setPaysId((prev) => (prev === "" && p[0] ? p[0].id : prev));
        setMatiereId((prev) => (prev === "" && m[0] ? m[0].id : prev));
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

  // Sélection en cascade dérivée (sans effets synchrones)
  const systemesFiltres = useMemo(
    () => (paysId ? systemes.filter((s) => s.countryId === paysId) : systemes),
    [systemes, paysId],
  );
  const systemeActifId = systemesFiltres.some((s) => s.id === systemeId)
    ? systemeId
    : (systemesFiltres[0]?.id ?? "");

  const cyclesFiltres = useMemo(
    () => (systemeActifId ? cycles.filter((c) => c.educationalSystemId === systemeActifId) : cycles),
    [cycles, systemeActifId],
  );
  const cycleActifId = cyclesFiltres.some((c) => c.id === cycleId)
    ? cycleId
    : (cyclesFiltres[0]?.id ?? "");

  const classesFiltrees = useMemo(
    () => (cycleActifId ? classes.filter((c) => c.cycleId === cycleActifId) : classes),
    [classes, cycleActifId],
  );
  const classeActiveId = classesFiltrees.some((c) => c.id === classeId)
    ? classeId
    : (classesFiltrees[0]?.id ?? "");

  const chapitresFiltres = useMemo(() => {
    return chapitres.filter((ch) => {
      if (classeActiveId && ch.classId !== classeActiveId) return false;
      if (matiereId && ch.subjectId !== matiereId) return false;
      return true;
    });
  }, [chapitres, classeActiveId, matiereId]);

  const ouvrirAjout = () => {
    setEditionId(null);
    setFormCode("");
    setFormNom("");
    setFormNomEn("");
    setFormPosition("1");
    setFormCouleur("#2A5CAA");
    setErreur(null);
    setModaleFormOuverte(true);
  };

  const ouvrirEdition = (item: {
    id: number;
    code?: string;
    name?: string;
    title?: string;
    nameEn?: string | null;
    position?: number;
    colorHex?: string;
  }) => {
    setEditionId(item.id);
    setFormCode(item.code ?? "");
    setFormNom(item.name ?? item.title ?? "");
    setFormNomEn(item.nameEn ?? "");
    setFormPosition(String(item.position ?? 1));
    setFormCouleur(item.colorHex ?? "#2A5CAA");
    setErreur(null);
    setModaleFormOuverte(true);
  };

  const soumettreFormulaire = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnvoi(true);
    setErreur(null);
    const pos = Number.parseInt(formPosition, 10) || 0;
    try {
      if (onglet === "pays") {
        const body = { code: formCode.trim().toUpperCase(), name: formNom.trim(), nameEn: formNomEn.trim() || null };
        if (editionId) await catalogueApi.modifierPays(editionId, body);
        else await catalogueApi.creerPays(body);
      } else if (onglet === "systemes") {
        if (!paysId) throw new Error("Sélectionnez un pays.");
        const body = { countryId: Number(paysId), name: formNom.trim(), nameEn: formNomEn.trim() || null };
        if (editionId) await catalogueApi.modifierSysteme(editionId, body);
        else await catalogueApi.creerSysteme(body);
      } else if (onglet === "cycles") {
        if (!systemeActifId) throw new Error("Sélectionnez un système.");
        const body = { educationalSystemId: Number(systemeActifId), name: formNom.trim(), nameEn: formNomEn.trim() || null, position: pos };
        if (editionId) await catalogueApi.modifierCycle(editionId, body);
        else await catalogueApi.creerCycle(body);
      } else if (onglet === "classes") {
        if (!cycleActifId) throw new Error("Sélectionnez un cycle.");
        const body = { cycleId: Number(cycleActifId), name: formNom.trim(), nameEn: formNomEn.trim() || null, position: pos };
        if (editionId) await catalogueApi.modifierClasse(editionId, body);
        else await catalogueApi.creerClasse(body);
      } else if (onglet === "matieres") {
        const body = { name: formNom.trim(), nameEn: formNomEn.trim() || null, colorHex: formCouleur };
        if (editionId) await catalogueApi.modifierMatiere(editionId, body);
        else await catalogueApi.creerMatiere(body);
      } else if (onglet === "chapitres") {
        if (!classeActiveId || !matiereId) throw new Error("Sélectionnez une classe et une matière.");
        const body = { classId: Number(classeActiveId), subjectId: Number(matiereId), title: formNom.trim(), position: pos };
        if (editionId) await catalogueApi.modifierChapitre(editionId, body);
        else await catalogueApi.creerChapitre(body);
      }
      setModaleFormOuverte(false);
      await chargerTout();
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Erreur lors de l'enregistrement");
    } finally {
      setEnvoi(false);
    }
  };

  const confirmerSuppression = async () => {
    if (!aSupprimer) return;
    setEnvoi(true);
    setErreur(null);
    try {
      const { onglet: cible, id } = aSupprimer;
      if (cible === "pays") await catalogueApi.supprimerPays(id);
      else if (cible === "systemes") await catalogueApi.supprimerSysteme(id);
      else if (cible === "cycles") await catalogueApi.supprimerCycle(id);
      else if (cible === "classes") await catalogueApi.supprimerClasse(id);
      else if (cible === "matieres") await catalogueApi.supprimerMatiere(id);
      else if (cible === "chapitres") await catalogueApi.supprimerChapitre(id);
      setASupprimer(null);
      await chargerTout();
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Erreur lors de la suppression");
    } finally {
      setEnvoi(false);
    }
  };

  const onglets: OngletTaxonomie[] = ["pays", "systemes", "cycles", "classes", "matieres", "chapitres"];

  const nomPaysActif = pays.find((p) => p.id === paysId)?.name;
  const nomSystemeActif = systemes.find((s) => s.id === systemeActifId)?.name;
  const nomCycleActif = cycles.find((c) => c.id === cycleActifId)?.name;
  const nomClasseActif = classes.find((c) => c.id === classeActiveId)?.name;
  const nomMatiereActif = matieres.find((m) => m.id === matiereId)?.name;

  return (
    <div className="space-y-5">
      {/* En-tête */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-marine">{t.admin.taxonomie.titre}</h1>
        <span className="text-sm text-discret">{t.admin.administrateur}</span>
      </div>

      {/* Onglets */}
      <div className="flex overflow-x-auto border-b border-ligne">
        {onglets.map((cle) => {
          const actif = onglet === cle;
          return (
            <button
              key={cle}
              type="button"
              onClick={() => setOnglet(cle)}
              className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm transition-colors ${
                actif
                  ? "border-bleu font-bold text-bleu"
                  : "border-transparent font-medium text-discret hover:text-marine"
              }`}
            >
              {t.admin.taxonomie.onglets[cle]}
            </button>
          );
        })}
      </div>

      {/* Barre de filtres en cascade + bouton Ajouter */}
      <div className="flex flex-wrap items-center gap-2.5">
        {["systemes", "cycles", "classes", "chapitres"].includes(onglet) && (
          <select
            aria-label={t.admin.taxonomie.champs.pays}
            value={paysId}
            onChange={(e) => setPaysId(e.target.value ? Number(e.target.value) : "")}
            className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
          >
            {pays.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        )}

        {["cycles", "classes", "chapitres"].includes(onglet) && (
          <select
            aria-label={t.admin.taxonomie.champs.systeme}
            value={systemeActifId}
            onChange={(e) => setSystemeId(e.target.value ? Number(e.target.value) : "")}
            className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
          >
            {systemesFiltres.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        )}

        {["classes", "chapitres"].includes(onglet) && (
          <select
            aria-label={t.admin.taxonomie.champs.cycle}
            value={cycleActifId}
            onChange={(e) => setCycleId(e.target.value ? Number(e.target.value) : "")}
            className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
          >
            {cyclesFiltres.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}

        {onglet === "chapitres" && (
          <>
            <select
              aria-label={t.admin.taxonomie.champs.classe}
              value={classeActiveId}
              onChange={(e) => setClasseId(e.target.value ? Number(e.target.value) : "")}
              className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
            >
              {classesFiltrees.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              aria-label={t.admin.taxonomie.champs.matiere}
              value={matiereId}
              onChange={(e) => setMatiereId(e.target.value ? Number(e.target.value) : "")}
              className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm text-texte"
            >
              {matieres.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </>
        )}

        <button
          type="button"
          onClick={ouvrirAjout}
          className="ml-auto inline-flex h-10 items-center gap-1.5 rounded-lg bg-bleu px-4 text-sm font-semibold text-white hover:opacity-95"
        >
          <Plus className="h-4 w-4" />
          <span>{t.admin.taxonomie.ajouterBouton[onglet].replace(/^\+\s*/, "")}</span>
        </button>
      </div>

      {/* Fil d'Ariane */}
      {onglet === "chapitres" && (
        <p className="text-xs text-discret">
          {[nomPaysActif, nomSystemeActif, nomCycleActif, nomClasseActif].filter(Boolean).join(" › ")}
          {nomMatiereActif ? (
            <>
              {" › "}
              <strong className="text-bleu">{nomMatiereActif}</strong>
            </>
          ) : null}
        </p>
      )}

      {erreur && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {erreur}
        </div>
      )}

      {/* Tableau */}
      <div className="carte overflow-x-auto">
        {chargement ? (
          <div className="p-8 text-center text-sm text-discret">{t.admin.actions.chargement}</div>
        ) : (
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-ligne bg-fond text-xs font-semibold text-discret">
                {onglet === "pays" && (
                  <>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.code}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.nom}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.nomEn}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.elements}</th>
                  </>
                )}
                {(onglet === "systemes" || onglet === "cycles" || onglet === "classes") && (
                  <>
                    {onglet !== "systemes" && (
                      <th className="px-4 py-3">{t.admin.taxonomie.colonnes.ordre}</th>
                    )}
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.nom}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.nomEn}</th>
                    <th className="px-4 py-3">
                      {onglet === "classes"
                        ? t.admin.taxonomie.colonnes.lecons
                        : t.admin.taxonomie.colonnes.elements}
                    </th>
                  </>
                )}
                {onglet === "matieres" && (
                  <>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.couleur}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.nom}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.nomEn}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.lecons}</th>
                  </>
                )}
                {onglet === "chapitres" && (
                  <>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.chapitre}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.lecons}</th>
                    <th className="px-4 py-3">{t.admin.taxonomie.colonnes.statut}</th>
                  </>
                )}
                <th className="px-4 py-3 text-right">{t.admin.taxonomie.colonnes.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ligne">
              {onglet === "pays" &&
                pays.map((item) => (
                  <tr key={item.id} className="hover:bg-fond/60">
                    <td className="px-4 py-3 font-mono font-semibold">{item.code}</td>
                    <td className="px-4 py-3 font-semibold text-marine">{item.name}</td>
                    <td className="px-4 py-3 text-discret">{item.nameEn ?? "—"}</td>
                    <td className="px-4 py-3">{item.systemsCount}</td>
                    <ActionsLigne
                      onEdit={() => ouvrirEdition(item)}
                      onDelete={() =>
                        setASupprimer({ onglet: "pays", id: item.id, libelle: item.name })
                      }
                      labels={t.admin.actions}
                    />
                  </tr>
                ))}

              {onglet === "systemes" &&
                systemesFiltres.map((item) => (
                  <tr key={item.id} className="hover:bg-fond/60">
                    <td className="px-4 py-3 font-semibold text-marine">{item.name}</td>
                    <td className="px-4 py-3 text-discret">{item.nameEn ?? "—"}</td>
                    <td className="px-4 py-3">{item.cyclesCount}</td>
                    <ActionsLigne
                      onEdit={() => ouvrirEdition(item)}
                      onDelete={() =>
                        setASupprimer({ onglet: "systemes", id: item.id, libelle: item.name })
                      }
                      labels={t.admin.actions}
                    />
                  </tr>
                ))}

              {onglet === "cycles" &&
                cyclesFiltres.map((item) => (
                  <tr key={item.id} className="hover:bg-fond/60">
                    <td className="px-4 py-3 text-discret">{item.position}</td>
                    <td className="px-4 py-3 font-semibold text-marine">{item.name}</td>
                    <td className="px-4 py-3 text-discret">{item.nameEn ?? "—"}</td>
                    <td className="px-4 py-3">{item.classesCount}</td>
                    <ActionsLigne
                      onEdit={() => ouvrirEdition(item)}
                      onDelete={() =>
                        setASupprimer({ onglet: "cycles", id: item.id, libelle: item.name })
                      }
                      labels={t.admin.actions}
                    />
                  </tr>
                ))}

              {onglet === "classes" &&
                classesFiltrees.map((item) => (
                  <tr key={item.id} className="hover:bg-fond/60">
                    <td className="px-4 py-3 text-discret">{item.position}</td>
                    <td className="px-4 py-3 font-semibold text-marine">{item.name}</td>
                    <td className="px-4 py-3 text-discret">{item.nameEn ?? "—"}</td>
                    <td className="px-4 py-3">{item.lessonsCount}</td>
                    <ActionsLigne
                      onEdit={() => ouvrirEdition(item)}
                      onDelete={() =>
                        setASupprimer({
                          onglet: "classes",
                          id: item.id,
                          libelle: item.name,
                          nbLecons: item.lessonsCount,
                        })
                      }
                      labels={t.admin.actions}
                    />
                  </tr>
                ))}

              {onglet === "matieres" &&
                matieres.map((item) => (
                  <tr key={item.id} className="hover:bg-fond/60">
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs">
                        <span
                          className="inline-block h-4 w-4 rounded"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        {item.colorHex}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-marine">{item.name}</td>
                    <td className="px-4 py-3 text-discret">{item.nameEn ?? "—"}</td>
                    <td className="px-4 py-3">{item.lessonsCount}</td>
                    <ActionsLigne
                      onEdit={() => ouvrirEdition(item)}
                      onDelete={() =>
                        setASupprimer({
                          onglet: "matieres",
                          id: item.id,
                          libelle: item.name,
                          nbLecons: item.lessonsCount,
                        })
                      }
                      labels={t.admin.actions}
                    />
                  </tr>
                ))}

              {onglet === "chapitres" &&
                chapitresFiltres.map((item) => (
                  <tr key={item.id} className="hover:bg-fond/60">
                    <td className="px-4 py-3 font-semibold text-marine">
                      {item.position}. {item.title}
                    </td>
                    <td className="px-4 py-3">{item.lessonsCount}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {item.publishedCount > 0 && (
                          <span className="rounded-md bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                            {t.admin.taxonomie.publiees(item.publishedCount)}
                          </span>
                        )}
                        {item.draftCount > 0 && (
                          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                            {t.admin.taxonomie.nonPubliees(item.draftCount)}
                          </span>
                        )}
                        {item.lessonsCount === 0 && (
                          <span className="text-xs text-discret">—</span>
                        )}
                      </div>
                    </td>
                    <ActionsLigne
                      onEdit={() => ouvrirEdition(item)}
                      onDelete={() =>
                        setASupprimer({
                          onglet: "chapitres",
                          id: item.id,
                          libelle: item.title,
                          nbLecons: item.lessonsCount,
                        })
                      }
                      labels={t.admin.actions}
                    />
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modale Ajout / Modification */}
      {modaleFormOuverte && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-marine/60 p-4">
          <div className="carte w-full max-w-md p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-marine">
                {editionId ? t.admin.actions.modifier : t.admin.actions.ajouter} ·{" "}
                {t.admin.taxonomie.onglets[onglet]}
              </h2>
              <button
                type="button"
                onClick={() => setModaleFormOuverte(false)}
                aria-label={t.admin.actions.fermer}
                className="rounded-lg p-1 text-discret hover:bg-fond"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={soumettreFormulaire} className="space-y-4">
              {onglet === "pays" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-marine">
                    {t.admin.taxonomie.champs.code}
                  </label>
                  <input
                    required
                    maxLength={2}
                    value={formCode}
                    onChange={(e) => setFormCode(e.target.value)}
                    placeholder="CM"
                    className="h-10 w-full rounded-lg border border-ligne px-3 text-sm uppercase"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-marine">
                  {onglet === "chapitres"
                    ? t.admin.taxonomie.champs.titre
                    : t.admin.taxonomie.champs.nom}
                </label>
                <input
                  required
                  value={formNom}
                  onChange={(e) => setFormNom(e.target.value)}
                  className="h-10 w-full rounded-lg border border-ligne px-3 text-sm"
                />
              </div>

              {onglet !== "chapitres" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-marine">
                    {t.admin.taxonomie.champs.nomEn}
                  </label>
                  <input
                    value={formNomEn}
                    onChange={(e) => setFormNomEn(e.target.value)}
                    className="h-10 w-full rounded-lg border border-ligne px-3 text-sm"
                  />
                </div>
              )}

              {["cycles", "classes", "chapitres"].includes(onglet) && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-marine">
                    {t.admin.taxonomie.champs.position}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formPosition}
                    onChange={(e) => setFormPosition(e.target.value)}
                    className="h-10 w-full rounded-lg border border-ligne px-3 text-sm"
                  />
                </div>
              )}

              {onglet === "matieres" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-marine">
                    {t.admin.taxonomie.champs.couleur}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={formCouleur}
                      onChange={(e) => setFormCouleur(e.target.value)}
                      className="h-10 w-14 cursor-pointer rounded border border-ligne p-1"
                    />
                    <input
                      value={formCouleur}
                      onChange={(e) => setFormCouleur(e.target.value)}
                      pattern="^#[0-9A-Fa-f]{6}$"
                      className="h-10 flex-1 rounded-lg border border-ligne px-3 font-mono text-sm"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModaleFormOuverte(false)}
                  className="h-10 rounded-lg border border-ligne px-4 text-sm font-semibold text-marine"
                >
                  {t.admin.actions.annuler}
                </button>
                <button
                  type="submit"
                  disabled={envoi}
                  className="h-10 rounded-lg bg-bleu px-4 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {t.admin.actions.enregistrer}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modale Confirmation Suppression en cascade */}
      {aSupprimer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-marine/60 p-4">
          <div className="carte w-full max-w-md p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2 className="mt-3.5 text-lg font-bold text-marine">
              {t.admin.taxonomie.suppression.titre}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-texte">
              <strong>« {aSupprimer.libelle} »</strong> — {t.admin.taxonomie.suppression.avertissementCascade}
            </p>
            {typeof aSupprimer.nbLecons === "number" && aSupprimer.nbLecons > 0 && (
              <p className="mt-2 text-sm font-medium text-marine">
                {t.admin.taxonomie.suppression.impactLecons(aSupprimer.nbLecons)}
              </p>
            )}
            <div className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {t.admin.taxonomie.suppression.irreversible}
            </div>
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
                {t.admin.taxonomie.suppression.confirmer}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ActionsLigne({
  onEdit,
  onDelete,
  labels,
}: {
  onEdit: () => void;
  onDelete: () => void;
  labels: { modifier: string; supprimer: string };
}) {
  return (
    <td className="px-4 py-3 text-right">
      <div className="inline-flex items-center gap-1">
        <button
          type="button"
          onClick={onEdit}
          aria-label={labels.modifier}
          title={labels.modifier}
          className="rounded-lg p-2 text-discret hover:bg-bleu-pale hover:text-bleu"
        >
          <Pencil className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={labels.supprimer}
          title={labels.supprimer}
          className="rounded-lg p-2 text-discret hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </td>
  );
}

