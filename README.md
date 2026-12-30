# Savoir+ : front-end

Interface de **Savoir+**, plateforme de streaming éducatif pour les élèves du Cameroun : leçons vidéo
classées par pays, système, cycle, classe, matière et chapitre, avec reprise de lecture,
recherche, j'aime, commentaires et abonnement simulé (Mobile Money).

Projet réalisé dans le cadre du **TP de Programmation Web (niveau 4)** par un groupe de 10 étudiants.

➡️ API (back-end) : [savoir-plus-backend](https://github.com/Tp-Savoirplus-progweb/savoir-plus-backend)

## Technologies

- Next.js (React)
- Interface bilingue français / anglais
- Responsive (téléphone, tablette, ordinateur)

## Organisation

```
src/
├── app/
│   ├── (public)/       ← pages sans compte : présentation, connexion, inscription
│   ├── (eleve)/        ← espace élève : accueil, catalogue, recherche, profil…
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
construction »). L'en-tête et le menu s'ajoutent tout seuls.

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

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Élève | à venir | à venir |
| Admin | à venir | à venir |

## Contribuer

Les règles de l'équipe (branches, commits, Pull Requests) sont dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Équipe

| Rôle | Membre | Responsabilités |
|---|---|---|
| M1 | | |
| M2 | | |
| M3 | | |
| M4 | | |
| M5 | | |
| M6 | | |
| M7 | | |
| M8 | | |
| M9 | | |
| M10 | | |

## Utilisation de l'IA

Une partie du code a pu être produite avec l'aide d'outils d'IA. Chaque usage est expliqué
et déclaré dans le rapport, comme le demande l'énoncé.
