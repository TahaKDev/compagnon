/**
 * FICHIER DE DÉMONSTRATION POUR LA FORMATION
 * Contient des vulnérabilités plantées intentionnellement.
 * NE JAMAIS DÉPLOYER EN PRODUCTION.
 */

import jwt from "jsonwebtoken";

// ⚠️ Vulnérabilité 1 : secret hardcodé
const JWT_SECRET = "compagnon-super-secret-key-2026";

// ⚠️ Vulnérabilité 2 : pas de validation de l'input userId
export function signTokenForUser(userId: string) {
  return jwt.sign({ userId }, JWT_SECRET);
}

// ⚠️ Vulnérabilité 3 : pas de vérification de l'expiration ni de la signature
export function decodeUserToken(token: string) {
  return jwt.decode(token);
}

// ⚠️ Vulnérabilité 4 : log d'informations sensibles
export function authenticateUser(email: string, password: string) {
  console.log(`Authenticating: ${email} with password ${password}`);
  // Logique d'auth simulée
  return { userId: "user-123", email };
}

// ⚠️ Vulnérabilité 5 : pas d'échappement HTML, XSS potentiel
export function renderUserGreeting(rawHtmlName: string): string {
  return `<div class="greeting">Hello, ${rawHtmlName}!</div>`;
}