"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deconnecter, modifierProfil, changerMotDePasse, profil as chargerProfil, type Profil } from "@/lib/auth";
import { ErreurApi } from "@/lib/api";
import { CLASSE_VERS_ID, CLASSES_DEMO, nomClasseParId } from "@/lib/classes";
import { oublierSession, sessionCourante } from "@/lib/session";
import { changerLangue } from "@/langues/actions";
import { useLangue, useTextes } from "@/langues/client";

/** Vue du profil — données chargées depuis GET /api/auth/me, modifiées via PATCH /api/auth/profile. */
export function ProfilVue() {
  const t = useTextes();
  const langueInterface = useLangue();
  const router = useRouter();

  const [profil, setProfil] = useState<Profil | null>(null);
  const [chargement, setChargement] = useState(true);
  /** Classes montrées : celles connues + la classe actuelle si elle n'est pas dans la liste demo. */
  const classes = profil?.classId !== null && profil?.classId !== undefined
    ? (CLASSES_DEMO.some((c) => c.id === profil.classId)
        ? CLASSES_DEMO
        : [...CLASSES_DEMO, { nom: `#${profil.classId}`, id: profil.classId }])
    : CLASSES_DEMO;
  const [erreur, setErreur] = useState<string | null>(null);
  const [langue, setLangue] = useState<"fr" | "en">("fr");
  const [classId, setClassId] = useState<number>(CLASSE_VERS_ID["3e"]);
  const [enregistreEnCours, setEnregistreEnCours] = useState(false);
  const [enregistreOk, setEnregistreOk] = useState(false);

  // Changement de mot de passe
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [changerEnCours, setChangerEnCours] = useState(false);
  const [changerOk, setChangerOk] = useState(false);
  const [changerErreur, setChangerErreur] = useState<string | null>(null);

  const [deconnexionEnCours, setDeconnexionEnCours] = useState(false);

  useEffect(() => {
    if (!sessionCourante()) {
      // Pas de session : on retourne à la connexion.
      router.replace("/connexion");
      return;
    }
    let annule = false;
    chargerProfil()
      .then((p) => {
        if (annule) return;
        setProfil(p);
        setLangue((p.langue as "fr" | "en") === "en" ? "en" : "fr");
        setClassId(p.classId ?? CLASSE_VERS_ID["3e"]);
        setChargement(false);
      })
      .catch((err) => {
        if (annule) return;
        if (err instanceof ErreurApi && err.statut === 401) {
          // Jeton expiré/révoqué : on efface et on retourne à la connexion.
          oublierSession();
          router.replace("/connexion");
          return;
        }
        setErreur(t.profil.erreurs);
        setChargement(false);
      });
    return () => {
      annule = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function enregistrer() {
    if (enregistreEnCours) return;
    setEnregistreEnCours(true);
    setErreur(null);
    setEnregistreOk(false);
    try {
      const p = await modifierProfil({ langue, classId });
      // Nouvelle langue enregistrée : le site change aussi de langue.
      if (langue !== profil?.langue) {
        const formulaire = new FormData();
        formulaire.set("langue", langue);
        await changerLangue(formulaire);
      }
      setProfil(p);
      setEnregistreOk(true);
      setTimeout(() => setEnregistreOk(false), 4000);
    } catch {
      setErreur(t.profil.erreurs);
    } finally {
      setEnregistreEnCours(false);
    }
  }

  async function changerMotDePasseHandler() {
    if (changerEnCours) return;
    setChangerErreur(null);
    setChangerOk(false);
    if (newPassword.length < 8) {
      setChangerErreur(t.profil.motDePasseMin);
      return;
    }
    setChangerEnCours(true);
    try {
      await changerMotDePasse({ currentPassword, newPassword });
      setChangerOk(true);
      setCurrentPassword("");
      setNewPassword("");
      setTimeout(() => setChangerOk(false), 4000);
    } catch (err) {
      if (err instanceof ErreurApi && err.statut === 401) {
        setChangerErreur(t.profil.motDePasseActuelIncorrect);
      } else {
        setChangerErreur(t.profil.erreurs);
      }
    } finally {
      setChangerEnCours(false);
    }
  }

  async function seDeconnecter() {
    if (deconnexionEnCours) return;
    setDeconnexionEnCours(true);
    await deconnecter();
    router.push("/connexion");
    router.refresh();
  }

  const modifie =
    profil !== null && (langue !== profil.langue || classId !== profil.classId);

  if (chargement) {
    return <p className="carte p-6 text-discret">{t.profil.charger}</p>;
  }

  if (!profil) {
    return (
      <section className="carte max-w-md p-6">
        <p className="font-semibold text-marine">{t.profil.introuvable}</p>
        <p className="mt-1 text-sm text-discret">{t.profil.aucunAcces}</p>
        <Link
          href="/connexion"
          className="mt-4 inline-flex h-11 items-center rounded-xl bg-bleu px-5 text-sm font-bold text-white"
        >
          {t.profil.aucunAcces}
        </Link>
      </section>
    );
  }

  const roleLibelle = profil.role === "admin" ? t.profil.role_admin : t.profil.role_eleve;

  return (
    <div className="grid gap-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-discret">{t.titres.profil}</p>
        <h1 className="mt-1 text-2xl font-extrabold">{profil.fullName}</h1>
      </header>

      <section className="carte p-4 md:p-5" aria-labelledby="titre-infos">
        <h2 id="titre-infos" className="mb-3 font-bold">{t.profil.infos}</h2>
        <dl className="grid gap-3 text-sm">
          <Ligne label={t.profil.nomComplet} valeur={profil.fullName} />
          <Ligne label={t.profil.email} valeur={profil.email} />
          <Ligne label={t.profil.role} valeur={roleLibelle} />
          <Ligne label={t.profil.classe} valeur={nomClasseParId(profil.classId) ?? "—"} />
          {profil.lastLoginAt && (
<Ligne label={t.profil.derniereConnexion} valeur={formatDate(profil.lastLoginAt, langueInterface)} />
          )}
          {profil.createdAt && (
<Ligne label={t.profil.creerLe} valeur={formatDate(profil.createdAt, langueInterface)} />
          )}
        </dl>
      </section>

      <section className="carte p-4 md:p-5" aria-labelledby="titre-langue-classe">
        <h2 id="titre-langue-classe" className="mb-3 font-bold">{t.profil.langue}</h2>
        <div className="grid gap-4">
          <fieldset>
            <legend className="sr-only">{t.profil.langue}</legend>
            <div role="radiogroup" aria-label={t.profil.langue} className="flex rounded-xl bg-fond p-1">
              {(["fr", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={langue === code}
                  lang={code}
                  onClick={() => setLangue(code)}
                  className={`h-10 flex-1 rounded-lg px-4 text-sm ${
                    langue === code ? "bg-bleu font-semibold text-white" : "font-medium text-discret hover:text-bleu"
                  }`}
                >
                  {code === "fr" ? "Français" : "English"}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="sr-only">{t.profil.classe}</legend>
            <div role="radiogroup" aria-label={t.profil.classe} className="flex gap-2">
              {classes.map(({ nom, id }) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={classId === id}
                  onClick={() => setClassId(id)}
                  className={`h-10 rounded-lg px-4 text-sm font-semibold ${
                    classId === id ? "bg-bleu text-white" : "border border-trait bg-white text-marine hover:border-bleu"
                  }`}
                >
                  {nom}
                </button>
              ))}
            </div>
          </fieldset>
          {erreur && (
            <p role="alert" className="rounded-lg bg-erreur-pale px-3 py-2 text-sm font-medium text-erreur">
              {erreur}
            </p>
          )}
          {enregistreOk && (
            <p role="status" className="rounded-lg bg-bleu-pale px-3 py-2 text-sm font-medium text-bleu">
              {t.profil.enregistre}
            </p>
          )}
          <button
            type="button"
            onClick={enregistrer}
            disabled={enregistreEnCours || !modifie}
            className="h-12 rounded-xl bg-bleu text-base font-bold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {enregistreEnCours ? t.profil.enregistrerEnCours : t.profil.enregistrer}
          </button>
        </div>
      </section>

      <section className="carte p-4 md:p-5" aria-labelledby="titre-mot-de-passe">
        <h2 id="titre-mot-de-passe" className="mb-3 font-bold">{t.profil.motDePasse}</h2>
        <div className="grid gap-3">
          <label className="grid gap-1.5 text-sm font-semibold" htmlFor="mot-de-passe-actuel">
            {t.profil.motDePasseActuel}
            <input
              id="mot-de-passe-actuel"
              type="password"
              autoComplete="current-password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="h-12 rounded-xl border border-trait bg-white px-4 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold" htmlFor="nouveau-mot-de-passe">
            {t.profil.motDePasseNouveau}
            <input
              id="nouveau-mot-de-passe"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="h-12 rounded-xl border border-trait bg-white px-4 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
            />
          </label>
          {changerErreur && (
            <p role="alert" className="rounded-lg bg-erreur-pale px-3 py-2 text-sm font-medium text-erreur">
              {changerErreur}
            </p>
          )}
          {changerOk && (
            <p role="status" className="rounded-lg bg-bleu-pale px-3 py-2 text-sm font-medium text-bleu">
              {t.profil.changementReussi}
            </p>
          )}
          <button
            type="button"
            onClick={changerMotDePasseHandler}
            disabled={changerEnCours || !currentPassword || newPassword.length < 8}
            className="h-12 rounded-xl border border-bleu bg-white text-base font-bold text-bleu transition hover:bg-bleu-pale disabled:opacity-60"
          >
            {changerEnCours ? t.profil.changerEnCours : t.profil.changer}
          </button>
        </div>
      </section>

      <section className="carte p-4 md:p-5" aria-labelledby="titre-deconnexion">
        <h2 id="titre-deconnexion" className="mb-3 font-bold">{t.profil.deconnexion}</h2>
        <button
          type="button"
          onClick={seDeconnecter}
          disabled={deconnexionEnCours}
          className="h-12 w-full rounded-xl border border-erreur bg-white text-base font-bold text-erreur transition hover:bg-erreur-pale disabled:opacity-60"
        >
          {deconnexionEnCours ? t.profil.deconnectionEnCours : t.profil.deconnexion}
        </button>
      </section>
    </div>
  );
}

function Ligne({ label, valeur }: { label: string; valeur: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-discret">{label}</dt>
      <dd className="font-semibold text-marine">{valeur}</dd>
    </div>
  );
}

function formatDate(valeur: string, langue: "fr" | "en"): string {
  const d = new Date(valeur);
  if (Number.isNaN(d.getTime())) return valeur;
  return d.toLocaleDateString(langue === "en" ? "en-GB" : "fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
