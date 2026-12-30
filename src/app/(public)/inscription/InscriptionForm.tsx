"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { inscrire } from "@/lib/auth";
import { ErreurApi } from "@/lib/api";
import { nomDuPays } from "@/lib/format";
import { useLangue, useTextes } from "@/langues/client";
import { taxonomie } from "@/lib/donnees-fictives";
import type { CleCycle } from "@/lib/types";
import { CLASSE_VERS_ID } from "@/lib/classes";

/**
 * Inscription d'un élève.
 * Structure pays → système → cycle → classe (données de démo, voir ExplorateurCatalogue).
 * Le backend ne stocke le pays/le système qu'au travers de la classe (classId).
 */
export function InscriptionForm() {
  const t = useTextes();
  const langueInterface = useLangue();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [langue, setLangue] = useState<"fr" | "en">("fr");
  const [nomSysteme, setNomSysteme] = useState("Francophone");
  const [cleCycle, setCleCycle] = useState<CleCycle>("premier");
  const [classe, setClasse] = useState("3e");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const pays = taxonomie[0];
  const systeme = pays.systemes.find((s) => s.nom === nomSysteme) ?? pays.systemes[0];
  const cycle = systeme.cycles.find((c) => c.cle === cleCycle) ?? systeme.cycles[0];
  const classes = cycle.classes;
  const classId = CLASSE_VERS_ID[classe] ?? null;

  function choisirSysteme(nom: string) {
    if (nom === nomSysteme) return;
    const nouveau = pays.systemes.find((s) => s.nom === nom)!;
    setNomSysteme(nom);
    setCleCycle(nouveau.cycles[0].cle);
    // Classe par défaut : ne garde la classe si elle existe dans le cycle choisi
    const nouveauCycle = nouveau.cycles.find((c) => c.cle === nouveau.cycles[0].cle)!;
    const persistante = nouveauCycle.classes.find((c) => CLASSE_VERS_ID[c]);
    setClasse(persistante ?? nouveauCycle.classes[0]);
  }

  function choisirCycle(cle: CleCycle) {
    if (cle === cleCycle) return;
    setCleCycle(cle);
    const nouveau = systeme.cycles.find((c) => c.cle === cle)!;
    const persistante = nouveau.classes.find((c) => CLASSE_VERS_ID[c]);
    setClasse(persistante ?? nouveau.classes[0]);
  }

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (enCours) return;
    setErreur(null);
    if (password.length < 8) {
      setErreur(t.inscription.motDePasseInvalide);
      return;
    }
    if (!classId) return;
    setEnCours(true);
    try {
      await inscrire({ fullName: fullName.trim(), email: email.trim(), password, langue, classId: classId! });
      router.push("/accueil");
    } catch (err) {
      if (err instanceof ErreurApi) {
        setErreur(err.statut === 400 || err.statut === 409 || err.statut === 422 ? t.inscription.erreur : t.inscription.erreurs);
      } else {
        setErreur(t.inscription.erreurs);
      }
      setEnCours(false);
    }
  }

  const motDePasseValide = password.length >= 8;

  return (
    <form className="grid gap-4" onSubmit={envoyer} noValidate>
      <h1 className="text-2xl font-extrabold">{t.titres.inscription}</h1>
      <p className="-mt-2 text-sm text-discret">{t.inscription.sousTitre}</p>

      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="champ-nom-complet">
        {t.inscription.labelNomComplet}
        <input
          id="champ-nom-complet"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder={t.inscription.nomCompletPlaceholder}
          className="h-12 rounded-xl border border-trait bg-white px-4 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
        />
      </label>

      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="champ-email">
        {t.inscription.labelEmail}
        <input
          id="champ-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.inscription.emailPlaceholder}
          className="h-12 rounded-xl border border-trait bg-white px-4 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
        />
      </label>

      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="champ-mot-de-passe">
        {t.inscription.labelMotDePasse}
        <input
          id="champ-mot-de-passe"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t.inscription.motDePassePlaceholder}
          aria-invalid={!motDePasseValide && password.length > 0}
          className="h-12 rounded-xl border border-trait bg-white px-4 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
        />
        {!motDePasseValide && password.length > 0 && (
          <span className="text-xs font-medium text-erreur">{t.inscription.motDePasseLePreciser}</span>
        )}
      </label>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">{t.inscription.labelLangue}</legend>
        <div role="radiogroup" aria-label={t.inscription.labelLangue} className="flex rounded-xl bg-fond p-1">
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

      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">{t.inscription.pays}</legend>
        <p className="flex h-12 items-center rounded-xl border border-ligne bg-fond px-4 text-sm text-discret">
          {nomDuPays(pays.pays, langueInterface)} · CM
        </p>
      </fieldset>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">{t.inscription.systeme}</legend>
        <div className="flex gap-2" role="radiogroup" aria-label={t.inscription.systeme}>
          {pays.systemes.map(({ nom }) => (
            <button
              key={nom}
              type="button"
              role="radio"
              aria-checked={nom === nomSysteme}
              onClick={() => choisirSysteme(nom)}
              className={`h-10 flex-1 rounded-lg px-3 text-sm font-semibold ${
                nom === nomSysteme ? "bg-bleu font-semibold text-white" : "border border-trait bg-white text-marine hover:border-bleu"
              }`}
            >
              {nom}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-2">
        <legend className="text-sm font-semibold">{t.inscription.classe}</legend>
        <div className="flex gap-2">
          {systeme.cycles.map(({ cle }) => (
            <button
              key={cle}
              type="button"
              aria-pressed={cle === cleCycle}
              onClick={() => choisirCycle(cle)}
              className={`h-10 flex-1 rounded-lg text-xs font-semibold ${
                cle === cleCycle ? "bg-marine text-white" : "border border-trait bg-white text-marine hover:border-bleu"
              }`}
            >
              {t.inscription.cycles[cle]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t.inscription.classe}>
          {classes.map((nom) => {
            const disponible = CLASSE_VERS_ID[nom] !== undefined;
            const choisie = nom === classe;
            return (
              <button
                key={nom}
                type="button"
                role="radio"
                aria-checked={choisie}
                disabled={!disponible}
                onClick={() => disponible && setClasse(nom)}
                title={disponible ? `${t.inscription.cycles[cycle.cle]} · ${nom}` : t.inscription.classeIndisponible}
                className={`h-10 rounded-lg px-4 text-sm font-semibold transition ${
                  choisie
                    ? "bg-bleu text-white"
                    : disponible
                      ? "border border-trait bg-white text-marine hover:border-bleu"
                      : "cursor-not-allowed border border-ligne bg-fond text-discret"
                }`}
              >
                {nom}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-discret">{t.inscription.noteClasse}</p>
      </fieldset>

      {erreur && (
        <p role="alert" className="rounded-lg bg-erreur-pale px-3 py-2 text-sm font-medium text-erreur">
          {erreur}
        </p>
      )}

      <button
        type="submit"
        disabled={enCours || !motDePasseValide || !classId}
        className="h-12 rounded-xl bg-bleu text-base font-bold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {enCours ? t.inscription.enCours : t.inscription.sousmettre}
      </button>

      <p className="text-center text-sm text-discret">
        {t.inscription.dejaInscrit}{" "}
        <Link href="/connexion" className="font-semibold text-bleu hover:underline">
          {t.inscription.seConnecter}
        </Link>
      </p>
    </form>
  );
}
