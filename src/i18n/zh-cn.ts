import type { Strings } from "./en.ts";

export const zhCn: Strings = {
  title: "BGMail：纯粹、原生、简单的电子邮件",
  description: "BGMail 是一款纯粹、原生、简单的邮件客户端，支持 Mac、Windows 和 Linux：所有账户集中在一处，只做邮件。",
  skip: "跳到正文",
  nav: {
    primary: "主导航",
    footer: "页脚",
    language: "语言",
    features: "功能",
    download: "下载",
    help: "帮助",
    releases: "版本",
  },
  hero: {
    title: "在你的电脑上，*简单快速*地收发邮件。",
    lead: "BGMail 是一款纯粹、原生、简单的邮件客户端，支持 Mac、Windows 和 Linux。除此之外，它别无所求。",
    download: "下载",
    downloadFor: "下载 {os} 版",
    appleSilicon: "Apple 芯片",
    intel: "Intel",
    otherMac: "其他电脑",
    otherLinux: "其他安装方式",
    other: "其他电脑",
    all: "Mac、Windows 和 Linux",
    screenshotAlt: "Mac 上的 BGMail 窗口：账户和文件夹、统一收件箱以及一封打开的邮件",
  },
  features: {
    focus: {
      title: "只做邮件",
      verbs: ["阅读。", "整理。", "查找。", "撰写。"],
      body: "这就是 BGMail 要做的事。它不是日历，不是聊天工具，也不是办公套件。它是专为你的电脑打造的程序，而不是装在窗口里的网页，所以打开很快。",
    },
    accounts: {
      title: "*所有账户*，一个收件箱",
      body: "个人和工作账户在同一个收件箱中一起查看。经过验证的品牌会显示自己的徽标，让你知道是谁写来的。",
      works: "支持 Gmail、iCloud、Yahoo、Fastmail 等邮箱。Outlook.com 和 Hotmail 账户暂不支持。",
      how: "查看如何连接你的账户",
    },
    privacy: {
      title: "你的邮件只属于你",
      body: "你的邮件直接在邮件服务与你的电脑之间传送，不经过我们的任何服务器。",
      terms: [
        { label: "追踪你的图片", value: "在你允许之前一律屏蔽" },
        { label: "隐藏在邮件中的程序", value: "绝不会运行" },
        { label: "密码", value: "保存在系统的密码库中" },
      ],
    },
    search: {
      title: "找到你要的邮件",
      body: "输入一个名字、一个词或句子的一部分。连重音符号都不必输入。",
    },
    offline: {
      title: "没有网络也能用",
      body: "阅读最近的邮件和已打开过的邮件，回复并整理。网络恢复后，BGMail 会发送等待中的邮件。",
      received: "离线阅读",
      reply: "网络恢复后发送",
      screenshotAlt: "BGMail 的写信窗口：发件人、收件人、主题、带粗体的正文和格式工具栏",
    },
    themes: {
      title: "浅色或深色",
      body: "选择让眼睛更舒适的一种，随时可以切换。",
    },
  },
  download: {
    title: "下载 BGMail",
    updates: "安装后，BGMail 会自动查找并下载新版本。",
    languages: "程序界面为英语和巴西葡萄牙语。",
    version: "版本",
    allFiles: "所有版本",
    yourSystem: "你的系统",
    macosNote: "已通过 Apple 检查。2020 年底以来生产的大多数 Mac 使用 Apple 芯片。",
    windowsNote: "安装时无需是电脑的管理员。",
    installer: "安装程序",
    package: "企业版安装包",
    linuxNote: "将此命令复制到终端，或下载适合你发行版的软件包。",
    copy: "复制",
    copied: "已复制",
    copyLabel: "复制 Linux 安装命令",
    copiedStatus: "安装命令已复制。",
    packages: "软件包",
  },
  help: {
    title: "如何连接你的账户",
    steps: [
      "打开 BGMail。第一次使用时，它会直接请你添加账户。之后请进入“Settings”“Accounts”。",
      "输入你的邮箱地址。BGMail 认识最常用的邮件服务，会自动填好其余内容。",
      "输入密码并点击“Connect”。许多服务要求使用应用专用密码：请在下方找到你的服务。",
    ],
    passwordTitle: "什么是应用专用密码？",
    password: "这是邮件服务为单个程序创建的独立密码。BGMail 永远看不到你的主密码，你也可以随时取消这个密码。",
    official: "官方说明",
    gmail: [
      "输入地址，点击“Sign in with Google”。",
      "浏览器会打开：选择账户并允许访问。",
      "回到 BGMail：账户已连接。",
    ],
    gmailFallback: "如果 Google 阻止访问，或提示未验证该应用，请使用应用专用密码：",
    gmailPassword: [
      "如果尚未使用，请在 Google 账号中开启两步验证。",
      "打开 myaccount.google.com/apppasswords，创建名为 BGMail 的密码。",
      "在 BGMail 中点击“Use an app password instead”，粘贴 16 个字母（不含空格），然后点击“Connect”。",
    ],
    icloud: [
      "前往 account.apple.com，打开“登录和安全”中的 App 专用密码。你的 Apple 账户需要开启双重认证。",
      "创建名为 BGMail 的密码，并在 BGMail 中使用。",
    ],
    yahoo: [
      "在浏览器中登录 Yahoo（或 AOL），打开账户的安全页面。",
      "创建名为 BGMail 的应用密码，并在 BGMail 中使用。",
    ],
    outlook: [
      "暂不支持。Microsoft 只接受通过其自己的页面登录，BGMail 目前还做不到。",
    ],
    brazil: [
      "使用与网站相同的密码。",
      "如果被拒绝，请在浏览器中打开邮箱，在设置中找到 IMAP，开启后重试。",
    ],
    fastmail: [
      "在 Fastmail 中打开 Settings、Privacy & Security，再打开应用密码。",
      "创建可访问邮件的密码，并在 BGMail 中使用。Basic 套餐不支持。",
    ],
    gmx: [
      "在浏览器中打开邮箱，在设置中进入 POP3 & IMAP。",
      "开启访问并保存，然后在 BGMail 中使用你的普通密码。mail.com 仅 Premium 账户可用。",
    ],
    zoho: [
      "在 Zoho Mail 中打开设置、邮件账户，开启 IMAP 访问。免费套餐的新账户没有此功能。",
      "使用普通密码；如果开启了双重认证，则使用应用专用密码。",
    ],
    yandex: [
      "在 Yandex Mail 中打开设置、邮件程序，允许 IMAP 和应用密码。",
      "在 Yandex ID 中创建 Mail 类型的应用密码，并在 BGMail 中使用。",
    ],
    proton: [
      "安装 Proton Mail Bridge（包含在 Proton 付费套餐中），登录并保持打开。",
      "在 BGMail 中使用 Bridge 显示的密码，而不是 Proton 的密码。",
    ],
    otherTitle: "公司、学校或自有域名",
    other: [
      "输入地址和密码。BGMail 会自动查找服务器。",
      "如果找不到，请打开“Manual settings”，填写服务商提供的信息。通常为：接收（IMAP）端口 993，使用 TLS；发送（SMTP）端口 587，使用 STARTTLS。",
      "Google Workspace：如果你的组织允许，请使用 imap.gmail.com 和 smtp.gmail.com 以及应用专用密码。Microsoft 365 暂不支持。",
    ],
    troubleTitle: "无法连接？",
    trouble: [
      "密码被拒绝：请确认你的服务是否要求应用专用密码或开启 IMAP。",
      "以前可以，现在不行：更改主密码后，Google 和 Apple 会取消应用专用密码。请创建新密码，并在“Settings”“Accounts”中点击“Update password”。",
      "无法连接服务器：请检查网络，以及手动设置中的服务器名称和端口。",
    ],
  },
  openSource: {
    title: "开源",
    body: "BGMail 的开发过程对所有人公开：任何人都可以在 GitHub 上了解它如何工作、反馈问题并关注最新动态。",
    repository: "在 GitHub 上查看",
  },
};
