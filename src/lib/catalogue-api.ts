import { adresseApi, appelApi, ErreurApi } from "@/lib/api";
import { jetonCourant } from "@/lib/session";

function enteteJeton(): string | undefined {
  return jetonCourant() ?? undefined;
}

export type PaysDto = {
  id: number;
  code: string;
  name: string;
  nameEn: string | null;
  systemsCount: number;
};

export type SystemeDto = {
  id: number;
  countryId: number;
  countryName: string;
  name: string;
  nameEn: string | null;
  cyclesCount: number;
};

export type CycleDto = {
  id: number;
  educationalSystemId: number;
  educationalSystemName: string;
  name: string;
  nameEn: string | null;
  position: number;
  classesCount: number;
};

export type ClasseDto = {
  id: number;
  cycleId: number;
  cycleName: string;
  name: string;
  nameEn: string | null;
  position: number;
  lessonsCount: number;
};

export type MatiereDto = {
  id: number;
  name: string;
  nameEn: string | null;
  colorHex: string;
  lessonsCount: number;
};

export type ChapitreDto = {
  id: number;
  classId: number;
  className: string;
  subjectId: number;
  subjectName: string;
  title: string;
  position: number;
  lessonsCount: number;
  publishedCount: number;
  draftCount: number;
};

export type StatutLecon = "brouillon" | "publiee";

