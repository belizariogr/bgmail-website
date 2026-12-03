import type { Strings } from "./en.ts";

export const ptBr: Strings = {
  title: "BGMail: e-mail nativo e rápido para o computador",
  description:
    "O BGMail é um cliente de e-mail rápido, simples e nativo para macOS, Windows e Linux, escrito em Rust com GPUI.",
  skip: "Ir para o conteúdo",
  nav: {
    primary: "Principal",
    footer: "Rodapé",
    language: "Idioma",
    features: "Recursos",
    download: "Download",
    releases: "Versões",
  },
  hero: {
    title: "E-mail nativo e rápido no seu computador.",
    lead: "Um cliente de e-mail para macOS, Windows e Linux. Escrito em Rust com GPUI, sem Electron e sem navegador embutido.",
    download: "Baixar",
    downloadFor: "Baixar para {os}",
    appleSilicon: "Apple silicon",
    intel: "Intel",
    otherMac: "Outros Macs e plataformas",
    otherLinux: "Comando de instalação e pacotes",
    other: "Outras plataformas",
    all: "macOS, Windows e Linux",
    screenshotAlt:
      "Janela do BGMail no macOS: contas e pastas, a caixa de entrada unificada e uma mensagem aberta",
  },
  features: {
    title: "Discreto no visual, rápido no uso.",
    native: {
      title: "Nativo, não um navegador",
      unit: "MB",
      spec: "11 a 18 MB · Rust e GPUI",
      body: "Feito diretamente sobre o GPUI, o framework de interface por GPU do editor Zed. Sem navegador embutido, o BGMail abre rápido e o download é pequeno.",
    },
    accounts: {
      title: "Todas as contas em uma caixa de entrada",
      body: "Contas pessoais e de trabalho lado a lado, em uma caixa de entrada unificada. Mensagens em HTML são exibidas de forma nativa, e remetentes com marca verificada mostram o logotipo (BIMI).",
    },
    privacy: {
      title: "Privado por padrão",
      body: "O BGMail se conecta direto ao seu provedor, sem nenhum servidor nosso no caminho.",
      computer: "Seu computador",
      provider: "Seu provedor",
      terms: [
        { label: "Imagens remotas e rastreadores", value: "bloqueados até você permitir" },
        { label: "HTML das mensagens", value: "higienizado" },
        { label: "Senhas", value: "no chaveiro do sistema" },
      ],
    },
    search: {
      title: "Busca instantânea e uso pelo teclado",
      body: "Busque em todas as mensagens sincronizadas, no próprio computador, com ou sem acentos. Percorra seus e-mails pelo teclado ou abra a paleta de comandos para executar uma ação pelo nome.",
    },
    composer: {
      title: "Um editor com formatação, imagens e assinaturas",
      body: "Negrito, listas, alinhamento e cores, imagens no corpo do texto e uma assinatura para cada conta.",
      screenshotAlt: "Janela de escrever do BGMail: remetente, destinatário, assunto, texto com negrito e a barra de formatação",
    },
    themes: {
      title: "Temas claro e escuro",
      body: "Alterne entre eles quando quiser.",
    },
    details: [
      { title: "Português do Brasil e inglês", body: "A interface inteira nos dois idiomas." },
      { title: "Notificações e atualizações", body: "Avisos de e-mail novo, e o BGMail se mantém atualizado." },
    ],
  },
  download: {
    title: "Baixe o BGMail",
    version: "Versão",
    allFiles: "Todos os arquivos no GitHub",
    yourSystem: "Seu sistema",
    macosNote: "Imagens de disco assinadas e notarizadas.",
    windowsNote: "O instalador não exige permissão de administrador.",
    installer: "Instalador",
    package: "Pacote",
    linuxNote: "Rode o script de instalação no terminal ou baixe um pacote.",
    copy: "Copiar",
    copied: "Copiado",
    copyLabel: "Copiar o comando de instalação do Linux",
    copiedStatus: "Comando de instalação copiado.",
    packages: "Pacotes",
  },
  openSource: {
    title: "Código aberto",
    body: "O BGMail é desenvolvido abertamente no GitHub. Leia o código, relate um problema ou acompanhe as novas versões.",
    repository: "Ver o repositório no GitHub",
    latest: "Última versão",
  },
};
