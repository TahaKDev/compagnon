import type { Etape } from "@prisma/client";
import { ItineraryStep } from "@/components/ItineraryStep";
import { AddStepLauncher } from "@/components/AddStepLauncher";
import { prisma } from "@/lib/db";

const DEMO_ITINERAIRE_ID = "demo-itineraire-portugal";

async function getOrCreateDemoItineraire() {
  return prisma.itineraire.upsert({
    where: { id: DEMO_ITINERAIRE_ID },
    update: {},
    create: {
      id: DEMO_ITINERAIRE_ID,
      titre: "Itinéraire de démo — Portugal",
      client: "Démo",
      dateDepart: new Date("2026-05-12"),
      dateRetour: new Date("2026-05-22"),
    },
  });
}

export default async function Home() {
  const itineraire = await getOrCreateDemoItineraire();
  const etapes = await prisma.etape.findMany({
    where: { itineraireId: itineraire.id },
    orderBy: { dateArrivee: "asc" },
  });

  return (
    <main className="flex min-h-screen flex-col items-center p-12 gap-4">
      <h1 className="text-4xl font-bold mb-8">Compagnon</h1>
      <div className="w-full max-w-2xl space-y-6">
        {etapes.length === 0 ? (
          <p className="text-sm text-stone-500">
            Aucune étape pour l&apos;instant. Ajoute la première ci-dessous.
          </p>
        ) : (
          etapes.map((etape: Etape, index: number) => (
            <ItineraryStep
              key={etape.id}
              numero={index + 1}
              ville={etape.ville}
              pays={etape.pays}
              dateArrivee={etape.dateArrivee}
              dateDepart={etape.dateDepart}
              hebergement={etape.hebergement ?? undefined}
              activites={etape.activites ?? undefined}
            />
          ))
        )}
        <AddStepLauncher itineraireId={itineraire.id} />
      </div>
    </main>
  );
}
