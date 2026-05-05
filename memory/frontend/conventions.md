# Conventions frontend Compagnon

## Architecture

- Server Components par défaut (Next.js App Router)
- Client Components (`"use client"`) uniquement si nécessaire : useState, useEffect, onClick, autres handlers d'événements navigateur
- Pas de fetch dans les Client Components — passer les données via props depuis un Server Component parent

## TypeScript

- Mode strict activé dans tsconfig
- Props typées explicitement, jamais `any`
- Préférer `interface` à `type` pour les props de composants
- Naming : PascalCase pour composants et fichiers (`ItineraryStep.tsx`, pas `itinerary-step.tsx`)

## Styling

- Tailwind v4 exclusivement
- Pas de CSS modules sauf cas exceptionnel justifié
- Utilitaire `cn()` depuis `@/lib/utils` pour combiner les classes

## Imports

- Imports absolus uniquement : `@/components/...`, `@/lib/...`
- Pas d'imports relatifs en dehors des fichiers colocalisés (test à côté de son composant)

## Tests

- Vitest + Testing Library
- Test colocalisé : `ItineraryStep.test.tsx` à côté de `ItineraryStep.tsx`
- Test smoke minimum : le composant rend sans crash avec ses props requis
- Tests de comportement pour la logique conditionnelle (variantes visuelles, états)

## Composants

- Une responsabilité par composant
- Props bien nommées, valeurs par défaut quand pertinent
- Pas de logique métier dans les composants d'affichage — passer les données déjà transformées