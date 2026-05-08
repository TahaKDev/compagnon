import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ItineraryStep } from "@/components/ItineraryStep";

const baseProps = {
  numero: 2,
  ville: "Lyon",
  pays: "France",
  dateArrivee: new Date(2025, 4, 12),
  dateDepart: new Date(2025, 4, 15),
};

describe("ItineraryStep", () => {
  it("rend sans erreur avec les props minimales", () => {
    render(<ItineraryStep {...baseProps} />);
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  it('affiche "Ville, Pays" en titre', () => {
    render(<ItineraryStep {...baseProps} />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Lyon, France" }),
    ).toBeInTheDocument();
  });

  it("affiche le badge avec le numéro d'étape sur 2 chiffres", () => {
    render(<ItineraryStep {...baseProps} numero={2} />);
    expect(screen.getByText("Étape02")).toBeInTheDocument();
  });

  it("affiche le nombre de nuits entre les deux dates", () => {
    render(<ItineraryStep {...baseProps} />);
    expect(screen.getByText("3 nuits")).toBeInTheDocument();
  });

  it("met « nuit » au singulier quand l'écart est d'une nuit", () => {
    render(
      <ItineraryStep
        {...baseProps}
        dateArrivee={new Date(2025, 4, 12)}
        dateDepart={new Date(2025, 4, 13)}
      />,
    );
    expect(screen.getByText("1 nuit")).toBeInTheDocument();
  });

  it("formate les dates au format français court avec une flèche", () => {
    render(<ItineraryStep {...baseProps} />);
    expect(screen.getByText(/12\s+mai.*→.*15\s+mai/)).toBeInTheDocument();
  });

  it("affiche l'hébergement quand il est fourni", () => {
    render(
      <ItineraryStep {...baseProps} hebergement="Hôtel des Voyageurs" />,
    );
    expect(screen.getByText("Hôtel des Voyageurs")).toBeInTheDocument();
  });

  it("n'affiche aucun texte d'hébergement quand il est absent", () => {
    render(<ItineraryStep {...baseProps} />);
    expect(screen.queryByText(/Hôtel/)).not.toBeInTheDocument();
  });

  it("rend les activités sous forme de liste à puces", () => {
    render(
      <ItineraryStep
        {...baseProps}
        activites={"Visite du musée\nDîner croisière"}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(screen.getByText("Visite du musée")).toBeInTheDocument();
    expect(screen.getByText("Dîner croisière")).toBeInTheDocument();
  });

  it("ne rend pas de liste quand les activités sont absentes", () => {
    render(<ItineraryStep {...baseProps} />);
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
