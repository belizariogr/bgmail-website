import { LOCALE_COOKIE } from "../lib/locales.ts";
import { primaryTarget } from "../lib/platform.ts";
import { downloadPath } from "../lib/releases.ts";

const root = document.documentElement;

/** Only Chromium tells the CPU: on an Intel Mac, its file becomes the main one. */
async function preferIntelMac() {
  if (root.dataset.os !== "macos" || !navigator.userAgentData) return;
  const { architecture } = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
  const target = primaryTarget("macos", architecture);
  if (target !== "macos-x64") return;

  const hero = document.querySelector<HTMLAnchorElement>("[data-mac-download]");
  const cpu = document.querySelector<HTMLElement>("[data-mac-cpu]");
  if (hero) hero.href = downloadPath(target);
  if (cpu) cpu.textContent = cpu.dataset.macCpu ?? "";
  for (const button of document.querySelectorAll("#download-macos .btn")) {
    button.classList.toggle("btn-platform-primary");
    button.classList.toggle("btn-secondary");
  }
}

/** The pages carry the version of when they were built; this is today's. */
async function showLatestVersion() {
  const response = await fetch("/api/version");
  if (!response.ok) return;
  const { version } = (await response.json()) as { version: string };
  for (const element of document.querySelectorAll<HTMLElement>("[data-version]")) {
    element.textContent = version;
  }
}

function enableCopy(button: HTMLButtonElement) {
  const command = document.getElementById("linux-install-cmd");
  const label = button.querySelector(".copy-label");
  const status = document.getElementById("copy-status");
  if (!command || !label || !status) return;
  const { copy = "", copied = "", status: announcement = "" } = button.dataset;
  let reset: number | undefined;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(command.textContent.trim());
    } catch {
      // No clipboard access: leave the command selected, ready for Ctrl/Cmd+C.
      getSelection()?.selectAllChildren(command);
      return;
    }
    label.textContent = copied;
    status.textContent = announcement;
    clearTimeout(reset);
    reset = window.setTimeout(() => {
      label.textContent = copy;
      status.textContent = "";
    }, 2000);
  });
}

/** Remembers the chosen language for the next visit to `/`, and closes the menu. */
function enableLanguageMenu(menu: HTMLDetailsElement) {
  menu.addEventListener("click", ({ target }) => {
    const locale = (target as Element).closest<HTMLElement>("[data-locale]")?.dataset.locale;
    if (locale) document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  });
  document.addEventListener("click", ({ target }) => {
    if (!menu.contains(target as Node)) menu.open = false;
  });
  menu.addEventListener("keydown", ({ key }) => {
    if (key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary")?.focus();
  });
}

document.querySelectorAll<HTMLDetailsElement>(".lang-menu").forEach(enableLanguageMenu);
document.querySelectorAll<HTMLButtonElement>(".btn-copy").forEach(enableCopy);
// Both only refine what the page already shows, so a failure changes nothing.
preferIntelMac().catch(() => {});
showLatestVersion().catch(() => {});
