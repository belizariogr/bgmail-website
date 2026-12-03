/** In a title, *asterisks* hold the part in the accent gradient. */
export const en = {
  title: "BGMail: pure, native and simple e-mail",
  description: "BGMail is a pure, native and simple e-mail client for Mac, Windows and Linux: all your accounts in one place, and nothing but e-mail.",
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
    title: "*Simple, fast* e-mail on your computer.",
    lead: "BGMail is a pure, native and simple e-mail client for Mac, Windows and Linux. It doesn’t set out to be anything else.",
    download: "Download",
    downloadFor: "Download for {os}",
    appleSilicon: "Apple chip",
    intel: "Intel",
    bits: "64-bit",
    otherMac: "Other computers",
    otherLinux: "Other ways to install",
    other: "Other computers",
    all: "Mac, Windows and Linux",
    screenshotAlt: "BGMail's window on Mac: the accounts and folders, the unified inbox and an open message",
  },
  features: {
    focus: {
      title: "E-mail, and nothing else",
      unit: "MB",
      size: "download size",
      body: "Read, organize, find and write messages: that is what BGMail does. It isn’t a calendar, a chat or an office suite. And because it is made for your computer, not a web page inside a window, it is a small download and opens quickly.",
    },
    accounts: {
      title: "*All accounts* in one inbox",
      body: "See your personal and work accounts together, in a single inbox. Verified brands appear with their own logo, so you know who wrote to you.",
      others: "and others",
    },
    privacy: {
      title: "Private by default",
      body: "Your messages travel straight between your e-mail service and your computer. Nothing goes through servers of ours.",
      terms: [
        { label: "Internet images and trackers", value: "blocked until you allow them" },
        { label: "Code hidden in messages", value: "removed" },
        { label: "Passwords", value: "in your system’s password vault" },
      ],
    },
    search: {
      title: "Find any message instantly",
      body: "Search the messages kept on your computer, even without typing the accents. If you prefer the keyboard, one shortcut opens the list of actions: type what you want to do.",
    },
    offline: {
      title: "It works even without internet",
      body: "Read your recent messages and the ones you have already opened, reply and tidy up. When the connection is back, BGMail sends what was waiting.",
      received: "Read without a connection",
      reply: "Sent when the internet is back",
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
    allFiles: "All versions",
    yourSystem: "Your system",
    macosNote: "Checked by Apple. Most Macs made since the end of 2020 have an Apple chip.",
    windowsNote: "You don’t need to be the computer’s administrator to install it.",
    installer: "Installer",
    package: "For companies",
    linuxNote: "Copy this command into the terminal, or download your distribution’s package.",
    copy: "Copy",
    copied: "Copied",
    copyLabel: "Copy the Linux install command",
    copiedStatus: "Install command copied to the clipboard.",
    packages: "Packages",
  },
  openSource: {
    title: "Open source",
    body: "BGMail is made in plain sight: anyone can see how it works, report a problem and follow what’s new on GitHub.",
    repository: "View on GitHub",
    latest: "Latest release",
  },
};

export type Strings = typeof en;
