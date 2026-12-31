# Savoir+ : front-end

Interface de **Savoir+**, plateforme de streaming éducatif pour les élèves du Cameroun : leçons vidéo
classées par pays, système, cycle, classe, matière et chapitre, avec reprise de lecture,
recherche, j'aime, commentaires et abonnement simulé (Mobile Money).

Projet réalisé dans le cadre du **TP de Programmation Web (niveau 4)** par un groupe de 10 étudiants.

➡️ API (back-end) : [savoir-plus-backend](https://github.com/Tp-Savoirplus-progweb/savoir-plus-backend)

## Technologies

| Technologie | Version | Pourquoi ce choix |
|---|---|---|
| Next.js | 16.5.3 | Chaque dossier de `src/app` devient une page : c'est simple à organiser à plusieurs. |
| React | 19.3.1 | On découpe l'écran en composants qu'on réutilise (cartes, boutons…). |
| TypeScript | 5 | Beaucoup d'erreurs sont signalées avant de lancer le site (par exemple un texte non traduit). |
| Tailwind CSS | 4.3.3 | On met le style directement sur les éléments, avec les mêmes couleurs pour toute l'équipe. |

Le site est aussi :

- bilingue (français / anglais) ;
- adapté au téléphone, à la tablette et à l'ordinateur.

## Organisation

```
src/
├── app/
│   ├── (public)/       ← pages sans compte : présentation, connexion, inscription
│   ├── (eleve)/        ← espace élève : accueil, catalogue, recherche, profil…
│   ├── (admin)/        ← espace admin : tableau de bord, gestion des utilisateurs
│   ├── globals.css     ← couleurs et police de l'équipe
│   └── layout.tsx      ← gabarit commun à tout le site
├── components/
│   ├── gabarit/        ← en-têtes, menu du téléphone, pied de page
│   ├── lecon/          ← cartes et dessins des leçons
│   └── ui/             ← petits composants réutilisables (boutons…)
├── langues/            ← textes en français (fr.ts) et en anglais (en.ts)
└── lib/
    ├── api.ts          ← appels vers la passerelle API
    └── donnees-fictives.ts  ← données provisoires
```

Les noms entre parenthèses n'apparaissent pas dans l'adresse : `app/(eleve)/catalogue/page.tsx`
s'ouvre sur `/catalogue`.

**Faire sa page :** remplacer le contenu du `page.tsx` déjà créé (il affiche « en cours de
construction »). Dans les espaces public et élève, l'en-tête et le menu s'ajoutent tout seuls.
L'espace admin n'a pas encore de gabarit (en-tête et menu).

**Couleurs :** utiliser les classes de l'équipe (`bg-marine`, `text-bleu`, `bg-bleu-pale`,
`border-ligne`…) définies dans `globals.css`, jamais un code couleur écrit à la main.

