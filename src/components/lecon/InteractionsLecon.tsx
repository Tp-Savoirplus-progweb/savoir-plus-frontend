"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Heart, Send, Trash2 } from "lucide-react";
import { useLangue, useTextes } from "@/langues/client";
import { ErreurApi } from "@/lib/api";
import { enDateHeure } from "@/lib/format";
import {
  aimerLecon,
  enregistrerLecon,
  lireCommentaires,
  lireEnregistrees,
  lireLikes,
  nePlusAimerLecon,
  publierCommentaire,
  retirerEnregistrement,
  supprimerCommentaire,
  type CommentaireApi,
  type EnregistrementApi,
  type ReponseLike,
  utilisateurCourant,
} from "@/lib/interactions";

type Session = { id: number; nom: string };

const commentairesDemo: CommentaireApi[] = [
  {
    id: 1,
    lessonId: 0,
    userId: 12,
    body: "Merci, j'ai enfin compris la méthode !",
    createdAt: "2026-12-29T16:00:00Z",
  },
  {
    id: 2,
    lessonId: 0,
    userId: 10,
    body: "Est-ce qu'on peut avoir un exercice corrigé ?",
    createdAt: "2026-12-30T09:30:00Z",
  },
];

function initiales(nom: string) {
  return (
    nom
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((partie) => partie[0].toUpperCase())
      .join("") || "?"
  );
}

