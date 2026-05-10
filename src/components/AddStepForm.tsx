"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { addEtape } from "@/lib/etape/actions";
import { validateEtape } from "@/lib/etape/schema";

export interface AddStepFormProps {
  itineraireId: string;
  onSuccess?: () => void;
  onCancel?: () => void;
  className?: string;
}

const EMPTY_VALUES = {
  ville: "",
  pays: "",
  dateArrivee: "",
  dateDepart: "",
  hebergement: "",
  activites: "",
};

type FieldKey = keyof typeof EMPTY_VALUES;
type FieldErrors = Partial<Record<FieldKey, string>>;

export function AddStepForm({
  itineraireId,
  onSuccess,
  onCancel,
  className,
}: AddStepFormProps) {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  function update<K extends FieldKey>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGlobalError(null);

    const validation = validateEtape({
      ville: values.ville,
      pays: values.pays,
      dateArrivee: values.dateArrivee,
      dateDepart: values.dateDepart,
      hebergement: values.hebergement || undefined,
      activites: values.activites || undefined,
    });

    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsPending(true);

    const formData = new FormData();
    formData.append("itineraireId", itineraireId);
    formData.append("ville", values.ville);
    formData.append("pays", values.pays);
    formData.append("dateArrivee", values.dateArrivee);
    formData.append("dateDepart", values.dateDepart);
    if (values.hebergement) formData.append("hebergement", values.hebergement);
    if (values.activites) formData.append("activites", values.activites);

    try {
      const result = await addEtape(formData);
      if (result.success) {
        setValues(EMPTY_VALUES);
        setErrors({});
        onSuccess?.();
      } else {
        setGlobalError(result.error ?? "Erreur serveur");
      }
    } catch {
      setGlobalError("Erreur serveur");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <article
      className={cn(
        "rounded-2xl bg-white p-6 sm:p-8 shadow-sm ring-1 ring-stone-200/70",
        className,
      )}
    >
      <header className="mb-5">
        <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500">
          <span aria-hidden="true">+</span>
          Nouvelle étape
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold text-stone-900">
          Ajouter une étape
        </h2>
      </header>

      {globalError ? (
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
        >
          {globalError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field
          id="ville"
          label="Ville"
          required
          placeholder="ex: Lisbonne"
          value={values.ville}
          error={errors.ville}
          onChange={(v) => update("ville", v)}
        />
        <Field
          id="pays"
          label="Pays"
          required
          placeholder="ex: Portugal"
          value={values.pays}
          error={errors.pays}
          onChange={(v) => update("pays", v)}
        />
        <div className="grid grid-cols-2 gap-3">
          <Field
            id="dateArrivee"
            label="Date d'arrivée"
            type="date"
            required
            placeholder="jj/mm/aaaa"
            value={values.dateArrivee}
            error={errors.dateArrivee}
            onChange={(v) => update("dateArrivee", v)}
          />
          <Field
            id="dateDepart"
            label="Date de départ"
            type="date"
            required
            placeholder="jj/mm/aaaa"
            value={values.dateDepart}
            error={errors.dateDepart}
            onChange={(v) => update("dateDepart", v)}
          />
        </div>
        <Field
          id="hebergement"
          label="Hébergement"
          optional
          placeholder="ex: Hôtel Bairro Alto"
          value={values.hebergement}
          error={errors.hebergement}
          onChange={(v) => update("hebergement", v)}
        />
        <FieldTextarea
          id="activites"
          label="Activités"
          optional
          placeholder={"ex: Visite du quartier Alfama\nDégustation de pasteis de nata"}
          help="Une activité par ligne"
          value={values.activites}
          error={errors.activites}
          onChange={(v) => update("activites", v)}
        />

        <div className="flex items-center justify-between pt-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="text-sm text-stone-500 hover:text-stone-700 disabled:opacity-50"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="rounded-md bg-terracotta px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-terracotta/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "Ajout en cours..." : "+ Ajouter l'étape"}
          </button>
        </div>
      </form>
    </article>
  );
}

interface FieldLabelProps {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
  optional?: boolean;
}

function FieldLabel({ htmlFor, children, required, optional }: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex items-center justify-between text-xs font-medium text-stone-700"
    >
      <span>
        {children}
        {required ? <span className="ml-0.5 text-stone-400"> *</span> : null}
      </span>
      {optional ? (
        <span className="text-[10px] uppercase tracking-wider text-stone-400">
          Optionnel
        </span>
      ) : null}
    </label>
  );
}

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
  placeholder?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

function Field({
  id,
  label,
  type = "text",
  required,
  optional,
  placeholder,
  value,
  error,
  onChange,
}: FieldProps) {
  return (
    <div>
      <FieldLabel htmlFor={id} required={required} optional={optional}>
        {label}
      </FieldLabel>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-1 w-full rounded-md border px-3 py-2 text-sm text-stone-900 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta",
          error ? "border-red-300" : "border-stone-200",
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface FieldTextareaProps {
  id: string;
  label: string;
  optional?: boolean;
  placeholder?: string;
  help?: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

function FieldTextarea({
  id,
  label,
  optional,
  placeholder,
  help,
  value,
  error,
  onChange,
}: FieldTextareaProps) {
  return (
    <div>
      <FieldLabel htmlFor={id} optional={optional}>
        {label}
      </FieldLabel>
      <textarea
        id={id}
        name={id}
        rows={4}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-1 w-full rounded-md border px-3 py-2 text-sm text-stone-900 placeholder:text-stone-300 focus:outline-none focus:ring-2 focus:ring-terracotta",
          error ? "border-red-300" : "border-stone-200",
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : help ? (
        <p className="mt-1 text-xs text-stone-400">{help}</p>
      ) : null}
    </div>
  );
}
