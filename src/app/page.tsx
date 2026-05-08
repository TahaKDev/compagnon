import { ItineraryStep } from "@/components/ItineraryStep";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-12 gap-4">
      <h1 className="text-4xl font-bold mb-8">Compagnon</h1>
      <div className="w-full max-w-2xl">
        <ItineraryStep
          ville="Lisbonne"
          pays="Portugal"
          dateArrivee={new Date("2026-05-12")}
          dateDepart={new Date("2026-05-15")}
          hebergement="Hôtel Bairro Alto"
          activites="Visite du quartier Alfama, Dégustation de pasteis de nata, Tramway 28"
        />
      </div>
    </main>
  );
}