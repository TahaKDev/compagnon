# UC3 — ItineraryTimeline

## Contexte

Composant de visualisation chronologique de toutes les étapes d'un carnet de voyage sous forme de timeline verticale. L'utilisateur visualise d'un coup d'œil l'enchaînement de son voyage.

## Critères fonctionnels

### Props attendues

```typescript
type ItineraryStep = {
  id: string;
  ville: string;
  pays: string;
  dateArrivee: Date;
  dateDepart: Date;
  hebergement?: string;
};

type ItineraryTimelineProps = {
  steps: ItineraryStep[];
  currentDate?: Date; // Optionnel, par défaut new Date()
};
```

### Comportement

- Affiche les étapes triées par `dateArrivee` croissante
- Chaque étape est numérotée (1, 2, 3...) selon son ordre chronologique
- Une ligne verticale relie visuellement les étapes
- L'étape "actuelle" (celle dont la `currentDate` est entre `dateArrivee` et `dateDepart` inclus) est mise en évidence visuellement
- Si la liste est vide, affiche un message "Aucune étape pour l'instant"
- Server Component (pas d'interactivité, pas de `'use client'`)

### Format d'affichage par étape

- Numéro de l'étape (gros, à gauche de la timeline)
- Ville, Pays
- Plage de dates au format "12 mars → 15 mars 2026"
- Hébergement (si présent), en italique
- Durée en jours calculée automatiquement (ex: "3 jours")

## Description de la maquette

Layout vertical, pleine largeur du conteneur parent.

À gauche : une colonne fine (40px) avec :
- Les numéros d'étape dans des cercles (40px diamètre, couleur primaire #c4543d, texte blanc)
- Une ligne verticale (2px) entre les cercles, couleur muted (#7a6b5d)

À droite : une carte par étape contenant :
- Titre `Ville, Pays` (texte large, brun foncé #3a2d24)
- Sous-titre dates (couleur muted)
- Durée en jours (badge ambre #d4a04a)
- Hébergement en italique si présent

L'étape actuelle a :
- Cercle agrandi (50px) avec un anneau extérieur ambre #d4a04a
- Carte avec bordure gauche épaisse en couleur primaire

Espacement entre étapes : 32px.

## Critères TDD

### Critère 1 — Tri chronologique

Étant donné une liste d'étapes dans un ordre quelconque, quand le composant est rendu, les étapes doivent apparaître à l'écran triées par date d'arrivée croissante.

### Critère 2 — Numérotation

Étant donné une liste d'étapes, chaque étape doit afficher un numéro qui reflète son ordre chronologique en commençant par 1, indépendamment de l'ordre dans lequel les étapes sont passées en props.

### Critère 3 — Calcul automatique de la durée

Pour chaque étape, le composant doit afficher la durée en jours, calculée comme la différence entre la date de départ et la date d'arrivée. Par exemple, une étape du 12 au 15 mars affiche "3 jours".

### Critère 4 — Mise en évidence de l'étape actuelle

Étant donné une `currentDate`, l'étape dont la `currentDate` se situe entre `dateArrivee` (inclus) et `dateDepart` (inclus) doit être visuellement distinguée des autres étapes (par exemple via un attribut `data-current="true"` ou une classe CSS spécifique). Si aucune étape ne contient la `currentDate`, aucune étape n'est mise en évidence.

### Critère 5 — Hébergement optionnel

Quand une étape contient une valeur pour `hebergement`, ce nom doit être visible à l'écran. Quand l'attribut `hebergement` est absent ou vide, aucune section hébergement n'est affichée pour cette étape.

### Critère 6 — État vide

Quand la liste d'étapes est vide, le composant doit afficher le message "Aucune étape pour l'instant" et ne doit afficher aucune carte d'étape.

## Fichiers à créer

- `src/components/ItineraryTimeline.tsx`
- `src/components/ItineraryTimeline.test.tsx`