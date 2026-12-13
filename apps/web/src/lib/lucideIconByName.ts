// Import lazily: one chunk avoids lucide-react/dynamic emitting about 1,900 icon chunks.
import { icons, type LucideIcon } from "lucide-react";

const iconComponents = new Set<unknown>(Object.values(icons));

// Match Lucide export naming to resolve deprecated aliases saved by older overrides.
function toPascalName(name: string): string {
  return name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

// Lucide digit names can differ from this inverse; both forms resolve through toPascalName.
function toKebabName(pascalName: string): string {
  return (pascalName.match(/[A-Z][a-z]*|[0-9]+[a-z]*/g) ?? []).join("-").toLowerCase();
}

export const lucideIconNames: ReadonlyArray<string> = Object.keys(icons).map(toKebabName);

export function lucideIconByName(name: string): LucideIcon | undefined {
  const icon: unknown = icons[toPascalName(name)];
  return iconComponents.has(icon) ? (icon as LucideIcon) : undefined;
}
