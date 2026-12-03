import { isLocale, LOCALE_COOKIE, type Locale, localePath } from "../lib/locales.ts";

const root = document.documentElement;
const pages = new Map<Locale, Promise<Document>>();

/** A language's page, asked for once. */
function load(locale: Locale): Promise<Document> {
  let page = pages.get(locale);
  if (!page) {
    page = fetch(localePath(locale)).then(async (response) => {
      if (!response.ok) throw new Error(`${locale}: ${response.status}`);
      return new DOMParser().parseFromString(await response.text(), "text/html");
    });
    page.catch(() => pages.delete(locale));
    pages.set(locale, page);
  }
  return page;
}

/**
 * Turns `from` into `to` in place: the languages share their markup, so the same
 * elements stay, with their scroll, focus, listeners and loaded pictures.
 */
function morph(from: Element, to: Element) {
  // What the visitor opened in the help stays as it is, and so do the pictures' light or dark.
  const kept = (name: string) =>
    (name === "open" && from instanceof HTMLDetailsElement) ||
    (name === "media" && from instanceof HTMLSourceElement);
  for (const { name } of [...from.attributes]) {
    if (!to.hasAttribute(name) && !kept(name)) from.removeAttribute(name);
  }
  for (const { name, value } of to.attributes) {
    if (kept(name)) continue;
    if (from.getAttribute(name) !== value) from.setAttribute(name, value);
  }

  const olds = [...from.childNodes];
  const news = [...to.childNodes];
  const same =
    olds.length === news.length && olds.every((node, i) => node.nodeName === news[i]?.nodeName);
  if (!same) {
    from.replaceChildren(...news.map((node) => document.importNode(node, true)));
    return;
  }
  olds.forEach((old, i) => {
    const next = news[i];
    if (old instanceof Element && next) morph(old, next as Element);
    else if (next && old.nodeValue !== next.nodeValue) old.nodeValue = next.nodeValue;
  });
}

/** Shows the page in another language, at the same address and scroll. */
async function show(locale: Locale): Promise<void> {
  const page = await load(locale);
  root.lang = page.documentElement.lang;
  root.dir = page.documentElement.dir;
  root.dataset.locale = locale;
  document.title = page.title;
  const description = 'meta[name="description"]';
  const text = page.querySelector(description)?.getAttribute("content");
  if (text) document.querySelector(description)?.setAttribute("content", text);
  for (const part of ["body > .skip-link", "body > header", "body > main", "body > footer"]) {
    const [from, to] = [document.querySelector(part), page.querySelector(part)];
    if (from && to) morph(from, to);
  }
}

/** The browser keeps it; the cookie is how the server sends the next visit in this language. */
function save(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem(LOCALE_COOKIE, locale);
  } catch {
    // Storage is off: the cookie is enough.
  }
}

function saved(): string {
  try {
    return localStorage.getItem(LOCALE_COOKIE) ?? "";
  } catch {
    return "";
  }
}

/** `onChange` runs after each change, when the page is as it was built. */
export function enableLanguages(menu: HTMLDetailsElement, onChange: () => void) {
  let wanted = root.dataset.locale;
  const change = async (locale: Locale) => {
    wanted = locale;
    save(locale);
    menu.open = false;
    try {
      await load(locale);
    } catch {
      // Offline: the choice is saved, and the next visit comes in it.
      return;
    }
    if (wanted !== locale) return;
    await show(locale);
    onChange();
  };

  // Before the choice, so that it's immediate.
  const prepare = () => {
    for (const { dataset } of menu.querySelectorAll<HTMLElement>("[data-set-locale]")) {
      if (isLocale(dataset.setLocale ?? "")) load(dataset.setLocale as Locale).catch(() => {});
    }
  };
  for (const event of ["pointerenter", "focusin", "toggle"]) {
    menu.addEventListener(event, prepare, { once: true });
  }

  menu.addEventListener("click", ({ target }) => {
    const locale = (target as Element).closest<HTMLElement>("[data-set-locale]")?.dataset.setLocale ?? "";
    if (!isLocale(locale)) return;
    void change(locale);
    menu.querySelector("summary")?.focus({ preventScroll: true });
  });
  document.addEventListener("click", ({ target }) => {
    if (!menu.contains(target as Node)) menu.open = false;
  });
  menu.addEventListener("keydown", ({ key }) => {
    if (key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary")?.focus();
  });

  // The cookie was lost (browsers drop it sooner): the saved choice brings it back.
  const choice = saved();
  if (isLocale(choice) && choice !== root.dataset.locale) void change(choice);
}
