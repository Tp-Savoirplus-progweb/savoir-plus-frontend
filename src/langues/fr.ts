/**
 * Tous les textes de l'interface en français.
 * Un texte ajouté ici doit aussi l'être dans en.ts, sinon le projet ne compile pas.
 */
export const fr = {
  commun: {
    toutVoir: "Tout voir",
    toutVoirDe: (section: string) => `Tout voir : ${section}`,
    abonnes: "Abonnés",
    langue: "Langue de l’interface",
    retour: "Retour",
    enCours: "Cette page est en cours de construction.",
    lecons: (n: number) => `${n} leçon${n > 1 ? "s" : ""}`,
    chapitres: (n: number) => `${n} chapitre${n > 1 ? "s" : ""}`,
    pourcent: (n: number) => `${n} %`,
  },

  /** Titres des pages : onglet du navigateur et barre du haut sur téléphone. */
  titres: {
    accueil: "Accueil",
    catalogue: "Catalogue",
    recherche: "Recherche",
    enregistrees: "Leçons enregistrées",
    profil: "Mon profil",
    notifications: "Notifications",
    abonnement: "S’abonner",
    chapitre: "Chapitre",
    lecon: "Leçon",
    connexion: "Connexion",
    inscription: "Créer un compte",
    contact: "Contact",
    mentions: "Mentions légales",
  },

  site: {
    description:
      "Des leçons vidéo pour les élèves du Cameroun, classées par classe, matière et chapitre.",
  },

  menu: {
    principal: "Menu principal",
    accueil: "Accueil",
    catalogue: "Catalogue",
    recherche: "Recherche",
    enregistrees: "Enregistrées",
    profil: "Profil",
    monProfil: "Mon profil",
    rechercher: "Rechercher",
    notifications: (nonLues: number) =>
      nonLues > 0 ? `Notifications, ${nonLues} non lue${nonLues > 1 ? "s" : ""}` : "Notifications",
    commentCaMarche: "Comment ça marche",
    abonnement: "Abonnement",
    seConnecter: "Se connecter",
    creerCompte: "Créer un compte",
    ouvrir: "Ouvrir le menu",
    fermer: "Fermer le menu",
    pays: "Pays",
  },

  pied: {
    titre: "Pied de page",
    contact: "Contact",
    mentions: "Mentions",
  },

  connexion: {
    google: "Continuer avec Google",
    bientot: "Bientôt disponible",
  },

  introuvable: {
    titre: "Page introuvable",
    texte: "Cette adresse n’existe pas ou a été déplacée.",
    retour: "Retour à l’accueil",
  },

  presentation: {
    public: "Collège et lycée · Francophone et anglophone",
    /** Dessin de la leçon montrée en haut de page (public/figures). */
    apercu: "pythagore",
    titreDebut: "Tes cours en vidéo,",
    titreFin: "quand tu veux.",
    texte:
      "Des leçons courtes, classées par classe, matière et chapitre. Reprends là où tu t’es arrêté, sur téléphone, tablette ou ordinateur.",
    creerCompteGratuit: "Créer mon compte gratuit",
    atouts: "Ce que tu trouveras",
    classe: {
      titre: "Des leçons vidéo par classe",
      texte: "Du pays à la classe, puis la matière et le chapitre.",
      exemple: ["3e", "Maths", "Fonctions"],
    },
    reprise: {
      titre: "Reprise automatique",
      texte: "La vidéo repart là où tu l’as laissée.",
    },
    recherche: {
      titre: "Recherche rapide",
      texte: "Tape un mot, filtre par matière ou chapitre.",
      exemple: "loi d’Ohm",
    },
    suivi: {
      titre: "Ton suivi",
      texte: "Historique, progression par chapitre, leçons enregistrées.",
      exemple: "La cellule",
    },
    etapes: [
      { titre: "Inscris-toi", texte: "Choisis ton pays, ton système et ta classe." },
      { titre: "Choisis une leçon", texte: "Ton accueil te propose les leçons de ta classe." },
      { titre: "Apprends à ton rythme", texte: "Regarde, aime, commente, reviens plus tard." },
    ],
    formules: "Gratuit ou abonné",
    gratuit: {
      nom: "Gratuit",
      avantages: ["Leçons gratuites de tout le catalogue", "Reprise, recherche, suivi"],
    },
    abonne: {
      nom: "Abonné",
      precision: "/ mois · Mobile Money",
      avantages: ["Tout le gratuit", "Leçons réservées aux abonnés"],
    },
    pret: "Prêt à commencer ?",
    pretTexte: "L’inscription prend une minute.",
    creerMonCompte: "Créer mon compte",
  },

  accueil: {
    bonjour: (prenom: string) => `Bonjour ${prenom}`,
    changer: "Changer",
    changerClasse: "Changer de classe",
    reprendre: "Reprendre la lecture",
    reprendreA: (temps: string) => `Reprendre à ${temps}`,
    avancement: "Avancement de la leçon",
    recommande: "Recommandé pour toi",
    raisons: {
      suite: () => "Suite de ta leçon",
      populaire: (classe: string) => `Populaire en ${classe}`,
      programme: (classe: string) => `Programme de ${classe}`,
    },
    nouveautes: "Nouveautés de ta classe",
    publiee: (jours: number) => {
      if (jours === 0) return "publiée aujourd’hui";
      return jours === 1 ? "publiée hier" : `il y a ${jours} jours`;
    },
    matieres: "Tes matières",
  },

  catalogue: {
    systeme: "Système éducatif",
    cycle: "Cycle",
    cycles: { premier: "Premier cycle", second: "Second cycle" },
    classe: "Classe",
    taClasse: "Ta classe",
    /** « de la 3e » dans le système francophone, « Form 1 » tel quel sinon. */
    matieresDe: (classe: string, francophone: boolean) =>
      francophone ? `Matières de la ${classe}` : `Matières · ${classe}`,
    vide: "Les leçons de cette classe arrivent bientôt. Choisis une autre classe en attendant.",
    chapitre: (numero: number, titre: string) => `Chapitre ${numero} : ${titre}`,
  },

  chapitre: {
    introuvable: "Chapitre introuvable",
    progression: "Ta progression",
    progressionChapitre: "Progression du chapitre",
    terminees: (n: number, total: number) =>
      `${n} leçon${n > 1 ? "s" : ""} terminée${n > 1 ? "s" : ""} sur ${total}`,
    lecons: "Leçons",
    terminee: "Terminée",
    enCours: (temps: string) => `En cours · reprendre à ${temps}`,
  },

  lecon: {
    chargement: "Chargement…",
    jAime: "J'aime",
    jeNAimePlus: "Je n'aime plus",
    enregistrer: "Enregistrer",
    enregistree: "Enregistrée",
    commentaires: (n: number) => `Commentaires (${n})`,
    placeholderCommentaire: "Écris un commentaire…",
    publier: "Publier",
    publication: "Publication…",
    supprimer: "Supprimer",
    eleve: "Élève",
    connexionRequise: "Connecte-toi pour aimer, commenter ou enregistrer cette leçon.",
    seConnecter: "Se connecter",
    erreurAction: "L'action n'a pas pu être effectuée. Réessaie.",
    erreurChargement: "Impossible de charger les interactions.",
    demonstration: "Mode démonstration",
  },

  enregistrees: {
    sousTitre: "Les leçons que tu as mises de côté",
    compte: (n: number) =>
      `${n} leçon${n > 1 ? "s" : ""} enregistrée${n > 1 ? "s" : ""}`,
    enregistreeLe: (date: string) => `Enregistrée le ${date}`,
    retirer: "Retirer",
    vide: "Tu n'as pas encore enregistré de leçon.",
    videTexte: "Appuie sur « Enregistrer » sur une leçon pour la retrouver ici.",
    parcourir: "Parcourir le catalogue",
    erreurChargement: "Impossible de charger tes leçons enregistrées.",
    demonstration: "Mode démonstration",
  },
};

/** Forme que doit respecter chaque langue. */
export type Textes = typeof fr;
