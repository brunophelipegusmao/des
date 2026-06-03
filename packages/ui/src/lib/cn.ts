import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "text-color": [
        {
          text: [
            "lamborghini-gold",
            "dark-gold",
            "gold-text",
            "cyan-pulse",
            "link-blue",
            "teal-action",
            "absolute-black",
            "charcoal",
            "dark-iron",
            "near-white",
            "mist",
            "smoke",
            "graphite",
            "ash",
            "steel",
            "slate",
            "iron-gray",
            "shadow-dark",
          ],
        },
      ],
      "font-size": [
        {
          text: [
            "display",
            "display-2",
            "section-title",
            "subsection",
            "feature",
            "card-title",
            "body-lg",
            "body-ui",
            "btn-sm",
            "caption",
            "label",
            "micro",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
