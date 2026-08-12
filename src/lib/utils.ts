import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * `text-*` covers both font size and colour, so tailwind-merge has to be told
 * about the custom sizes in the `--text-*` theme namespace. Without this it
 * reads `text-display-md` as a colour and drops it when a real colour class
 * follows in the same `cn()` call.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "display-sm",
        "display-md",
        "display-lg",
        "display-xl",
        "display-2xl",
        "title-2xs",
        "title-xs",
        "title-sm",
        "title-md",
        "title-lg",
        "title-xl",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a Pakistani mobile number into a `tel:` href. */
export function toTelHref(display: string) {
  const digits = display.replace(/[^\d]/g, "");
  return `tel:+92${digits.replace(/^0/, "")}`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Zero-pads an index for the numbered labels used across the site (01, 02…). */
export function pad(n: number, width = 2) {
  return String(n).padStart(width, "0");
}

/** Turns a heading into a stable anchor id. */
export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
