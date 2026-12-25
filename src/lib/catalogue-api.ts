import { adresseApi, appelApi, ErreurApi } from "@/lib/api";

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
  listerPays: () => appelApi<PaysDto[]>("/api/catalogue/pays"),
  creerPays: (corps: { code: string; name: string; nameEn?: string | null }) =>
    appelApi<PaysDto>("/api/catalogue/pays", { methode: "POST", corps }),
  modifierPays: (id: number, corps: { code: string; name: string; nameEn?: string | null }) =>
    appelApi<PaysDto>(`/api/catalogue/pays/${id}`, { methode: "PUT", corps }),
  supprimerPays: (id: number) =>
    appelApi<void>(`/api/catalogue/pays/${id}`, { methode: "DELETE" }),

  // --- Systèmes ---
  listerSystemes: (paysId?: number) =>
    appelApi<SystemeDto[]>(
      paysId ? `/api/catalogue/systemes?paysId=${paysId}` : "/api/catalogue/systemes",
    ),
  creerSysteme: (corps: { countryId: number; name: string; nameEn?: string | null }) =>
    appelApi<SystemeDto>("/api/catalogue/systemes", { methode: "POST", corps }),
  modifierSysteme: (
    id: number,
    corps: { countryId: number; name: string; nameEn?: string | null },
  ) => appelApi<SystemeDto>(`/api/catalogue/systemes/${id}`, { methode: "PUT", corps }),
  supprimerSysteme: (id: number) =>
    appelApi<void>(`/api/catalogue/systemes/${id}`, { methode: "DELETE" }),

  // --- Cycles ---
  listerCycles: (systemeId?: number) =>
    appelApi<CycleDto[]>(
      systemeId ? `/api/catalogue/cycles?systemeId=${systemeId}` : "/api/catalogue/cycles",
    ),
  creerCycle: (corps: {
    educationalSystemId: number;
    name: string;
    nameEn?: string | null;
    position?: number;
  }) => appelApi<CycleDto>("/api/catalogue/cycles", { methode: "POST", corps }),
  modifierCycle: (
    id: number,
    corps: {
      educationalSystemId: number;
      name: string;
      nameEn?: string | null;
      position?: number;
    },
  ) => appelApi<CycleDto>(`/api/catalogue/cycles/${id}`, { methode: "PUT", corps }),
  supprimerCycle: (id: number) =>
    appelApi<void>(`/api/catalogue/cycles/${id}`, { methode: "DELETE" }),

  // --- Classes ---
  listerClasses: (cycleId?: number) =>
    appelApi<ClasseDto[]>(
      cycleId ? `/api/catalogue/classes?cycleId=${cycleId}` : "/api/catalogue/classes",
    ),
  creerClasse: (corps: {
    cycleId: number;
    name: string;
    nameEn?: string | null;
    position?: number;
  }) => appelApi<ClasseDto>("/api/catalogue/classes", { methode: "POST", corps }),
  modifierClasse: (
    id: number,
    corps: { cycleId: number; name: string; nameEn?: string | null; position?: number },
  ) => appelApi<ClasseDto>(`/api/catalogue/classes/${id}`, { methode: "PUT", corps }),
  supprimerClasse: (id: number) =>
    appelApi<void>(`/api/catalogue/classes/${id}`, { methode: "DELETE" }),

  // --- Matières ---
  listerMatieres: (classeId?: number) =>
    appelApi<MatiereDto[]>(
      classeId ? `/api/catalogue/matieres?classeId=${classeId}` : "/api/catalogue/matieres",
    ),
  creerMatiere: (corps: { name: string; nameEn?: string | null; colorHex: string }) =>
    appelApi<MatiereDto>("/api/catalogue/matieres", { methode: "POST", corps }),
  modifierMatiere: (
    id: number,
    corps: { name: string; nameEn?: string | null; colorHex: string },
  ) => appelApi<MatiereDto>(`/api/catalogue/matieres/${id}`, { methode: "PUT", corps }),
  supprimerMatiere: (id: number) =>
    appelApi<void>(`/api/catalogue/matieres/${id}`, { methode: "DELETE" }),

  // --- Chapitres ---
  listerChapitres: (classeId?: number, matiereId?: number) => {
    const params = new URLSearchParams();
    if (classeId) params.set("classeId", String(classeId));
    if (matiereId) params.set("matiereId", String(matiereId));
    const qs = params.toString();
    return appelApi<ChapitreDto[]>(
      qs ? `/api/catalogue/chapitres?${qs}` : "/api/catalogue/chapitres",
    );
  },
  creerChapitre: (corps: {
    classId: number;
    subjectId: number;
    title: string;
    position?: number;
  }) => appelApi<ChapitreDto>("/api/catalogue/chapitres", { methode: "POST", corps }),
  modifierChapitre: (
    id: number,
    corps: { classId: number; subjectId: number; title: string; position?: number },
  ) => appelApi<ChapitreDto>(`/api/catalogue/chapitres/${id}`, { methode: "PUT", corps }),
  supprimerChapitre: (id: number) =>
    appelApi<void>(`/api/catalogue/chapitres/${id}`, { methode: "DELETE" }),

  // --- Leçons ---
  listerLeconsAdmin: (filtres?: {
    classeId?: number;
    matiereId?: number;
    statut?: StatutLecon;
    isPremium?: boolean;
    q?: string;
  }) => {
    const params = new URLSearchParams({ admin: "true" });
    if (filtres?.classeId) params.set("classeId", String(filtres.classeId));
    if (filtres?.matiereId) params.set("matiereId", String(filtres.matiereId));
    if (filtres?.statut) params.set("statut", filtres.statut);
    if (filtres?.isPremium !== undefined) params.set("isPremium", String(filtres.isPremium));
    if (filtres?.q) params.set("q", filtres.q);
    return appelApi<LeconAdminDto[]>(`/api/catalogue/lecons?${params.toString()}`);
  },
  lireLeconAdmin: (id: number) =>
    appelApi<LeconAdminDto>(`/api/catalogue/lecons/${id}?admin=true`),
  creerLecon: (corps: LeconPayload) =>
    appelApi<LeconAdminDto>("/api/catalogue/lecons", { methode: "POST", corps }),
  modifierLecon: (id: number, corps: LeconPayload) =>
    appelApi<LeconAdminDto>(`/api/catalogue/lecons/${id}`, { methode: "PUT", corps }),
  changerStatutLecon: (id: number, status: StatutLecon) =>
    appelApi<LeconAdminDto>(`/api/catalogue/lecons/${id}/statut`, {
      methode: "PATCH",
      corps: { status },
    }),
  supprimerLecon: (id: number) =>
    appelApi<void>(`/api/catalogue/lecons/${id}`, { methode: "DELETE" }),

  // --- Fichiers ---
  envoyerFichier: async (
    fichier: File,
    type: "video" | "thumbnail" | "thumbnail_small",
  ): Promise<string> => {
    const formData = new FormData();
    formData.append("file", fichier);
    formData.append("type", type);

    let reponse: Response;
    try {
      reponse = await fetch(`${adresseApi}/api/catalogue/fichiers/upload`, {
        method: "POST",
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

