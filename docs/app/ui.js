// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — общие элементы интерфейса кабинета.
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/** Блокировка прокрутки фона под всплывающим окном без дёрганья вправо (компенсация полосы). */
export function lockScroll() {
    const w = window.innerWidth - document.documentElement.clientWidth;
    if (w > 0)
        document.documentElement.style.setProperty("--cv-sbw", w + "px");
    document.body.classList.add("cv-lock");
}
export function unlockScroll() {
    document.body.classList.remove("cv-lock");
    document.documentElement.style.removeProperty("--cv-sbw");
}
/** Лёгкий Markdown → HTML для оверлея описания признака осмотра. */
export function lightMdHtml(text) {
    const escT = (s) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const lines = text.replace(/\r\n/g, "\n").trim().split("\n");
    const out = [];
    let para = [];
    const flush = () => {
        if (!para.length)
            return;
        const raw = para.join(" ").trim();
        para = [];
        if (!raw)
            return;
        const withBold = escT(raw).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
        out.push(`<p>${withBold}</p>`);
    };
    for (const line of lines) {
        const h = line.match(/^##\s+(.+)$/);
        if (h) {
            flush();
            out.push(`<h3 class="exam-desc-h">${escT(h[1].trim())}</h3>`);
            continue;
        }
        if (!line.trim()) {
            flush();
            continue;
        }
        para.push(line.trim());
    }
    flush();
    return out.join("") || `<p class="muted">${escT(text)}</p>`;
}
const ICON_COPY = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16V4a2 2 0 0 1 2-2h10"/></svg>`;
async function copyText(text) {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    }
    catch { /* fallback */ }
    try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
    }
    catch {
        return false;
    }
}
/** Просмотр текста (описание признака осмотра) во всплывающем окне. */
export function openInfoDialog(title, bodyText, opts) {
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    // Заголовок уже в шапке диалога — убрать ведущий ## из фрагмента статьи.
    const bodyForView = bodyText.replace(/^\s*##\s+[^\n]+\n+/, "");
    const copyPlain = (title + "\n\n" + bodyForView).trim();
    const art = opts?.articleHref
        ? `<p class="exam-desc-more"><a href="${esc(opts.articleHref)}" target="_blank" rel="noopener">${esc(opts.articleLabel || "Вся статья")}</a></p>`
        : "";
    ov.innerHTML = `<div class="cv-dialog exam-desc-dlg" role="dialog" aria-modal="true" aria-labelledby="exam-sign-desc-title">
    <div class="cv-head">
      <div class="exam-desc-title-row">
        <b id="exam-sign-desc-title">${esc(title)}</b>
        <button type="button" class="dx-card-copy" data-copy title="Скопировать" aria-label="Скопировать">${ICON_COPY}</button>
      </div>
      <button type="button" class="btn cv-x" data-close aria-label="закрыть">✕</button>
    </div>
    <div class="exam-desc-view">${lightMdHtml(bodyForView)}</div>
    ${art}
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    const close = () => {
        document.removeEventListener("keydown", onKey);
        ov.remove();
        unlockScroll();
    };
    const onKey = (e) => { if (e.key === "Escape")
        close(); };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => { if (e.target === ov)
        close(); });
    ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
    const copyBtn = ov.querySelector("[data-copy]");
    copyBtn?.addEventListener("click", async () => {
        const ok = await copyText(copyPlain);
        if (!copyBtn)
            return;
        copyBtn.classList.toggle("on", ok);
        copyBtn.title = ok ? "Скопировано" : "Не удалось скопировать";
        copyBtn.setAttribute("aria-label", copyBtn.title);
        if (ok)
            setTimeout(() => {
                copyBtn.classList.remove("on");
                copyBtn.title = "Скопировать";
                copyBtn.setAttribute("aria-label", "Скопировать");
            }, 1500);
    });
    copyBtn?.focus();
}
/** Клик по подписи признака с data-exam-sign-desc → оверлей с resolvedDesc. */
export function bindExamSignDescClicks(scope, getDesc) {
    scope.addEventListener("click", ev => {
        const btn = ev.target.closest("[data-exam-sign-desc]");
        if (!btn || !scope.contains(btn))
            return;
        ev.preventDefault();
        ev.stopPropagation();
        const examId = btn.dataset.examId || "";
        const lineId = btn.dataset.examSignDesc || "";
        if (!examId || !lineId)
            return;
        const pack = getDesc(examId, lineId);
        if (!pack || !pack.body.trim())
            return;
        openInfoDialog(pack.title, pack.body, { articleHref: pack.articleHref, articleLabel: "Вся статья осмотра" });
    });
}
// Раскрывающийся блок.
// Пример: fold("store", "Где хранятся данные", "в этом браузере", "<p>…</p>")
//   title  — текст на широкой кнопке; status — короткое состояние рядом (HTML, уже экранированный);
//   body   — содержимое (HTML); opts.open — раскрыть принудительно; opts.warn — выделить состояние красным.
// Открыт блок или свёрнут — запоминается в этом браузере отдельно для каждого id.
const FOLD_KEY = "electrodoctor.fold.";
/** Открыт ли fold с этим id (null — человек ещё не трогал). */
export function foldOpen(id) {
    try {
        const v = localStorage.getItem(FOLD_KEY + id);
        return v === null ? null : v === "1";
    }
    catch (e) {
        return null;
    }
}
export function fold(id, title, status, body, opts = {}) {
    const open = opts.open || (foldOpen(id) ?? false);
    // forced: раскрыт программой, а не человеком — такое состояние не запоминаем
    const forced = opts.open && !foldOpen(id) ? ` data-forced="1"` : "";
    const trail = opts.trail ? `<span class="fold-trail">${opts.trail}</span>` : "";
    return `<details class="fold${opts.warn ? " warn" : ""}" data-fold="${esc(id)}"${open ? " open" : ""}${forced}>
    <summary><span class="fold-title">${esc(title)}</span>${status ? `<span class="fold-status">${status}</span>` : ""}${trail}<span class="fold-chev" aria-hidden="true"></span></summary>
    <div class="fold-body">${body}</div>
  </details>`;
}
document.addEventListener("toggle", ev => {
    const d = ev.target;
    if (!(d instanceof HTMLDetailsElement) || !d.dataset.fold)
        return;
    if (d.dataset.forced) {
        delete d.dataset.forced;
        return;
    } // это первое событие при показе блока
    try {
        localStorage.setItem(FOLD_KEY + d.dataset.fold, d.open ? "1" : "0");
    }
    catch (e) { /* не страшно */ }
}, true);
