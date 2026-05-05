# Spec UC1 — Afficher une étape d'itinéraire

## Critères fonctionnels

Le composant `ItineraryStep` affiche une étape unique d'un voyage. Composant d'affichage pur, Server Component, sans interactivité.

### Props

```ts
interface ItineraryStepProps {
  ville: string;
  pays: string;
  dateArrivee: Date;
  dateDepart: Date;
  hebergement?: string;
  activites?: string;
  className?: string;
}
```

### Comportement

- Carte avec bordure et padding
- Ville et pays en en-tête (h3)
- Dates affichées en formaté français court ("12 mai → 15 mai")
- Hébergement si présent, en muted
- Activités si présentes, en liste à puces
- Composant responsive (mobile + desktop)

## Maquette visuelle

Voir `memory/spec/uc1-display-step.png` (à générer via IA).

## Critères TDD

- Le composant rend sans erreur avec props minimales (ville, pays, dates)
- Le titre affiche bien "Ville, Pays"
- Les dates sont formatées au format français court
- Si `hebergement` est fourni, il est affiché
- Si `activites` est fournie, elle est rendue (test sur la présence du texte)
- Si `hebergement` ou `activites` sont absents, leur section n'est pas rendue (pas de div vide)

## Hors périmètre V1

- Pas d'interaction (clic, hover avancé)
- Pas de routing vers une page détail
- Pas de récupération de données — tout via props
- Pas de gestion de photos (V2)