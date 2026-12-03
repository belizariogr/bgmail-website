/** In a title, *asterisks* hold the part in the accent gradient. */
export const en = {
  title: "BGMail: fast, native desktop e-mail",
  description:
    "BGMail is a fast, simple, native desktop e-mail client for macOS, Windows and Linux, written in Rust on GPUI.",
  skip: "Skip to content",
  nav: {
    primary: "Primary",
    footer: "Footer",
    language: "Language",
    features: "Features",
    download: "Download",
    releases: "Releases",
  },
  hero: {
    title: "*Fast, native* e-mail for your desktop.",
    lead: "A desktop mail client for macOS, Windows and Linux. Written in Rust on GPUI, with no Electron and no web runtime.",
    download: "Download",
    downloadFor: "Download for {os}",
    sourceOnGithub: "Open source on GitHub",
    appleSilicon: "Apple silicon",
    intel: "Intel",
    otherMac: "Other Macs and platforms",
    otherLinux: "Install command and packages",
    other: "Other platforms",
    all: "macOS, Windows and Linux",
    screenshotAlt:
      "BGMail's window on macOS: the accounts and folders, the unified inbox and an open message",
  },
  features: {
    native: {
      title: "Native, not a browser",
      unit: "MB",
      spec: "11 to 18 MB · Rust and GPUI",
      body: "Built directly on GPUI, the GPU UI framework behind the Zed editor. There is no bundled browser and no web runtime, so BGMail starts quickly and stays a small download.",
    },
    accounts: {
      title: "*All accounts* in one inbox",
      body: "Keep personal and work accounts side by side in a unified inbox. HTML mail renders natively, and senders with a verified brand show their logo (BIMI).",
    },
    privacy: {
      title: "Private by default",
      body: "BGMail connects straight to your mail provider, with no server of ours in between.",
      terms: [
        { label: "Remote images and trackers", value: "blocked until you allow them" },
        { label: "Message HTML", value: "sanitized" },
        { label: "Passwords", value: "in your system keychain" },
      ],
    },
    search: {
      title: "Instant search and keyboard flow",
      body: "Search every synced message locally, with or without accents. Move through your mail from the keyboard, or open the command palette to run an action by name.",
    },
    composer: {
      title: "A composer with formatting, images and signatures",
      body: "Bold, lists, alignment and colors, images in the body of the message and a signature for each account.",
      received: "Incoming message",
      reply: "Reply",
      screenshotAlt: "BGMail's compose window: sender, recipient, subject, text with bold and the formatting bar",
    },
    themes: {
      title: "Light and dark themes",
      body: "Switch between them whenever you like.",
    },
    details: [
      { title: "English and Brazilian Portuguese", body: "The whole interface in both languages." },
      { title: "Notifications and updates", body: "Alerts for new mail, and BGMail keeps itself up to date." },
    ],
  },
  download: {
    title: "Download BGMail",
    version: "Version",
    allFiles: "All release files on GitHub",
    yourSystem: "Your system",
    macosNote: "Signed and notarized disk images.",
    windowsNote: "The installer needs no administrator rights.",
    installer: "Installer",
    package: "Package",
    linuxNote: "Run the install script in your terminal, or download a package directly.",
    copy: "Copy",
    copied: "Copied",
    copyLabel: "Copy the Linux install command",
    copiedStatus: "Install command copied to the clipboard.",
    packages: "Packages",
  },
  openSource: {
    title: "Open source",
    body: "BGMail is developed in the open on GitHub. Read the source code, report an issue, or follow releases as new versions ship.",
    repository: "View on GitHub",
    latest: "Latest release",
  },
};

export type Strings = typeof en;
