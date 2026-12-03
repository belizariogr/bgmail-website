import { primaryTarget } from "../lib/platform.ts";
import { downloadPath } from "../lib/releases.ts";
import { enableLanguages } from "./language.ts";
import { enableTheme } from "./theme.ts";

const root = document.documentElement;

/** Only Chromium tells the CPU. */
async function isIntelMac(): Promise<boolean> {
  if (root.dataset.os !== "macos" || !navigator.userAgentData) return false;
  const { architecture } = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
  return primaryTarget("macos", architecture) === "macos-x64";
}

/** On an Intel Mac, its file becomes the main one. */
function preferIntelMac() {
  const hero = document.querySelector<HTMLAnchorElement>("[data-mac-download]");
  const cpu = document.querySelector<HTMLElement>("[data-mac-cpu]");
  if (hero) hero.href = downloadPath("macos-x64");
  if (cpu) cpu.textContent = cpu.dataset.macCpu ?? "";
  for (const button of document.querySelectorAll("#download-macos .btn")) {
    button.classList.toggle("btn-primary");
    button.classList.toggle("btn-secondary");
  }
}

async function latestVersion(): Promise<string | undefined> {
  const response = await fetch("/api/version");
  return response.ok ? ((await response.json()) as { version: string }).version : undefined;
}

function showVersion(version: string) {
  for (const element of document.querySelectorAll<HTMLElement>("[data-version]")) {
    element.textContent = version;
  }
}

function enableCopy(button: HTMLButtonElement) {
  const command = document.getElementById("linux-install-cmd");
  const label = button.querySelector(".copy-label");
  const status = document.getElementById("copy-status");
  if (!command || !label || !status) return;
  let reset: number | undefined;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(command.textContent.trim());
    } catch {
      // No clipboard access: leave the command selected, ready for Ctrl/Cmd+C.
      getSelection()?.selectAllChildren(command);
      return;
    }
    // Read now: the language may have changed.
    const { copied = "", status: announcement = "" } = button.dataset;
    label.textContent = copied;
    status.textContent = announcement;
    clearTimeout(reset);
    reset = window.setTimeout(() => {
      label.textContent = button.dataset.copy ?? "";
      status.textContent = "";
    }, 2000);
  });
}

document.querySelectorAll<HTMLButtonElement>(".btn-copy").forEach(enableCopy);
document.querySelectorAll<HTMLButtonElement>(".header-theme").forEach(enableTheme);

// What is learned here refines the page as it was built, in each language shown.
// A failure leaves the page as it is.
let intelMac = false;
let version: string | undefined;

const menu = document.querySelector<HTMLDetailsElement>(".lang-menu");
if (menu) {
  enableLanguages(menu, () => {
    if (intelMac) preferIntelMac();
    if (version) showVersion(version);
  });
}

isIntelMac()
  .then((intel) => {
    intelMac = intel;
    if (intel) preferIntelMac();
  })
  .catch(() => {});
latestVersion()
  .then((latest) => {
    version = latest;
    if (latest) showVersion(latest);
  })
  .catch(() => {});
