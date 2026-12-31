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

  connexion: {
    google: "Continuer avec Google",
    bientot: "Bientôt disponible",
    sousTitre: "Connecte-toi à ton compte et reprends où tu t'es arrêté.",
    labelEmail: "E-mail",
    labelMotDePasse: "Mot de passe",
    emailPlaceholder: "vous@exemple.cm",
    motDePassePlaceholder: "Ton mot de passe",
    soumettre: "Se connecter",
    enCours: "Connexion en cours…",
    erreur: "E-mail ou mot de passe incorrect.",
    erreurs: "Le serveur ne répond pas. Vérifie ta connexion puis réessaie.",
    nouveau: "Pas encore de compte ?",
    creerCompte: "Créer un compte",
    compteDesactive: "Ton compte est désactivé. Contacte l’administrateur.",
  },

  inscription: {
    sousTitre: "Crée ton compte en une minute : choisis ta classe et ton pays.",
    labelNomComplet: "Nom complet",
    nomCompletPlaceholder: "Ex. Amina Njoya",
    labelEmail: "E-mail",
    emailPlaceholder: "vous@exemple.cm",
    labelMotDePasse: "Mot de passe",
    motDePassePlaceholder: "8 caractères minimum",
    motDePasseLePreciser: "Au moins 8 caractères",
    pays: "Pays",
    systeme: "Système éducatif",
    cycles: { premier: "Premier cycle", second: "Second cycle" },
    classe: "Classe",
    classeIndisponible: "Classe pas encore disponible en démonstration.",
    sousmettre: "Créer mon compte",
    enCours: "Inscription en cours…",
    erreur: "Les informations fournies sont incorrectes. Vérifie et réessaye.",
    erreurs: "Le serveur ne répond pas. Vérifie ta connexion puis réessaie.",
    dejaInscrit: "Déjà un compte ?",
    seConnecter: "Se connecter",
    motDePasseInvalide: "Le mot de passe doit contenir au moins 8 caractères.",
    inscriptionReussie: "Compte créé ! Connexion…",
  },

  profil: {
    charger: "Chargement de ton profil…",
    introuvable: "Profil introuvable.",
    aucunAcces: "Connecte-toi pour voir ton profil.",
    infos: "Informations",
    nomComplet: "Nom complet",
    email: "E-mail",
    role: "Rôle",
    langue: "Langue",
    classe: "Classe",
    derniereConnexion: "Dernière connexion",
    creerLe: "Inscrit(e) le",
    enregistrer: "Enregistrer",
    enregistrerEnCours: "Enregistrement…",
    enregistre: "Profil enregistré.",
    erreurs: "Le serveur ne répond pas. Vérifie ta connexion puis réessaie.",
    motDePasse: "Changer le mot de passe",
    motDePasseActuel: "Mot de passe actuel",
    motDePasseNouveau: "Nouveau mot de passe",
    changer: "Changer le mot de passe",
    changerEnCours: "Changement en cours…",
    changementReussi: "Mot de passe mis à jour.",
    motDePasseActuelIncorrect: "Le mot de passe actuel est incorrect.",
    motDePasseMin: "Au moins 8 caractères",
    deconnexion: "Se déconnecter",
    deconnectionEnCours: "Déconnexion…",
    deconnecte: "Vous êtes déconnecté(e).",
    role_eleve: "Élève",
    role_admin: "Administrateur",
  },

  notifications: {
    nouvelles: "Nouvelles",
    anciennes: "Plus anciennes",
    toutMarquerLu: "Tout marquer comme lu",
    vide: "Tu n’as pas encore de notification.",
    nouvelleLecon: (classe: string) => `Nouvelle leçon en ${classe}`,
    /** Temps écoulé : en heures pendant un jour, puis en jours. */
    ilYa: (heures: number) => {
      if (heures < 1) return "à l’instant";
      if (heures < 24) return `il y a ${heures} h`;
      const jours = Math.floor(heures / 24);
      return `il y a ${jours} jour${jours > 1 ? "s" : ""}`;
    },
    sansDetail: "Nouvelle leçon",
    retiree: "Cette leçon n’est plus disponible",
    chargement: "Chargement…",
    erreur: "Tes notifications ne sont pas disponibles pour le moment.",
    reessayer: "Réessayer",
    voirPlus: "Voir plus",
    erreurLecture: "La lecture n’a pas pu être enregistrée. Réessaie.",
    connexion: "Connecte-toi pour voir tes notifications.",
    seConnecter: "Se connecter",
  },

  utilisateurs: {
    titre: "Gestion des utilisateurs",
    rechercher: "Rechercher",
    nomOuEmail: "Nom ou e-mail",
    classe: "Classe",
    statut: "Statut",
    toutes: "Toutes",
    tous: "Tous",
    actif: "Actif",
    desactive: "Désactivé",
    eleve: "Élève",
    inscription: "Inscription",
    action: "Action",
    desactiver: "Désactiver",
    reactiver: "Réactiver",
    desactiverNom: (nom: string) => `Désactiver le compte : ${nom}`,
    reactiverNom: (nom: string) => `Réactiver le compte : ${nom}`,
    confirmerTitre: "Désactiver ce compte ?",
    confirmerTexte: (nom: string) => `Élève : ${nom}. Son compte sera désactivé.`,
    annuler: "Annuler",
    nombreTrouves: (n: number) => `${n} élève${n > 1 ? "s" : ""} trouvé${n > 1 ? "s" : ""}`,
    personne: "Aucun élève trouvé.",
    pagination: "Pages",
    precedent: "Précédent",
    suivant: "Suivant",
    page: (numero: number, total: number) => `Page ${numero} sur ${total}`,
    chargement: "Chargement…",
    erreurServeur: "Le serveur ne répond pas. Vérifie ta connexion puis réessaie.",
    reessayer: "Réessayer",
    erreurStatut: "Le compte n’a pas pu être modifié. Réessaie.",
  },

  reserveAdmin: {
    verification: "Vérification…",
    message: "Cette page est réservée à l’administrateur",
    seConnecter: "Se connecter",
  },

  tableauDeBord: {
    titre: "Tableau de bord",
    vuesTotales: "Vues totales",
    elevesInscrits: "Élèves inscrits",
    nouveauxSemaine: (n: number) => `${n} nouveau${n > 1 ? "x" : ""} cette semaine`,
    abonnesActifs: "Abonnés actifs",
    partDesEleves: (pourcent: string) => `${pourcent} des élèves`,
    leconsPubliees: "Leçons publiées",
    nonPubliees: (n: number) => `${n} non publiée${n > 1 ? "s" : ""}`,
    nouveauxInscrits: "Nouveaux inscrits",
    voirUtilisateurs: "Voir tous les utilisateurs",
    leconsPopulaires: "Leçons populaires",
    vues: (nombre: string) => `${nombre} vues`,
    chargement: "Chargement…",
    indisponible: "Indisponible",
    reessayer: "Réessayer",
    aucunEleve: "Aucun élève inscrit pour le moment.",
    aucuneLecon: "Aucune leçon publiée pour le moment.",
  },
};

/** Forme que doit respecter chaque langue. */
export type Textes = typeof fr;
