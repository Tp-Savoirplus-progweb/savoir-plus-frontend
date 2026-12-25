"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Image as ImageIcon, Lock, Upload } from "lucide-react";
import { useTextes } from "@/langues/client";
import {
  catalogueApi,
  type ChapitreDto,
  type ClasseDto,
  type CycleDto,
  type LeconAdminDto,
  type MatiereDto,
  type PaysDto,
  type StatutLecon,
  type SystemeDto,
} from "@/lib/catalogue-api";
import { ErreurApi } from "@/lib/api";

type Props = {
  leconInitiale?: LeconAdminDto;
};

export function FormulaireLecon({ leconInitiale }: Props) {
  const t = useTextes();
  const router = useRouter();
  const estEdition = Boolean(leconInitiale);

  const [titre, setTitre] = useState(leconInitiale?.title ?? "");
  const [description, setDescription] = useState(leconInitiale?.description ?? "");
  const [dureeSecondes, setDureeSecondes] = useState(
    String(leconInitiale?.durationSeconds ?? 300),
  );
  const [isPremium, setIsPremium] = useState(leconInitiale?.isPremium ?? false);
  const [videoPath, setVideoPath] = useState<string | null>(leconInitiale?.videoPath ?? null);
  const [thumbnailPath, setThumbnailPath] = useState<string | null>(
    leconInitiale?.thumbnailPath ?? null,
  );
  const [nomFichierVideo, setNomFichierVideo] = useState<string>(
    leconInitiale?.videoPath ?? "",
  );

  // Taxonomie en cascade
  const [pays, setPays] = useState<PaysDto[]>([]);
  const [systemes, setSystemes] = useState<SystemeDto[]>([]);
  const [cycles, setCycles] = useState<CycleDto[]>([]);
  const [classes, setClasses] = useState<ClasseDto[]>([]);
  const [matieres, setMatieres] = useState<MatiereDto[]>([]);
  const [chapitres, setChapitres] = useState<ChapitreDto[]>([]);

  const [paysId, setPaysId] = useState<number | "">("");
  const [systemeId, setSystemeId] = useState<number | "">("");
  const [cycleId, setCycleId] = useState<number | "">("");
  const [classeId, setClasseId] = useState<number | "">(leconInitiale?.classId ?? "");
  const [matiereId, setMatiereId] = useState<number | "">(leconInitiale?.subjectId ?? "");
  const [chapitreId, setChapitreId] = useState<number | "">(leconInitiale?.chapterId ?? "");

  const [uploadEnCours, setUploadEnCours] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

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

        if (leconInitiale) {
          const clInit = cl.find((c) => c.id === leconInitiale.classId);
          const cyInit = clInit ? cy.find((c) => c.id === clInit.cycleId) : undefined;
          const sysInit = cyInit ? s.find((sy) => sy.id === cyInit.educationalSystemId) : undefined;
          if (sysInit) setPaysId(sysInit.countryId);
          if (cyInit) setSystemeId(cyInit.educationalSystemId);
          if (clInit) setCycleId(clInit.cycleId);
        } else {
          if (p[0]) setPaysId(p[0].id);
          if (m[0]) setMatiereId(m[0].id);
        }
      } catch (e) {
        if (actif) setErreur(e instanceof ErreurApi ? e.message : "Erreur de chargement");
      }
    })();
    return () => {
      actif = false;
    };
  }, [leconInitiale]);

  const systemesFiltres = useMemo(
    () => (paysId ? systemes.filter((s) => s.countryId === paysId) : systemes),
    [systemes, paysId],
  );
  useEffect(() => {
    if (systemesFiltres.length && !systemesFiltres.some((s) => s.id === systemeId)) {
      setSystemeId(systemesFiltres[0].id);
    }
  }, [systemesFiltres, systemeId]);

  const cyclesFiltres = useMemo(
    () => (systemeId ? cycles.filter((c) => c.educationalSystemId === systemeId) : cycles),
    [cycles, systemeId],
  );
  useEffect(() => {
    if (cyclesFiltres.length && !cyclesFiltres.some((c) => c.id === cycleId)) {
      setCycleId(cyclesFiltres[0].id);
    }
  }, [cyclesFiltres, cycleId]);

  const classesFiltrees = useMemo(
    () => (cycleId ? classes.filter((c) => c.cycleId === cycleId) : classes),
    [classes, cycleId],
  );
  useEffect(() => {
    if (classesFiltrees.length && !classesFiltrees.some((c) => c.id === classeId)) {
      setClasseId(classesFiltrees[0].id);
    }
  }, [classesFiltrees, classeId]);

  const chapitresFiltres = useMemo(
    () =>
      chapitres.filter(
        (ch) =>
          (!classeId || ch.classId === classeId) && (!matiereId || ch.subjectId === matiereId),
      ),
    [chapitres, classeId, matiereId],
  );
  useEffect(() => {
    if (chapitresFiltres.length && !chapitresFiltres.some((ch) => ch.id === chapitreId)) {
      setChapitreId(chapitresFiltres[0].id);
    } else if (chapitresFiltres.length === 0) {
      setChapitreId("");
    }
  }, [chapitresFiltres, chapitreId]);

  const televerserVideo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fichier = e.target.files?.[0];
    if (!fichier) return;
    setUploadEnCours(true);
    setErreur(null);
    try {
      const path = await catalogueApi.envoyerFichier(fichier, "video");
      setVideoPath(path);
      setNomFichierVideo(fichier.name);
    } catch (err) {
      setErreur(err instanceof ErreurApi ? err.message : "Échec de l’envoi de la vidéo");
    } finally {
      setUploadEnCours(false);
    }
  };

  const televerserMiniature = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fichier = e.target.files?.[0];
    if (!fichier) return;
    setUploadEnCours(true);
    setErreur(null);
    try {
      const path = await catalogueApi.envoyerFichier(fichier, "thumbnail");
      setThumbnailPath(path);
    } catch (err) {
      setErreur(err instanceof ErreurApi ? err.message : "Échec de l’envoi de la miniature");
    } finally {
      setUploadEnCours(false);
    }
  };

  const enregistrer = async (statut: StatutLecon) => {
    setErreur(null);
    if (!chapitreId) {
      setErreur(t.admin.formulaireLecon.erreurChapitreRequis);
      return;
    }
    if (statut === "publiee" && (!videoPath || !videoPath.trim())) {
      setErreur(t.admin.formulaireLecon.erreurVideoRequise);
      return;
    }
    setEnvoi(true);
    try {
      const payload = {
        chapterId: Number(chapitreId),
        title: titre.trim(),
        description: description.trim(),
        durationSeconds: Math.max(0, Number.parseInt(dureeSecondes, 10) || 0),
        videoPath,
        thumbnailPath,
        isPremium,
        status: statut,
        position: leconInitiale?.position ?? 0,
      };
      if (leconInitiale) {
        await catalogueApi.modifierLecon(leconInitiale.id, payload);
      } else {
        await catalogueApi.creerLecon(payload);
      }
      router.push("/admin/lecons");
      router.refresh();
    } catch (err) {
      setErreur(err instanceof ErreurApi ? err.message : "Erreur lors de l'enregistrement");
    } finally {
      setEnvoi(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-marine">
          {estEdition ? t.admin.formulaireLecon.titreEdition : t.admin.formulaireLecon.titreAjout}
        </h1>
        <p className="mt-1 text-xs text-discret">
          <Link href="/admin/lecons" className="hover:text-bleu">
            {t.admin.formulaireLecon.filAriane}
          </Link>{" "}
          › {estEdition ? t.admin.formulaireLecon.titreEdition : t.admin.formulaireLecon.titreAjout}
        </p>
      </div>

      {erreur && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {erreur}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          enregistrer("publiee");
        }}
        className="grid gap-5 lg:grid-cols-12"
      >
        {/* Colonne gauche */}
        <div className="carte space-y-5 p-5 lg:col-span-7">
          <h2 className="text-base font-bold text-marine">
            {t.admin.formulaireLecon.informations}
          </h2>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-marine">
              {t.admin.formulaireLecon.titreChamp}
            </label>
            <input
              required
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="h-10 w-full rounded-lg border border-ligne px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-marine">
              {t.admin.formulaireLecon.descriptionChamp}
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-ligne p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-marine">
              {t.admin.formulaireLecon.dureeChamp}
            </label>
            <input
              type="number"
              min={0}
              value={dureeSecondes}
              onChange={(e) => setDureeSecondes(e.target.value)}
              className="h-10 w-40 rounded-lg border border-ligne px-3 text-sm"
            />
          </div>

          <div className="border-t border-ligne pt-4">
            <h2 className="mb-3 text-base font-bold text-marine">
              {t.admin.formulaireLecon.classement}
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-3">
              <select
                aria-label={t.admin.taxonomie.champs.pays}
                value={paysId}
                onChange={(e) => setPaysId(Number(e.target.value))}
                className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm"
              >
                {pays.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                aria-label={t.admin.taxonomie.champs.systeme}
                value={systemeId}
                onChange={(e) => setSystemeId(Number(e.target.value))}
                className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm"
              >
                {systemesFiltres.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <select
                aria-label={t.admin.taxonomie.champs.cycle}
                value={cycleId}
                onChange={(e) => setCycleId(Number(e.target.value))}
                className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm"
              >
                {cyclesFiltres.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                aria-label={t.admin.taxonomie.champs.classe}
                value={classeId}
                onChange={(e) => setClasseId(Number(e.target.value))}
                className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm"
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
                onChange={(e) => setMatiereId(Number(e.target.value))}
                className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm"
              >
                {matieres.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>

              <select
                required
                aria-label={t.admin.formulaireLecon.chapitreChamp}
                value={chapitreId}
                onChange={(e) => setChapitreId(e.target.value ? Number(e.target.value) : "")}
                className="h-10 rounded-lg border border-ligne bg-white px-3 text-sm"
              >
                {chapitresFiltres.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.position}. {ch.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t border-ligne pt-4">
            <h2 className="mb-3 text-base font-bold text-marine">
              {t.admin.formulaireLecon.acces}
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setIsPremium(false)}
                className={`flex h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold ${
                  !isPremium
                    ? "border-2 border-bleu bg-bleu-pale text-bleu"
                    : "border-ligne bg-white text-texte"
                }`}
              >
                <span>{!isPremium ? "◉" : "○"}</span>
                <span>{t.admin.formulaireLecon.gratuite}</span>
              </button>
              <button
                type="button"
                onClick={() => setIsPremium(true)}
                className={`flex h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold ${
                  isPremium
                    ? "border-2 border-bleu bg-bleu-pale text-bleu"
                    : "border-ligne bg-white text-texte"
                }`}
              >
                <span>{isPremium ? "◉" : "○"}</span>
                <Lock className="h-3.5 w-3.5" />
                <span>{t.admin.formulaireLecon.abonnes}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Colonne droite : Vidéo & Miniature */}
        <div className="space-y-5 lg:col-span-5">
          <div className="carte p-5">
            <h2 className="mb-3 text-base font-bold text-marine">
              {t.admin.formulaireLecon.video}
            </h2>
            <label className="flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-bleu/40 bg-papier p-4 text-center hover:border-bleu">
              <Upload className="h-6 w-6 text-bleu" />
              <span className="text-sm font-semibold text-marine">
                {t.admin.formulaireLecon.glisserVideo}
              </span>
              <span className="text-xs text-discret">{t.admin.formulaireLecon.limiteVideo}</span>
              <input
                type="file"
                accept="video/mp4,video/*"
                onChange={televerserVideo}
                className="sr-only"
              />
            </label>
            {videoPath && (
              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-succes">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {nomFichierVideo || videoPath} · {t.admin.formulaireLecon.videoPrete}
                </span>
              </div>
            )}
          </div>

          <div className="carte p-5">
            <h2 className="mb-3 text-base font-bold text-marine">
              {t.admin.formulaireLecon.miniature}
            </h2>
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-lg bg-bleu-pale text-bleu">
                <ImageIcon className="h-6 w-6" />
              </div>
              <div>
                <label className="inline-flex h-9 cursor-pointer items-center rounded-lg border border-ligne bg-white px-3 text-xs font-semibold text-marine hover:bg-fond">
                  {t.admin.formulaireLecon.choisirImage}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={televerserMiniature}
                    className="sr-only"
                  />
                </label>
                <p className="mt-1.5 text-xs text-discret">
                  {thumbnailPath ? thumbnailPath : t.admin.formulaireLecon.formatImage}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex flex-wrap justify-end gap-2.5 lg:col-span-12">
          <Link
            href="/admin/lecons"
            className="inline-flex h-10 items-center rounded-lg border border-ligne bg-white px-4 text-sm font-semibold text-marine"
          >
            {t.admin.actions.annuler}
          </Link>
          <button
            type="button"
            disabled={envoi || uploadEnCours}
            onClick={() => enregistrer("brouillon")}
            className="h-10 rounded-lg border border-bleu bg-white px-4 text-sm font-semibold text-bleu disabled:opacity-50"
          >
            {t.admin.formulaireLecon.enregistrerBrouillon}
          </button>
          <button
            type="submit"
            disabled={envoi || uploadEnCours}
            className="h-10 rounded-lg bg-bleu px-5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {estEdition
              ? t.admin.formulaireLecon.enregistrerModifications
              : t.admin.formulaireLecon.publierLecon}
          </button>
        </div>
      </form>
    </div>
  );
}

