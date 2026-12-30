/**
 * Point d'entrée unique vers le back-end.
 * Toutes les pages passent par ici pour appeler la passerelle API.
 *
 * Lire :    const lecons = await appelApi<Lecon[]>("/api/lecons");
 * Envoyer : await appelApi<void>("/api/commentaires", { methode: "POST", corps: { texte } });
 */
export const adresseApi = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080").replace(
  /\/+$/,
  "",
);

/** Erreur renvoyée par l'API. statut vaut 0 si le serveur est injoignable. */
export class ErreurApi extends Error {
  constructor(
    public readonly statut: number,
    message: string,
  ) {
    super(message);
    this.name = "ErreurApi";
  }
}

type Options = {
  /** Jeton de connexion de l'élève ou de l'admin. */
  jeton?: string;
  entetes?: Record<string, string>;
  signal?: AbortSignal;
} & (
  | { methode?: "GET"; corps?: never }
  /** corps : objet envoyé en JSON. */
  | { methode: "POST" | "PUT" | "PATCH" | "DELETE"; corps?: unknown }
);

export async function appelApi<T>(chemin: `/${string}`, options: Options = {}): Promise<T> {
  const { methode = "GET", corps, jeton, entetes: entetesSupp, signal } = options;

  const entetes = new Headers({ Accept: "application/json" });
  if (corps !== undefined) entetes.set("Content-Type", "application/json");
  if (jeton) entetes.set("Authorization", `Bearer ${jeton}`);
  if (entetesSupp) {
    for (const [nom, valeur] of Object.entries(entetesSupp)) entetes.set(nom, valeur);
  }
  const contenu = corps === undefined ? undefined : JSON.stringify(corps);

  let reponse: Response;
  let texte: string;
  try {
    reponse = await fetch(adresseApi + chemin, {
      method: methode,
      headers: entetes,
      body: contenu,
      signal,
      // Toujours demander des données fraîches, jamais une copie gardée par Next.js.
      cache: "no-store",
    });
    texte = (await reponse.text()).trim();
  } catch (erreur) {
    // Une requête annulée volontairement n'est pas une panne de réseau.
    if (signal?.aborted) throw erreur;
    throw new ErreurApi(0, "Serveur injoignable");
  }

  if (!reponse.ok) throw new ErreurApi(reponse.status, messageErreur(texte, reponse.status));
  // Certaines réponses n'ont pas de contenu (suppression, par exemple).
  if (!texte) return undefined as T;
  try {
    return JSON.parse(texte) as T;
  } catch {
    throw new ErreurApi(reponse.status, "Réponse du serveur illisible");
  }
}

/** À ajuster quand le format commun des erreurs sera fixé côté back-end. */
function messageErreur(texte: string, statut: number): string {
  try {
    const contenu = JSON.parse(texte);
    if (typeof contenu?.message === "string") return contenu.message;
  } catch {
    // La réponse n'est pas du JSON : on garde le message par défaut.
  }
  return `Erreur ${statut}`;
}
