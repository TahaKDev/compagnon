import { describe, it, expect } from "vitest";
import { validateEtape } from "@/lib/etape/schema";

const validInput = {
  ville: "Lisbonne",
  pays: "Portugal",
  dateArrivee: "2026-05-12",
  dateDepart: "2026-05-15",
};

describe("validateEtape", () => {
  it("retourne success: false avec une erreur sur ville quand ville est vide", () => {
    const result = validateEtape({ ...validInput, ville: "" });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.ville).toBeDefined();
  });

  it("retourne une erreur sur ville quand elle a moins de 2 caractères", () => {
    const result = validateEtape({ ...validInput, ville: "L" });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.ville).toBeDefined();
  });

  it("retourne une erreur sur ville quand elle dépasse 100 caractères", () => {
    const result = validateEtape({ ...validInput, ville: "x".repeat(101) });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.ville).toBeDefined();
  });

  it("retourne une erreur sur pays quand pays est vide", () => {
    const result = validateEtape({ ...validInput, pays: "" });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.pays).toBeDefined();
  });

  it("retourne une erreur sur dateArrivee quand la date est invalide", () => {
    const result = validateEtape({ ...validInput, dateArrivee: "pas-une-date" });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.dateArrivee).toBeDefined();
  });

  it("retourne une erreur sur dateDepart quand dateDepart < dateArrivee", () => {
    const result = validateEtape({
      ...validInput,
      dateArrivee: "2026-05-15",
      dateDepart: "2026-05-12",
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.dateDepart).toBeDefined();
  });

  it("accepte dateDepart == dateArrivee (séjour 0 nuit autorisé)", () => {
    const result = validateEtape({
      ...validInput,
      dateArrivee: "2026-05-12",
      dateDepart: "2026-05-12",
    });
    expect(result.success).toBe(true);
  });

  it("retourne une erreur sur hebergement quand il dépasse 200 caractères", () => {
    const result = validateEtape({
      ...validInput,
      hebergement: "x".repeat(201),
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.hebergement).toBeDefined();
  });

  it("retourne une erreur sur activites quand elles dépassent 1000 caractères", () => {
    const result = validateEtape({
      ...validInput,
      activites: "x".repeat(1001),
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.activites).toBeDefined();
  });

  it("retourne success: true avec les dates parsées sur un payload minimal valide", () => {
    const result = validateEtape(validInput);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.ville).toBe("Lisbonne");
    expect(result.data.pays).toBe("Portugal");
    expect(result.data.dateArrivee).toBeInstanceOf(Date);
    expect(result.data.dateDepart).toBeInstanceOf(Date);
    expect(result.data.dateArrivee.toISOString().slice(0, 10)).toBe("2026-05-12");
    expect(result.data.dateDepart.toISOString().slice(0, 10)).toBe("2026-05-15");
  });

  it("retourne success: true avec hebergement et activites sur un payload complet", () => {
    const result = validateEtape({
      ...validInput,
      hebergement: "Hôtel Bairro Alto",
      activites: "Visite Alfama\nPasteis de nata",
    });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.hebergement).toBe("Hôtel Bairro Alto");
    expect(result.data.activites).toBe("Visite Alfama\nPasteis de nata");
  });

  it("trim les espaces autour de ville et pays avant validation de longueur", () => {
    const result = validateEtape({
      ...validInput,
      ville: "  L  ",
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(result.errors.ville).toBeDefined();
  });
});
