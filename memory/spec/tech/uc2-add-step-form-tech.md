# Spec technique — uc2-add-step-form

## Architecture

Fichiers créés :

- `src/components/AddStepForm.tsx` — Client Component, formulaire de saisie des champs de l'étape, validation, soumission via Server Action
- `src/components/AddStepForm.test.tsx` — tests Vitest + Testing Library colocalisés (Server Action mockée)
- `src/components/AddStepLauncher.tsx` — Client Component minimal qui rend un bouton « + Ajouter une étape » et révèle/masque `AddStepForm` via `useState`
- `src/components/AddStepLauncher.test.tsx` — test smoke (bouton visible, click ouvre le form)
- `src/lib/etape/schema.ts` — `validateEtape(input)` pure, importable client + serveur, sans dépendance Prisma/React
- `src/lib/etape/schema.test.ts` — tests unitaires de la validation (rapide, isolé)
- `src/lib/etape/actions.ts` — Server Action `addEtape(formData)` (`"use server"`)
- `src/lib/db.ts` — singleton `PrismaClient` (best-practice Next.js dev/prod, évite les fuites de connexion sous HMR)

Fichier modifié :

- `src/app/page.tsx` — reste Server Component. Au rendu, `prisma.itineraire.upsert` garantit un itinéraire de démo (id stable). Passe `itineraireId` à `<AddStepLauncher>`.

## Server vs Client

| Composant | Type | Justification |
|---|---|---|
| `AddStepForm` | Client (`"use client"`) | `useState` pour les valeurs et erreurs, `useTransition` pour le pending de la Server Action, handlers d'événements navigateur |
| `AddStepLauncher` | Client (`"use client"`) | `useState` pour l'ouverture du formulaire |
| `page.tsx` | Server (par défaut) | Lecture/upsert Prisma au rendu, aucune interaction navigateur directe |
| Server Action `addEtape` | Server (`"use server"`) | Persistance Prisma, re-validation sécurité |

## Validation

**Source unique** : `validateEtape()` dans `src/lib/etape/schema.ts`, exécutée des deux côtés.

Signature (avec discriminant explicite, suite challenge code-reviewer) :

```ts
type EtapeInput = {
  ville: string;
  pays: string;
  dateArrivee: string;  // "YYYY-MM-DD" en provenance d'un input type="date"
  dateDepart: string;
  hebergement?: string;
  activites?: string;
};

type ValidationOk = { success: true; data: { ville: string; pays: string; dateArrivee: Date; dateDepart: Date; hebergement?: string; activites?: string } };
type ValidationErr = { success: false; errors: Partial<Record<keyof EtapeInput, string>> };
type ValidationResult = ValidationOk | ValidationErr;

export function validateEtape(input: EtapeInput): ValidationResult;
```

Règles métier :

- `ville` : trim non vide, longueur ∈ [2, 100]
- `pays` : idem
- `dateArrivee` : parse en `Date`, doit être valide
- `dateDepart` : parse en `Date`, doit être valide, `>= dateArrivee`
- `hebergement` (optionnel) : si fourni, longueur ≤ 200
- `activites` (optionnel) : si fourni, longueur ≤ 1000

Côté client : `validateEtape` au submit. Si `success: false`, afficher les messages sous chaque champ concerné, focus le premier champ en erreur (a11y).

Côté serveur : `validateEtape` re-jouée sur `formData`. Si KO, retour `{ success: false, error: "Données invalides" }` (sans détail granulaire — la validation client a déjà filtré).

**Aucune dépendance ajoutée** (pas de Zod). Validation manuelle ~30-40 lignes, complètement testée.

## Server Actions / API

Fichier `src/lib/etape/actions.ts` :

```ts
"use server";
import { prisma } from "@/lib/db";
import { validateEtape } from "@/lib/etape/schema";

export async function addEtape(
  formData: FormData,
): Promise<{ success: boolean; error?: string }>;
```

Logique :

1. Extraire les champs depuis `formData` (`formData.get("ville") as string`, etc.) + `itineraireId`
2. Appeler `validateEtape(input)` → si `!success`, retour `{ success: false, error: "Données invalides" }`
3. Vérifier que `itineraireId` existe (`prisma.itineraire.findUnique`) → sinon `{ success: false, error: "Itinéraire introuvable" }`
4. `prisma.etape.create({ data: { ...validated.data, itineraireId } })`
5. Try/catch global → log + `{ success: false, error: "Erreur serveur" }`
6. Retour `{ success: true }` sur succès

> **Dette de test assumée** : la Server Action n'est pas testée en V1 (pas d'infra DB de test). Le cœur logique métier vit dans `validateEtape` qui est couverte. Un commentaire `// TODO: test d'intégration de la persistance Prisma` est posé en tête de `actions.ts`.

## Tests

Framework : **Vitest + Testing Library** (déjà configurés via `vitest.config.ts` et `vitest.setup.ts`).

### `src/lib/etape/schema.test.ts`

Tests unitaires purs (pas de DOM, pas de mock) :

- ville vide → erreur sur `ville`
- ville < 2 caractères → erreur sur `ville`
- ville > 100 caractères → erreur sur `ville`
- pays vide → erreur sur `pays`
- dateArrivee invalide → erreur sur `dateArrivee`
- dateDepart < dateArrivee → erreur sur `dateDepart`
- dateDepart == dateArrivee → OK (pas d'erreur)
- hebergement > 200 → erreur sur `hebergement`
- activites > 1000 → erreur sur `activites`
- payload minimal valide → `{ success: true, data: ... }` avec dates parsées
- payload complet valide → `{ success: true, data: ... }`

### `src/components/AddStepForm.test.tsx`

Tests composant, Server Action mockée via `vi.mock("@/lib/etape/actions")`. Couvre les 8 critères TDD :

1. Rend tous les champs requis (ville, pays, dates) avec leur label
2. Rend les champs optionnels (hébergement, activités) avec marqueur OPTIONNEL
3. Submit avec ville vide → message d'erreur visible sous le champ ville
4. Submit avec dateDepart < dateArrivee → message d'erreur sous dateDepart
5. Submit valide → la Server Action mockée est appelée avec les bonnes données
6. Pendant la soumission (mock pending) → bouton primaire désactivé + label "Ajout en cours…"
7. Sur succès → formulaire réinitialisé + `onSuccess` appelé
8. Click sur Annuler → `onCancel` appelé, Server Action **non** appelée

### `src/components/AddStepLauncher.test.tsx`

Test smoke :

- Bouton "Ajouter une étape" visible au rendu initial
- Click sur le bouton → le formulaire devient visible
- Click sur Annuler dans le formulaire → le formulaire se referme

## Dépendances

**Aucun ajout.** Tout est déjà dans `package.json` :

- `react`, `next` (formulaire, Server Action)
- `@prisma/client` + `prisma` (persistance + singleton)
- `clsx` + `tailwind-merge` via `cn()` (styling)
- `vitest` + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom` (tests)

## Conventions et risques

- **Discriminant explicite** sur `validateEtape` (challenge code-reviewer intégré) → narrowing TypeScript fiable
- Si `AddStepForm.tsx` dépasse ~150 lignes, extraire un sous-composant `FormField` atomique colocalisé (challenge code-reviewer)
- Inputs `type="date"` retournent une string `"YYYY-MM-DD"` → conversion `new Date(value)` côté validation
- Singleton Prisma indispensable (sinon HMR explose les connexions en dev)
- CSRF : Server Actions Next.js intègrent leur propre protection, rien à ajouter
- Aucune logique métier hors `schema.ts` et `actions.ts` (composants restent affichage + état UI local)
