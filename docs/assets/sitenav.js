// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — шапка на страницах статей, как на главной и в кабинете:
// домик · Клиенты · Настройки · Инфо · ? · язык · тема.
// Подписи — EDLocale.t("nav.*") / data-i18n. Стили — в assets/articles.css.
// Подключение: <script src="…/assets/sitenav.js" defer></script>
(function () {
  if (document.getElementById("ed-sitenav")) return;
  var me = document.currentScript || document.querySelector('script[src*="assets/sitenav.js"]');
  var base = me ? me.src.replace(/assets\/sitenav\.js.*$/, "") : "/";
  var path = (location.pathname || "").replace(/\\/g, "/");

  function on(href) {
    if (href.indexOf("help") >= 0) return /\/help(\.(ru|en))?\.html\/?$/i.test(path);
    if (href.indexOf("articles") >= 0) return path.indexOf("/articles") >= 0;
    if (href.indexOf("clients") >= 0) return path.indexOf("/app") >= 0 && location.hash.indexOf("clients") >= 0;
    if (href.indexOf("settings") >= 0) return path.indexOf("/app") >= 0 && location.hash.indexOf("settings") >= 0;
    var rest = path.replace(base.replace(/\/$/, ""), "").replace(/^\/+/, "");
    return !rest || rest === "index.html";
  }

  function tr(key, fallback) {
    return window.EDLocale ? window.EDLocale.t(key, fallback) : fallback;
  }

  function helpHref() {
    var file = window.EDLocale && window.EDLocale.helpFile ? window.EDLocale.helpFile() : "help.ru.html";
    return base + file;
  }

  var HOME_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>';
  var USERS_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
  var BOOK_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
  var SLIDERS_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></svg>';

  function link(href, key, fallback, attrs, html) {
    var active = on(href);
    var label = html || tr(key, fallback);
    // у иконки без data-i18n — иначе refreshI18n затрёт SVG текстом
    return '<a class="n-btn' + (active ? " on" : "") + (html ? " n-icon" : "") + '" href="' + href + '"' +
      (html ? "" : ' data-i18n="' + key + '"') +
      (attrs || "") +
      (active ? ' aria-current="page"' : "") + ">" + label + "</a>";
  }

  function build() {
    var bar = document.createElement("header");
    bar.id = "ed-sitenav";
    var localeBtn = window.EDLocale ? window.EDLocale.buttonHtml("n-btn locale-toggle") :
      '<button type="button" class="n-btn locale-toggle" data-locale-toggle title="English" aria-label="English">EN</button>';
    var themeBtn = window.EDTheme ? window.EDTheme.buttonHtml("n-btn theme-toggle") :
      '<button type="button" class="n-btn theme-toggle" data-theme-toggle title="Тема" aria-label="Тема">◐</button>';
    var homeAria = tr("nav.home_aria", "Главная");
    var clientsAria = tr("nav.clients", "Клиенты");
    var settingsAria = tr("nav.settings", "Настройки");
    var infoAria = tr("nav.info", "Инфо");
    var helpAria = tr("nav.help_aria", "Помощь");
    var links =
      link(base, "nav.home", "Главная", ' title="' + homeAria + '" aria-label="' + homeAria + '"', HOME_ICON) +
      link(base + "app/#/clients", "nav.clients", "Клиенты", ' title="' + clientsAria + '" aria-label="' + clientsAria + '"', USERS_ICON) +
      link(base + "app/#/settings", "nav.settings", "Настройки", ' title="' + settingsAria + '" aria-label="' + settingsAria + '"', SLIDERS_ICON) +
      link(base + "articles/", "nav.info", "Инфо", ' title="' + infoAria + '" aria-label="' + infoAria + '"', BOOK_ICON) +
      link(helpHref(), "nav.help", "?", ' data-help-link="' + base + '" title="' + helpAria + '" aria-label="' + helpAria + '"') +
      localeBtn +
      themeBtn;
    bar.innerHTML = '<div class="n-in"><a class="n-brand" href="' + base + '" data-i18n="nav.brand">' + tr("nav.brand", "Электродоктор") +
      '</a><nav data-i18n-aria="nav.sections" aria-label="' + tr("nav.sections", "Разделы сайта") + '">' + links + "</nav></div>";
    document.body.insertBefore(bar, document.body.firstChild);

    if (window.EDTheme) {
      bar.classList.toggle("dark", window.EDTheme.get() === "dark");
      window.EDTheme.refreshButtons();
    } else {
      var bg = getComputedStyle(document.body).backgroundColor.match(/\d+/g);
      if (bg && bg.length >= 3 && (+bg[0] * 0.299 + +bg[1] * 0.587 + +bg[2] * 0.114) < 110) bar.classList.add("dark");
    }
    if (window.EDLocale) window.EDLocale.refreshButtons();

    var first = document.querySelector(".markdown-body > h1:first-child, .pv-top");
    if (first && (first.classList.contains("pv-top") || (first.children.length === 1 && first.firstElementChild && first.firstElementChild.tagName === "A" && !first.textContent.trim().match(/\s/)))) first.style.display = "none";
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
