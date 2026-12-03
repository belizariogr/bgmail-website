import type { Strings } from "./en.ts";

export const ptBr: Strings = {
  title: "BGMail: e-mail puro, nativo e simples",
  description: "O BGMail é um cliente de e-mail puro, nativo e simples para Mac, Windows e Linux: todas as suas contas em um só lugar, e nada além de e-mail.",
  skip: "Ir para o conteúdo",
  nav: {
    primary: "Principal",
    footer: "Rodapé",
    language: "Idioma",
    features: "Recursos",
    download: "Baixar",
    help: "Ajuda",
    releases: "Versões",
  },
  hero: {
    title: "E-mail *simples e rápido* no seu computador.",
    lead: "O BGMail é um cliente de e-mail puro, nativo e simples para Mac, Windows e Linux. Ele não se propõe a ser nada além disso.",
    download: "Baixar",
    downloadFor: "Baixar para {os}",
    appleSilicon: "Chip Apple",
    intel: "Intel",
    otherMac: "Outros computadores",
    otherLinux: "Outras formas de instalar",
    other: "Outros computadores",
    all: "Mac, Windows e Linux",
    screenshotAlt: "Janela do BGMail no Mac: contas e pastas, a caixa de entrada unificada e uma mensagem aberta",
  },
  features: {
    focus: {
      title: "E-mail, e nada mais",
      verbs: ["Ler.", "Organizar.", "Encontrar.", "Escrever."],
      body: "É isso que o BGMail faz. Ele não é agenda, chat nem pacote de escritório. E é um programa feito para o seu computador, não uma página da web dentro de uma janela: por isso, abre rápido.",
    },
    accounts: {
      title: "*Todas as contas* em uma caixa de entrada",
      body: "Veja as contas pessoais e de trabalho juntas, em uma só caixa de entrada. Marcas verificadas aparecem com o próprio logotipo, para você saber quem escreveu.",
      works: "Funciona com Gmail, iCloud, Yahoo, Fastmail, UOL, Terra e outros. Contas Outlook.com e Hotmail ainda não funcionam.",
      how: "Veja como conectar a sua conta",
    },
    privacy: {
      title: "Suas mensagens são só suas",
      body: "Elas vão e vêm direto entre o seu serviço de e-mail e o seu computador. Nada passa por servidores nossos.",
      terms: [
        { label: "Imagens que rastreiam você", value: "bloqueadas até você permitir" },
        { label: "Programas escondidos nas mensagens", value: "nunca são executados" },
        { label: "Senhas", value: "no cofre de senhas do seu sistema" },
      ],
    },
    search: {
      title: "Encontre a mensagem que você procura",
      body: "Digite um nome, uma palavra ou um pedaço da frase. Nem precisa acertar os acentos.",
    },
    offline: {
      title: "Funciona até sem internet",
      body: "Leia as mensagens recentes e as que você já abriu, responda e organize. Quando a conexão voltar, o BGMail envia o que ficou esperando.",
      received: "Leia sem conexão",
      reply: "Enviada quando a internet voltar",
      screenshotAlt: "Janela de escrever do BGMail: remetente, destinatário, assunto, texto com negrito e a barra de formatação",
    },
    themes: {
      title: "Claro ou escuro",
      body: "Escolha o que for mais confortável para os seus olhos e troque quando quiser.",
    },
  },
  download: {
    title: "Baixe o BGMail",
    updates: "Depois de instalado, o BGMail procura e baixa as versões novas sozinho.",
    languages: "",
    version: "Versão",
    allFiles: "Todas as versões",
    yourSystem: "Seu sistema",
    macosNote: "Verificado pela Apple. A maioria dos Macs feitos desde o fim de 2020 tem chip Apple.",
    windowsNote: "Não é preciso ser administrador do computador para instalar.",
    installer: "Instalador",
    package: "Para empresas",
    linuxNote: "Copie este comando no terminal ou baixe o pacote da sua distribuição.",
    copy: "Copiar",
    copied: "Copiado",
    copyLabel: "Copiar o comando de instalação do Linux",
    copiedStatus: "Comando de instalação copiado.",
    packages: "Pacotes",
  },
  help: {
    title: "Como conectar sua conta",
    steps: [
      "Abra o BGMail. Na primeira vez, ele já pede a sua conta. Depois, vá em Configurações, Contas.",
      "Digite o seu e-mail. O BGMail conhece os serviços mais usados e preenche o resto.",
      "Digite a senha e clique em “Conectar”. Muitos serviços pedem uma senha de app: veja o seu abaixo.",
    ],
    passwordTitle: "O que é uma senha de app?",
    password: "É uma senha à parte, que o seu serviço de e-mail cria para um único programa. O BGMail nunca vê a sua senha principal, e você pode cancelar a outra quando quiser.",
    official: "Instruções oficiais",
    gmail: [
      "Digite o seu endereço e clique em “Entrar com o Google”.",
      "O navegador abre: escolha a conta e permita o acesso.",
      "Volte ao BGMail: a conta está conectada.",
    ],
    gmailFallback: "Se o Google bloquear o acesso ou avisar que não verificou o app, use uma senha de app:",
    gmailPassword: [
      "Ative a verificação em duas etapas na sua Conta do Google, se ainda não usa.",
      "Abra myaccount.google.com/apppasswords e crie uma senha com o nome BGMail.",
      "No BGMail, clique em “Usar uma senha de app”, cole as 16 letras sem espaços e clique em “Conectar”.",
    ],
    icloud: [
      "Entre em account.apple.com e abra Início de Sessão e Segurança, Senhas de Apps. A sua Conta Apple precisa ter a autenticação de dois fatores.",
      "Crie uma senha com o nome BGMail e use-a no BGMail.",
    ],
    yahoo: [
      "Entre no Yahoo (ou no AOL) pelo navegador e abra a página de segurança da conta.",
      "Crie uma senha de app com o nome BGMail e use-a no BGMail.",
    ],
    outlook: [
      "Ainda não funciona. A Microsoft só aceita o login pela página dela, e o BGMail ainda não faz isso.",
    ],
    brazil: [
      "Use a mesma senha do site.",
      "Se ela for recusada, abra o seu e-mail no navegador, procure IMAP nas configurações, ative e tente de novo.",
    ],
    fastmail: [
      "No Fastmail, abra as configurações (Settings), Privacy & Security e depois as senhas de app.",
      "Crie uma senha com acesso ao e-mail e use-a no BGMail. O plano Basic não permite.",
    ],
    gmx: [
      "Abra o seu e-mail no navegador e, nas configurações, vá em POP3 & IMAP.",
      "Ative o acesso, salve e use a sua senha normal no BGMail. No mail.com, só as contas Premium podem.",
    ],
    zoho: [
      "No Zoho Mail, abra as configurações, as contas de e-mail, e ative o acesso IMAP. Contas novas do plano grátis não têm essa opção.",
      "Use a sua senha normal ou, com a autenticação de dois fatores, uma senha de app.",
    ],
    yandex: [
      "No Yandex Mail, abra as configurações, programas de e-mail, e permita o IMAP e as senhas de app.",
      "No seu Yandex ID, crie uma senha de app do tipo Mail e use-a no BGMail.",
    ],
    proton: [
      "Instale o Proton Mail Bridge, que vem nos planos pagos do Proton, entre na sua conta e deixe-o aberto.",
      "No BGMail, use a senha que o Bridge mostra, e não a do Proton.",
    ],
    otherTitle: "Empresa, escola ou domínio próprio",
    other: [
      "Digite o endereço e a senha. O BGMail procura os servidores sozinho.",
      "Se ele não encontrar, abra “Configuração manual” e preencha com os dados do seu provedor. O mais comum é: recebimento (IMAP) na porta 993 com TLS e envio (SMTP) na porta 587 com STARTTLS.",
      "Google Workspace: use imap.gmail.com e smtp.gmail.com com uma senha de app, se a sua organização permitir. O Microsoft 365 ainda não funciona.",
    ],
    troubleTitle: "Não conectou?",
    trouble: [
      "Senha recusada: veja se o seu serviço pede uma senha de app ou a ativação do IMAP.",
      "Funcionava e parou: o Google e a Apple cancelam as senhas de app quando você troca a senha principal. Crie outra e clique em “Atualizar senha” em Configurações, Contas.",
      "Servidor não encontrado: verifique a internet e, na configuração manual, o nome e a porta do servidor.",
    ],
  },
  openSource: {
    title: "Código aberto",
    body: "O BGMail é feito às claras: qualquer pessoa pode ver como ele funciona, avisar de um problema e acompanhar as novidades no GitHub.",
    repository: "Ver no GitHub",
  },
};
