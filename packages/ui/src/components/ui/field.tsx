import { type InputHTMLAttributes, useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/cn";

export interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  error?: string;
}

export function Field({
  label,
  description,
  error,
  className,
  id: externalId,
  ...props
}: FieldProps) {
  const generatedId = useId();
  const id = externalId ?? generatedId;
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        aria-describedby={[descriptionId, errorId].filter(Boolean).join(" ") || undefined}
        aria-invalid={error ? true : undefined}
        {...props}
      />
      {description && !error && (
        <p id={descriptionId} className="text-[0.75rem] text-muted-foreground">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-[0.75rem] text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
