/** The page's light or dark: the visitor's choice or, without one, the system's. Runs in the browser. */

export type Theme = "light" | "dark";

export const THEME_KEY = "theme";

export const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

/** What the button does: `choice` is what to keep, nothing when it's the system's again. */
export function toggled(choice: string | undefined, system: Theme): { choice?: Theme } {
  const next = (isTheme(choice) ? choice : system) === "dark" ? "light" : "dark";
  return next === system ? {} : { choice: next };
}

/** When the dark pictures show: their `media`. Inlined in the page, so it uses nothing from outside. */
export function darkMedia(choice: string | undefined): string {
  if (choice === "dark") return "all";
  return choice === "light" ? "not all" : "(prefers-color-scheme: dark)";
}
