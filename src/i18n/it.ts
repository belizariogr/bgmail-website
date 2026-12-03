import type { Strings } from "./en.ts";

export const it: Strings = {
  title: "BGMail: posta pura, nativa e semplice",
  description: "BGMail è un client di posta puro, nativo e semplice per Mac, Windows e Linux: tutti i tuoi account in un solo posto, e nient’altro che posta.",
  skip: "Vai al contenuto",
  nav: {
    primary: "Principale",
    footer: "Piè di pagina",
    language: "Lingua",
    features: "Funzioni",
    download: "Download",
    help: "Aiuto",
    releases: "Versioni",
  },
  hero: {
    title: "Posta *semplice e veloce* sul tuo computer.",
    lead: "BGMail è un client di posta puro, nativo e semplice per Mac, Windows e Linux. Non vuole essere altro.",
    download: "Scarica",
    downloadFor: "Scarica per {os}",
    appleSilicon: "Chip Apple",
    intel: "Intel",
    otherMac: "Altri computer",
    otherLinux: "Altri modi per installare",
    other: "Altri computer",
    all: "Mac, Windows e Linux",
    screenshotAlt: "Finestra di BGMail su Mac: account e cartelle, la posta in arrivo unificata e un messaggio aperto",
  },
  features: {
    focus: {
      title: "Posta, e nient’altro",
      verbs: ["Leggere.", "Organizzare.", "Trovare.", "Scrivere."],
      body: "È questo che fa BGMail. Non è un calendario, una chat o una suite per l’ufficio. Ed è un programma fatto per il tuo computer, non una pagina web dentro una finestra: per questo si apre in fretta.",
    },
    accounts: {
      title: "*Tutti gli account* in un’unica posta in arrivo",
      body: "Vedi insieme gli account personali e di lavoro, in un’unica posta in arrivo. I marchi verificati appaiono con il proprio logo, così sai chi ti scrive.",
      works: "Funziona con Gmail, iCloud, Yahoo, Fastmail e altri. Gli account Outlook.com e Hotmail non funzionano ancora.",
      how: "Guarda come collegare il tuo account",
    },
    privacy: {
      title: "I tuoi messaggi sono solo tuoi",
      body: "Vanno direttamente dal tuo servizio di posta al tuo computer, e viceversa. Niente passa da server nostri.",
      terms: [
        { label: "Immagini che ti tracciano", value: "bloccate finché non le consenti" },
        { label: "Programmi nascosti nei messaggi", value: "mai eseguiti" },
        { label: "Password", value: "nell’archivio password del tuo sistema" },
      ],
    },
    search: {
      title: "Trova il messaggio che cerchi",
      body: "Scrivi un nome, una parola o un pezzo di frase. Non serve nemmeno azzeccare gli accenti.",
    },
    offline: {
      title: "Funziona anche senza internet",
      body: "Leggi i messaggi recenti e quelli che hai già aperto, rispondi e metti in ordine. Quando torna la connessione, BGMail invia ciò che era in attesa.",
      received: "Leggi senza connessione",
      reply: "Inviata quando torna internet",
      screenshotAlt: "Finestra di scrittura di BGMail: mittente, destinatario, oggetto, testo con grassetto e barra di formattazione",
    },
    themes: {
      title: "Chiaro o scuro",
      body: "Scegli quello più comodo per i tuoi occhi e cambialo quando vuoi.",
    },
  },
  download: {
    title: "Scarica BGMail",
    updates: "Una volta installato, BGMail cerca e scarica da solo le nuove versioni.",
    languages: "Il programma è in inglese e in portoghese brasiliano.",
    version: "Versione",
    allFiles: "Tutte le versioni",
    yourSystem: "Il tuo sistema",
    macosNote: "Verificato da Apple. La maggior parte dei Mac prodotti dalla fine del 2020 ha un chip Apple.",
    windowsNote: "Per installarlo non serve essere amministratore del computer.",
    installer: "Installer",
    package: "Per le aziende",
    linuxNote: "Copia questo comando nel terminale o scarica il pacchetto della tua distribuzione.",
    copy: "Copia",
    copied: "Copiato",
    copyLabel: "Copia il comando di installazione per Linux",
    copiedStatus: "Comando di installazione copiato.",
    packages: "Pacchetti",
  },
  help: {
    title: "Come collegare il tuo account",
    steps: [
      "Apri BGMail. La prima volta ti chiede subito l’account. Poi vai in “Settings”, “Accounts”.",
      "Scrivi il tuo indirizzo e-mail. BGMail conosce i servizi più usati e compila il resto.",
      "Scrivi la password e fai clic su “Connect”. Molti servizi chiedono una password per le app: trova il tuo qui sotto.",
    ],
    passwordTitle: "Che cos’è una password per le app?",
    password: "È una password a parte, che il tuo servizio di posta crea per un solo programma. BGMail non vede mai la tua password principale, e puoi annullare l’altra quando vuoi.",
    official: "Istruzioni ufficiali",
    gmail: [
      "Scrivi il tuo indirizzo e fai clic su “Sign in with Google”.",
      "Si apre il browser: scegli l’account e consenti l’accesso.",
      "Torna a BGMail: l’account è collegato.",
    ],
    gmailFallback: "Se Google blocca l’accesso o avvisa di non aver verificato l’app, usa una password per le app:",
    gmailPassword: [
      "Attiva la verifica in due passaggi nel tuo Account Google, se non la usi ancora.",
      "Apri myaccount.google.com/apppasswords e crea una password con il nome BGMail.",
      "In BGMail fai clic su “Use an app password instead”, incolla le 16 lettere senza spazi e fai clic su “Connect”.",
    ],
    icloud: [
      "Vai su account.apple.com e apri la sezione accesso e sicurezza, password specifiche per le app. Il tuo Apple Account deve avere l’autenticazione a due fattori.",
      "Crea una password con il nome BGMail e usala in BGMail.",
    ],
    yahoo: [
      "Accedi a Yahoo (o AOL) dal browser e apri la pagina di sicurezza dell’account.",
      "Crea una password per le app con il nome BGMail e usala in BGMail.",
    ],
    outlook: [
      "Non funziona ancora. Microsoft accetta l’accesso solo dalla propria pagina, e BGMail non lo fa ancora.",
    ],
    brazil: [
      "Usa la stessa password del sito.",
      "Se viene rifiutata, apri la posta nel browser, cerca IMAP nelle impostazioni, attivalo e riprova.",
    ],
    fastmail: [
      "In Fastmail apri Settings, Privacy & Security e poi le password per le app.",
      "Crea una password con accesso alla posta e usala in BGMail. Il piano Basic non lo permette.",
    ],
    gmx: [
      "Apri la posta nel browser e, nelle impostazioni, vai in POP3 & IMAP.",
      "Attiva l’accesso, salva e usa la tua password normale in BGMail. Su mail.com possono farlo solo gli account Premium.",
    ],
    zoho: [
      "In Zoho Mail apri le impostazioni, gli account di posta, e attiva l’accesso IMAP. I nuovi account gratuiti non ce l’hanno.",
      "Usa la tua password normale o, con l’autenticazione a due fattori, una password per le app.",
    ],
    yandex: [
      "In Yandex Mail apri le impostazioni, programmi di posta, e consenti IMAP e le password per le app.",
      "Nel tuo Yandex ID crea una password per le app di tipo Mail e usala in BGMail.",
    ],
    proton: [
      "Installa Proton Mail Bridge, incluso nei piani a pagamento di Proton, accedi e lascialo aperto.",
      "In BGMail usa la password mostrata da Bridge, non quella di Proton.",
    ],
    otherTitle: "Azienda, scuola o dominio proprio",
    other: [
      "Scrivi l’indirizzo e la password. BGMail cerca i server da solo.",
      "Se non li trova, apri “Manual settings” e inserisci i dati del tuo provider. Di solito: ricezione (IMAP) sulla porta 993 con TLS e invio (SMTP) sulla porta 587 con STARTTLS.",
      "Google Workspace: usa imap.gmail.com e smtp.gmail.com con una password per le app, se la tua organizzazione lo consente. Microsoft 365 non funziona ancora.",
    ],
    troubleTitle: "Non si è collegato?",
    trouble: [
      "Password rifiutata: verifica se il tuo servizio chiede una password per le app o l’attivazione di IMAP.",
      "Funzionava e ha smesso: Google e Apple annullano le password per le app quando cambi quella principale. Creane un’altra e fai clic su “Update password” in “Settings”, “Accounts”.",
      "Server non raggiunto: controlla la connessione e, nelle impostazioni manuali, il nome e la porta del server.",
    ],
  },
  openSource: {
    title: "Open source",
    body: "BGMail nasce alla luce del sole: chiunque può vedere come funziona, segnalare un problema e seguire le novità su GitHub.",
    repository: "Vedi su GitHub",
  },
};
