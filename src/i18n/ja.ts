import type { Strings } from "./en.ts";

export const ja: Strings = {
  title: "BGMail：純粋でネイティブ、シンプルなメール",
  description: "BGMail は Mac、Windows、Linux 向けの、純粋でネイティブ、シンプルなメールソフトです。すべてのアカウントをひとつの場所に。メール以外のことはしません。",
  skip: "本文へ移動",
  nav: {
    primary: "メイン",
    footer: "フッター",
    language: "言語",
    features: "機能",
    download: "ダウンロード",
    help: "ヘルプ",
    releases: "リリース",
  },
  hero: {
    title: "あなたのパソコンに、*シンプルで速い*メールを。",
    lead: "BGMail は Mac、Windows、Linux 向けの、純粋でネイティブ、シンプルなメールソフトです。それ以外のものになるつもりはありません。",
    download: "ダウンロード",
    downloadFor: "{os} 版をダウンロード",
    appleSilicon: "Apple チップ",
    intel: "Intel",
    otherMac: "その他のパソコン",
    otherLinux: "その他のインストール方法",
    other: "その他のパソコン",
    all: "Mac、Windows、Linux",
    screenshotAlt: "Mac の BGMail ウィンドウ：アカウントとフォルダー、統合受信トレイ、開いたメッセージ",
  },
  features: {
    focus: {
      title: "メールだけ。それ以外はなし",
      verbs: ["読む。", "整理する。", "探す。", "書く。"],
      body: "BGMail がするのはそれだけです。カレンダーでも、チャットでも、オフィスソフトでもありません。ウィンドウの中の Web ページではなく、パソコンのために作られたソフトなので、すばやく開きます。",
    },
    accounts: {
      title: "*すべてのアカウント*をひとつの受信トレイに",
      body: "個人用と仕事用のアカウントを、ひとつの受信トレイでまとめて見られます。認証されたブランドは自社のロゴで表示されるので、誰からのメールかがわかります。",
      works: "Gmail、iCloud、Yahoo、Fastmail などで使えます。Outlook.com と Hotmail のアカウントにはまだ対応していません。",
      how: "アカウントのつなぎ方を見る",
    },
    privacy: {
      title: "あなたのメールは、あなただけのもの",
      body: "メールは、お使いのメールサービスとパソコンの間で直接やり取りされます。当方のサーバーは一切通りません。",
      terms: [
        { label: "あなたを追跡する画像", value: "許可するまでブロック" },
        { label: "メールに隠されたプログラム", value: "決して実行しません" },
        { label: "パスワード", value: "システムのパスワード保管庫に保存" },
      ],
    },
    search: {
      title: "探しているメールが見つかる",
      body: "名前や単語、文の一部を入力するだけ。アクセント記号を正しく入力する必要もありません。",
    },
    offline: {
      title: "インターネットがなくても使える",
      body: "最近のメールや一度開いたメールを読み、返信し、整理できます。接続が戻ると、待っていたメールを BGMail が送信します。",
      received: "接続なしで読む",
      reply: "インターネットが戻ると送信",
      screenshotAlt: "BGMail の作成ウィンドウ：差出人、宛先、件名、太字を含む本文、書式バー",
    },
    themes: {
      title: "ライトでもダークでも",
      body: "目に楽なほうを選び、いつでも切り替えられます。",
    },
  },
  download: {
    title: "BGMail をダウンロード",
    updates: "インストール後は、BGMail が新しいバージョンを自動で探してダウンロードします。",
    languages: "ソフトの表示は英語とブラジルポルトガル語です。",
    version: "バージョン",
    allFiles: "すべてのバージョン",
    yourSystem: "お使いのシステム",
    macosNote: "Apple による確認済みです。2020 年末以降に作られた Mac の多くは Apple チップを搭載しています。",
    windowsNote: "インストールに管理者権限は必要ありません。",
    installer: "インストーラー",
    package: "企業向け",
    linuxNote: "このコマンドをターミナルにコピーするか、お使いのディストリビューションのパッケージをダウンロードしてください。",
    copy: "コピー",
    copied: "コピーしました",
    copyLabel: "Linux のインストールコマンドをコピー",
    copiedStatus: "インストールコマンドをコピーしました。",
    packages: "パッケージ",
  },
  help: {
    title: "アカウントのつなぎ方",
    steps: [
      "BGMail を開きます。初回はすぐにアカウントを尋ねられます。2 回目以降は「Settings」の「Accounts」へ進みます。",
      "メールアドレスを入力します。BGMail はよく使われるサービスを知っていて、残りを自動で入力します。",
      "パスワードを入力して「Connect」をクリックします。多くのサービスではアプリパスワードが必要です。下からお使いのサービスを探してください。",
    ],
    passwordTitle: "アプリパスワードとは？",
    password: "メールサービスがひとつのソフトのためだけに作る、別のパスワードです。BGMail がメインのパスワードを見ることはなく、アプリパスワードはいつでも取り消せます。",
    official: "公式の説明",
    gmail: [
      "アドレスを入力し、「Sign in with Google」をクリックします。",
      "ブラウザーが開いたら、アカウントを選んでアクセスを許可します。",
      "BGMail に戻ると、アカウントがつながっています。",
    ],
    gmailFallback: "Google がアクセスをブロックしたり、アプリが未確認だと警告したりした場合は、アプリパスワードを使います。",
    gmailPassword: [
      "まだの場合は、Google アカウントで 2 段階認証プロセスをオンにします。",
      "myaccount.google.com/apppasswords を開き、BGMail という名前でパスワードを作ります。",
      "BGMail で「Use an app password instead」をクリックし、16 文字を空白なしで貼り付けて「Connect」をクリックします。",
    ],
    icloud: [
      "account.apple.com で「サインインとセキュリティ」のアプリ用パスワードを開きます。Apple アカウントの 2 ファクタ認証が必要です。",
      "BGMail という名前でパスワードを作り、BGMail で使います。",
    ],
    yahoo: [
      "ブラウザーで Yahoo（または AOL）にサインインし、アカウントのセキュリティページを開きます。",
      "BGMail という名前でアプリパスワードを作り、BGMail で使います。",
    ],
    outlook: [
      "まだ使えません。Microsoft は自社のページからのサインインしか受け付けず、BGMail はまだ対応していません。",
    ],
    brazil: [
      "ウェブサイトと同じパスワードを使います。",
      "拒否された場合は、ブラウザーでメールを開き、設定で IMAP を探してオンにし、もう一度試してください。",
    ],
    fastmail: [
      "Fastmail で Settings、Privacy & Security の順に開き、アプリパスワードに進みます。",
      "メールにアクセスできるパスワードを作り、BGMail で使います。Basic プランでは使えません。",
    ],
    gmx: [
      "ブラウザーでメールを開き、設定の POP3 & IMAP に進みます。",
      "アクセスをオンにして保存し、BGMail で通常のパスワードを使います。mail.com では Premium アカウントだけが使えます。",
    ],
    zoho: [
      "Zoho Mail の設定でメールアカウントを開き、IMAP アクセスをオンにします。無料プランの新しいアカウントでは使えません。",
      "通常のパスワードを使います。2 要素認証を使っている場合はアプリパスワードを使います。",
    ],
    yandex: [
      "Yandex Mail の設定でメールソフトの項目を開き、IMAP とアプリパスワードを許可します。",
      "Yandex ID で Mail 用のアプリパスワードを作り、BGMail で使います。",
    ],
    proton: [
      "Proton の有料プランに含まれる Proton Mail Bridge をインストールし、サインインして開いたままにします。",
      "BGMail では Proton のパスワードではなく、Bridge に表示されるパスワードを使います。",
    ],
    otherTitle: "会社、学校、独自ドメイン",
    other: [
      "アドレスとパスワードを入力します。BGMail がサーバーを自動で探します。",
      "見つからない場合は「Manual settings」を開き、プロバイダーから案内された情報を入力します。一般的には、受信（IMAP）がポート 993 と TLS、送信（SMTP）がポート 587 と STARTTLS です。",
      "Google Workspace は、組織が許可していれば、imap.gmail.com と smtp.gmail.com をアプリパスワードで使います。Microsoft 365 はまだ使えません。",
    ],
    troubleTitle: "つながらないときは",
    trouble: [
      "パスワードが拒否された：アプリパスワードや IMAP の有効化が必要なサービスか確認してください。",
      "使えていたのに使えなくなった：メインのパスワードを変えると、Google と Apple はアプリパスワードを取り消します。新しく作り、「Settings」の「Accounts」で「Update password」をクリックしてください。",
      "サーバーに届かない：インターネット接続と、手動設定のサーバー名とポートを確認してください。",
    ],
  },
  openSource: {
    title: "オープンソース",
    body: "BGMail は誰にでも見える形で作られています。仕組みを見たり、問題を知らせたり、新しい情報を追ったりすることが、GitHub で誰でもできます。",
    repository: "GitHub で見る",
  },
};
