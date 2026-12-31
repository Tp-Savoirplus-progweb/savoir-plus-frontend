/** Appels API des chiffres du tableau de bord : chaque service donne les siens. */

import { appelApi, ErreurApi } from "@/lib/api";
import { jetonCourant } from "./session";
import type { EleveApi } from "./utilisateurs-api";

/** Service d'authentification : les élèves. */
export type StatistiquesEleves = {
  totalStudents: number;
  newStudentsThisWeek: number;
  latestStudents: EleveApi[];
};

export type LeconPopulaire = {
  id: number;
  title: string;
  className: string;
  subjectName: string;
  subjectColorHex: string;
  viewCount: number;
};

/** Service du catalogue : les leçons. */
export type StatistiquesLecons = {
  publishedLessons: number;
  draftLessons: number;
  totalViews: number;
  popularLessons: LeconPopulaire[];
};

/** Service des abonnements : on n'utilise qu'un seul de ses chiffres. */
export type StatistiquesAbonnements = {
  activeSubscriptions: number;
};

function jeton(): string {
  const j = jetonCourant();
  if (!j) throw new ErreurApi(401, "Aucune session en cours.");
  return j;
}

/** GET /api/auth/admin/statistics */
export async function statistiquesEleves(signal?: AbortSignal): Promise<StatistiquesEleves> {
  return appelApi<StatistiquesEleves>("/api/auth/admin/statistics", { jeton: jeton(), signal });
}

/** GET /api/catalogue/admin/statistiques */
export async function statistiquesLecons(signal?: AbortSignal): Promise<StatistiquesLecons> {
  return appelApi<StatistiquesLecons>("/api/catalogue/admin/statistiques", {
    jeton: jeton(),
    signal,
  });
}

/** GET /api/billing/admin/statistics */
export async function statistiquesAbonnements(
  signal?: AbortSignal,
): Promise<StatistiquesAbonnements> {
  return appelApi<StatistiquesAbonnements>("/api/billing/admin/statistics", {
    jeton: jeton(),
    signal,
  });
}
