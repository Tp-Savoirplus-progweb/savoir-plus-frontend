import type { Textes } from "./fr";

/** All interface texts in English. Same keys as fr.ts. */
export const en: Textes = {
  commun: {
    toutVoir: "See all",
    toutVoirDe: (section) => `See all: ${section}`,
    abonnes: "Subscribers",
    langue: "Interface language",
    retour: "Back",
    enCours: "This page is under construction.",
    lecons: (n) => `${n} lesson${n === 1 ? "" : "s"}`,
    chapitres: (n) => `${n} chapter${n === 1 ? "" : "s"}`,
    pourcent: (n) => `${n}%`,
  },

  titres: {
    accueil: "Home",
    catalogue: "Catalogue",
    recherche: "Search",
    enregistrees: "Saved lessons",
    profil: "My profile",
    notifications: "Notifications",
    abonnement: "Subscribe",
    chapitre: "Chapter",
    lecon: "Lesson",
    connexion: "Log in",
    inscription: "Sign up",
    contact: "Contact",
    mentions: "Legal notice",
  },

  site: {
    description: "Video lessons for students in Cameroon, sorted by class, subject and chapter.",
  },

  menu: {
    principal: "Main menu",
    accueil: "Home",
    catalogue: "Catalogue",
    recherche: "Search",
    enregistrees: "Saved",
    profil: "Profile",
    monProfil: "My profile",
    rechercher: "Search",
    notifications: (nonLues) =>
      nonLues > 0 ? `Notifications, ${nonLues} unread` : "Notifications",
    commentCaMarche: "How it works",
    abonnement: "Subscription",
    seConnecter: "Log in",
    creerCompte: "Sign up",
    ouvrir: "Open menu",
    fermer: "Close menu",
    pays: "Country",
  },

  pied: {
    titre: "Footer",
    contact: "Contact",
    mentions: "Legal",
  },

  connexion: {
    google: "Continue with Google",
    bientot: "Coming soon",
  },

  introuvable: {
    titre: "Page not found",
    texte: "This address does not exist or has moved.",
    retour: "Back to home",
  },

  presentation: {
    public: "Secondary school · Francophone and Anglophone",
    apercu: "pythagore-anglais",
    titreDebut: "Your video lessons,",
    titreFin: "anytime you want.",
    texte:
      "Short lessons sorted by class, subject and chapter. Learn at your own pace, on your phone, tablet or computer.",
    creerCompteGratuit: "Create my free account",
    atouts: "What you will find",
    classe: {
      titre: "Video lessons for your class",
      texte: "Choose your country, class, subject and chapter.",
      exemple: ["Form 4", "Maths", "Functions"],
    },
    reprise: {
      titre: "Pick up where you left off",
      texte: "The video resumes where you left off.",
    },
    recherche: {
      titre: "Quick search",
      texte: "Type a word, filter by subject or chapter.",
      exemple: "Ohm’s law",
    },
    suivi: {
      titre: "Your progress",
      texte: "History, progress by chapter, saved lessons.",
      exemple: "The cell",
    },
    etapes: [
      { titre: "Sign up", texte: "Choose your country, school system and class." },
      { titre: "Pick a lesson", texte: "Your home page suggests lessons for your class." },
      { titre: "Learn at your own pace", texte: "Watch, like, comment, come back later." },
    ],
    formules: "Free and paid plans",
    gratuit: {
      nom: "Free",
      avantages: ["Free lessons from the whole catalogue", "Resume watching, search, progress"],
    },
    abonne: {
      nom: "Subscription",
      precision: "/ month · Mobile Money",
      avantages: ["Everything in the free plan", "Lessons for subscribers only"],
    },
    pret: "Ready to start?",
    pretTexte: "Signing up takes one minute.",
    creerMonCompte: "Create my account",
  },

  accueil: {
    bonjour: (prenom) => `Hello ${prenom}`,
    changer: "Change",
    changerClasse: "Change class",
    reprendre: "Continue watching",
    reprendreA: (temps) => `Resume at ${temps}`,
    avancement: "Lesson progress",
    recommande: "Recommended for you",
    raisons: {
      suite: () => "Next in your chapter",
      populaire: (classe) => `Popular in ${classe}`,
      programme: (classe) => `${classe} syllabus`,
    },
    nouveautes: "New for your class",
    publiee: (jours) => {
      if (jours === 0) return "added today";
      return jours === 1 ? "added yesterday" : `${jours} days ago`;
    },
    matieres: "Your subjects",
  },

  catalogue: {
    systeme: "School system",
    cycle: "Cycle",
    cycles: { premier: "First cycle", second: "Second cycle" },
    classe: "Class",
    taClasse: "Your class",
    matieresDe: (classe) => `${classe} subjects`,
    vide: "Lessons for this class are coming soon. Choose another class in the meantime.",
    chapitre: (numero, titre) => `Chapter ${numero}: ${titre}`,
  },

  chapitre: {
    introuvable: "Chapter not found",
    progression: "Your progress",
    progressionChapitre: "Chapter progress",
    terminees: (n, total) => `${n} of ${total} lesson${total === 1 ? "" : "s"} completed`,
    lecons: "Lessons",
    terminee: "Completed",
    enCours: (temps) => `In progress · resume at ${temps}`,
  },

  lecon: {
    chargement: "Loading…",
    jAime: "Like",
    jeNAimePlus: "Liked",
    enregistrer: "Save",
    enregistree: "Saved",
    commentaires: (n) => `Comments (${n})`,
    placeholderCommentaire: "Write a comment…",
    publier: "Post",
    publication: "Posting…",
    supprimer: "Delete",
    eleve: "Student",
    connexionRequise: "Log in to like, comment or save this lesson.",
    seConnecter: "Log in",
    erreurAction: "The action failed. Please try again.",
    erreurChargement: "Could not load interactions.",
    demonstration: "Demo mode",
  },

  enregistrees: {
    sousTitre: "The lessons you saved for later",
    compte: (n) => `${n} saved lesson${n === 1 ? "" : "s"}`,
    enregistreeLe: (date) => `Saved on ${date}`,
    retirer: "Remove",
    vide: "You have not saved any lesson yet.",
    videTexte: "Press “Save” on a lesson to find it here.",
    parcourir: "Browse the catalogue",
    erreurChargement: "Could not load your saved lessons.",
    demonstration: "Demo mode",
  },
};
