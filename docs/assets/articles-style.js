// SPDX-License-Identifier: AGPL-3.0-or-later
// Совместимость со старыми ссылками: то же, что site-style.js.
(function () {
  var LS = "electrodoctor.articles.css";
  function customCss() {
    try {
      var a = localStorage.getItem(LS);
      if (a != null && a !== "") return a;
    } catch (e) { /* приватный режим */ }
    var b = typeof window.ED_ARTICLES_CSS === "string" ? window.ED_ARTICLES_CSS : "";
    return b ? b : "";
  }
  var css = customCss();
  if (css && css.indexOf(".btn.n-icon") < 0) {
    try { localStorage.removeItem(LS); } catch (e) { /* */ }
    css = "";
  }
  if (!css) return;
  var link = document.getElementById("ed-site-css-link") || document.getElementById("ed-articles-css-link");
  if (link) link.disabled = true;
  var old = document.getElementById("ed-site-css") || document.getElementById("ed-articles-css");
  if (old) old.remove();
  var st = document.createElement("style");
  st.id = "ed-site-css";
  st.textContent = css;
  document.head.appendChild(st);
})();
