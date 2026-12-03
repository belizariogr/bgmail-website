import type { Strings } from "./en.ts";

export const ko: Strings = {
  title: "BGMail: 순수하고 네이티브하며 단순한 이메일",
  description: "BGMail은 Mac, Windows, Linux용 순수하고 네이티브하며 단순한 이메일 클라이언트입니다. 모든 계정을 한곳에 모으고, 이메일 외에는 아무것도 하지 않습니다.",
  skip: "본문으로 건너뛰기",
  nav: {
    primary: "주 메뉴",
    footer: "바닥글",
    language: "언어",
    features: "기능",
    download: "다운로드",
    help: "도움말",
    releases: "릴리스",
  },
  hero: {
    title: "내 컴퓨터에서 쓰는 *단순하고 빠른* 이메일.",
    lead: "BGMail은 Mac, Windows, Linux용 순수하고 네이티브하며 단순한 이메일 클라이언트입니다. 그 이상이 되려고 하지 않습니다.",
    download: "다운로드",
    downloadFor: "{os}용 다운로드",
    appleSilicon: "Apple 칩",
    intel: "Intel",
    otherMac: "다른 컴퓨터",
    otherLinux: "다른 설치 방법",
    other: "다른 컴퓨터",
    all: "Mac, Windows, Linux",
    screenshotAlt: "Mac의 BGMail 창: 계정과 폴더, 통합 받은편지함, 열린 메시지",
  },
  features: {
    focus: {
      title: "이메일, 그뿐입니다",
      verbs: ["읽기.", "정리하기.", "찾기.", "쓰기."],
      body: "BGMail이 하는 일은 이것입니다. 캘린더도, 채팅도, 오피스 프로그램도 아닙니다. 창 안에 띄운 웹 페이지가 아니라 컴퓨터를 위해 만든 프로그램이라 빠르게 열립니다.",
    },
    accounts: {
      title: "*모든 계정*을 하나의 받은편지함에",
      body: "개인 계정과 업무 계정을 하나의 받은편지함에서 함께 보세요. 인증된 브랜드는 자체 로고로 표시되어 누가 보냈는지 알 수 있습니다.",
      works: "Gmail, iCloud, Yahoo, Fastmail 등에서 사용할 수 있습니다. Outlook.com과 Hotmail 계정은 아직 지원하지 않습니다.",
      how: "계정 연결 방법 보기",
    },
    privacy: {
      title: "내 메일은 나만의 것",
      body: "메일은 이메일 서비스와 내 컴퓨터 사이를 직접 오갑니다. 저희 서버는 전혀 거치지 않습니다.",
      terms: [
        { label: "나를 추적하는 이미지", value: "허용하기 전까지 차단" },
        { label: "메일에 숨겨진 프로그램", value: "절대 실행되지 않음" },
        { label: "비밀번호", value: "시스템의 비밀번호 보관함에 저장" },
      ],
    },
    search: {
      title: "찾는 메일을 바로 찾기",
      body: "이름, 단어, 문장의 일부를 입력하세요. 악센트 기호를 정확히 입력하지 않아도 됩니다.",
    },
    offline: {
      title: "인터넷이 없어도 쓸 수 있습니다",
      body: "최근 메일과 이미 열어 본 메일을 읽고, 답장하고, 정리하세요. 연결이 돌아오면 BGMail이 기다리던 메일을 보냅니다.",
      received: "연결 없이 읽기",
      reply: "인터넷이 돌아오면 전송",
      screenshotAlt: "BGMail의 쓰기 창: 보내는 사람, 받는 사람, 제목, 굵은 글씨가 있는 본문과 서식 막대",
    },
    themes: {
      title: "라이트 또는 다크",
      body: "눈이 편한 쪽을 고르고 언제든 바꾸세요.",
    },
  },
  download: {
    title: "BGMail 다운로드",
    updates: "설치하고 나면 BGMail이 새 버전을 스스로 찾아 내려받습니다.",
    languages: "프로그램은 영어와 브라질 포르투갈어로 제공됩니다.",
    version: "버전",
    allFiles: "모든 버전",
    yourSystem: "사용 중인 시스템",
    macosNote: "Apple의 확인을 받았습니다. 2020년 말 이후 제조된 Mac은 대부분 Apple 칩을 사용합니다.",
    windowsNote: "컴퓨터 관리자가 아니어도 설치할 수 있습니다.",
    installer: "설치 프로그램",
    package: "기업용",
    linuxNote: "이 명령을 터미널에 복사하거나 사용하는 배포판의 패키지를 다운로드하세요.",
    copy: "복사",
    copied: "복사됨",
    copyLabel: "Linux 설치 명령 복사",
    copiedStatus: "설치 명령을 복사했습니다.",
    packages: "패키지",
  },
  help: {
    title: "계정을 연결하는 방법",
    steps: [
      "BGMail을 엽니다. 처음에는 바로 계정을 묻습니다. 그다음부터는 “Settings”, “Accounts”로 이동하세요.",
      "이메일 주소를 입력하세요. BGMail은 많이 쓰는 서비스를 알고 있어 나머지를 채워 줍니다.",
      "비밀번호를 입력하고 “Connect”를 클릭하세요. 앱 비밀번호를 요구하는 서비스가 많으니 아래에서 찾아보세요.",
    ],
    passwordTitle: "앱 비밀번호란?",
    password: "이메일 서비스가 프로그램 하나만을 위해 만드는 별도의 비밀번호입니다. BGMail은 기본 비밀번호를 절대 보지 않으며, 앱 비밀번호는 언제든 취소할 수 있습니다.",
    official: "공식 안내",
    gmail: [
      "주소를 입력하고 “Sign in with Google”을 클릭하세요.",
      "브라우저가 열리면 계정을 고르고 액세스를 허용하세요.",
      "BGMail로 돌아오면 계정이 연결되어 있습니다.",
    ],
    gmailFallback: "Google이 액세스를 차단하거나 앱이 확인되지 않았다고 경고하면 앱 비밀번호를 사용하세요.",
    gmailPassword: [
      "아직 사용하지 않는다면 Google 계정에서 2단계 인증을 켜세요.",
      "myaccount.google.com/apppasswords를 열고 BGMail이라는 이름으로 비밀번호를 만드세요.",
      "BGMail에서 “Use an app password instead”를 클릭하고 16자를 공백 없이 붙여넣은 뒤 “Connect”를 클릭하세요.",
    ],
    icloud: [
      "account.apple.com에서 로그인 및 보안의 앱 암호를 여세요. Apple 계정에 이중 인증이 필요합니다.",
      "BGMail이라는 이름으로 암호를 만들어 BGMail에서 사용하세요.",
    ],
    yahoo: [
      "브라우저에서 Yahoo(또는 AOL)에 로그인하고 계정 보안 페이지를 여세요.",
      "BGMail이라는 이름으로 앱 비밀번호를 만들어 BGMail에서 사용하세요.",
    ],
    outlook: [
      "아직 지원하지 않습니다. Microsoft는 자사 페이지를 통한 로그인만 허용하며, BGMail은 아직 이를 지원하지 않습니다.",
    ],
    brazil: [
      "웹사이트와 같은 비밀번호를 사용하세요.",
      "거부되면 브라우저에서 메일을 열고 설정에서 IMAP을 찾아 켠 다음 다시 시도하세요.",
    ],
    fastmail: [
      "Fastmail에서 Settings, Privacy & Security를 열고 앱 비밀번호로 이동하세요.",
      "메일에 액세스할 수 있는 비밀번호를 만들어 BGMail에서 사용하세요. Basic 요금제는 지원하지 않습니다.",
    ],
    gmx: [
      "브라우저에서 메일을 열고 설정에서 POP3 & IMAP으로 이동하세요.",
      "액세스를 켜고 저장한 뒤 BGMail에서 평소 비밀번호를 사용하세요. mail.com은 Premium 계정만 가능합니다.",
    ],
    zoho: [
      "Zoho Mail에서 설정, 메일 계정을 열고 IMAP 액세스를 켜세요. 무료 요금제의 새 계정에는 이 기능이 없습니다.",
      "평소 비밀번호를 사용하거나, 2단계 인증을 쓴다면 앱 비밀번호를 사용하세요.",
    ],
    yandex: [
      "Yandex Mail에서 설정, 이메일 프로그램을 열고 IMAP과 앱 비밀번호를 허용하세요.",
      "Yandex ID에서 Mail 유형의 앱 비밀번호를 만들어 BGMail에서 사용하세요.",
    ],
    proton: [
      "Proton 유료 요금제에 포함된 Proton Mail Bridge를 설치하고 로그인한 뒤 열어 두세요.",
      "BGMail에서는 Proton 비밀번호가 아니라 Bridge가 보여 주는 비밀번호를 사용하세요.",
    ],
    otherTitle: "회사, 학교 또는 개인 도메인",
    other: [
      "주소와 비밀번호를 입력하세요. BGMail이 서버를 스스로 찾습니다.",
      "찾지 못하면 “Manual settings”를 열고 제공업체가 알려 준 정보를 입력하세요. 보통 수신(IMAP)은 포트 993과 TLS, 발신(SMTP)은 포트 587과 STARTTLS입니다.",
      "Google Workspace: 조직이 허용한다면 imap.gmail.com과 smtp.gmail.com을 앱 비밀번호로 사용하세요. Microsoft 365는 아직 지원하지 않습니다.",
    ],
    troubleTitle: "연결되지 않나요?",
    trouble: [
      "비밀번호 거부: 서비스가 앱 비밀번호나 IMAP 켜기를 요구하는지 확인하세요.",
      "잘 되다가 안 될 때: 기본 비밀번호를 바꾸면 Google과 Apple은 앱 비밀번호를 취소합니다. 새로 만든 뒤 “Settings”, “Accounts”에서 “Update password”를 클릭하세요.",
      "서버에 연결할 수 없음: 인터넷 연결과 수동 설정의 서버 이름 및 포트를 확인하세요.",
    ],
  },
  openSource: {
    title: "오픈 소스",
    body: "BGMail은 모두가 볼 수 있게 만들어집니다. 누구나 GitHub에서 작동 방식을 살펴보고, 문제를 알리고, 새 소식을 확인할 수 있습니다.",
    repository: "GitHub에서 보기",
  },
};