export function InteractionsLecon({ leconId }: { leconId: number }) {
  const t = useTextes();
  const langue = useLangue();
  const [session, setSession] = useState<Session | null>(null);
  const [likes, setLikes] = useState<ReponseLike>({ lessonId: leconId, liked: false, likeCount: 0 });
  const [commentaires, setCommentaires] = useState<CommentaireApi[]>([]);
  const [enregistree, setEnregistree] = useState(false);
  const [chargement, setChargement] = useState(true);
  const [modeDemo, setModeDemo] = useState(false);
  const [enCoursLike, setEnCoursLike] = useState(false);
  const [enCoursEnregistrement, setEnCoursEnregistrement] = useState(false);
  const [corps, setCorps] = useState("");
  const [enCoursCommentaire, setEnCoursCommentaire] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);
  const [connexionRequise, setConnexionRequise] = useState(false);

  useEffect(() => {
    const controleur = new AbortController();
    const charger = async () => {
      const courant = utilisateurCourant();
      if (!controleur.signal.aborted) {
        setSession(courant ? { id: courant.id, nom: courant.fullName } : null);
      }
      try {
        const [repLikes, repCommentaires, repEnregistrees] = await Promise.all([
          lireLikes(leconId, controleur.signal),
          lireCommentaires(leconId, controleur.signal),
          lireEnregistrees(controleur.signal).catch(() => [] as EnregistrementApi[]),
        ]);
        if (controleur.signal.aborted) return;
        setLikes(repLikes);
        setCommentaires(repCommentaires);
        setEnregistree(repEnregistrees.some((element) => element.lessonId === leconId));
        setModeDemo(false);
      } catch {
        if (controleur.signal.aborted) return;
        setLikes({ lessonId: leconId, liked: false, likeCount: 32 });
        setCommentaires(commentairesDemo.map((c) => ({ ...c, lessonId: leconId })));
        setEnregistree(false);
        setModeDemo(true);
      } finally {
        if (!controleur.signal.aborted) setChargement(false);
      }
    };
    charger();
    return () => controleur.abort();
  }, [leconId]);

  const idUtilisateur = session?.id ?? (modeDemo ? 10 : null);
  const nomUtilisateur = session?.nom ?? `${t.lecon.eleve} #${idUtilisateur ?? 10}`;

  function traiterErreur(err: unknown) {
    if (err instanceof ErreurApi && err.statut === 401 && !session) {
      setConnexionRequise(true);
      setErreur(null);
    } else {
      setErreur(t.lecon.erreurAction);
    }
  }

  async function basculerLike() {
    if (enCoursLike) return;
    setErreur(null);
    setConnexionRequise(false);
    setEnCoursLike(true);
    try {
      const reponse = likes.liked
        ? await nePlusAimerLecon(leconId)
        : await aimerLecon(leconId);
      setLikes(reponse);
    } catch (err) {
      if (modeDemo && !(err instanceof ErreurApi && err.statut === 401)) {
        setLikes({
          lessonId: leconId,
          liked: !likes.liked,
          likeCount: Math.max(0, likes.likeCount + (likes.liked ? -1 : 1)),
        });
      } else {
        traiterErreur(err);
      }
    } finally {
      setEnCoursLike(false);
    }
  }

  async function basculerEnregistrement() {
    if (enCoursEnregistrement) return;
    setErreur(null);
    setConnexionRequise(false);
    setEnCoursEnregistrement(true);
    try {
      if (enregistree) {
        await retirerEnregistrement(leconId);
        setEnregistree(false);
      } else {
        await enregistrerLecon(leconId);
        setEnregistree(true);
      }
    } catch (err) {
      if (modeDemo && !(err instanceof ErreurApi && err.statut === 401)) {
        setEnregistree(!enregistree);
      } else {
        traiterErreur(err);
      }
    } finally {
      setEnCoursEnregistrement(false);
    }
  }

  async function envoyerCommentaire(e: React.FormEvent) {
    e.preventDefault();
    const texte = corps.trim();
    if (!texte || texte.length > 1000 || enCoursCommentaire) return;
    setErreur(null);
    setConnexionRequise(false);
    setEnCoursCommentaire(true);
    try {
      const cree = await publierCommentaire(leconId, texte);
      setCommentaires((precedents) => [...precedents, cree]);
      setCorps("");
    } catch (err) {
      if (modeDemo && !(err instanceof ErreurApi && err.statut === 401)) {
        setCommentaires((precedents) => [
          ...precedents,
          {
            id: Date.now(),
            lessonId: leconId,
            userId: idUtilisateur ?? 10,
            body: texte,
            createdAt: new Date().toISOString(),
          },
        ]);
        setCorps("");
      } else {
        traiterErreur(err);
      }
    } finally {
      setEnCoursCommentaire(false);
    }
  }

  async function supprimerUnCommentaire(commentId: number) {
    setErreur(null);
    setConnexionRequise(false);
    try {
      await supprimerCommentaire(leconId, commentId);
      setCommentaires((precedents) => precedents.filter((c) => c.id !== commentId));
    } catch (err) {
      if (modeDemo && !(err instanceof ErreurApi && err.statut === 401)) {
        setCommentaires((precedents) => precedents.filter((c) => c.id !== commentId));
      } else {
        traiterErreur(err);
      }
    }
  }

  if (chargement) {
    return <div className="carte mt-6 p-5 text-sm text-discret">{t.lecon.chargement}</div>;
  }

  return (
    <div className="mt-6 grid gap-8">
      <section className="flex flex-wrap items-center gap-3" aria-label={t.titres.lecon}>
        <button
          type="button"
          onClick={basculerLike}
          disabled={enCoursLike}
          aria-pressed={likes.liked}
          className={`flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold transition disabled:opacity-60 ${
            likes.liked
              ? "bg-bleu text-white"
              : "border border-ligne bg-white text-marine hover:border-bleu"
          }`}
        >
          <Heart size={18} fill={likes.liked ? "currentColor" : "none"} aria-hidden="true" />
          {likes.liked ? t.lecon.jeNAimePlus : t.lecon.jAime} · {likes.likeCount}
        </button>

        <button
          type="button"
          onClick={basculerEnregistrement}
          disabled={enCoursEnregistrement}
          aria-pressed={enregistree}
          className={`flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold transition disabled:opacity-60 ${
            enregistree
              ? "bg-marine text-white"
              : "border border-ligne bg-white text-marine hover:border-bleu"
          }`}
        >
          <Bookmark size={18} fill={enregistree ? "currentColor" : "none"} aria-hidden="true" />
          {enregistree ? t.lecon.enregistree : t.lecon.enregistrer}
        </button>

        {modeDemo && (
          <span className="rounded-full bg-bleu-pale px-3 py-1 text-xs font-semibold text-bleu">
            {t.lecon.demonstration}
          </span>
        )}
      </section>

      {connexionRequise && (
        <p role="alert" className="rounded-xl bg-bleu-pale px-4 py-3 text-sm font-medium text-marine">
          {t.lecon.connexionRequise}{" "}
          <Link href="/connexion" className="font-bold text-bleu hover:underline">
            {t.lecon.seConnecter}
          </Link>
        </p>
      )}
      {erreur && (
        <p role="alert" className="rounded-xl bg-bleu-pale px-4 py-3 text-sm font-medium text-discret">
          {erreur}
        </p>
      )}

      <section>
        <h2 className="mb-4 text-lg font-extrabold tracking-tight md:text-xl">
          {t.lecon.commentaires(commentaires.length)}
        </h2>

        <form onSubmit={envoyerCommentaire} className="mb-6 flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bleu-pale text-xs font-extrabold text-bleu"
          >
            {initiales(nomUtilisateur)}
          </span>
          <label htmlFor="champ-commentaire" className="sr-only">
            {t.lecon.placeholderCommentaire}
          </label>
          <textarea
            id="champ-commentaire"
            rows={2}
            maxLength={1000}
            value={corps}
            onChange={(e) => setCorps(e.target.value)}
            placeholder={t.lecon.placeholderCommentaire}
            className="min-h-11 flex-1 resize-y rounded-xl border border-ligne bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-bleu focus:ring-2 focus:ring-bleu/20"
          />
          <button
            type="submit"
            disabled={enCoursCommentaire || !corps.trim()}
            className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-bleu px-3.5 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            <Send size={16} aria-hidden="true" />
            <span className="hidden sm:inline">
              {enCoursCommentaire ? t.lecon.publication : t.lecon.publier}
            </span>
          </button>
        </form>

        {commentaires.length === 0 ? (
          <p className="text-sm text-discret">{t.lecon.placeholderCommentaire}</p>
        ) : (
          <ul className="grid gap-3">
            {commentaires.map((commentaire) => {
              const propre = idUtilisateur !== null && commentaire.userId === idUtilisateur;
              const auteur = propre ? nomUtilisateur : `${t.lecon.eleve} #${commentaire.userId}`;
              return (
                <li key={commentaire.id} className="carte flex items-start gap-3 p-4">
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bleu-pale text-xs font-extrabold text-bleu"
                  >
                    {initiales(auteur)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-x-2 text-sm">
                      <strong className="font-bold text-marine">{auteur}</strong>
                      <span className="text-xs text-discret">
                        {enDateHeure(commentaire.createdAt, langue)}
                      </span>
                    </p>
                    <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-marine">
                      {commentaire.body}
                    </p>
                  </div>
                  {propre && (
                    <button
                      type="button"
                      onClick={() => supprimerUnCommentaire(commentaire.id)}
                      aria-label={t.lecon.supprimer}
                      title={t.lecon.supprimer}
                      className="rounded-lg p-2 text-discret transition hover:bg-bleu-pale hover:text-bleu"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