**Textes :** ne pas écrire de texte directement dans une page. L'ajouter dans `src/langues/fr.ts`
**et** `en.ts` (s'il en manque un, le projet ne compile pas), puis :

```tsx
// Dans une page
import { lireTextes } from "@/langues/serveur";
const t = await lireTextes();
```

```tsx
// Dans un composant "use client"
import { useTextes } from "@/langues/client";
const t = useTextes();
```

Ensuite : `<h1>{t.titres.recherche}</h1>`.

Les titres de leçons, matières et chapitres viennent de la base de données : ils ne se traduisent pas
ici. Le composant `<ChoixLangue />` affiche les boutons Français / English.

**Connexion avec Google :** le bouton `<BoutonGoogle />` est prêt mais inactif. Quand le service
d'authentification acceptera Google sur `/oauth2/authorization/google`, mettre
`NEXT_PUBLIC_CONNEXION_GOOGLE=oui` dans `.env.local`.

**Appeler l'API :** passer par `appelApi` (`src/lib/api.ts`), qui contient un exemple.

**Page interactive** (bouton, formulaire, `useState`…) : mettre la partie interactive
dans un fichier à côté, qui commence par `"use client"`, et l'importer dans `page.tsx` :

```tsx
// app/(eleve)/recherche/page.tsx
import { titreDePage } from "@/langues/serveur";
import { FormulaireRecherche } from "./FormulaireRecherche";

export const generateMetadata = titreDePage("recherche");
export default function Page() {
  return <FormulaireRecherche />;
}
```

`generateMetadata` et `"use client"` dans le même fichier provoquent une erreur.

## Pages du site

- **Reliée à l'API** : la page appelle le back-end.
- **Données fictives** : la page s'affiche avec des exemples écrits dans le code.
- **En construction** : la page affiche seulement un message d'attente.

| Adresse | Rôle de la page | État |
|---|---|---|
| `/` | Présentation de Savoir+ | Données fictives (prix de l'abonnement) |
| `/inscription` | Créer un compte élève | Reliée à l'API |
| `/connexion` | Se connecter | Reliée à l'API |
| `/contact` | Contact | En construction |
| `/mentions` | Mentions légales | En construction |
| `/accueil` | Accueil de l'élève : reprise, recommandations, nouveautés | Données fictives |
| `/catalogue` | Choisir une classe, une matière et un chapitre | Données fictives |
| `/chapitres/[id]` | Les leçons d'un chapitre | Données fictives |
| `/lecons/[id]` | Regarder une leçon | En construction |
| `/recherche` | Rechercher une leçon | En construction |
| `/enregistrees` | Leçons enregistrées | En construction |
| `/profil` | Voir et modifier son profil, se déconnecter | Reliée à l'API |
| `/notifications` | Nouvelles leçons de sa classe | Données fictives |
| `/abonnement` | S'abonner | En construction |
| `/admin` | Tableau de bord de l'admin | Reliée à l'API |
| `/admin/utilisateurs` | Gérer les élèves | Reliée à l'API |

`[id]` est le numéro du chapitre ou de la leçon. Les pages admin affichent leur contenu seulement à un
admin connecté. Le fonctionnement complet des pages reliées à l'API, avec le back-end, reste à vérifier.

## Lancer le front-end

Il faut Node.js 24 (22.18 au minimum).

```bash
git clone https://github.com/Tp-Savoirplus-progweb/savoir-plus-frontend.git
cd savoir-plus-frontend
git switch dev
npm ci
npm run dev
```

Le site s'ouvre sur http://localhost:3000. L'adresse de l'API est `http://localhost:8080` par défaut ;
pour la changer, copier `.env.example` en `.env.local`.

Avant une Pull Request : `npm run lint` et `npm run build` doivent passer.

## Comptes de test

Ces comptes servent **uniquement à la démonstration**, sur son ordinateur.

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Élève | `eleve@savoirplus.test` | communiqué à l’enseignant |
| Admin | `admin@savoirplus.test` | communiqué à l’enseignant |

Le compte élève vient des données de démonstration du back-end (`db/seed`) : elles doivent être
chargées dans la base avant de pouvoir l'utiliser.

## Contribuer

Les règles de l'équipe (branches, commits, Pull Requests) sont dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Équipe

| Rôle | Membre | Responsabilités |
|---|---|---|
| M1 | Léa | Chef de projet, README, relecture, notifications, tableau de bord admin, gestion des utilisateurs |
| M2 | Steve | Squelette du back-end, passerelle, sécurité JWT, communication entre services |
| M3 | Julio | Base de données, migrations, données de démonstration, recherche |
| M4 | Coretta | Connexion, inscription, profil, envoi et lecture des vidéos |
| M5 | Israel | Taxonomie, leçons, compteur de vues |
| M6 | Gabriella | J'aime, commentaires, à regarder plus tard, reprise de lecture |
| M7 | Bryan | Abonnement et paiement Mobile Money simulé |
| M8 | Philippe | Socle du front-end, français/anglais, accueil, catalogue |
| M9 | Kossi | Page de lecture, suivi, historique et progression |
| M10 | Ivano | Modération des commentaires, économie de données |

## Utilisation de l'IA

Une partie du code a pu être produite avec l'aide d'outils d'IA. Chaque usage est expliqué
et déclaré dans le rapport, comme le demande l'énoncé.
