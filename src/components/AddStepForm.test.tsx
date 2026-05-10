import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AddStepForm } from "@/components/AddStepForm";
import { addEtape } from "@/lib/etape/actions";

vi.mock("@/lib/etape/actions", () => ({
  addEtape: vi.fn(),
}));

const addEtapeMock = vi.mocked(addEtape);

const ITINERAIRE_ID = "itineraire-test-id";

function fillValidForm() {
  fireEvent.change(screen.getByLabelText(/ville/i), {
    target: { value: "Lisbonne" },
  });
  fireEvent.change(screen.getByLabelText(/^pays/i), {
    target: { value: "Portugal" },
  });
  fireEvent.change(screen.getByLabelText(/date d'arrivée/i), {
    target: { value: "2026-05-12" },
  });
  fireEvent.change(screen.getByLabelText(/date de départ/i), {
    target: { value: "2026-05-15" },
  });
}

describe("AddStepForm", () => {
  beforeEach(() => {
    addEtapeMock.mockReset();
    addEtapeMock.mockResolvedValue({ success: true });
  });

  it("rend tous les champs requis (ville, pays, date d'arrivée, date de départ)", () => {
    render(<AddStepForm itineraireId={ITINERAIRE_ID} />);
    expect(screen.getByLabelText(/ville/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^pays/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date d'arrivée/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date de départ/i)).toBeInTheDocument();
  });

  it("rend les champs optionnels (hébergement, activités)", () => {
    render(<AddStepForm itineraireId={ITINERAIRE_ID} />);
    expect(screen.getByLabelText(/hébergement/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/activités/i)).toBeInTheDocument();
  });

  it("affiche un message d'erreur sous le champ ville quand on soumet sans le remplir", async () => {
    render(<AddStepForm itineraireId={ITINERAIRE_ID} />);
    fireEvent.change(screen.getByLabelText(/^pays/i), {
      target: { value: "Portugal" },
    });
    fireEvent.change(screen.getByLabelText(/date d'arrivée/i), {
      target: { value: "2026-05-12" },
    });
    fireEvent.change(screen.getByLabelText(/date de départ/i), {
      target: { value: "2026-05-15" },
    });
    fireEvent.click(screen.getByRole("button", { name: /ajouter/i }));

    expect(await screen.findByText(/ville est obligatoire|ville est requise/i)).toBeInTheDocument();
    expect(addEtapeMock).not.toHaveBeenCalled();
  });

  it("affiche un message d'erreur sous dateDepart quand le départ est avant l'arrivée", async () => {
    render(<AddStepForm itineraireId={ITINERAIRE_ID} />);
    fireEvent.change(screen.getByLabelText(/ville/i), {
      target: { value: "Lisbonne" },
    });
    fireEvent.change(screen.getByLabelText(/^pays/i), {
      target: { value: "Portugal" },
    });
    fireEvent.change(screen.getByLabelText(/date d'arrivée/i), {
      target: { value: "2026-05-15" },
    });
    fireEvent.change(screen.getByLabelText(/date de départ/i), {
      target: { value: "2026-05-12" },
    });
    fireEvent.click(screen.getByRole("button", { name: /ajouter/i }));

    expect(await screen.findByText(/départ doit être après l'arrivée|départ doit être après|départ est antérieur/i)).toBeInTheDocument();
    expect(addEtapeMock).not.toHaveBeenCalled();
  });

  it("appelle la Server Action avec les données du formulaire à la soumission valide", async () => {
    render(<AddStepForm itineraireId={ITINERAIRE_ID} />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: /ajouter/i }));

    await waitFor(() => {
      expect(addEtapeMock).toHaveBeenCalledTimes(1);
    });
    const formData = addEtapeMock.mock.calls[0][0] as FormData;
    expect(formData.get("ville")).toBe("Lisbonne");
    expect(formData.get("pays")).toBe("Portugal");
    expect(formData.get("dateArrivee")).toBe("2026-05-12");
    expect(formData.get("dateDepart")).toBe("2026-05-15");
    expect(formData.get("itineraireId")).toBe(ITINERAIRE_ID);
  });

  it("désactive le bouton primaire pendant la soumission", async () => {
    let resolveAction: (v: { success: boolean }) => void = () => {};
    addEtapeMock.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveAction = resolve;
        }),
    );

    render(<AddStepForm itineraireId={ITINERAIRE_ID} />);
    fillValidForm();
    const submitButton = screen.getByRole("button", { name: /ajouter/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /ajout en cours/i })).toBeDisabled();
    });

    resolveAction({ success: true });
  });

  it("réinitialise le formulaire et appelle onSuccess après une soumission réussie", async () => {
    const onSuccess = vi.fn();
    render(<AddStepForm itineraireId={ITINERAIRE_ID} onSuccess={onSuccess} />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: /ajouter/i }));

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledTimes(1);
    });

    expect(screen.getByLabelText(/ville/i)).toHaveValue("");
    expect(screen.getByLabelText(/^pays/i)).toHaveValue("");
    expect(screen.getByLabelText(/date d'arrivée/i)).toHaveValue("");
    expect(screen.getByLabelText(/date de départ/i)).toHaveValue("");
  });

  it("appelle onCancel sans soumettre quand on clique sur Annuler", () => {
    const onCancel = vi.fn();
    render(<AddStepForm itineraireId={ITINERAIRE_ID} onCancel={onCancel} />);

    fireEvent.click(screen.getByRole("button", { name: /annuler/i }));

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(addEtapeMock).not.toHaveBeenCalled();
  });

  it("affiche un message d'erreur global quand la Server Action retourne une erreur", async () => {
    addEtapeMock.mockResolvedValueOnce({
      success: false,
      error: "Erreur serveur",
    });
    render(<AddStepForm itineraireId={ITINERAIRE_ID} />);
    fillValidForm();
    fireEvent.click(screen.getByRole("button", { name: /ajouter/i }));

    expect(await screen.findByText(/erreur serveur/i)).toBeInTheDocument();
  });
});
