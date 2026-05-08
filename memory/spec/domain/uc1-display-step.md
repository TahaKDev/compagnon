# Spec UC1 — Afficher une étape d'itinéraire

## Critères fonctionnels

Le composant `ItineraryStep` affiche une étape unique d'un voyage. Composant d'affichage pur, Server Component, sans interactivité.

### Props

```ts
interface ItineraryStepProps {
  numero: number;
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

- Carte arrondie sur fond blanc, ombre légère, bordure gauche accentuée terracotta
- En-tête : badge `Étape0X` (numéro padé sur 2 chiffres) + label « Ville » en small caps, et compteur « X nuits » à droite
- Singulier/pluriel respecté pour le compteur (`1 nuit`, `3 nuits`)
- Titre h3 en serif : ville en gras, suivie de `, Pays` en regular
- Dates en français court avec flèche (`12 mai → 15 mai`), précédées d'une icône calendrier
- Section « Hébergement » si présente : libellé small caps + texte serif italique muted
- Section « Activités » si présentes : libellé small caps + liste à puces colorées (split par retour ligne)
- Sections séparées par un fin trait horizontal
- Composant responsive (mobile + desktop)

## Maquette visuelle

Voir `memory/spec/domain/uc1-display-step.png` (à générer via IA).

## Critères TDD

- Le composant rend sans erreur avec props minimales (numero, ville, pays, dates)
- Le titre affiche bien "Ville, Pays"
- Le badge affiche `Étape0X` avec le numéro padé sur 2 chiffres
- Le compteur de nuits affiche le bon nombre, avec accord singulier/pluriel
- Les dates sont formatées au format français court
- Si `hebergement` est fourni, il est affiché
- Si `activites` est fournie, elle est rendue (test sur la présence du texte)
- Si `hebergement` ou `activites` sont absents, leur section n'est pas rendue (pas de div vide)

## Hors périmètre V1

- Pas d'interaction (clic, hover avancé)
- Pas de routing vers une page détail
- Pas de récupération de données — tout via props
- Pas de gestion de photos (V2)