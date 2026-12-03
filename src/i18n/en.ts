export const en = {
  htmlLang: "en",
  path: "/",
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
    title: "Fast, native e-mail for your desktop.",
    lead: "A desktop mail client for macOS, Windows and Linux. Written in Rust on GPUI, with no Electron and no web runtime.",
    download: "Download",
    downloadFor: "Download for",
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
    title: "Quiet by design, fast in practice.",
    rows: [
      {
        title: "Native, not a browser",
        spec: "11 to 18 MB · Rust and GPUI",
        body: "Built directly on GPUI, the GPU UI framework behind the Zed editor. There is no bundled browser and no web runtime, so BGMail starts quickly and stays a small download.",
      },
      {
        title: "All accounts in one inbox",
        spec: "Gmail · iCloud · Yahoo · Fastmail · IMAP/SMTP",
        body: "Keep personal and work accounts side by side in a unified inbox. HTML mail renders natively, senders with a verified brand show their logo (BIMI), and the composer handles formatting, images and signatures.",
      },
      {
        title: "Private by default",
        spec: "Direct connection · System keychain",
        body: "BGMail connects straight to your mail provider, with no server of ours in between. Remote images and tracking pixels stay blocked until you allow them, message HTML is sanitized, and passwords stay in your system keychain.",
      },
      {
        title: "Instant search and keyboard flow",
        spec: null,
        body: "Search every synced message locally, with or without accents. Move through your mail from the keyboard, or open the command palette to run an action by name.",
      },
    ],
    detailsLabel: "Additional details",
    details: [
      { title: "Light and dark themes", body: "Switch between them whenever you like." },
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
    repository: "View the repository on GitHub",
    latest: "Latest release",
  },
  notFound: { title: "Page not found", home: "Go to the homepage" },
};

export type Strings = typeof en;
