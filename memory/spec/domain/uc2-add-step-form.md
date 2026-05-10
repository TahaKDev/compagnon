# Spec UC2 — Formulaire d'ajout d'une étape

## Critères fonctionnels

Le composant `AddStepForm` permet à l'agent voyage d'ajouter une nouvelle étape à un itinéraire existant. Composant interactif (Client Component) avec validation des entrées et soumission asynchrone.

### Props

```ts
interface AddStepFormProps {
  itineraireId: string;          // ID de l'itinéraire auquel l'étape sera rattachée
  onSuccess?: () => void;        // Callback optionnel après soumission réussie
  onCancel?: () => void;         // Callback optionnel sur clic Annuler
  className?: string;
}
```

### Champs du formulaire

- `ville` : string, requis, min 2 caractères, max 100 caractères
- `pays` : string, requis, min 2 caractères, max 100 caractères
- `dateArrivee` : Date, requise
- `dateDepart` : Date, requise, doit être >= dateArrivee
- `hebergement` : string, optionnel, max 200 caractères
- `activites` : string, optionnel, max 1000 caractères, peut contenir plusieurs lignes

### Comportement

- À la soumission, le formulaire valide les champs côté client
- Si erreurs, afficher un message rouge sous chaque champ concerné
- Si tout est valide, appeler une Server Action `addEtape()` qui persiste l'étape via Prisma
- Pendant la soumission, désactiver les boutons et afficher un état de chargement sur le bouton primaire
- Après succès, réinitialiser le formulaire et appeler `onSuccess` si fourni
- Sur erreur serveur, afficher un message d'erreur global en haut du formulaire
- Le bouton "Annuler" appelle `onCancel` si fourni, sans persister

### Server Action

`addEtape(formData: FormData): Promise<{ success: boolean; error?: string }>`

- Reçoit les données du formulaire
- Re-valide côté serveur (sécurité)
- Crée l'étape via Prisma
- Retourne le statut

## Maquette visuelle

Voir `memory/spec/uc2-add-step-form.png`.

## Critères TDD

- Le formulaire rend tous les champs requis (ville, pays, dates)
- Le formulaire rend les champs optionnels (hébergement, activités)
- La soumission avec champ ville vide affiche un message d'erreur sur ville
- La soumission avec dateDepart < dateArrivee affiche un message d'erreur sur dateDepart
- La soumission valide appelle bien la Server Action
- Pendant la soumission, le bouton primaire est désactivé
- Sur succès, le formulaire est réinitialisé et `onSuccess` est appelé
- Le bouton Annuler appelle `onCancel` sans soumettre

## Hors périmètre V1

- Pas d'autocomplétion ville/pays
- Pas d'upload de photo (V2)
- Pas de drag & drop pour réorganiser l'ordre des étapes (séparé)
- Pas de validation de fuseau horaire (dates en local browser)