export type LeconAdminDto = {
  id: number;
  chapterId: number;
  chapterTitle: string;
  classId: number;
  className: string;
  subjectId: number;
  subjectName: string;
  subjectColorHex: string;
  title: string;
  description: string | null;
  durationSeconds: number;
  videoPath: string | null;
  thumbnailPath: string | null;
  thumbnailSmallPath: string | null;
  isPremium: boolean;
  status: StatutLecon;
  position: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type LeconPayload = {
  chapterId: number;
  title: string;
  description: string;
  durationSeconds: number;
  videoPath: string | null;
  thumbnailPath: string | null;
  thumbnailSmallPath?: string | null;
  isPremium: boolean;
  status: StatutLecon;
  position?: number;
};

export const catalogueApi = {
  // --- Pays ---
  listerPays: () =>
    appelApi<PaysDto[]>("/api/catalog/countries", { jeton: enteteJeton() }),
  creerPays: (corps: { code: string; name: string; nameEn?: string | null }) =>
    appelApi<PaysDto>("/api/catalog/countries", { methode: "POST", corps, jeton: enteteJeton() }),
  modifierPays: (id: number, corps: { code: string; name: string; nameEn?: string | null }) =>
    appelApi<PaysDto>(`/api/catalog/countries/${id}`, {
      methode: "PUT",
      corps,
      jeton: enteteJeton(),
    }),
  supprimerPays: (id: number) =>
    appelApi<void>(`/api/catalog/countries/${id}`, { methode: "DELETE", jeton: enteteJeton() }),

  // --- Systèmes ---
  listerSystemes: (paysId?: number) =>
    appelApi<SystemeDto[]>(
      paysId ? `/api/catalog/systems?countryId=${paysId}` : "/api/catalog/systems",
      { jeton: enteteJeton() },
    ),
  creerSysteme: (corps: { countryId: number; name: string; nameEn?: string | null }) =>
    appelApi<SystemeDto>("/api/catalog/systems", { methode: "POST", corps, jeton: enteteJeton() }),
  modifierSysteme: (
    id: number,
    corps: { countryId: number; name: string; nameEn?: string | null },
  ) =>
    appelApi<SystemeDto>(`/api/catalog/systems/${id}`, {
      methode: "PUT",
      corps,
      jeton: enteteJeton(),
    }),
  supprimerSysteme: (id: number) =>
    appelApi<void>(`/api/catalog/systems/${id}`, { methode: "DELETE", jeton: enteteJeton() }),

  // --- Cycles ---
  listerCycles: (systemeId?: number) =>
    appelApi<CycleDto[]>(
      systemeId ? `/api/catalog/cycles?systemId=${systemeId}` : "/api/catalog/cycles",
      { jeton: enteteJeton() },
    ),
  creerCycle: (corps: {
    educationalSystemId: number;
    name: string;
    nameEn?: string | null;
    position?: number;
  }) =>
    appelApi<CycleDto>("/api/catalog/cycles", { methode: "POST", corps, jeton: enteteJeton() }),
  modifierCycle: (
    id: number,
    corps: {
      educationalSystemId: number;
      name: string;
      nameEn?: string | null;
      position?: number;
    },
  ) =>
    appelApi<CycleDto>(`/api/catalog/cycles/${id}`, {
      methode: "PUT",
      corps,
      jeton: enteteJeton(),
    }),
  supprimerCycle: (id: number) =>
    appelApi<void>(`/api/catalog/cycles/${id}`, { methode: "DELETE", jeton: enteteJeton() }),

  // --- Classes ---
  listerClasses: (cycleId?: number) =>
    appelApi<ClasseDto[]>(
      cycleId ? `/api/catalog/classes?cycleId=${cycleId}` : "/api/catalog/classes",
      { jeton: enteteJeton() },
    ),
  creerClasse: (corps: {
    cycleId: number;
    name: string;
    nameEn?: string | null;
    position?: number;
  }) =>
    appelApi<ClasseDto>("/api/catalog/classes", { methode: "POST", corps, jeton: enteteJeton() }),
  modifierClasse: (
    id: number,
    corps: { cycleId: number; name: string; nameEn?: string | null; position?: number },
  ) =>
    appelApi<ClasseDto>(`/api/catalog/classes/${id}`, {
      methode: "PUT",
      corps,
      jeton: enteteJeton(),
    }),
  supprimerClasse: (id: number) =>
    appelApi<void>(`/api/catalog/classes/${id}`, { methode: "DELETE", jeton: enteteJeton() }),

  // --- Matières ---
  listerMatieres: (classeId?: number) =>
    appelApi<MatiereDto[]>(
      classeId ? `/api/catalog/subjects?classId=${classeId}` : "/api/catalog/subjects",
      { jeton: enteteJeton() },
    ),
  creerMatiere: (corps: { name: string; nameEn?: string | null; colorHex: string }) =>
    appelApi<MatiereDto>("/api/catalog/subjects", { methode: "POST", corps, jeton: enteteJeton() }),
  modifierMatiere: (
    id: number,
    corps: { name: string; nameEn?: string | null; colorHex: string },
  ) =>
    appelApi<MatiereDto>(`/api/catalog/subjects/${id}`, {
      methode: "PUT",
      corps,
      jeton: enteteJeton(),
    }),
  supprimerMatiere: (id: number) =>
    appelApi<void>(`/api/catalog/subjects/${id}`, { methode: "DELETE", jeton: enteteJeton() }),

  // --- Chapitres ---
  listerChapitres: (classeId?: number, matiereId?: number) => {
    const params = new URLSearchParams();
    if (classeId) params.set("classId", String(classeId));
    if (matiereId) params.set("subjectId", String(matiereId));
    const qs = params.toString();
    return appelApi<ChapitreDto[]>(
      qs ? `/api/catalog/chapters?${qs}` : "/api/catalog/chapters",
      { jeton: enteteJeton() },
    );
  },
  creerChapitre: (corps: {
    classId: number;
    subjectId: number;
    title: string;
    position?: number;
  }) =>
    appelApi<ChapitreDto>("/api/catalog/chapters", {
      methode: "POST",
      corps,
      jeton: enteteJeton(),
    }),
  modifierChapitre: (
    id: number,
    corps: { classId: number; subjectId: number; title: string; position?: number },
  ) =>
    appelApi<ChapitreDto>(`/api/catalog/chapters/${id}`, {
      methode: "PUT",
      corps,
      jeton: enteteJeton(),
    }),
  supprimerChapitre: (id: number) =>
    appelApi<void>(`/api/catalog/chapters/${id}`, { methode: "DELETE", jeton: enteteJeton() }),

  // --- Leçons ---
  listerLeconsAdmin: (filtres?: {
    classeId?: number;
    matiereId?: number;
    statut?: StatutLecon;
    isPremium?: boolean;
    q?: string;
  }) => {
    const params = new URLSearchParams({ admin: "true" });
    if (filtres?.classeId) params.set("classId", String(filtres.classeId));
    if (filtres?.matiereId) params.set("subjectId", String(filtres.matiereId));
    if (filtres?.statut) params.set("status", filtres.statut);
    if (filtres?.isPremium !== undefined) params.set("isPremium", String(filtres.isPremium));
    if (filtres?.q) params.set("q", filtres.q);
    return appelApi<LeconAdminDto[]>(`/api/catalog/lessons?${params.toString()}`, {
      jeton: enteteJeton(),
    });
  },
  lireLeconAdmin: (id: number) =>
    appelApi<LeconAdminDto>(`/api/catalog/lessons/${id}?admin=true`, { jeton: enteteJeton() }),
  creerLecon: (corps: LeconPayload) =>
    appelApi<LeconAdminDto>("/api/catalog/lessons", {
      methode: "POST",
      corps,
      jeton: enteteJeton(),
    }),
  modifierLecon: (id: number, corps: LeconPayload) =>
    appelApi<LeconAdminDto>(`/api/catalog/lessons/${id}`, {
      methode: "PUT",
      corps,
      jeton: enteteJeton(),
    }),
  changerStatutLecon: (id: number, status: StatutLecon) =>
    appelApi<LeconAdminDto>(`/api/catalog/lessons/${id}/status`, {
      methode: "PATCH",
      corps: { status },
      jeton: enteteJeton(),
    }),
  supprimerLecon: (id: number) =>
    appelApi<void>(`/api/catalog/lessons/${id}`, { methode: "DELETE", jeton: enteteJeton() }),

  // --- Fichiers ---
  envoyerFichier: async (
    fichier: File,
    type: "video" | "thumbnail" | "thumbnail_small",
  ): Promise<string> => {
    const formData = new FormData();
    formData.append("file", fichier);
    formData.append("type", type);

    const entetes = new Headers();
    const j = enteteJeton();
    if (j) entetes.set("Authorization", `Bearer ${j}`);

    let reponse: Response;
    try {
      reponse = await fetch(`${adresseApi}/api/catalog/files/upload`, {
        method: "POST",
        headers: entetes,
        body: formData,
      });
    } catch {
      throw new ErreurApi(0, "Serveur injoignable");
    }
    const texte = (await reponse.text()).trim();
    if (!reponse.ok) {
      try {
        const err = JSON.parse(texte);
        throw new ErreurApi(reponse.status, err.message ?? `Erreur ${reponse.status}`);
      } catch (e) {
        if (e instanceof ErreurApi) throw e;
        throw new ErreurApi(reponse.status, `Erreur ${reponse.status}`);
      }
    }
    const data = JSON.parse(texte) as { path: string };
    return data.path;
  },
};

