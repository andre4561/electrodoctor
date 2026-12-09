// SPDX-License-Identifier: AGPL-3.0-or-later
// Списки статей: при locale=en ведём на английский URL (нет файла → soon.en.html).
// Поддерживает href вида ru/<slug>.ru.html и ../<slug>.ru.html (страницы разделов).
(function () {
  function locale() {
    if (window.EDLocale && window.EDLocale.get) return window.EDLocale.get();
    return document.documentElement.getAttribute("data-locale") || "ru";
  }

  function parseRuArticleHref(href) {
    if (!href) return null;
    // ru/slug.ru.html  или  .../ru/slug.ru.html
    var m = href.match(/^(.*\/)?ru\/([^\/]+?)\.ru\.html([?#].*)?$/i);
    if (m) {
      return { kind: "ru-dir", prefix: m[1] || "", stem: decodeURI(m[2]), tail: m[3] || "" };
    }
    // ../slug.ru.html со страницы .../ru/<sec>/
    m = href.match(/^(\.\.\/)([^\/]+?)\.ru\.html([?#].*)?$/i);
    if (m && /\/articles\/[^\/]+\/ru\//i.test(location.pathname)) {
      return { kind: "from-sec", stem: decodeURI(m[2]), tail: m[3] || "" };
    }
    return null;
  }

  function enHref(info) {
    var stem = info.stem;
    var hash = "#stem=" + encodeURIComponent(stem);
    if (info.kind === "from-sec") {
      // .../diagnoses/ru/cardio/ → .../diagnoses/en/slug.en.html
      return "../../en/" + encodeURI(stem) + ".en.html" + hash;
    }
    // prefix may be "" or "/articles/exams/" etc.
    return (info.prefix || "") + "en/" + encodeURI(stem) + ".en.html" + hash;
  }

  function apply() {
    var loc = locale();
    document.querySelectorAll("a[href]").forEach(function (a) {
      var cur = a.getAttribute("href") || "";
      if (!a.getAttribute("data-href-ru")) {
        if (!parseRuArticleHref(cur)) return;
        a.setAttribute("data-href-ru", cur);
      }
      var ru = a.getAttribute("data-href-ru");
      var info = parseRuArticleHref(ru);
      if (!info) return;
      a.setAttribute("href", loc === "en" ? enHref(info) : ru);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else {
    apply();
  }
  window.addEventListener("electrodoctor-locale", apply);
})();
