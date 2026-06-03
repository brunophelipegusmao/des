import { type HTMLAttributes } from "react";
import { Badge } from "../badge/badge";
import { cn } from "../../lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  image?: string;
  imageAlt?: string;
  eyebrow?: string;
  title: string;
  body?: string;
  href?: string;
  readMoreLabel?: string;
}

export function Card({
  image,
  imageAlt = "",
  eyebrow,
  title,
  body,
  href,
  readMoreLabel = "Read More",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn("bg-charcoal flex flex-col overflow-hidden rounded-none", className)}
      {...props}
    >
      {image && (
        <div className="w-full overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover block"
          />
        </div>
      )}

      <div className="flex flex-col gap-3 p-6 flex-1">
        {eyebrow && <Badge>{eyebrow}</Badge>}

        <h3 className="text-feature uppercase font-normal leading-[1.37] text-white font-lambo m-0">
          {title}
        </h3>

        {body && (
          <p className="text-body-ui leading-[1.5] text-ash font-lambo m-0">{body}</p>
        )}

        {href && (
          <a
            href={href}
            className="text-body-ui text-white underline underline-offset-2 font-lambo mt-auto hover:text-link-blue transition-colors duration-150"
          >
            {readMoreLabel}
          </a>
        )}
      </div>
    </div>
  );
}
