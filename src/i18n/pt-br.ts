import type { Strings } from "./en.ts";

export const ptBr: Strings = {
  htmlLang: "pt-BR",
  path: "/pt-br/",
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
    downloadFor: "Baixar para",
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
    rows: [
      {
        title: "Nativo, não um navegador",
        spec: "11 a 18 MB · Rust e GPUI",
        body: "Feito diretamente sobre o GPUI, o framework de interface por GPU do editor Zed. Sem navegador embutido, o BGMail abre rápido e o download é pequeno.",
      },
      {
        title: "Todas as contas em uma caixa de entrada",
        spec: "Gmail · iCloud · Yahoo · Fastmail · IMAP/SMTP",
        body: "Contas pessoais e de trabalho lado a lado, em uma caixa de entrada unificada. Mensagens em HTML são exibidas de forma nativa, remetentes com marca verificada mostram o logotipo (BIMI) e o editor aceita formatação, imagens e assinaturas.",
      },
      {
        title: "Privado por padrão",
        spec: "Conexão direta · Chaveiro do sistema",
        body: "O BGMail se conecta direto ao seu provedor, sem nenhum servidor nosso no caminho. Imagens remotas e pixels de rastreamento ficam bloqueados até você permitir, o HTML das mensagens é higienizado e as senhas ficam no chaveiro do sistema.",
      },
      {
        title: "Busca instantânea e uso pelo teclado",
        spec: null,
        body: "Busque em todas as mensagens sincronizadas, no próprio computador, com ou sem acentos. Percorra seus e-mails pelo teclado ou abra a paleta de comandos para executar uma ação pelo nome.",
      },
    ],
    detailsLabel: "Outros detalhes",
    details: [
      { title: "Temas claro e escuro", body: "Alterne entre eles quando quiser." },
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
  notFound: { title: "Página não encontrada", home: "Ir para a página inicial" },
};
