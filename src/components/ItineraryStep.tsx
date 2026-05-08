import { cn } from "@/lib/utils";

export interface ItineraryStepProps {
  numero: number;
  ville: string;
  pays: string;
  dateArrivee: Date;
  dateDepart: Date;
  hebergement?: string;
  activites?: string;
  className?: string;
}

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
});

const ONE_DAY_MS = 1000 * 60 * 60 * 24;

function nightsBetween(start: Date, end: Date) {
  return Math.max(
    0,
    Math.round((end.getTime() - start.getTime()) / ONE_DAY_MS),
  );
}

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="12"
      height="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="inline-block"
    >
      <path d="M12 21s7-7.58 7-12a7 7 0 1 0-14 0c0 4.42 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="inline-block"
    >
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
    </svg>
  );
}

export function ItineraryStep({
  numero,
  ville,
  pays,
  dateArrivee,
  dateDepart,
  hebergement,
  activites,
  className,
}: ItineraryStepProps) {
  const activitesList = activites
    ?.split("\n")
    .map((ligne) => ligne.trim())
    .filter(Boolean);

  const [debut, fin] =
    dateArrivee <= dateDepart
      ? [dateArrivee, dateDepart]
      : [dateDepart, dateArrivee];

  const nuits = nightsBetween(debut, fin);
  const numeroFormate = String(numero).padStart(2, "0");
  const badgeLabel = `Étape${numeroFormate}`;

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-2xl bg-white p-5 sm:p-6",
        "shadow-sm ring-1 ring-stone-200/70",
        "border-l-4 border-l-terracotta",
        className,
      )}
    >
      <header className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-terracotta-light px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-terracotta">
            {badgeLabel}
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500">
            <PinIcon />
            Ville
          </span>
        </div>
        <p className="shrink-0 text-xs text-stone-500">
          {nuits} {nuits > 1 ? "nuits" : "nuit"}
        </p>
      </header>

      <h3 className="mt-3 font-serif text-2xl text-stone-900">
        <span className="font-bold">{ville}</span>
        <span>, {pays}</span>
      </h3>

      <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-500">
        <CalendarIcon />
        <span>
          <time dateTime={toIsoDate(debut)}>{dateFormatter.format(debut)}</time>
          {" → "}
          <time dateTime={toIsoDate(fin)}>{dateFormatter.format(fin)}</time>
        </span>
      </p>

      {hebergement ? (
        <section className="mt-4 border-t border-stone-100 pt-3">
          <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500">
            <span aria-hidden="true">— </span>Hébergement
          </h4>
          <p className="mt-1 font-serif text-sm italic text-stone-600">
            {hebergement}
          </p>
        </section>
      ) : null}

      {activitesList && activitesList.length > 0 ? (
        <section className="mt-4 border-t border-stone-100 pt-3">
          <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500">
            <span aria-hidden="true">◆ </span>Activités
          </h4>
          <ul className="mt-1 space-y-1 text-sm text-stone-700">
            {activitesList.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 block size-1 shrink-0 rounded-full bg-terracotta"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
