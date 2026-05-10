# Compagnon

Constructeur de carnets de voyage pour agents — application interne d'agence de voyage.

## Stack

- Next.js 16 avec App Router
- TypeScript strict
- Tailwind v4
- Prisma + SQLite
- shadcn/ui (à venir)
- Vitest + Testing Library (à venir)

## État actuel

Projet en démarrage. Page d'accueil minimale en place. Schéma Prisma défini (Itineraire, Etape) mais pas encore peuplé. Pas encore de composant métier.

## Conventions de code

Voir le détail dans `@memory/frontend/conventions.md`.

## Structure des dossiers

```
src/
├── app/                    # Pages Next.js (App Router)
├── components/             # Composants React (à créer)
└── lib/                    # Utilitaires (cn, etc.)

memory/
├── frontend/               # Conventions toujours chargées
└── spec/                   # Specs de features (chargées à la demande)

prisma/                     # Schéma DB
```

## Mémoire structurée

### Always-on (chargée automatiquement)

@memory/frontend/conventions.md

### À la demande (chargée explicitement quand pertinent)

- `memory/spec/domain/uc1-display-step.md` — affichage d'une étape d'itinéraire (V1)
- `memory/spec/domain/uc2-add-step-form.md` — formulaire d'ajout d'une étape (V1)


## Règles non négociables

- Server Component par défaut, `"use client"` uniquement si interaction navigateur
- Pas de `any` en TypeScript
- Imports absolus avec `@/`
- Tests colocalisés (`Component.test.tsx` à côté de `Component.tsx`)
- Pas de secret en clair dans le code, jamais