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

  admin: {
    titre: "Admin",
    administrateur: "Administrateur",
    menu: {
      tableauDeBord: "Tableau de bord",
      taxonomie: "Taxonomie",
      lecons: "Leçons",
      utilisateurs: "Utilisateurs",
      abonnements: "Abonnements",
      commentaires: "Commentaires",
      retourSite: "Espace élève",
      deconnexion: "Se déconnecter",
    },
    actions: {
      ajouter: "Ajouter",
      modifier: "Modifier",
      supprimer: "Supprimer",
      annuler: "Annuler",
      enregistrer: "Enregistrer",
      fermer: "Fermer",
      chargement: "Chargement…",
    },
    taxonomie: {
      titre: "Gestion de la taxonomie",
      onglets: {
        pays: "Pays",
        systemes: "Systèmes",
        cycles: "Cycles",
        classes: "Classes",
        matieres: "Matières",
        chapitres: "Chapitres",
      },
      ajouterBouton: {
        pays: "+ Ajouter un pays",
        systemes: "+ Ajouter un système",
        cycles: "+ Ajouter un cycle",
        classes: "+ Ajouter une classe",
        matieres: "+ Ajouter une matière",
        chapitres: "+ Ajouter un chapitre",
      },
      colonnes: {
        code: "Code",
        nom: "Nom (FR)",
        nomEn: "Nom (EN)",
        couleur: "Couleur",
        ordre: "Ordre",
        chapitre: "Chapitre",
        elements: "Éléments",
        lecons: "Leçons",
        statut: "Statut",
        actions: "Actions",
      },
      champs: {
        pays: "Pays",
        systeme: "Système",
        cycle: "Cycle",
        classe: "Classe",
        matiere: "Matière",
        code: "Code ISO (2 lettres)",
        nom: "Nom (FR)",
        nomEn: "Nom (EN)",
        titre: "Titre du chapitre",
        position: "Ordre d’affichage",
        couleur: "Couleur hexadécimale",
      },
      publiees: (n: number) => `${n} publiée${n > 1 ? "s" : ""}`,
      nonPubliees: (n: number) => `${n} non publiée${n > 1 ? "s" : ""}`,
      vide: "Aucun élément pour cette sélection.",
      suppression: {
        titre: "Confirmer la suppression ?",
        avertissementCascade:
          "La suppression est en cascade : tous les éléments rattachés et leurs leçons seront définitivement supprimés.",
        impactLecons: (n: number) =>
          `Cet élément contient ${n} leçon${n > 1 ? "s" : ""} qui ser${n > 1 ? "ont" : "a"} également supprimée${n > 1 ? "s" : ""}.`,
        irreversible: "Cette action est définitive.",
        confirmer: "Supprimer définitivement",
      },
    },
    lecons: {
      titre: "Gestion des leçons",
      ajouter: "+ Ajouter une leçon",
      onglets: {
        toutes: "Toutes",
        publiees: "Publiées",
        nonPubliees: "Non publiées",
      },
      filtres: {
        rechercher: "Rechercher une leçon…",
        classe: "Classe",
        matiere: "Matière",
        acces: "Accès",
        tous: "Tous",
        toutes: "Toutes",
        gratuite: "Gratuite",
        abonnes: "Abonnés",
      },
      colonnes: {
        lecon: "Leçon",
        acces: "Accès",
        statut: "Statut",
        vues: "Vues",
        actions: "Actions",
      },
      statuts: {
        publiee: "Publiée",
        brouillon: "Non publiée",
      },
      actions: {
        publier: "Publier",
        retirer: "Retirer",
      },
      infoBrouillon: "Une leçon non publiée n’est visible que par l’administrateur.",
      vide: "Aucune leçon ne correspond à ces critères.",
      suppressionTitre: "Supprimer cette leçon ?",
      suppressionTexte: (titre: string) =>
        `La leçon « ${titre} » sera définitivement supprimée du catalogue.`,
    },
    formulaireLecon: {
      titreAjout: "Ajouter une leçon",
      titreEdition: "Modifier la leçon",
      filAriane: "Leçons",
      informations: "Informations",
      titreChamp: "Titre *",
      descriptionChamp: "Description *",
      dureeChamp: "Durée (secondes)",
      classement: "Classement",
      chapitreChamp: "Chapitre *",
      acces: "Accès",
      gratuite: "Gratuite",
      abonnes: "Réservée aux abonnés",
      video: "Vidéo *",
      glisserVideo: "Choisis un fichier vidéo (MP4)",
      limiteVideo: "MP4 · 200 Mo maximum",
      videoPrete: "Vidéo enregistrée",
      miniature: "Miniature",
      choisirImage: "Choisir une image",
      formatImage: "JPG ou PNG, image légère",
      enregistrerBrouillon: "Enregistrer sans publier",
      publierLecon: "Publier la leçon",
      enregistrerModifications: "Enregistrer les modifications",
      erreurVideoRequise: "Une vidéo est obligatoire pour publier la leçon.",
      erreurChapitreRequis: "Veuillez sélectionner un chapitre.",
      succesCreation: "Leçon enregistrée avec succès.",
    },
  },
};

/** Forme que doit respecter chaque langue. */
export type Textes = typeof fr;
