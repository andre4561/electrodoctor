// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — единая шапка на всех страницах:
// домик · Клиенты · Настройки · Инфо · ? · язык · тема.
// Подписи — EDLocale.t("nav.*") / data-i18n. Стили — assets/sitenav.css.
// Подключение: <link rel="stylesheet" href="…/assets/sitenav.css">
//              <script src="…/assets/sitenav.js" defer></script>
(function () {
  if (document.getElementById("ed-sitenav")) return;
  var me = document.currentScript || document.querySelector('script[src*="assets/sitenav.js"]');
  var base = me ? me.src.replace(/assets\/sitenav\.js.*$/, "") : "/";

  function pathNow() {
    return (location.pathname || "").replace(/\\/g, "/");
  }

  function tr(key, fallback) {
    return window.EDLocale ? window.EDLocale.t(key, fallback) : fallback;
  }

  function helpHref() {
    var file = window.EDLocale && window.EDLocale.helpFile ? window.EDLocale.helpFile() : "help.ru.html";
    return base + file;
  }

  function isActive(kind) {
    var path = pathNow();
    var hash = location.hash || "";
    if (kind === "help") return /\/help(\.(ru|en))?\.html\/?$/i.test(path);
    if (kind === "info") return path.indexOf("/articles") >= 0;
    if (kind === "clients") {
      return path.indexOf("/app") >= 0 &&
        (/#\/clients\b/.test(hash) || /#\/client\//.test(hash) || hash === "" || hash === "#");
    }
    if (kind === "settings") return path.indexOf("/app") >= 0 && /#\/settings\b/.test(hash);
    if (kind === "home") {
      var rest = path.replace(base.replace(/\/$/, ""), "").replace(/^\/+/, "");
      return !rest || rest === "index.html";
    }
    return false;
  }

  var HOME_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>';
  var USERS_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
  var BOOK_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
  var SLIDERS_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></svg>';

  function link(kind, href, aria, html) {
    var active = isActive(kind);
    return '<a class="n-btn n-icon' + (active ? " on" : "") + '" data-nav="' + kind + '" href="' + href + '"' +
      ' title="' + aria + '" aria-label="' + aria + '"' +
      (active ? ' aria-current="page"' : "") + ">" + html + "</a>";
  }

  function refresh() {
    var bar = document.getElementById("ed-sitenav");
    if (!bar) return;
    bar.querySelectorAll("a[data-nav]").forEach(function (a) {
      var kind = a.getAttribute("data-nav");
      var active = isActive(kind);
      a.classList.toggle("on", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
      if (kind === "help") a.setAttribute("href", helpHref());
      var ariaKey = kind === "home" ? "nav.home_aria"
        : kind === "clients" ? "nav.clients"
        : kind === "settings" ? "nav.settings"
        : kind === "info" ? "nav.info"
        : "nav.help_aria";
      var fb = kind === "home" ? "Главная"
        : kind === "clients" ? "Клиенты"
        : kind === "settings" ? "Настройки"
        : kind === "info" ? "Инфо"
        : "Помощь";
      var aria = tr(ariaKey, fb);
      a.title = aria;
      a.setAttribute("aria-label", aria);
    });
    var brand = bar.querySelector(".n-brand");
    if (brand) brand.textContent = tr("nav.brand", "Электродоктор Генетер");
    var nav = bar.querySelector("nav");
    if (nav) nav.setAttribute("aria-label", tr("nav.sections", "Разделы сайта"));
    var saved = bar.querySelector("#nav-saved");
    if (saved && !saved.classList.contains("ok") && !saved.classList.contains("bad")) {
      var tip = tr("nav.saved_aria", "Сохранение");
      saved.title = tip;
      saved.setAttribute("aria-label", tip);
    }
    if (window.EDTheme) {
      bar.classList.toggle("dark", window.EDTheme.get() === "dark");
      window.EDTheme.refreshButtons();
    }
    if (window.EDLocale) window.EDLocale.refreshButtons();
  }

  function build() {
    var bar = document.createElement("header");
    bar.id = "ed-sitenav";
    var localeBtn = window.EDLocale ? window.EDLocale.buttonHtml("n-btn locale-toggle") :
      '<button type="button" class="n-btn locale-toggle" data-locale-toggle title="English" aria-label="English">EN</button>';
    var themeBtn = window.EDTheme ? window.EDTheme.buttonHtml("n-btn theme-toggle") :
      '<button type="button" class="n-btn theme-toggle" data-theme-toggle title="Тема" aria-label="Тема">◐</button>';
    var savedAria = tr("nav.saved_aria", "Сохранение");
    var links =
      link("home", base, tr("nav.home_aria", "Главная"), HOME_ICON) +
      link("clients", base + "app/#/clients", tr("nav.clients", "Клиенты"), USERS_ICON) +
      link("settings", base + "app/#/settings", tr("nav.settings", "Настройки"), SLIDERS_ICON) +
      link("info", base + "articles/", tr("nav.info", "Инфо"), BOOK_ICON) +
      link("help", helpHref(), tr("nav.help_aria", "Помощь"), "?") +
      '<span class="nav-saved" id="nav-saved" title="' + savedAria + '" aria-label="' + savedAria + '" hidden></span>' +
      localeBtn +
      themeBtn;
    bar.innerHTML = '<div class="n-in"><a class="n-brand" href="' + base + '" data-i18n="nav.brand">' + tr("nav.brand", "Электродоктор Генетер") +
      '</a><nav data-i18n-aria="nav.sections" aria-label="' + tr("nav.sections", "Разделы сайта") + '">' + links + "</nav></div>";
    document.body.insertBefore(bar, document.body.firstChild);

    if (window.EDTheme) {
      bar.classList.toggle("dark", window.EDTheme.get() === "dark");
      window.EDTheme.refreshButtons();
    } else {
      var bg = getComputedStyle(document.body).backgroundColor.match(/\d+/g);
      if (bg && bg.length >= 3 && (+bg[0] * 0.299 + +bg[1] * 0.587 + +bg[2] * 0.114) < 110) bar.classList.add("dark");
    }
    if (window.EDLocale) {
      window.EDLocale.refreshButtons();
      if (window.EDLocale.refreshI18n) window.EDLocale.refreshI18n();
    }

    var first = document.querySelector(".markdown-body > h1:first-child, .pv-top");
    if (first && (first.classList.contains("pv-top") || (first.children.length === 1 && first.firstElementChild && first.firstElementChild.tagName === "A" && !first.textContent.trim().match(/\s/)))) first.style.display = "none";
  }

  window.EDSiteNav = { refresh: refresh };

  window.addEventListener("hashchange", refresh);
  window.addEventListener("electrodoctor-locale", refresh);

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);
})();
