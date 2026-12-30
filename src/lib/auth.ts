/**
 * Appels API M4 (authentification et profil).
 *
 * Toutes les pages passent par ce module pour éviter d'écrire deux fois
 * la même URL ou le même jeton dans les composants.
 */

import { appelApi } from "@/lib/api";
import { definirSession, jetonCourant, oublierSession, sessionCourante, type Utilisateur } from "./session";

/** Réponse renvoyée par l'inscription et la connexion (jeton + utilisateur). */
type ConnexionApi = {
  token: string;
  type: string;
  user: Utilisateur;
};

/** Vue complète du profil renvoyée par GET /auth/me et PATCH /auth/profile. */
export type Profil = Utilisateur & {
  createdAt: string | null;
  lastLoginAt: string | null;
};

export type InscriptionEnvoi = {
  fullName: string;
  email: string;
  password: string;
  langue: "fr" | "en";
  classId: number;
};

function jeton(): string {
  const j = jetonCourant();
  if (!j) throw new Error("Aucune session en cours.");
  return j;
}

/** POST /api/auth/register — inscription d'un élève. Retourne l'utilisateur. */
export async function inscrire(inscription: InscriptionEnvoi): Promise<Utilisateur> {
  const reponse = await appelApi<ConnexionApi>("/api/auth/register", {
    methode: "POST",
    corps: inscription,
  });
  definirSession(reponse.token, reponse.user);
  return reponse.user;
}

/** POST /api/auth/login — connexion. Retourne l'utilisateur. */
export async function connecter(email: string, password: string): Promise<Utilisateur> {
  const reponse = await appelApi<ConnexionApi>("/api/auth/login", {
    methode: "POST",
    corps: { email, password },
  });
  definirSession(reponse.token, reponse.user);
  return reponse.user;
}

/** POST /api/auth/logout — déconnexion (révoque le jeton courant). */
export async function deconnecter(): Promise<void> {
  const j = jetonCourant();
  if (j) {
    try {
      await appelApi("/api/auth/logout", { methode: "POST", jeton: j });
    } catch {
      // La déconnexion doit quand même fonctionner même si l'API est injoignable.
    }
  }
  oublierSession();
}

/** GET /api/auth/me — profil courant. */
export async function profil(): Promise<Profil> {
  return appelApi<Profil>("/api/auth/me", { jeton: jeton() });
}

/** PATCH /api/auth/profile — met langue et/ou classe. Retourne le profil mis à jour. */
export async function modifierProfil({
  langue,
  classId,
}: {
  langue?: "fr" | "en";
  classId?: number;
}): Promise<Profil> {
  const profil = await appelApi<Profil>("/api/auth/profile", {
    methode: "PATCH",
    corps: langue !== undefined ? { langue, classId } : { classId },
    jeton: jeton(),
  });
  const session = sessionCourante();
  if (session) {
    definirSession(session.jeton, {
      ...session.utilisateur,
      langue: profil.langue,
      classId: profil.classId,
    });
  }
  return profil;
}

/** POST /api/auth/profile/password — changer le mot de passe. */
export async function changerMotDePasse({
  currentPassword,
  newPassword,
}: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  await appelApi("/api/auth/profile/password", {
    methode: "POST",
    corps: { currentPassword, newPassword },
    jeton: jeton(),
  });
}
