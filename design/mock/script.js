/* Progressive enhancement for the Linux install command copy button.
   Note: <html data-os="..."> is intentionally NOT modified here so every
   platform state (macos, windows, linux, unknown) can be inspected directly
   by editing the HTML attribute. */

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  const targetId = button.getAttribute("data-copy-target");
  const target = targetId ? document.getElementById(targetId) : null;
  const label = button.querySelector(".copy-label");
  const status = document.getElementById("copy-status");
  if (!target || !label) return;

  let resetTimer = null;

  const confirmCopied = () => {
    label.textContent = "Copied";
    if (status) {
      status.textContent = "Install command copied to clipboard.";
    }
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      label.textContent = "Copy";
      if (status) {
        status.textContent = "";
      }
    }, 2000);
  };

  button.addEventListener("click", async () => {
    const text = target.textContent?.trim() ?? "";
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      confirmCopied();
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
      if (document.execCommand("copy")) {
        confirmCopied();
      }
    }
  });
});
