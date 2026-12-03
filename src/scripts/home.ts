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

document.querySelectorAll<HTMLButtonElement>(".btn-copy").forEach(enableCopy);
// Both only refine what the page already shows, so a failure changes nothing.
preferIntelMac().catch(() => {});
showLatestVersion().catch(() => {});
