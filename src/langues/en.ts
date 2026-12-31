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

  connexion: {
    google: "Continue with Google",
    bientot: "Coming soon",
    sousTitre: "Sign in to your account and pick up where you left off.",
    labelEmail: "E-mail",
    labelMotDePasse: "Password",
    emailPlaceholder: "you@example.cm",
    motDePassePlaceholder: "Your password",
    soumettre: "Log in",
    enCours: "Logging in…",
    erreur: "E-mail or password incorrect.",
    erreurs: "The server is unreachable. Check your connection and try again.",
    nouveau: "No account yet?",
    creerCompte: "Create an account",
  },

  inscription: {
    sousTitre: "Create your account in one minute: pick your class, your language, your country.",
    labelNomComplet: "Full name",
    nomCompletPlaceholder: "e.g. Amina Njoya",
    labelEmail: "E-mail",
    emailPlaceholder: "you@example.cm",
    labelMotDePasse: "Password",
    motDePassePlaceholder: "At least 8 characters",
    motDePasseLePreciser: "At least 8 characters",
    labelLangue: "Language",
    languePlaceholder: "English",
    pays: "Country",
    systeme: "Educational system",
    cycles: { premier: "First cycle", second: "Second cycle" },
    classe: "Class",
    noteClasse: "Available classes: 3e (id 1) and 4e (id 2). Cycle and system are derived from the class.",
    classeIndisponible: "Class not available in the demo yet.",
    sousmettre: "Create my account",
    enCours: "Signing up…",
    erreur: "The information provided is incorrect. Check and try again.",
    erreurs: "The server is unreachable. Check your connection and try again.",
    dejaInscrit: "Already have an account?",
    seConnecter: "Log in",
    motDePasseInvalide: "The password must contain at least 8 characters.",
    inscriptionReussie: "Account created! Logging in…",
  },

  profil: {
    charger: "Loading your profile…",
    introuvable: "Profile not found.",
    aucunAcces: "Log in to view your profile.",
    infos: "Information",
    nomComplet: "Full name",
    email: "E-mail",
    role: "Role",
    langue: "Language",
    classe: "Class",
    derniereConnexion: "Last login",
    creerLe: "Registered on",
    enregistrer: "Save",
    enregistrerEnCours: "Saving…",
    enregistre: "Profile saved.",
    erreurs: "The server is unreachable. Check your connection and try again.",
    motDePasse: "Change password",
    motDePasseActuel: "Current password",
    motDePasseNouveau: "New password",
    changer: "Change password",
    changerEnCours: "Changing…",
    changementReussi: "Password updated.",
    motDePasseActuelIncorrect: "The current password is incorrect.",
    motDePasseMin: "At least 8 characters",
    deconnexion: "Log out",
    deconnectionEnCours: "Logging out…",
    deconnecte: "You are logged out.",
    role_eleve: "Student",
    role_admin: "Administrator",
  },

  notifications: {
    nouvelles: "New",
    anciennes: "Earlier",
    toutMarquerLu: "Mark all as read",
    vide: "You have no notifications yet.",
    nouvelleLecon: (classe) => `New lesson in ${classe}`,
    ilYa: (heures) => {
      if (heures < 1) return "just now";
      if (heures < 24) return `${heures} h ago`;
      const jours = Math.floor(heures / 24);
      return `${jours} day${jours > 1 ? "s" : ""} ago`;
    },
  },
};
