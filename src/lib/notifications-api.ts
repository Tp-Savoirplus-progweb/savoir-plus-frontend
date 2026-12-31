/** Appels API des notifications « nouvelle leçon » de l'élève. */

import { appelApi, ErreurApi } from "@/lib/api";
import { jetonCourant } from "./session";

/** Une notification telle que le service des abonnements la renvoie. */
export type NotificationApi = {
  id: number;
  lessonId: number;
  type: string;
  createdAt: string;
  read: boolean;
  readAt: string | null;
};

export type PageNotifications = {
  content: NotificationApi[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

/** Ce qu'on utilise d'une leçon du catalogue. */
export type LeconApi = {
  id: number;
  title: string;
  className: string;
  subjectName: string;
  subjectColorHex: string;
};

const PAR_PAGE = 20;

function jeton(): string {
  const j = jetonCourant();
  if (!j) throw new ErreurApi(401, "Aucune session en cours.");
  return j;
}

/** GET /api/billing/notifications — la première page est la page 0. */
export async function listerNotifications(
  page: number,
  signal?: AbortSignal,
): Promise<PageNotifications> {
  return appelApi<PageNotifications>(`/api/billing/notifications?page=${page}&size=${PAR_PAGE}`, {
    jeton: jeton(),
    signal,
  });
}

/** GET /api/billing/notifications/unread-count */
export async function compterNonLues(signal?: AbortSignal): Promise<{ count: number }> {
  return appelApi<{ count: number }>("/api/billing/notifications/unread-count", {
    jeton: jeton(),
    signal,
  });
}

/** PATCH /api/billing/notifications/{id}/read */
export async function envoyerLue(id: number): Promise<void> {
  await appelApi(`/api/billing/notifications/${id}/read`, { methode: "PATCH", jeton: jeton() });
}

/** PATCH /api/billing/notifications/read-all — réponse 204, sans contenu. */
export async function envoyerToutLu(): Promise<void> {
  await appelApi("/api/billing/notifications/read-all", { methode: "PATCH", jeton: jeton() });
}

/** GET /api/catalogue/lecons/{id} */
export async function chargerLecon(lessonId: number): Promise<LeconApi> {
  return appelApi<LeconApi>(`/api/catalogue/lecons/${lessonId}`, { jeton: jeton() });
}
