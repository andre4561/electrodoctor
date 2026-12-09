// SPDX-License-Identifier: AGPL-3.0-or-later
// После H1 статьи — стрелка → в слайдер настроек (диагнозы / осмотр).
(function () {
  function tip(key, fallback) {
    return (window.EDLocale && window.EDLocale.t)
      ? window.EDLocale.t(key, fallback)
      : fallback;
  }

  function inject(href, tipKey, tipFallback) {
    if (!href) return;
    var h1 = document.querySelector(".pv-wrap > h1, .markdown-body > h1");
    if (!h1 || h1.querySelector(".dx-settings-link")) return;
    var a = document.createElement("a");
    a.className = "dx-settings-link";
    a.href = href;
    a.textContent = "→";
    var t = tip(tipKey, tipFallback);
    a.title = t;
    a.setAttribute("aria-label", t);
    h1.appendChild(document.createTextNode("\u00a0"));
    h1.appendChild(a);
  }

  function stemFromHash() {
    var m = location.hash.match(/(?:^|[&#])stem=([^&]*)/i);
    if (!m) return "";
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1] || ""; }
  }

  function fileName() {
    // /articles/diagnoses/ru|en/<file>.html  или exams/ru/…
    var m = location.pathname.match(/\/articles\/(diagnoses|diagnoses-archive|exams)\/(ru|en)\/([^/]+)\.html$/i);
    if (!m) {
      // старый плоский путь (на всякий случай)
      m = location.pathname.match(/\/articles\/(diagnoses|diagnoses-archive|exams)\/([^/]+)\.html$/i);
      if (!m) return null;
      var name0;
      try { name0 = decodeURIComponent(m[2]); } catch (e) { name0 = m[2]; }
      if (!name0 || /^index$/i.test(name0)) return null;
      var kind0 = m[1].toLowerCase();
      if (/^soon(\.en)?$/i.test(name0)) {
        var stem0 = stemFromHash();
        if (!stem0) return null;
        return { kind: kind0 === "diagnoses-archive" ? "diagnoses" : kind0, name: stem0, soon: true };
      }
      name0 = name0.replace(/\.(en|ru)$/i, "");
      if (kind0 === "diagnoses-archive") kind0 = "diagnoses";
      return { kind: kind0, name: name0 };
    }
    var name;
    try { name = decodeURIComponent(m[3]); } catch (e) { name = m[3]; }
    if (!name || /^index$/i.test(name)) return null;
    var kind = m[1].toLowerCase();
    var lang = m[2].toLowerCase();
    if (/^soon(\.en)?$/i.test(name)) {
      var stem = stemFromHash();
      if (!stem) return null;
      if (kind === "diagnoses-archive") kind = "diagnoses";
      return { kind: kind, name: stem, soon: true, lang: lang };
    }
    name = name.replace(/\.(en|ru)$/i, "");
    if (kind === "diagnoses-archive") kind = "diagnoses";
    return { kind: kind, name: name, lang: lang };
  }

  function showSoonStem(stem, kind) {
    if (!stem) return;
    var h1 = document.querySelector(".pv-wrap > h1, .markdown-body > h1");
    if (!h1 || h1.querySelector(".ed-soon-stem")) return;
    var p = document.createElement("p");
    p.className = "ed-soon-stem muted";
    var label = kind === "exams" ? "Exam" : kind === "protocols" ? "Protocol" : "Article";
    if (kind === "diagnoses") label = "Diagnosis";
    p.textContent = label + " id: " + stem;
    h1.insertAdjacentElement("afterend", p);
  }

  var file = fileName();
  if (!file) return;

  if (file.soon) showSoonStem(file.name, file.kind);

  if (file.kind === "exams") {
    var meta = document.querySelector('meta[name="ed-exam"]');
    var examId = meta && (meta.getAttribute("content") || "").trim();
    if (!examId) return;
    inject(
      "/app/#/settings/exam/" + encodeURIComponent(examId),
      "articles.exam_settings",
      "осмотр в настройках"
    );
    return;
  }

  fetch("/data/diagnoses.json")
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      var item = data && data.items && data.items[file.name];
      var secs = item && item.sections;
      var sec = secs && secs[0];
      if (!sec) return;
      inject(
        "/app/#/settings/diagnoses/" + encodeURIComponent(sec) + "/" + encodeURIComponent(file.name),
        "articles.dx_settings",
        "признаки в настройках"
      );
    })
    .catch(function () { /* нет каталога — без стрелки */ });
})();
