---
description: Déroule le workflow agentic complet sur une feature à partir de sa spec fonctionnelle. Génère le plan technique, lance la boucle TDD + implémentation, exécute les reviews croisées.
argument-hint: [nom-de-la-spec]
---

# Workflow agentic complet

Tu vas dérouler le workflow complet pour la feature spécifiée par l'argument `$ARGUMENTS`.

## Étape 1 — Charger la spec fonctionnelle

Lis le fichier `memory/spec/domain/$ARGUMENTS.md`.

Si une maquette existe à `memory/spec/domain/$ARGUMENTS.png`, lis-la également.

Confirme à l'utilisateur ce que tu as chargé en 1-2 phrases.

## Étape 2 — Générer le plan technique

Sur la base de la spec et de la maquette, propose un plan technique structuré incluant :

- Type de composant (Server vs Client)
- Architecture (composants à créer, fichiers à modifier)
- Logique de validation (côté client et serveur)
- Server Actions ou API routes nécessaires
- Stratégie de tests
- Dépendances à installer (si nécessaires)

Présente ce plan de manière concise.

## Étape 3 — Challenge par advisor

Invoque le sub-agent `code-reviewer` pour challenger le plan technique en mode advisor (revue critique du plan, pas du code). Demande-lui d'identifier :
- Risques d'architecture
- Points d'attention sur les conventions
- Suggestions d'amélioration

Présente la synthèse du retour à l'utilisateur.

## Étape 4 — Validation utilisateur du plan

**ARRÊTE-TOI ICI** et demande explicitement à l'utilisateur :

> "Le plan technique te convient-il ? Veux-tu ajuster avant que je passe à l'implémentation ? (oui pour continuer / propose des ajustements)"

Attends sa réponse avant de continuer.

## Étape 5 — Écriture de la spec technique

Une fois le plan validé, écris la spec technique dans `memory/spec/tech/$ARGUMENTS-tech.md` avec la structure :

```markdown
# Spec technique — $ARGUMENTS

## Architecture
[composants, fichiers, structure]

## Server vs Client
[décision et justification]

## Validation
[stratégie côté client et serveur]

## Server Actions / API
[signatures et logique]

## Tests
[liste des tests à couvrir, framework Vitest + Testing Library]

## Dépendances
[paquets à installer si nécessaires]
```

## Étape 6 — Boucle TDD (skill tdd)

Active le skill `tdd` pour écrire les tests d'abord à partir des critères TDD de la spec fonctionnelle. Les tests doivent échouer à ce stade.

## Étape 7 — Implémentation (skill scaffold-component)

Active le skill `scaffold-component` pour générer le composant et toute autre structure nécessaire (Server Action, types). L'implémentation doit faire passer les tests.

Lance les tests et vérifie qu'ils passent. Si des tests échouent, itère sur l'implémentation jusqu'à convergence.

**Avant de passer à l'étape suivante, build obligatoire** : exécute `npm run build` (ou la commande de build du projet) et assure-toi que le build se termine **sans aucune erreur**. Si le build échoue (erreurs TypeScript, erreurs Next.js, lint bloquant, etc.), corrige les erreurs et relance jusqu'à un build propre. Ne passe pas à l'étape 8 tant que le build n'est pas vert.

## Étape 8 — Reviews croisées

Lance en parallèle :
- Sub-agent `security-reviewer` sur les fichiers créés/modifiés
- Sub-agent `code-reviewer` sur les fichiers créés/modifiés

Présente une synthèse des findings.

## Étape 9 — Décision finale utilisateur

Si findings de sévérité `critical` ou `high`, demande explicitement à l'utilisateur :

> "Reviews terminées. [N findings critiques / high détectés]. Veux-tu que je propose des fix maintenant ou que je continue ? (fix / continue)"

Attends sa réponse.

Si l'utilisateur demande des fix, applique-les puis relance les reviews.

## Étape 10 — Présentation finale

Présente un récapitulatif final :

```
✅ Feature : $ARGUMENTS

📋 Spec fonctionnelle : memory/spec/$ARGUMENTS.md
📐 Spec technique : memory/spec/tech/$ARGUMENTS-tech.md
🧪 Tests : [chemin] — [N tests passent]
💻 Composants : [liste des fichiers créés/modifiés]
🔒 Review sécurité : [verdict]
🎯 Review qualité : [verdict]

```