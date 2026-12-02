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

  function fileName() {
    var m = location.pathname.match(/\/articles\/(diagnoses|exams)\/([^/]+)\.html$/i);
    if (!m) return null;
    var name;
    try { name = decodeURIComponent(m[2]); } catch (e) { name = m[2]; }
    if (!name || /^index$/i.test(name)) return null;
    return { kind: m[1].toLowerCase(), name: name };
  }

  var file = fileName();
  if (!file) return;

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
