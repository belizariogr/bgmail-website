/** In a title, *asterisks* hold the part in the accent gradient. */
export const en = {
  title: "BGMail: pure, native and simple e-mail",
  description: "BGMail is a pure, native and simple e-mail client for Mac, Windows and Linux: all your accounts in one place, and nothing but e-mail.",
  skip: "Skip to content",
  nav: {
    primary: "Primary",
    footer: "Footer",
    language: "Language",
    theme: "Switch between light and dark",
    features: "Features",
    download: "Download",
    help: "Help",
    releases: "Releases",
    privacy: "Privacy",
    terms: "Terms",
  },
  hero: {
    title: "*Simple, fast* e-mail on your computer.",
    lead: "BGMail is a pure, native and simple e-mail client for Mac, Windows and Linux. It doesn’t set out to be anything else.",
    download: "Download",
    downloadFor: "Download for {os}",
    appleSilicon: "Apple chip",
    intel: "Intel",
    otherMac: "Other computers",
    otherLinux: "Other ways to install",
    other: "Other computers",
    all: "Mac, Windows and Linux",
    screenshotAlt: "BGMail's window on Mac: the accounts and folders, the unified inbox and an open message",
  },
  features: {
    focus: {
      title: "E-mail, and nothing else",
      verbs: ["Read.", "Organize.", "Find.", "Write."],
      body: "That is what BGMail does. It isn’t a calendar, a chat or an office suite. And it is made for your computer, not a web page inside a window, so it opens quickly.",
    },
    accounts: {
      title: "*All accounts* in one inbox",
      body: "See your personal and work accounts together, in a single inbox. Verified brands appear with their own logo, so you know who wrote to you.",
      works: "Works with Gmail, iCloud, Yahoo, Fastmail and others. Outlook.com and Hotmail accounts don’t work yet.",
      how: "See how to connect your account",
    },
    privacy: {
      title: "Your messages are yours",
      body: "They travel straight between your e-mail service and your computer. Nothing goes through servers of ours.",
      terms: [
        { label: "Images that track you", value: "blocked until you allow them" },
        { label: "Programs hidden in messages", value: "never run" },
        { label: "Passwords", value: "in your system’s password vault" },
      ],
    },
    search: {
      title: "Find the message you need",
      body: "Type a name, a word or part of a sentence. You don’t even need to get the accents right.",
    },
    offline: {
      title: "It works even without internet",
      body: "Read your recent messages and the ones you have already opened, reply and tidy up. When the connection is back, BGMail sends what was waiting.",
      received: "Read without a connection",
      reply: "Sent when the internet is back",
      screenshotAlt: "BGMail's compose window: sender, recipient, subject, text with bold and the formatting bar",
    },
    themes: {
      title: "Light or dark",
      body: "Pick the one that is easier on your eyes, and switch whenever you like.",
    },
  },
  download: {
    title: "Download BGMail",
    updates: "Once installed, BGMail finds and downloads new versions by itself.",
    languages: "",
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
  help: {
    title: "How to connect your account",
    steps: [
      "Open BGMail. The first time, it asks for your account right away. Later, go to Settings, Accounts.",
      "Type your e-mail address. BGMail knows the most used services and fills in the rest.",
      "Type the password and click “Connect”. Many services ask for an app password: find yours below.",
    ],
    passwordTitle: "What is an app password?",
    password: "It is a separate password that your e-mail service creates for a single program. BGMail never sees your main password, and you can cancel the other one whenever you like.",
    official: "Official instructions",
    gmail: [
      "Type your address and click “Sign in with Google”.",
      "Your browser opens: choose the account and allow access.",
      "Go back to BGMail: the account is connected.",
    ],
    gmailFallback: "If Google blocks the access or warns that it hasn’t verified the app, use an app password:",
    gmailPassword: [
      "Turn on 2-Step Verification in your Google Account, if you don’t use it yet.",
      "Open myaccount.google.com/apppasswords and create a password named BGMail.",
      "In BGMail, click “Use an app password instead”, paste the 16 letters without spaces and click “Connect”.",
    ],
    icloud: [
      "Go to account.apple.com and open Sign-In and Security, App-Specific Passwords. Your Apple Account needs two-factor authentication.",
      "Create a password named BGMail and use it in BGMail.",
    ],
    yahoo: [
      "Sign in to Yahoo (or AOL) in the browser and open your account’s security page.",
      "Create an app password named BGMail and use it in BGMail.",
    ],
    outlook: [
      "It doesn’t work yet. Microsoft only accepts sign-in through its own page, and BGMail doesn’t do that yet.",
    ],
    brazil: [
      "Use the same password as on the website.",
      "If it is refused, open your mail in the browser, look for IMAP in the settings, turn it on and try again.",
    ],
    fastmail: [
      "In Fastmail, open Settings, Privacy & Security and then the app passwords.",
      "Create a password with access to mail and use it in BGMail. The Basic plan doesn’t allow it.",
    ],
    gmx: [
      "Open your mail in the browser and, in the settings, go to POP3 & IMAP.",
      "Turn on the access, save, and use your normal password in BGMail. On mail.com, only Premium accounts can.",
    ],
    zoho: [
      "In Zoho Mail, open Settings, Mail Accounts and turn on IMAP access. New accounts on the free plan don’t have it.",
      "Use your normal password or, with two-factor authentication, an app password.",
    ],
    yandex: [
      "In Yandex Mail, open Settings, Email clients, and allow IMAP and app passwords.",
      "In your Yandex ID, create an app password of the Mail type and use it in BGMail.",
    ],
    proton: [
      "Install Proton Mail Bridge, which comes with Proton’s paid plans, sign in and keep it open.",
      "In BGMail, use the password that Bridge shows, not your Proton one.",
    ],
    otherTitle: "Company, school or your own domain",
    other: [
      "Type the address and the password. BGMail looks for the servers by itself.",
      "If it doesn’t find them, open “Manual settings” and fill in what your provider gives you. The usual is: incoming (IMAP) on port 993 with TLS and outgoing (SMTP) on port 587 with STARTTLS.",
      "Google Workspace: use imap.gmail.com and smtp.gmail.com with an app password, if your organization allows it. Microsoft 365 doesn’t work yet.",
    ],
    troubleTitle: "It didn’t connect?",
    trouble: [
      "Password refused: check whether your service asks for an app password or for turning on IMAP.",
      "It worked and stopped: Google and Apple cancel the app passwords when you change your main password. Create a new one and click “Update password” in Settings, Accounts.",
      "Server not reached: check your internet and, in the manual settings, the server’s name and port.",
    ],
  },
  openSource: {
    title: "Open source",
    body: "BGMail is made in plain sight: anyone can see how it works, report a problem and follow what’s new on GitHub.",
    repository: "View on GitHub",
  },
};

export type Strings = typeof en;
