"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { connecter } from "@/lib/auth";
import { ErreurApi } from "@/lib/api";
import { useTextes } from "@/langues/client";

/** Formulaire de connexion — poste vers POST /api/auth/login. */
export function ConnexionForm() {
  const t = useTextes();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    if (enCours) return;
    setErreur(null);
    setEnCours(true);
    try {
      const utilisateur = await connecter(email.trim(), password);
      // L'admin va au tableau de bord, l'élève à son accueil.
      router.push(utilisateur.role === "admin" ? "/admin" : "/accueil");
      router.refresh();
    } catch (err) {
      if (err instanceof ErreurApi && err.statut === 401) {
        setErreur(t.connexion.erreur);
      } else if (err instanceof ErreurApi && err.statut === 403) {
        setErreur(t.connexion.compteDesactive);
      } else {
        setErreur(t.connexion.erreurs);
      }
      setEnCours(false);
    }
  }

  return (
    <form className="grid gap-4" onSubmit={envoyer} noValidate>
      <h1 className="text-2xl font-extrabold">{t.titres.connexion}</h1>
      <p className="-mt-2 text-sm text-discret">{t.connexion.sousTitre}</p>

      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="champ-email">
        {t.connexion.labelEmail}
        <input
          id="champ-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.connexion.emailPlaceholder}
          className="h-12 rounded-xl border border-trait bg-white px-4 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
        />
      </label>

      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="champ-mot-de-passe">
        {t.connexion.labelMotDePasse}
        <input
          id="champ-mot-de-passe"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t.connexion.motDePassePlaceholder}
          className="h-12 rounded-xl border border-trait bg-white px-4 text-base font-medium outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
        />
      </label>

      {erreur && (
        <p role="alert" className="rounded-lg bg-erreur-pale px-3 py-2 text-sm font-medium text-erreur">
          {erreur}
        </p>
      )}

      <button
        type="submit"
        disabled={enCours || !email || !password}
        className="h-12 rounded-xl bg-bleu text-base font-bold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {enCours ? t.connexion.enCours : t.connexion.soumettre}
      </button>

      <p className="text-center text-sm text-discret">
        {t.connexion.nouveau}{" "}
        <Link href="/inscription" className="font-semibold text-bleu hover:underline">
          {t.connexion.creerCompte}
        </Link>
      </p>
    </form>
  );
}
