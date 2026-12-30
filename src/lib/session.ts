/**
 * Session de l'élève ou de l'administrateur.
 *
 * Le jeton JWT est conservé dans le `localStorage` du navigateur (clé « savoirplus.session »).
 * Aucune donnée n'est transmise au serveur hors du jeton lui-même — les appels API passent
 * par `appelApi` en ajoutant « Authorization: Bearer <jeton> ».
 */

/** Utilisateur tel que renvoyé par l'API (inscription, connexion, profil). */
export type Utilisateur = {
  id: number;
  fullName: string;
  email: string;
  role: string;
  langue: string;
  classId: number | null;
};

type Session = {
  jeton: string;
  utilisateur: Utilisateur;
};

const CLE = "savoirplus.session";

/** Lit la session en cours. Retourne `null` si elle est absente ou illisible. */
export function sessionCourante(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const brut = window.localStorage.getItem(CLE);
    if (!brut) return null;
    const session = JSON.parse(brut) as Session;
    if (typeof session?.jeton !== "string" || !session.jeton) return null;
    if (typeof session?.utilisateur?.id !== "number") return null;
    return session;
  } catch {
    return null;
  }
}

/** Enregistre la session après une connexion ou une inscription réussie. */
export function definirSession(jeton: string, utilisateur: Utilisateur): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CLE, JSON.stringify({ jeton, utilisateur } satisfies Session));
}

/** Efface la session (déconnexion). */
export function oublierSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(CLE);
}

/** Jeton courant à placer dans l'en-tête « Authorization: Bearer … ». */
export function jetonCourant(): string | null {
  return sessionCourante()?.jeton ?? null;
}
