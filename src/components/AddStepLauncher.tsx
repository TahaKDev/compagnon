"use client";

import { useState } from "react";
import { AddStepForm } from "@/components/AddStepForm";
import { cn } from "@/lib/utils";

export interface AddStepLauncherProps {
  itineraireId: string;
  className?: string;
}

export function AddStepLauncher({
  itineraireId,
  className,
}: AddStepLauncherProps) {
  const [open, setOpen] = useState(false);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md bg-terracotta px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-terracotta/90",
          className,
        )}
      >
        <span aria-hidden="true">+</span>
        Ajouter une étape
      </button>
    );
  }

  return (
    <AddStepForm
      itineraireId={itineraireId}
      onSuccess={() => setOpen(false)}
      onCancel={() => setOpen(false)}
      className={className}
    />
  );
}
