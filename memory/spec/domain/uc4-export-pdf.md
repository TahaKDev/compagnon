# UC4 — ExportPDF

## Contexte

Feature qui permet à l'utilisateur de télécharger son carnet de voyage au format PDF pour l'imprimer ou le partager. La génération se fait côté serveur.

## Critères fonctionnels

### Route API

- Endpoint : `GET /api/itinerary/[id]/export-pdf`
- Paramètre : `id` de l'itinéraire (Dynamic Route Handler Next.js)
- Retourne un fichier PDF en réponse (Content-Type: `application/pdf`)
- Headers : `Content-Disposition: attachment; filename="carnet-{id}.pdf"`
- Si l'itinéraire n'existe pas : 404 avec message JSON `{ "error": "Itinerary not found" }`

### Génération du PDF

- Utilise `@react-pdf/renderer` pour la génération
- Contenu :
  - Page de titre avec le nom du voyage et la plage de dates globale
  - Une page par étape avec ville, pays, dates, hébergement
  - Numérotation des pages en bas à droite
- Police : Helvetica (police par défaut compatible PDF)

### Bouton de déclenchement

- Composant client `ExportPDFButton.tsx`
- Props : `itineraryId: string`
- Click → fetch sur la route API → déclenche le téléchargement
- Pendant le chargement : bouton désactivé avec texte "Génération en cours..."
- En cas d'erreur : toast d'erreur via `sonner` (ou alert simple si sonner pas installé)

### Logique utilitaire

- Fichier `src/lib/pdf-generator.ts` qui exporte une fonction `generateItineraryPDF(itinerary): Promise<Buffer>`
- Cette fonction est appelée par le Route Handler
- Séparation propre : la logique de génération est testable indépendamment de la route

## Description de la maquette

### Bouton ExportPDFButton

- Bouton de taille standard (height: 40px)
- Couleur de fond : couleur primaire #c4543d
- Texte blanc, font-weight: 500
- Icône PDF à gauche (utiliser `lucide-react`, icône `FileDown`)
- Padding horizontal : 16px
- Border-radius : 6px
- Hover : background légèrement plus foncé
- État disabled : opacité 0.6, cursor not-allowed

### Layout du PDF généré

**Page de couverture :**
- Titre du carnet centré (32pt, gras)
- Sous-titre avec plage de dates (16pt, italique, couleur muted)
- Espace blanc

**Pages d'étapes :**
- Numéro de l'étape en haut à gauche (24pt, couleur primaire)
- Ville, Pays en titre (20pt, gras)
- Dates d'arrivée et de départ
- Hébergement si présent (italique)
- Durée en jours

## Critères TDD

### Critère 1 — Route Handler répond correctement pour un itinéraire existant

Quand une requête GET est envoyée sur `/api/itinerary/[id]/export-pdf` avec un `id` qui existe en base, la route doit répondre avec un statut HTTP 200, un header `Content-Type` égal à `application/pdf` et un header `Content-Disposition` contenant le mot `attachment` et le nom de fichier `carnet-[id].pdf`.

### Critère 2 — Route Handler répond 404 pour un itinéraire inexistant

Quand une requête GET est envoyée sur `/api/itinerary/[id]/export-pdf` avec un `id` qui n'existe pas en base, la route doit répondre avec un statut HTTP 404 et un corps JSON contenant `{ "error": "Itinerary not found" }`.

### Critère 3 — La fonction de génération produit un PDF valide

Étant donné un objet itinéraire complet (titre + au moins une étape), la fonction `generateItineraryPDF` doit retourner un `Buffer` non vide dont les 4 premiers octets correspondent à la signature standard d'un fichier PDF (`%PDF`).

### Critère 4 — Le bouton déclenche le téléchargement au clic

Quand l'utilisateur clique sur le bouton `ExportPDFButton`, le composant doit déclencher une requête réseau (fetch) vers l'URL `/api/itinerary/[itineraryId]/export-pdf`. L'`itineraryId` utilisé est celui passé en prop au composant.

### Critère 5 — Le bouton est désactivé pendant le chargement

Pendant qu'une requête de génération de PDF est en cours (entre le clic et la réception de la réponse), le bouton doit être désactivé (attribut `disabled` actif) et son texte doit indiquer un état de chargement (par exemple "Génération en cours..."). Une fois la requête terminée, le bouton redevient interactif avec son texte initial.

### Critère 6 — Gestion d'erreur

En cas d'erreur réseau ou de réponse non-200 du serveur, le composant doit informer l'utilisateur via un toast ou une alerte. L'utilisateur ne doit pas rester bloqué : le bouton redevient interactif après l'erreur.

## Fichiers à créer

- `src/app/api/itinerary/[id]/export-pdf/route.ts`
- `src/lib/pdf-generator.ts`
- `src/lib/pdf-generator.test.ts`
- `src/components/ExportPDFButton.tsx`
- `src/components/ExportPDFButton.test.tsx`

## Dépendances à ajouter

```bash
npm install @react-pdf/renderer
```

Optionnel : `sonner` pour les toasts d'erreur (si non installé, utiliser `alert()` en fallback).