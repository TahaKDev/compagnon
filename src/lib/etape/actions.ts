"use server";

// TODO: test d'intégration de la persistance Prisma (V2 — nécessite infra DB de test).
// La logique de validation est couverte par src/lib/etape/schema.test.ts.

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { validateEtape } from "@/lib/etape/schema";

export async function addEtape(
  formData: FormData,
): Promise<{ success: boolean; error?: string }> {
  const itineraireId = stringField(formData, "itineraireId");
  if (!itineraireId) {
    return { success: false, error: "Itinéraire introuvable" };
  }

  const validation = validateEtape({
    ville: stringField(formData, "ville"),
    pays: stringField(formData, "pays"),
    dateArrivee: stringField(formData, "dateArrivee"),
    dateDepart: stringField(formData, "dateDepart"),
    hebergement: stringField(formData, "hebergement") || undefined,
    activites: stringField(formData, "activites") || undefined,
  });

  if (!validation.success) {
    return { success: false, error: "Données invalides" };
  }

  try {
    const itineraire = await prisma.itineraire.findUnique({
      where: { id: itineraireId },
    });
    if (!itineraire) {
      return { success: false, error: "Itinéraire introuvable" };
    }

    await prisma.etape.create({
      data: {
        ...validation.data,
        itineraireId,
      },
    });

    revalidatePath("/");
    return { success: true };
  } catch (err) {
    console.error("addEtape failed", err);
    return { success: false, error: "Erreur serveur" };
  }
}

function stringField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}
