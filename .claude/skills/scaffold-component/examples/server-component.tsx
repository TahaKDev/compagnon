import { cn } from "@/lib/utils";

interface Props {
  title: string;
  description?: string;
  className?: string;
}

export function ComponentName({ title, description, className }: Props) {
  return (
    <article className={cn("p-4 border rounded-lg bg-white", className)}>
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground mt-2">{description}</p>
      )}
    </article>
  );
}