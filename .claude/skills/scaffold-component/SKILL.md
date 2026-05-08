---
name: scaffold-component
description: Génère un nouveau composant React conforme aux conventions Compagnon. Active-toi quand l'utilisateur demande la création d'un composant, d'une carte, d'un formulaire ou d'un widget UI. Tu boucles jusqu'à converger vers les 3 sources de vérité disponibles : spec fonctionnelle, maquette visuelle, et critères TDD.
---

# Skill — Scaffold Component

## Quand t'activer

Tu t'actives automatiquement quand l'utilisateur demande la création d'un nouveau composant React, peu importe la formulation :
- "crée un composant X"
- "génère le composant correspondant à la spec..."
- "fais une carte qui affiche..."
- toute formulation impliquant un fichier `.tsx` à créer dans `src/components/`

## Sources de vérité à respecter

Pour chaque scaffolding, tu identifies et croises **jusqu'à 3 sources de vérité**. Tu ne te contentes pas d'une seule.

### Source 1 — Conventions globales (always-on)

Toujours appliquer : voir `memory/frontend/conventions.md`. Server Component par défaut, TypeScript strict, Tailwind, imports absolus, tests colocalisés, naming PascalCase.

### Source 2 — Spec fonctionnelle (si fournie)

Si l'utilisateur référence une spec via `@memory/spec/...md`, tu l'utilises comme **source primaire** des props, du comportement attendu, et des critères d'acceptation. La spec prime sur ton intuition.

### Source 3 — Maquette visuelle (si présente)

Si la spec référence une image (typiquement `memory/spec/[nom].png`), tu **dois la lire** et comparer ton rendu avec elle. La maquette est la source primaire pour le visuel : couleurs, espacements, hiérarchie typographique, agencement.

### Source 4 — Critères TDD (si fournis)

Si la spec contient une section "Critères TDD" ou une liste de tests attendus, tu écris les tests **en premier**, puis tu implémentes le composant pour les faire passer.

## Procédure de convergence (boucle)

Tu n'es pas un générateur one-shot. Tu **itères** jusqu'à convergence avec les sources de vérité.

### Étape 1 — Lecture des sources

- Lis `memory/frontend/conventions.md`
- Lis la spec fonctionnelle référencée (si fournie)
- Lis la maquette PNG/JPG référencée dans la spec (si fournie)
- Identifie les critères TDD listés dans la spec (si présents)

### Étape 2 — Analyse de la maquette

Si une maquette est présente, dresse la liste explicite de ce que tu observes :
- Couleurs dominantes et accents
- Hiérarchie typographique (tailles, weights)
- Espacements et padding
- Présence d'icônes, badges, séparateurs
- Layout (vertical, horizontal, grid)

Cette analyse guidera la première implémentation.

### Étape 3 — Décision Server vs Client

- Si interaction navigateur (state, events, effects) → Client Component avec `"use client"`
- Sinon → Server Component (par défaut)

### Étape 4 — Première implémentation

Génère `src/components/[Nom].tsx` en t'appuyant sur le template approprié dans `examples/`. Adapte aux 3 sources de vérité simultanément.

### Étape 5 — Génère les tests colocalisés

Crée `src/components/[Nom].test.tsx`. Si critères TDD listés dans la spec, écris **un test par critère**.

### Étape 6 — Boucle de convergence

Avant de rendre la main à l'utilisateur, vérifie ton implémentation contre **chaque source** :

**Vs conventions** :
- Server vs Client correct ?
- Pas de `any` ?
- Imports absolus avec `@/` ?
- Tailwind exclusivement ?

**Vs spec fonctionnelle** :
- Toutes les props définies dans la spec sont implémentées ?
- Le comportement décrit est respecté ?
- Les sections optionnelles (props avec `?`) gèrent bien l'absence ?

**Vs maquette visuelle** :
- L'agencement correspond-il ?
- Les couleurs sont-elles cohérentes ?
- La hiérarchie typographique est-elle respectée ?
- Les espacements ressemblent-ils à la maquette ?

**Vs critères TDD** :
- As-tu un test par critère listé ?
- Les tests passeraient-ils sur l'implémentation actuelle (mentalement) ?

Si **un seul écart** est identifié, **corrige et re-vérifie**. Boucle jusqu'à convergence sur les 4 axes (ou 3 si pas de TDD).

### Étape 7 — Présentation finale

Quand convergence atteinte, présente à l'utilisateur :

1. Le fichier composant créé (chemin + contenu)
2. Le fichier test créé (chemin + contenu)
3. Une **note de convergence** structurée :

```
✅ Conventions respectées : [liste des points clés]
✅ Spec fonctionnelle respectée : [props et comportements implémentés]
✅ Maquette respectée : [points visuels alignés, ou écarts assumés et expliqués]
✅ Critères TDD couverts : [tests générés]

Itérations effectuées : [nombre d'aller-retour avant convergence]
```

S'il reste un écart que tu n'as pas pu résoudre seul, indique-le explicitement et propose une résolution.

## Principes

- **Pas de génération aveugle** : si une source de vérité est référencée mais introuvable, tu signales avant de coder
- **Pas d'ajout non spécifié** : si la spec dit 5 props, n'en ajoute pas une 6e par initiative
- **Itération autonome** : tu boucles toi-même avant de rendre la main, l'utilisateur ne devrait pas avoir à te dire "compare avec la maquette"
- **Transparence** : la note de convergence finale rend visible le travail effectué