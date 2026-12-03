import type { Strings } from "./en.ts";

export const es: Strings = {
  title: "BGMail: correo puro, nativo y sencillo",
  description: "BGMail es un cliente de correo puro, nativo y sencillo para Mac, Windows y Linux: todas tus cuentas en un solo lugar, y nada más que correo.",
  skip: "Ir al contenido",
  nav: {
    primary: "Principal",
    footer: "Pie de página",
    language: "Idioma",
    features: "Funciones",
    download: "Descargar",
    help: "Ayuda",
    releases: "Versiones",
  },
  hero: {
    title: "Correo *sencillo y rápido* en tu ordenador.",
    lead: "BGMail es un cliente de correo puro, nativo y sencillo para Mac, Windows y Linux. No pretende ser nada más.",
    download: "Descargar",
    downloadFor: "Descargar para {os}",
    appleSilicon: "Chip de Apple",
    intel: "Intel",
    otherMac: "Otros ordenadores",
    otherLinux: "Otras formas de instalar",
    other: "Otros ordenadores",
    all: "Mac, Windows y Linux",
    screenshotAlt: "Ventana de BGMail en Mac: cuentas y carpetas, la bandeja de entrada unificada y un mensaje abierto",
  },
  features: {
    focus: {
      title: "Correo, y nada más",
      verbs: ["Leer.", "Organizar.", "Encontrar.", "Escribir."],
      body: "Eso es lo que hace BGMail. No es una agenda, ni un chat, ni una suite de oficina. Y es un programa hecho para tu ordenador, no una página web dentro de una ventana: por eso se abre rápido.",
    },
    accounts: {
      title: "*Todas las cuentas* en una bandeja",
      body: "Ve tus cuentas personales y de trabajo juntas, en una sola bandeja de entrada. Las marcas verificadas aparecen con su propio logotipo, para que sepas quién te escribe.",
      works: "Funciona con Gmail, iCloud, Yahoo, Fastmail y otros. Las cuentas de Outlook.com y Hotmail todavía no funcionan.",
      how: "Mira cómo conectar tu cuenta",
    },
    privacy: {
      title: "Tus mensajes son solo tuyos",
      body: "Van directamente de tu servicio de correo a tu ordenador, y viceversa. Nada pasa por servidores nuestros.",
      terms: [
        { label: "Imágenes que te rastrean", value: "bloqueadas hasta que las permitas" },
        { label: "Programas ocultos en los mensajes", value: "nunca se ejecutan" },
        { label: "Contraseñas", value: "en el almacén de contraseñas de tu sistema" },
      ],
    },
    search: {
      title: "Encuentra el mensaje que buscas",
      body: "Escribe un nombre, una palabra o parte de una frase. Ni siquiera hace falta acertar con los acentos.",
    },
    offline: {
      title: "Funciona incluso sin internet",
      body: "Lee los mensajes recientes y los que ya abriste, responde y organiza. Cuando vuelva la conexión, BGMail envía lo que quedó esperando.",
      received: "Lee sin conexión",
      reply: "Se envía cuando vuelve internet",
      screenshotAlt: "Ventana de redacción de BGMail: remitente, destinatario, asunto, texto con negrita y la barra de formato",
    },
    themes: {
      title: "Claro u oscuro",
      body: "Elige el más cómodo para tus ojos y cámbialo cuando quieras.",
    },
  },
  download: {
    title: "Descarga BGMail",
    updates: "Una vez instalado, BGMail busca y descarga solo las versiones nuevas.",
    languages: "El programa está en inglés y en portugués de Brasil.",
    version: "Versión",
    allFiles: "Todas las versiones",
    yourSystem: "Tu sistema",
    macosNote: "Verificado por Apple. La mayoría de los Mac fabricados desde finales de 2020 tienen chip de Apple.",
    windowsNote: "No hace falta ser administrador del ordenador para instalarlo.",
    installer: "Instalador",
    package: "Para empresas",
    linuxNote: "Copia este comando en la terminal o descarga el paquete de tu distribución.",
    copy: "Copiar",
    copied: "Copiado",
    copyLabel: "Copiar el comando de instalación de Linux",
    copiedStatus: "Comando de instalación copiado.",
    packages: "Paquetes",
  },
  help: {
    title: "Cómo conectar tu cuenta",
    steps: [
      "Abre BGMail. La primera vez te pide la cuenta enseguida. Después, ve a “Settings”, “Accounts”.",
      "Escribe tu dirección de correo. BGMail conoce los servicios más usados y rellena el resto.",
      "Escribe la contraseña y haz clic en “Connect”. Muchos servicios piden una contraseña de aplicación: busca el tuyo abajo.",
    ],
    passwordTitle: "¿Qué es una contraseña de aplicación?",
    password: "Es una contraseña aparte que tu servicio de correo crea para un solo programa. BGMail nunca ve tu contraseña principal, y puedes cancelar la otra cuando quieras.",
    official: "Instrucciones oficiales",
    gmail: [
      "Escribe tu dirección y haz clic en “Sign in with Google”.",
      "Se abre el navegador: elige la cuenta y permite el acceso.",
      "Vuelve a BGMail: la cuenta está conectada.",
    ],
    gmailFallback: "Si Google bloquea el acceso o avisa de que no ha verificado la aplicación, usa una contraseña de aplicación:",
    gmailPassword: [
      "Activa la verificación en dos pasos en tu cuenta de Google, si aún no la usas.",
      "Abre myaccount.google.com/apppasswords y crea una contraseña con el nombre BGMail.",
      "En BGMail, haz clic en “Use an app password instead”, pega las 16 letras sin espacios y haz clic en “Connect”.",
    ],
    icloud: [
      "Entra en account.apple.com y abre el apartado de inicio de sesión y seguridad, contraseñas para apps. Tu cuenta de Apple necesita la autenticación de doble factor.",
      "Crea una contraseña con el nombre BGMail y úsala en BGMail.",
    ],
    yahoo: [
      "Entra en Yahoo (o AOL) desde el navegador y abre la página de seguridad de la cuenta.",
      "Crea una contraseña de aplicación con el nombre BGMail y úsala en BGMail.",
    ],
    outlook: [
      "Todavía no funciona. Microsoft solo acepta el inicio de sesión en su propia página, y BGMail aún no lo hace.",
    ],
    brazil: [
      "Usa la misma contraseña que en la web.",
      "Si la rechaza, abre tu correo en el navegador, busca IMAP en la configuración, actívalo e inténtalo de nuevo.",
    ],
    fastmail: [
      "En Fastmail, abre Settings, Privacy & Security y después las contraseñas de aplicación.",
      "Crea una contraseña con acceso al correo y úsala en BGMail. El plan Basic no lo permite.",
    ],
    gmx: [
      "Abre tu correo en el navegador y, en la configuración, ve a POP3 & IMAP.",
      "Activa el acceso, guarda y usa tu contraseña normal en BGMail. En mail.com, solo pueden las cuentas Premium.",
    ],
    zoho: [
      "En Zoho Mail, abre la configuración, las cuentas de correo, y activa el acceso IMAP. Las cuentas nuevas del plan gratuito no lo tienen.",
      "Usa tu contraseña normal o, con la autenticación de doble factor, una contraseña de aplicación.",
    ],
    yandex: [
      "En Yandex Mail, abre la configuración, programas de correo, y permite IMAP y las contraseñas de aplicación.",
      "En tu Yandex ID, crea una contraseña de aplicación de tipo Mail y úsala en BGMail.",
    ],
    proton: [
      "Instala Proton Mail Bridge, incluido en los planes de pago de Proton, inicia sesión y déjalo abierto.",
      "En BGMail, usa la contraseña que muestra Bridge, no la de Proton.",
    ],
    otherTitle: "Empresa, escuela o dominio propio",
    other: [
      "Escribe la dirección y la contraseña. BGMail busca los servidores por sí solo.",
      "Si no los encuentra, abre “Manual settings” y rellena los datos que te da tu proveedor. Lo habitual es: entrada (IMAP) en el puerto 993 con TLS y salida (SMTP) en el puerto 587 con STARTTLS.",
      "Google Workspace: usa imap.gmail.com y smtp.gmail.com con una contraseña de aplicación, si tu organización lo permite. Microsoft 365 todavía no funciona.",
    ],
    troubleTitle: "¿No se ha conectado?",
    trouble: [
      "Contraseña rechazada: mira si tu servicio pide una contraseña de aplicación o activar IMAP.",
      "Funcionaba y dejó de hacerlo: Google y Apple cancelan las contraseñas de aplicación cuando cambias la principal. Crea otra y haz clic en “Update password” en “Settings”, “Accounts”.",
      "No se encuentra el servidor: revisa tu conexión y, en la configuración manual, el nombre y el puerto del servidor.",
    ],
  },
  openSource: {
    title: "Código abierto",
    body: "BGMail se hace a la vista de todos: cualquiera puede ver cómo funciona, avisar de un problema y seguir las novedades en GitHub.",
    repository: "Ver en GitHub",
  },
};
