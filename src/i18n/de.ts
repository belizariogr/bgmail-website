import type { Strings } from "./en.ts";

export const de: Strings = {
  title: "BGMail: E-Mail pur, nativ und einfach",
  description: "BGMail ist ein reines, natives und einfaches E-Mail-Programm für Mac, Windows und Linux: alle deine Konten an einem Ort, und nichts als E-Mail.",
  skip: "Zum Inhalt springen",
  nav: {
    primary: "Hauptnavigation",
    footer: "Fußzeile",
    language: "Sprache",
    features: "Funktionen",
    download: "Download",
    help: "Hilfe",
    releases: "Versionen",
  },
  hero: {
    title: "*Einfache, schnelle* E-Mail auf deinem Computer.",
    lead: "BGMail ist ein reines, natives und einfaches E-Mail-Programm für Mac, Windows und Linux. Mehr will es nicht sein.",
    download: "Herunterladen",
    downloadFor: "Herunterladen für {os}",
    appleSilicon: "Apple-Chip",
    intel: "Intel",
    otherMac: "Andere Computer",
    otherLinux: "Andere Installationswege",
    other: "Andere Computer",
    all: "Mac, Windows und Linux",
    screenshotAlt: "BGMail-Fenster unter Mac: Konten und Ordner, der gemeinsame Posteingang und eine geöffnete Nachricht",
  },
  features: {
    focus: {
      title: "E-Mail, und sonst nichts",
      verbs: ["Lesen.", "Ordnen.", "Finden.", "Schreiben."],
      body: "Das macht BGMail. Es ist kein Kalender, kein Chat und kein Büropaket. Und es ist ein Programm für deinen Computer, keine Webseite in einem Fenster: Deshalb startet es schnell.",
    },
    accounts: {
      title: "*Alle Konten* in einem Posteingang",
      body: "Sieh private und berufliche Konten zusammen, in einem einzigen Posteingang. Verifizierte Marken erscheinen mit ihrem eigenen Logo, damit du weißt, wer dir schreibt.",
      works: "Funktioniert mit Gmail, iCloud, Yahoo, Fastmail und anderen. Konten von Outlook.com und Hotmail funktionieren noch nicht.",
      how: "So verbindest du dein Konto",
    },
    privacy: {
      title: "Deine Nachrichten gehören nur dir",
      body: "Sie gehen direkt von deinem E-Mail-Dienst zu deinem Computer und zurück. Nichts läuft über Server von uns.",
      terms: [
        { label: "Bilder, die dich verfolgen", value: "blockiert, bis du sie erlaubst" },
        { label: "In Nachrichten versteckte Programme", value: "werden nie ausgeführt" },
        { label: "Passwörter", value: "im Passwortspeicher deines Systems" },
      ],
    },
    search: {
      title: "Finde die Nachricht, die du suchst",
      body: "Tippe einen Namen, ein Wort oder einen Teil eines Satzes ein. Nicht einmal die Akzente müssen stimmen.",
    },
    offline: {
      title: "Funktioniert auch ohne Internet",
      body: "Lies aktuelle und bereits geöffnete Nachrichten, antworte und räume auf. Ist die Verbindung wieder da, sendet BGMail, was gewartet hat.",
      received: "Lesen ohne Verbindung",
      reply: "Gesendet, sobald das Internet zurück ist",
      screenshotAlt: "Das Verfassen-Fenster von BGMail: Absender, Empfänger, Betreff, Text mit Fettschrift und die Formatierungsleiste",
    },
    themes: {
      title: "Hell oder dunkel",
      body: "Nimm, was für deine Augen angenehmer ist, und wechsle jederzeit.",
    },
  },
  download: {
    title: "BGMail herunterladen",
    updates: "Einmal installiert, sucht und lädt BGMail neue Versionen von selbst.",
    languages: "Das Programm gibt es auf Englisch und brasilianischem Portugiesisch.",
    version: "Version",
    allFiles: "Alle Versionen",
    yourSystem: "Dein System",
    macosNote: "Von Apple geprüft. Die meisten Macs seit Ende 2020 haben einen Apple-Chip.",
    windowsNote: "Zum Installieren brauchst du keine Administratorrechte.",
    installer: "Installer",
    package: "Für Unternehmen",
    linuxNote: "Kopiere diesen Befehl ins Terminal oder lade das Paket deiner Distribution herunter.",
    copy: "Kopieren",
    copied: "Kopiert",
    copyLabel: "Linux-Installationsbefehl kopieren",
    copiedStatus: "Installationsbefehl kopiert.",
    packages: "Pakete",
  },
  help: {
    title: "So verbindest du dein Konto",
    steps: [
      "Öffne BGMail. Beim ersten Mal fragt es gleich nach deinem Konto. Später gehst du zu „Settings“, „Accounts“.",
      "Gib deine E-Mail-Adresse ein. BGMail kennt die meistgenutzten Dienste und füllt den Rest aus.",
      "Gib das Passwort ein und klicke auf „Connect“. Viele Dienste verlangen ein App-Passwort: Suche deinen unten.",
    ],
    passwordTitle: "Was ist ein App-Passwort?",
    password: "Ein eigenes Passwort, das dein E-Mail-Dienst für ein einziges Programm erstellt. BGMail sieht dein Hauptpasswort nie, und du kannst das andere jederzeit löschen.",
    official: "Offizielle Anleitung",
    gmail: [
      "Gib deine Adresse ein und klicke auf „Sign in with Google“.",
      "Der Browser öffnet sich: Wähle das Konto und erlaube den Zugriff.",
      "Zurück in BGMail ist das Konto verbunden.",
    ],
    gmailFallback: "Wenn Google den Zugriff blockiert oder meldet, dass die App nicht überprüft wurde, nimm ein App-Passwort:",
    gmailPassword: [
      "Aktiviere die Bestätigung in zwei Schritten in deinem Google-Konto, falls noch nicht geschehen.",
      "Öffne myaccount.google.com/apppasswords und erstelle ein Passwort mit dem Namen BGMail.",
      "Klicke in BGMail auf „Use an app password instead“, füge die 16 Buchstaben ohne Leerzeichen ein und klicke auf „Connect“.",
    ],
    icloud: [
      "Gehe zu account.apple.com und öffne den Bereich für Anmeldung und Sicherheit, anwendungsspezifische Passwörter. Dein Apple Account braucht die Zwei-Faktor-Authentifizierung.",
      "Erstelle ein Passwort mit dem Namen BGMail und verwende es in BGMail.",
    ],
    yahoo: [
      "Melde dich im Browser bei Yahoo (oder AOL) an und öffne die Sicherheitsseite des Kontos.",
      "Erstelle ein App-Passwort mit dem Namen BGMail und verwende es in BGMail.",
    ],
    outlook: [
      "Das funktioniert noch nicht. Microsoft akzeptiert nur die Anmeldung über die eigene Seite, und das kann BGMail noch nicht.",
    ],
    brazil: [
      "Verwende dasselbe Passwort wie auf der Website.",
      "Wird es abgelehnt, öffne deine Mails im Browser, suche in den Einstellungen nach IMAP, schalte es ein und versuche es erneut.",
    ],
    fastmail: [
      "Öffne in Fastmail Settings, Privacy & Security und dann die App-Passwörter.",
      "Erstelle ein Passwort mit Zugriff auf E-Mail und verwende es in BGMail. Der Basic-Tarif erlaubt das nicht.",
    ],
    gmx: [
      "Öffne deine Mails im Browser und gehe in den Einstellungen zu POP3 & IMAP.",
      "Schalte den Zugriff ein, speichere und verwende dein normales Passwort in BGMail. Bei mail.com geht das nur mit Premium.",
    ],
    zoho: [
      "Öffne in Zoho Mail die Einstellungen, die E-Mail-Konten, und schalte den IMAP-Zugriff ein. Neue Konten im Gratistarif haben ihn nicht.",
      "Verwende dein normales Passwort oder, mit Zwei-Faktor-Authentifizierung, ein App-Passwort.",
    ],
    yandex: [
      "Öffne in Yandex Mail die Einstellungen, E-Mail-Programme, und erlaube IMAP und App-Passwörter.",
      "Erstelle in deiner Yandex ID ein App-Passwort vom Typ Mail und verwende es in BGMail.",
    ],
    proton: [
      "Installiere Proton Mail Bridge, das zu den Bezahltarifen von Proton gehört, melde dich an und lass es geöffnet.",
      "Verwende in BGMail das Passwort, das Bridge anzeigt, nicht das von Proton.",
    ],
    otherTitle: "Firma, Schule oder eigene Domain",
    other: [
      "Gib Adresse und Passwort ein. BGMail sucht die Server von selbst.",
      "Findet es sie nicht, öffne „Manual settings“ und trage die Daten deines Anbieters ein. Üblich sind: Empfang (IMAP) über Port 993 mit TLS und Versand (SMTP) über Port 587 mit STARTTLS.",
      "Google Workspace: Verwende imap.gmail.com und smtp.gmail.com mit einem App-Passwort, wenn deine Organisation es erlaubt. Microsoft 365 funktioniert noch nicht.",
    ],
    troubleTitle: "Keine Verbindung?",
    trouble: [
      "Passwort abgelehnt: Prüfe, ob dein Dienst ein App-Passwort oder das Einschalten von IMAP verlangt.",
      "Es ging und geht nicht mehr: Google und Apple löschen App-Passwörter, wenn du dein Hauptpasswort änderst. Erstelle ein neues und klicke unter „Settings“, „Accounts“ auf „Update password“.",
      "Server nicht erreichbar: Prüfe dein Internet und in den manuellen Einstellungen Name und Port des Servers.",
    ],
  },
  openSource: {
    title: "Open Source",
    body: "BGMail entsteht vor aller Augen: Jeder kann sehen, wie es funktioniert, ein Problem melden und Neuigkeiten auf GitHub verfolgen.",
    repository: "Auf GitHub ansehen",
  },
};
