import { adresseApi, appelApi } from "@/lib/api";

export type UtilisateurLocal = {
  id: number;
  fullName: string;
};

export type ReponseLike = {
  lessonId: number;
  liked: boolean;
  likeCount: number;
};

export type CommentaireApi = {
  id: number;
  lessonId: number;
  userId: number;
  body: string;
  createdAt: string;
};

export type EnregistrementApi = {
  lessonId: number;
  addedAt: string;
};

type Contexte = {
  jeton?: string;
  entetes?: Record<string, string>;
};

export function utilisateurCourant(): UtilisateurLocal | null {
  if (typeof window === "undefined") return null;
  try {
    const brut = window.localStorage.getItem("savoirplus.session");
    if (!brut) return null;
    const session = JSON.parse(brut) as {
      jeton?: unknown;
      utilisateur?: { id?: unknown; fullName?: unknown };
    };
    if (typeof session?.jeton !== "string" || !session.jeton) return null;
    if (typeof session?.utilisateur?.id !== "number") return null;
    return {
      id: session.utilisateur.id,
      fullName:
        typeof session.utilisateur.fullName === "string" ? session.utilisateur.fullName : "",
    };
  } catch {
    return null;
  }
}

function jetonCourant(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const brut = window.localStorage.getItem("savoirplus.session");
    if (!brut) return null;
    const session = JSON.parse(brut) as { jeton?: unknown };
    return typeof session?.jeton === "string" ? session.jeton : null;
  } catch {
    return null;
  }
}

function contexte(): Contexte {
  const utilisateur = utilisateurCourant();
  const jeton = jetonCourant();
  if (!utilisateur || !jeton) return {};
  const local = adresseApi.includes("localhost") || adresseApi.includes("127.0.0.1");
  return {
    jeton,
    ...(local ? { entetes: { "X-User-Id": String(utilisateur.id) } } : {}),
  };
}

export function lireLikes(leconId: number, signal?: AbortSignal): Promise<ReponseLike> {
  return appelApi<ReponseLike>(`/api/learning/lessons/${leconId}/likes`, {
    ...contexte(),
    signal,
  });
}

export function aimerLecon(leconId: number): Promise<ReponseLike> {
  return appelApi<ReponseLike>(`/api/learning/lessons/${leconId}/likes`, {
    ...contexte(),
    methode: "PUT",
  });
}

export function nePlusAimerLecon(leconId: number): Promise<ReponseLike> {
  return appelApi<ReponseLike>(`/api/learning/lessons/${leconId}/likes`, {
    ...contexte(),
    methode: "DELETE",
  });
}

export function lireCommentaires(leconId: number, signal?: AbortSignal): Promise<CommentaireApi[]> {
  return appelApi<CommentaireApi[]>(`/api/learning/lessons/${leconId}/comments`, {
    ...contexte(),
    signal,
  });
}

export function publierCommentaire(leconId: number, body: string): Promise<CommentaireApi> {
  return appelApi<CommentaireApi>(`/api/learning/lessons/${leconId}/comments`, {
    ...contexte(),
    methode: "POST",
    corps: { body },
  });
}

export function supprimerCommentaire(leconId: number, commentId: number): Promise<void> {
  return appelApi<void>(`/api/learning/lessons/${leconId}/comments/${commentId}`, {
    ...contexte(),
    methode: "DELETE",
  });
}

export function lireEnregistrees(signal?: AbortSignal): Promise<EnregistrementApi[]> {
  return appelApi<EnregistrementApi[]>("/api/learning/watch-later", {
    ...contexte(),
    signal,
  });
}

export function enregistrerLecon(leconId: number): Promise<EnregistrementApi> {
  return appelApi<EnregistrementApi>(`/api/learning/lessons/${leconId}/watch-later`, {
    ...contexte(),
    methode: "PUT",
  });
}

export function retirerEnregistrement(leconId: number): Promise<void> {
  return appelApi<void>(`/api/learning/lessons/${leconId}/watch-later`, {
    ...contexte(),
    methode: "DELETE",
  });
}
