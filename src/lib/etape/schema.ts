export interface EtapeInput {
  ville: string;
  pays: string;
  dateArrivee: string;
  dateDepart: string;
  hebergement?: string;
  activites?: string;
}

export interface EtapeData {
  ville: string;
  pays: string;
  dateArrivee: Date;
  dateDepart: Date;
  hebergement?: string;
  activites?: string;
}

export type ValidationResult =
  | { success: true; data: EtapeData }
  | { success: false; errors: Partial<Record<keyof EtapeInput, string>> };

export function validateEtape(input: EtapeInput): ValidationResult {
  const errors: Partial<Record<keyof EtapeInput, string>> = {};

  const ville = (input.ville ?? "").trim();
  if (ville.length < 2) {
    errors.ville = "La ville est obligatoire (2 caractères minimum).";
  } else if (ville.length > 100) {
    errors.ville = "La ville doit faire 100 caractères maximum.";
  }

  const pays = (input.pays ?? "").trim();
  if (pays.length < 2) {
    errors.pays = "Le pays est obligatoire (2 caractères minimum).";
  } else if (pays.length > 100) {
    errors.pays = "Le pays doit faire 100 caractères maximum.";
  }

  const dateArrivee = parseIsoDate(input.dateArrivee);
  if (!dateArrivee) {
    errors.dateArrivee = "La date d'arrivée est invalide.";
  }

  const dateDepart = parseIsoDate(input.dateDepart);
  if (!dateDepart) {
    errors.dateDepart = "La date de départ est invalide.";
  }

  if (dateArrivee && dateDepart && dateDepart.getTime() < dateArrivee.getTime()) {
    errors.dateDepart = "Le départ doit être après l'arrivée.";
  }

  const hebergement = input.hebergement?.trim();
  if (hebergement && hebergement.length > 200) {
    errors.hebergement = "L'hébergement doit faire 200 caractères maximum.";
  }

  const activites = input.activites?.trim();
  if (activites && activites.length > 1000) {
    errors.activites = "Les activités doivent faire 1000 caractères maximum.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      ville,
      pays,
      dateArrivee: dateArrivee as Date,
      dateDepart: dateDepart as Date,
      hebergement: hebergement && hebergement.length > 0 ? hebergement : undefined,
      activites: activites && activites.length > 0 ? activites : undefined,
    },
  };
}

function parseIsoDate(value: string | undefined): Date | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return null;
  return date;
}
