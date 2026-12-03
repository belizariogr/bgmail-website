import { darkMedia, isTheme, THEME_KEY, toggled } from "../lib/theme.ts";

const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");

/** The colors follow `data-theme`; the pictures, their `media`. */
function show(choice: string | undefined) {
  if (choice) root.dataset.theme = choice;
  else delete root.dataset.theme;
  for (const source of document.querySelectorAll<HTMLSourceElement>("picture > source")) {
    source.media = darkMedia(choice);
  }
}

function save(choice: string | undefined) {
  try {
    if (choice) localStorage.setItem(THEME_KEY, choice);
    else localStorage.removeItem(THEME_KEY);
  } catch {
    // Storage is off: the choice lasts as long as the page.
  }
}

export function enableTheme(button: HTMLButtonElement) {
  button.addEventListener("click", () => {
    const { choice } = toggled(root.dataset.theme, systemDark.matches ? "dark" : "light");
    save(choice);
    show(choice);
  });
  // Another tab changed it.
  addEventListener("storage", ({ key, newValue }) => {
    if (key === THEME_KEY) show(isTheme(newValue) ? newValue : undefined);
  });
}
