import { type ElementType, type HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

type TypographyVariant =
  | "display"
  | "display-2"
  | "section-title"
  | "subsection"
  | "feature"
  | "card-title"
  | "body-lg"
  | "body"
  | "caption"
  | "label"
  | "micro";

const variantConfig: Record<
  TypographyVariant,
  { defaultTag: ElementType; className: string }
> = {
  display: {
    defaultTag: "h1",
    className:
      "text-display leading-[0.92] uppercase font-normal text-white font-lambo",
  },
  "display-2": {
    defaultTag: "h1",
    className:
      "text-display-2 leading-[1.13] uppercase font-normal text-white font-lambo",
  },
  "section-title": {
    defaultTag: "h2",
    className:
      "text-section-title leading-[1.19] uppercase font-normal text-white font-lambo",
  },
  subsection: {
    defaultTag: "h3",
    className:
      "text-subsection leading-[1.15] uppercase font-normal text-white font-lambo",
  },
  feature: {
    defaultTag: "h4",
    className:
      "text-feature leading-[1.37] uppercase font-normal text-white font-lambo",
  },
  "card-title": {
    defaultTag: "h5",
    className: "text-card-title leading-[1.3] font-normal text-white font-lambo",
  },
  "body-lg": {
    defaultTag: "p",
    className: "text-body-lg leading-[1.56] font-normal text-white font-lambo",
  },
  body: {
    defaultTag: "p",
    className: "text-body-ui leading-[1.5] font-normal text-white font-lambo",
  },
  caption: {
    defaultTag: "span",
    className:
      "text-caption leading-[1.14] font-semibold uppercase tracking-caption text-white font-lambo",
  },
  label: {
    defaultTag: "span",
    className:
      "text-label leading-[1.83] font-normal uppercase tracking-label text-white font-lambo",
  },
  micro: {
    defaultTag: "span",
    className:
      "text-micro leading-none font-normal uppercase tracking-micro text-white font-lambo",
  },
};

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  variant: TypographyVariant;
  as?: ElementType;
}

export function Typography({
  variant,
  as,
  className,
  children,
  ...props
}: TypographyProps) {
  const config = variantConfig[variant];
  const Tag = as ?? config.defaultTag;

  return (
    <Tag className={cn(config.className, className)} {...props}>
      {children}
    </Tag>
  );
}
