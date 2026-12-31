/** Appels API de l'admin pour gérer les élèves (service d'authentification). */

import { appelApi, ErreurApi } from "@/lib/api";
import { jetonCourant } from "./session";

/** Un élève tel que l'API le renvoie. */
export type EleveApi = {
  id: number;
  fullName: string;
  email: string;
  classId: number | null;
  langue: string;
  active: boolean;
  createdAt: string | null;
  lastLoginAt: string | null;
};

/** Une page de la liste. La première page est la page 0. */
export type PageEleves = {
  items: EleveApi[];
  total: number;
  page: number;
  totalPages: number;
};

export type FiltresEleves = {
  search: string;
  /** null : toutes les classes. */
  classId: number | null;
  /** null : tous les statuts. */
  active: boolean | null;
  page: number;
};

const PAR_PAGE = 5;

function jeton(): string {
  const j = jetonCourant();
  if (!j) throw new ErreurApi(401, "Aucune session en cours.");
  return j;
}

/** GET /api/auth/admin/users — les élèves qui correspondent aux filtres. */
export async function listerEleves(
  { search, classId, active, page }: FiltresEleves,
  signal?: AbortSignal,
): Promise<PageEleves> {
  // URLSearchParams écrit l'adresse correctement, même avec des espaces ou des accents.
  const parametres = new URLSearchParams({ page: String(page), size: String(PAR_PAGE) });
  if (search) parametres.set("search", search);
  if (classId !== null) parametres.set("classId", String(classId));
  if (active !== null) parametres.set("active", String(active));
  return appelApi<PageEleves>(`/api/auth/admin/users?${parametres}`, { jeton: jeton(), signal });
}

/** PATCH /api/auth/admin/users/{id}/status — désactive ou réactive un élève. */
export async function changerStatutEleve(id: number, active: boolean): Promise<EleveApi> {
  return appelApi<EleveApi>(`/api/auth/admin/users/${id}/status`, {
    methode: "PATCH",
    corps: { active },
    jeton: jeton(),
  });
}
