import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AddStepLauncher } from "@/components/AddStepLauncher";

vi.mock("@/lib/etape/actions", () => ({
  addEtape: vi.fn().mockResolvedValue({ success: true }),
}));

const ITINERAIRE_ID = "itineraire-test-id";

describe("AddStepLauncher", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("affiche un bouton « Ajouter une étape » au rendu initial sans afficher le formulaire", () => {
    render(<AddStepLauncher itineraireId={ITINERAIRE_ID} />);
    expect(
      screen.getByRole("button", { name: /ajouter une étape/i }),
    ).toBeInTheDocument();
    expect(screen.queryByLabelText(/ville/i)).not.toBeInTheDocument();
  });

  it("affiche le formulaire après un click sur le bouton", () => {
    render(<AddStepLauncher itineraireId={ITINERAIRE_ID} />);
    fireEvent.click(screen.getByRole("button", { name: /ajouter une étape/i }));
    expect(screen.getByLabelText(/ville/i)).toBeInTheDocument();
  });

  it("referme le formulaire quand on clique sur Annuler dans le formulaire", () => {
    render(<AddStepLauncher itineraireId={ITINERAIRE_ID} />);
    fireEvent.click(screen.getByRole("button", { name: /ajouter une étape/i }));
    expect(screen.getByLabelText(/ville/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /annuler/i }));

    expect(screen.queryByLabelText(/ville/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /ajouter une étape/i }),
    ).toBeInTheDocument();
  });
});
