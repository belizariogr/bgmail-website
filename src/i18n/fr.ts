import type { Strings } from "./en.ts";

export const fr: Strings = {
  title: "BGMail : l’e-mail pur, natif et simple",
  description: "BGMail est un client de messagerie pur, natif et simple pour Mac, Windows et Linux : tous vos comptes au même endroit, et rien que l’e-mail.",
  skip: "Aller au contenu",
  nav: {
    primary: "Principale",
    footer: "Pied de page",
    language: "Langue",
    features: "Fonctions",
    download: "Télécharger",
    help: "Aide",
    releases: "Versions",
  },
  hero: {
    title: "L’e-mail *simple et rapide* sur votre ordinateur.",
    lead: "BGMail est un client de messagerie pur, natif et simple pour Mac, Windows et Linux. Il ne cherche pas à être autre chose.",
    download: "Télécharger",
    downloadFor: "Télécharger pour {os}",
    appleSilicon: "Puce Apple",
    intel: "Intel",
    otherMac: "Autres ordinateurs",
    otherLinux: "Autres façons d’installer",
    other: "Autres ordinateurs",
    all: "Mac, Windows et Linux",
    screenshotAlt: "Fenêtre de BGMail sous Mac : comptes et dossiers, boîte de réception unifiée et message ouvert",
  },
  features: {
    focus: {
      title: "L’e-mail, et rien d’autre",
      verbs: ["Lire.", "Classer.", "Retrouver.", "Écrire."],
      body: "Voilà ce que fait BGMail. Ce n’est ni un agenda, ni une messagerie instantanée, ni une suite bureautique. Et c’est un programme conçu pour votre ordinateur, pas une page web dans une fenêtre : il s’ouvre donc vite.",
    },
    accounts: {
      title: "*Tous les comptes* dans une seule boîte",
      body: "Retrouvez vos comptes personnels et professionnels ensemble, dans une seule boîte de réception. Les marques vérifiées apparaissent avec leur propre logo, pour que vous sachiez qui vous écrit.",
      works: "Fonctionne avec Gmail, iCloud, Yahoo, Fastmail et d’autres. Les comptes Outlook.com et Hotmail ne fonctionnent pas encore.",
      how: "Voir comment connecter votre compte",
    },
    privacy: {
      title: "Vos messages n’appartiennent qu’à vous",
      body: "Ils circulent directement entre votre service de messagerie et votre ordinateur. Rien ne passe par des serveurs à nous.",
      terms: [
        { label: "Images qui vous pistent", value: "bloquées jusqu’à votre accord" },
        { label: "Programmes cachés dans les messages", value: "jamais exécutés" },
        { label: "Mots de passe", value: "dans le coffre-fort de votre système" },
      ],
    },
    search: {
      title: "Retrouvez le message que vous cherchez",
      body: "Tapez un nom, un mot ou un bout de phrase. Inutile même de mettre les bons accents.",
    },
    offline: {
      title: "Il marche même sans Internet",
      body: "Lisez les messages récents et ceux que vous avez déjà ouverts, répondez et classez. Quand la connexion revient, BGMail envoie ce qui attendait.",
      received: "Lisez sans connexion",
      reply: "Envoyée au retour d’Internet",
      screenshotAlt: "Fenêtre de rédaction de BGMail : expéditeur, destinataire, objet, texte avec du gras et barre de mise en forme",
    },
    themes: {
      title: "Clair ou sombre",
      body: "Choisissez le plus confortable pour vos yeux et changez quand vous voulez.",
    },
  },
  download: {
    title: "Télécharger BGMail",
    updates: "Une fois installé, BGMail cherche et télécharge seul les nouvelles versions.",
    languages: "Le programme est en anglais et en portugais du Brésil.",
    version: "Version",
    allFiles: "Toutes les versions",
    yourSystem: "Votre système",
    macosNote: "Vérifié par Apple. La plupart des Mac fabriqués depuis fin 2020 ont une puce Apple.",
    windowsNote: "Inutile d’être administrateur de l’ordinateur pour l’installer.",
    installer: "Installateur",
    package: "Pour les entreprises",
    linuxNote: "Copiez cette commande dans le terminal ou téléchargez le paquet de votre distribution.",
    copy: "Copier",
    copied: "Copié",
    copyLabel: "Copier la commande d’installation pour Linux",
    copiedStatus: "Commande d’installation copiée.",
    packages: "Paquets",
  },
  help: {
    title: "Comment connecter votre compte",
    steps: [
      "Ouvrez BGMail. La première fois, il vous demande aussitôt votre compte. Ensuite, allez dans « Settings », « Accounts ».",
      "Tapez votre adresse e-mail. BGMail connaît les services les plus utilisés et remplit le reste.",
      "Tapez le mot de passe et cliquez sur « Connect ». Beaucoup de services demandent un mot de passe d’application : trouvez le vôtre ci-dessous.",
    ],
    passwordTitle: "Qu’est-ce qu’un mot de passe d’application ?",
    password: "C’est un mot de passe à part, que votre service de messagerie crée pour un seul programme. BGMail ne voit jamais votre mot de passe principal, et vous pouvez annuler l’autre quand vous voulez.",
    official: "Instructions officielles",
    gmail: [
      "Tapez votre adresse et cliquez sur « Sign in with Google ».",
      "Le navigateur s’ouvre : choisissez le compte et autorisez l’accès.",
      "Revenez à BGMail : le compte est connecté.",
    ],
    gmailFallback: "Si Google bloque l’accès ou signale qu’il n’a pas validé l’application, utilisez un mot de passe d’application :",
    gmailPassword: [
      "Activez la validation en deux étapes dans votre compte Google, si ce n’est pas déjà fait.",
      "Ouvrez myaccount.google.com/apppasswords et créez un mot de passe nommé BGMail.",
      "Dans BGMail, cliquez sur « Use an app password instead », collez les 16 lettres sans espaces et cliquez sur « Connect ».",
    ],
    icloud: [
      "Allez sur account.apple.com et ouvrez la partie connexion et sécurité, mots de passe pour application. Votre compte Apple doit utiliser l’identification à deux facteurs.",
      "Créez un mot de passe nommé BGMail et utilisez-le dans BGMail.",
    ],
    yahoo: [
      "Connectez-vous à Yahoo (ou AOL) dans le navigateur et ouvrez la page de sécurité du compte.",
      "Créez un mot de passe d’application nommé BGMail et utilisez-le dans BGMail.",
    ],
    outlook: [
      "Cela ne fonctionne pas encore. Microsoft n’accepte la connexion que par sa propre page, ce que BGMail ne fait pas encore.",
    ],
    brazil: [
      "Utilisez le même mot de passe que sur le site.",
      "S’il est refusé, ouvrez votre messagerie dans le navigateur, cherchez IMAP dans les paramètres, activez-le et réessayez.",
    ],
    fastmail: [
      "Dans Fastmail, ouvrez Settings, Privacy & Security, puis les mots de passe d’application.",
      "Créez un mot de passe avec accès au courrier et utilisez-le dans BGMail. L’offre Basic ne le permet pas.",
    ],
    gmx: [
      "Ouvrez votre messagerie dans le navigateur et, dans les paramètres, allez dans POP3 & IMAP.",
      "Activez l’accès, enregistrez et utilisez votre mot de passe habituel dans BGMail. Sur mail.com, seuls les comptes Premium le peuvent.",
    ],
    zoho: [
      "Dans Zoho Mail, ouvrez les paramètres, les comptes de messagerie, et activez l’accès IMAP. Les nouveaux comptes gratuits n’y ont pas droit.",
      "Utilisez votre mot de passe habituel ou, avec l’authentification à deux facteurs, un mot de passe d’application.",
    ],
    yandex: [
      "Dans Yandex Mail, ouvrez les paramètres, programmes de messagerie, et autorisez IMAP et les mots de passe d’application.",
      "Dans votre Yandex ID, créez un mot de passe d’application de type Mail et utilisez-le dans BGMail.",
    ],
    proton: [
      "Installez Proton Mail Bridge, inclus dans les offres payantes de Proton, connectez-vous et laissez-le ouvert.",
      "Dans BGMail, utilisez le mot de passe affiché par Bridge, pas celui de Proton.",
    ],
    otherTitle: "Entreprise, école ou domaine personnel",
    other: [
      "Tapez l’adresse et le mot de passe. BGMail cherche les serveurs tout seul.",
      "S’il ne les trouve pas, ouvrez « Manual settings » et saisissez les données de votre fournisseur. En général : réception (IMAP) sur le port 993 avec TLS et envoi (SMTP) sur le port 587 avec STARTTLS.",
      "Google Workspace : utilisez imap.gmail.com et smtp.gmail.com avec un mot de passe d’application, si votre organisation l’autorise. Microsoft 365 ne fonctionne pas encore.",
    ],
    troubleTitle: "La connexion a échoué ?",
    trouble: [
      "Mot de passe refusé : vérifiez si votre service demande un mot de passe d’application ou l’activation d’IMAP.",
      "Cela marchait et ne marche plus : Google et Apple annulent les mots de passe d’application quand vous changez le principal. Créez-en un autre et cliquez sur « Update password » dans « Settings », « Accounts ».",
      "Serveur introuvable : vérifiez votre connexion et, dans les réglages manuels, le nom et le port du serveur.",
    ],
  },
  openSource: {
    title: "Open source",
    body: "BGMail est conçu au grand jour : chacun peut voir comment il fonctionne, signaler un problème et suivre les nouveautés sur GitHub.",
    repository: "Voir sur GitHub",
  },
};
