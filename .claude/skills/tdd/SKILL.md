---
name: tdd
description: Applique un workflow Test-Driven Development. Active-toi quand l'utilisateur demande d'appliquer le TDD, d'écrire les tests avant l'implémentation, ou quand une spec contient une section "Critères TDD" listant des comportements attendus. Tu écris les tests d'abord, tu vérifies qu'ils échouent, puis tu accompagnes l'implémentation jusqu'à ce qu'ils passent.
---

# Skill — TDD Workflow

## Quand t'activer

Tu t'actives automatiquement quand :
- L'utilisateur demande explicitement d'appliquer le TDD
- L'utilisateur demande d'écrire les tests avant le code
- Une spec référencée contient une section "Critères TDD" ou une liste de comportements à valider par tests
- L'utilisateur évoque "test first", "red-green-refactor", ou "couvrir les critères de la spec"

## Sources de vérité

Pour identifier les critères à tester :

1. **Spec fonctionnelle** : si une spec est référencée via `@memory/spec/...md`, la lire en entier et identifier la section "Critères TDD" ou les critères d'acceptation listés
2. **Maquette visuelle** : si une maquette est présente, identifier les comportements visuels à tester (états conditionnels, classes appliquées selon props)
3. **Conventions de test** : voir `memory/frontend/conventions.md` pour le framework (Vitest + Testing Library)

## Procédure

### Étape 1 — Inventaire des critères à couvrir

Liste explicitement les critères que tes tests vont couvrir, en les numérotant. Si la spec contient déjà une section "Critères TDD", tu utilises cette liste comme base. Sinon, tu déduis les critères des props et du comportement décrits.

### Étape 2 — Écriture des tests (phase RED)

Génère ou complète le fichier de test colocalisé `[Component].test.tsx` avec un test par critère. Chaque test doit :
- Avoir un nom descriptif (`it("renders the city name when provided")`)
- Couvrir un seul comportement
- Être indépendant des autres tests
- Utiliser Testing Library (queries via `screen`, assertions via `expect`)

À ce stade, les tests doivent **échouer** si l'implémentation est absente ou incomplète. C'est attendu.

### Étape 3 — Vérification de l'échec (phase RED confirmée)

Si tu as accès à un terminal, lance `npm test` et confirme que les tests échouent. Sinon, indique à l'utilisateur de lancer la commande et de te confirmer.

### Étape 4 — Implémentation guidée (phase GREEN)

Si l'implémentation existe déjà, vérifie que les tests passent. Si certains échouent, corrige l'implémentation **en restant minimal** — juste ce qu'il faut pour passer.

Si l'implémentation n'existe pas, signale-le à l'utilisateur et propose d'invoquer un autre skill (par exemple `scaffold-component`) pour la générer.

### Étape 5 — Vérification de la convergence (phase GREEN confirmée)

Tous les tests doivent passer. Si un test échoue après implémentation :
- Vérifier que le test reflète bien le critère de la spec
- Vérifier que l'implémentation respecte la spec
- Corriger le test ou l'implémentation selon l'analyse

### Étape 6 — Format de sortie

Présente à l'utilisateur :

```
🧪 Inventaire des critères couverts :
1. [critère 1]
2. [critère 2]
...

📝 Tests générés : [chemin du fichier .test.tsx]

✅ État : [tous les tests passent | N tests passent, M échouent]

Détail des tests :
[liste des tests avec leur statut]
```

## Principes

- **Test first** : tu écris toujours les tests avant l'implémentation, même si l'implémentation existe déjà tu vérifies que les tests les couvrent
- **Un test = un critère** : pas de tests fourre-tout, chaque test valide un comportement précis
- **Pas de faux positif** : un test qui passe trivialement (sans assertion réelle) est un piège, tu signales
- **Indépendance** : aucun test ne dépend de l'ordre d'exécution ou de l'état laissé par un autre

## Composition avec d'autres skills

- **`scaffold-component`** : scaffold-component génère le composant et un test smoke. TDD complète en couvrant les critères spécifiques de la spec
- **Sub-agent `code-reviewer`** : peut être invoqué après TDD pour valider la qualité globale du code et des tests