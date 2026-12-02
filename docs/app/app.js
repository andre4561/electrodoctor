// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — кабинет: вход, список клиентов, анкета по этапам.
// Данные хранятся в localStorage этого браузера и, если выбрана папка, ещё и в ней
// (см. folder.ts); есть выгрузка в CSV, Markdown и JSON.
import { STEPS } from "./fields.js";
import * as FS from "./folder.js";
import { fold, lockScroll, unlockScroll } from "./ui.js";
import * as Files from "./files.js";
import * as AI from "./aiimport.js";
import * as AIStudy from "./aistudy.js";
import * as Settings from "./settings.js";
import * as Call from "./aicall.js";
import * as Norms from "./norms.js";
import * as Curve from "./curve.js";
import * as Dx from "./diagnoses.js";
import * as Sg from "./signs.js";
import * as Labs from "./labs.js";
import * as LabPick from "./labpick.js";
import * as ExamPick from "./exampick.js";
import * as Exams from "./exams.js";
import { secOfLab } from "./setlabs.js";
import * as Cmp from "./complaints.js";
import * as Talk from "./talk.js";
import * as I18n from "./i18n.js";
import { articleUrl } from "./articles.js";
const KEY = "electrodoctor.clients.v1";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const view = $("#view");
// ---------- хранилище в браузере ----------
let storageOk = true;
let memory = { version: 1, clients: {} };
function loadAll() {
    try {
        const raw = localStorage.getItem(KEY);
        const data = raw ? JSON.parse(raw) : null;
        return data && data.clients ? data : { version: 1, clients: {} };
    }
    catch (e) {
        storageOk = false;
        return memory;
    }
}
function saveAll(data) {
    memory = data;
    try {
        localStorage.setItem(KEY, JSON.stringify(data));
        storageOk = true;
    }
    catch (e) {
        storageOk = false;
    }
}
const getClient = (id) => loadAll().clients[id] || null;
function putClient(c) {
    const data = loadAll();
    c.updatedAt = new Date().toISOString();
    data.clients[c.id] = c;
    saveAll(data);
    return toFolder(c);
}
function deleteClient(id) {
    const data = loadAll();
    const c = data.clients[id];
    delete data.clients[id];
    saveAll(data);
    if (c)
        queue = queue.then(() => FS.removeClient(c)).catch(folderError);
    Files.removeAll(id).catch(e => console.error(e));
}
const newId = () => "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
// ---------- папка на компьютере ----------
let queue = Promise.resolve(); // записи в папку идут по очереди
let folderErr = "";
function folderError(e) { folderErr = (e instanceof Error && e.message) || String(e); console.error(e); }
function toFolder(c) {
    if (!FS.ready())
        return Promise.resolve(null);
    const job = queue.then(async () => {
        const files = { "анкета.md": toMarkdown(c), "данные.csv": toCSV(c) };
        const had = c.folder;
        const folder = await FS.writeClient(c, files);
        folderErr = "";
        if (folder && folder !== had) { // запоминаем подпапку, не трогая дату изменения
            const data = loadAll();
            if (data.clients[c.id]) {
                data.clients[c.id].folder = folder;
                saveAll(data);
            }
        }
        return folder;
    });
    queue = job.catch(folderError);
    return job.catch(e => { folderError(e); return null; });
}
// Сверка браузера и папки: берём более свежую версию каждого клиента.
async function syncFolder() {
    if (!FS.ready())
        return 0;
    const data = loadAll();
    let changed = 0;
    for (const c of await FS.readAll()) {
        const mine = data.clients[c.id];
        if (!mine || (c.updatedAt || "") > (mine.updatedAt || "")) {
            data.clients[c.id] = c;
            changed++;
        }
        else if (!mine.folder)
            mine.folder = c.folder;
    }
    saveAll(data);
    for (const c of Object.values(data.clients))
        await toFolder(c);
    return changed;
}
// ---------- поля ----------
const fieldsOf = (step) => step.sections.flatMap(s => step.id === "params" && s.title === "Осмотр" ? [] : s.fields);
const isFilled = (f, v) => f && f.type === "files" ? Array.isArray(v) && v.length > 0
    : f && f.type === "table"
        ? Array.isArray(v) && v.some(r => Object.values(r).some(x => String(x).trim() !== ""))
        : v !== undefined && v !== null && String(v).trim() !== "";
const counts = (f) => !f.computed && !f.hidden && f.type !== "aiimport"; // участвует в «заполнено N из M»
function progress(c, step) {
    // Анализы: только уже появившиеся показатели (не весь пустой бланк)
    if (step.id === "labs") {
        const fs = labFieldsOf(c).filter(f => f.type !== "files" && f.type !== "aiimport");
        const filled = fs.filter(f => isFilled(f, c.values[f.code])).length;
        return { filled, total: fs.length };
    }
    if (step.id === "studies") {
        const n = (c.studies || []).filter(s => (s.title || s.text || "").trim()).length;
        return { filled: n, total: n };
    }
    const fs = fieldsOf(step).filter(counts);
    const filled = fs.filter(f => isFilled(f, c.values[f.code])).length;
    return { filled, total: fs.length };
}
function compute(c) {
    const h = Number(c.values.HEIGHT), w = Number(c.values.WEIGHT);
    if (h > 0 && w > 0)
        c.values.BMI = Math.round(w / ((h / 100) ** 2) * 10) / 10;
    else
        delete c.values.BMI;
}
const displayName = (c) => String(c.values.NAME || "").trim() || I18n.t("client.no_name", "Без имени");
const fmtDate = (iso) => iso ? new Date(iso).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
// ---------- маршруты ----------
const drafts = {};
const stepTitle = (s) => I18n.t("step." + s.id, s.title);
const stepName = (i) => {
    const raw = STEPS[i].title;
    if (/^\d+$/.test(raw))
        return I18n.t("step.numbered", "Этап {n}", { n: raw });
    return stepTitle(STEPS[i]);
};
const SEC_SLUG = {
    "Клиент": "client", "Жалобы": "complaints", "Заметки": "notes",
    "Тело": "body", "Жизненные показатели": "vitals", "Осмотр": "exam", "Генетика": "genetics",
    "Самочувствие": "feeling", "Беседа": "talk", "Загрузить анализы через ИИ": "ai",
};
function secTitle(step, sec) {
    const slug = sec.id || SEC_SLUG[sec.title] || sec.title;
    return I18n.t("sec." + step.id + "." + slug, sec.title);
}
function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!parts.length || parts[0] === "clients")
        return renderClients();
    if (parts[0] === "settings") {
        renderNav();
        Settings.render(view, parts[1] || "providers", STEPS.map(s => ({ id: s.id, title: stepTitle(s) })));
        return;
    }
    if (parts[0] === "client" && parts[1] === "new") {
        const c = { id: newId(), createdAt: new Date().toISOString(), values: {} };
        drafts[c.id] = c;
        location.replace("#/client/" + c.id + "/" + STEPS[0].id);
        return;
    }
    if (parts[0] === "client" && parts[1])
        return renderClient(parts[1], parts[2] || STEPS[0].id);
    location.hash = "#/clients";
}
const ICON_HOME = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>`;
const ICON_USERS = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
const ICON_BOOK = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
const ICON_SLIDERS = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></svg>`;
const ICON_UP = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/><path d="M5 19h14"/></svg>`;
const ICON_DOWN = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/><path d="M5 5h14"/></svg>`;
const ICON_TRASH = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`;
const ICON_PLUS = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`;
function renderNav() {
    const h = location.hash || "";
    const n = (href, label, on, opts) => {
        const title = opts?.title || label;
        return `<a class="btn${on ? " on" : ""}${opts?.icon ? " n-icon" : ""}" href="${href}"${on ? ' aria-current="page"' : ""} title="${esc(title)}" aria-label="${esc(title)}">${label}</a>`;
    };
    const w = window;
    const brand = document.querySelector(".brand[data-i18n], a.brand");
    if (brand)
        brand.textContent = I18n.t("nav.brand", "Электродоктор");
    const homeAria = I18n.t("nav.home_aria", "Главная");
    const clientsAria = I18n.t("nav.clients", "Клиенты");
    const settingsAria = I18n.t("nav.settings", "Настройки");
    const infoAria = I18n.t("nav.info", "Инфо");
    const helpAria = I18n.t("nav.help_aria", "Помощь");
    const savedAria = I18n.t("nav.saved_aria", "Сохранение");
    $("#nav").innerHTML =
        n("../", ICON_HOME, false, { icon: true, title: homeAria }) +
            n("#/clients", ICON_USERS, h.startsWith("#/clients") || h.startsWith("#/client/"), { icon: true, title: clientsAria }) +
            n("#/settings", ICON_SLIDERS, h.startsWith("#/settings"), { icon: true, title: settingsAria }) +
            n("../articles/", ICON_BOOK, false, { icon: true, title: infoAria }) +
            n("../" + (I18n.getLocale() === "en" ? "help.en.html" : "help.ru.html"), I18n.t("nav.help", "?"), false, { title: helpAria }) +
            `<span class="nav-saved" id="nav-saved" title="${esc(savedAria)}" aria-label="${esc(savedAria)}" hidden></span>` +
            (w.EDLocale ? w.EDLocale.buttonHtml("btn locale-toggle") : `<button type="button" class="btn locale-toggle" data-locale-toggle title="English" aria-label="English">EN</button>`) +
            (w.EDTheme ? w.EDTheme.buttonHtml("btn theme-toggle") : `<button type="button" class="btn theme-toggle" data-theme-toggle title="Тема" aria-label="Тема">◐</button>`);
}
/** Мигающий значок автосохранения в закреплённой шапке. */
function flashSaved(ok, tip) {
    const el = document.getElementById("nav-saved");
    if (!el)
        return;
    el.hidden = false;
    el.className = "nav-saved" + (ok ? " ok flash" : " bad");
    el.title = tip || (ok ? I18n.t("nav.saved_ok", "Сохранено") : I18n.t("nav.saved_fail", "Не сохраняется в браузере"));
    el.setAttribute("aria-label", el.title);
    window.setTimeout(() => { el.classList.remove("flash"); }, 700);
}
const STORE_CHOSEN_KEY = "electrodoctor.store.chosen";
function storeChosen() {
    try {
        return localStorage.getItem(STORE_CHOSEN_KEY) === "1";
    }
    catch {
        return false;
    }
}
function markStoreChosen() {
    try {
        localStorage.setItem(STORE_CHOSEN_KEY, "1");
    }
    catch { /* */ }
}
// ---------- клиенты ----------
function clientsWord(n) {
    const abs = Math.abs(n) % 100;
    const d = abs % 10;
    if (abs > 10 && abs < 20)
        return I18n.t("clients.word.many", "клиентов");
    if (d === 1)
        return I18n.t("clients.word.one", "клиент");
    if (d >= 2 && d <= 4)
        return I18n.t("clients.word.few", "клиента");
    return I18n.t("clients.word.many", "клиентов");
}
function renderClients() {
    renderNav();
    const all = Object.values(loadAll().clients).sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
    const store = Settings.clientFolderStatus();
    const expTip = I18n.t("clients.export", "Выгрузить всех");
    const impTip = I18n.t("clients.import", "Загрузить из файла");
    view.innerHTML = `
    <div class="clients-head">
      <h1 class="clients-title">${esc(I18n.t("clients.title", "Клиенты"))}</h1>
      <a class="clients-store-link${store.needAttention ? " err" : ""}" href="#/settings/misc">${esc(I18n.t("clients.store.summary", "Хранение данных"))}</a>
    </div>
    ${storageOk ? "" : `<div class="note">${esc(I18n.t("clients.private"))}</div>`}
    <div class="bar clients-bar">
      <input class="search" id="q" type="search" placeholder="${esc(I18n.t("clients.search", "Поиск по имени"))}" aria-label="${esc(I18n.t("clients.search_aria", "Поиск"))}">
      <div class="grp">
        <button class="btn n-icon" id="exp" ${all.length ? "" : "disabled"} title="${esc(expTip)}" aria-label="${esc(expTip)}">${ICON_UP}</button>
        <button class="btn n-icon" id="imp" title="${esc(impTip)}" aria-label="${esc(impTip)}">${ICON_DOWN}</button>
        <input type="file" id="impfile" accept=".json,application/json" hidden>
        <a class="btn primary" href="#/client/new">${esc(I18n.t("clients.add", "Добавить клиента"))}</a>
      </div>
    </div>
    <div class="card tblwrap" id="list"></div>`;
    if (!storeChosen())
        maybeFirstStoreDialog();
    const draw = () => {
        const q = $("#q").value.trim().toLowerCase();
        const rows = all.filter(c => !q || displayName(c).toLowerCase().includes(q));
        if (!all.length) {
            $("#list").innerHTML = `<div class="empty">${esc(I18n.t("clients.empty", "Клиентов пока нет."))}<br><br><a class="btn primary" href="#/client/new">${esc(I18n.t("clients.add", "Добавить клиента"))}</a></div>`;
            return;
        }
        if (!rows.length) {
            $("#list").innerHTML = `<div class="empty">${esc(I18n.t("clients.none", "Никого не нашлось."))}</div>`;
            return;
        }
        $("#list").innerHTML = `<table><thead><tr><th>${esc(I18n.t("clients.col.name", "Имя"))}</th><th class="hide-sm">${esc(I18n.t("clients.col.updated", "Изменён"))}</th></tr></thead><tbody>${rows.map(c => `<tr class="click" data-id="${esc(c.id)}"><td><a href="#/client/${esc(c.id)}/${STEPS[0].id}">${esc(displayName(c))}</a></td><td class="hide-sm muted">${fmtDate(c.updatedAt)}</td></tr>`).join("")}</tbody></table>`;
        document.querySelectorAll("tr.click").forEach(tr => tr.onclick = ev => {
            if (!ev.target.closest("a"))
                location.hash = "#/client/" + tr.dataset.id + "/" + STEPS[0].id;
        });
    };
    $("#q").oninput = draw;
    draw();
    if (FS.ready())
        syncFolder()
            .then(n => { if (n && location.hash === "#/clients")
            renderClients(); })
            .catch(e => { folderError(e); if (location.hash === "#/clients")
            renderClients(); });
    $("#exp").onclick = () => download("electrodoctor-clients.json", JSON.stringify(loadAll(), null, 2), "application/json");
    $("#imp").onclick = () => $("#impfile").click();
    $("#impfile").onchange = async (ev) => {
        const f = ev.target.files?.[0];
        if (!f)
            return;
        try {
            const inc = JSON.parse(await f.text());
            if (!inc || !inc.clients)
                throw new Error();
            const data = loadAll();
            let n = 0;
            for (const c of Object.values(inc.clients))
                if (c && c.id && c.values) {
                    data.clients[c.id] = c;
                    n++;
                }
            saveAll(data);
            alert(I18n.t("clients.import_ok", "Загружено клиентов: {n}", { n }));
            renderClients();
        }
        catch (e) {
            alert(I18n.t("clients.import_err"));
        }
    };
}
/** Первый вход: спросить, где хранить клиентов; потом только ссылка в настройках. */
function maybeFirstStoreDialog() {
    if (storeChosen() || document.querySelector("[data-first-store]"))
        return;
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    ov.setAttribute("data-first-store", "1");
    ov.innerHTML = `<div class="cv-dialog" role="dialog" aria-modal="true" aria-labelledby="first-store-title">
    <div class="cv-head"><b id="first-store-title">${esc(I18n.t("clients.store.first_title", "Где хранить данные клиентов?"))}</b></div>
    <p class="muted">${esc(I18n.t("clients.store.first_lead", "Можно держать анкеты только в браузере или ещё копировать в папку на компьютере. Позже это можно изменить в Настройки → Прочее."))}</p>
    <div class="grp first-store-actions">
      <button type="button" class="btn primary" data-fs="browser">${esc(I18n.t("clients.store.first_browser", "Только в браузере"))}</button>
      ${FS.supported ? `<button type="button" class="btn" data-fs="folder">${esc(I18n.t("clients.store.first_folder", "Выбрать папку на компьютере"))}</button>` : ""}
      <button type="button" class="btn" data-fs="skip">${esc(I18n.t("clients.store.first_skip", "Решу позже"))}</button>
    </div>
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    const close = () => { ov.remove(); unlockScroll(); };
    const done = () => { markStoreChosen(); close(); if (location.hash === "#/clients" || !location.hash)
        renderClients(); };
    ov.querySelector('[data-fs="browser"]').onclick = () => done();
    ov.querySelector('[data-fs="skip"]').onclick = () => done();
    const folderBtn = ov.querySelector('[data-fs="folder"]');
    if (folderBtn)
        folderBtn.onclick = async () => {
            markStoreChosen();
            close();
            location.hash = "#/settings/misc";
        };
}
// ---------- анкета ----------
// ---------- вкладка «Диагнозы»: вероятные диагнозы по анализам ----------
// Считается по открытому бланку вкладки «Анализы» и признакам из Настройки → Диагнозы.
const DX_SHOW_MIN = 5; // показываем диагнозы с вероятностью от 5%,
const DX_LIFT_MIN = 10; // выросшей по анализам хотя бы на 10 пунктов от распространённости, и с признаком «за»
const DX_PAGE = 25;
const pct = (p) => p >= 99.5 ? ">99" : p >= 10 ? String(Math.round(p)) : p >= 1 ? p.toFixed(1).replace(".", ",") : "<1";
const pctCls = (p) => p >= 70 ? "p4" : p >= 40 ? "p3" : p >= 20 ? "p2" : "p1";
function openOverlayDialog(title, bodyHtml, dlgClass = "") {
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    ov.innerHTML = `<div class="cv-dialog${dlgClass ? " " + dlgClass : ""}" role="dialog" aria-modal="true" aria-labelledby="ov-dlg-title">
    <div class="cv-head"><b id="ov-dlg-title">${esc(title)}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close", "Закрыть"))}">✕</button></div>
    ${bodyHtml}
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
    const x = ov.querySelector("[data-close]");
    x.addEventListener("click", close);
    x.focus();
    return { ov, close };
}
function openDxNote() {
    openOverlayDialog(I18n.t("dx.about_title", "О расчёте"), `<p class="dxt-note">${I18n.t("dx.note.body", "Это подсказка расчёта, а не диагноз. У каждого диагноза две независимые цифры: по анализам и по осмотру/жалобам (без слияния в один %). Инструментальные исследования в расчёт пока не входят. Признаки — черновик ИИ; смотреть и править через JSON — в <a href=\"#/settings/diagnoses\">Настройки → Диагнозы</a>.")}</p>`, "dxt-note-dlg");
}
/** Короткий текст для подсказки при наведении (~2 строки). Полный — по клику. */
function bindDxNote(box) {
    box.querySelector(".dxt-info")?.addEventListener("click", openDxNote);
}
let dxSort = "p";
const dxSortUi = () => `<span class="seg dxt-sort" role="group" aria-label="${esc(I18n.t("dx.sort.aria", "Сортировка"))}">
  <button type="button" data-dx-sort="p"${dxSort === "p" ? ' class="on"' : ""} title="${esc(I18n.t("dx.sort.by_pct_title", "по убыванию вероятности"))}">${esc(I18n.t("dx.sort.by_pct", "По %"))}</button>
  <button type="button" data-dx-sort="lift"${dxSort === "lift" ? ' class="on"' : ""} title="${esc(I18n.t("dx.sort.by_lift_title", "насколько анализы подняли вероятность над распространённостью"))}">${esc(I18n.t("dx.sort.by_lift", "По приросту"))}</button>
</span>`;
const dxScopeUi = () => {
    const scope = Dx.dxScope();
    const n = Dx.favoriteCount();
    return `<span class="seg dxt-scope" role="group" aria-label="${esc(I18n.t("dx.scope.aria", "Считать по"))}">
    <button type="button" data-dx-scope="all"${scope === "all" ? ' class="on"' : ""} title="${esc(I18n.t("dx.scope.all_tip", "Все диагнозы с признаками"))}">${esc(I18n.t("dx.scope.all", "Все"))}</button>
    <button type="button" data-dx-scope="fav"${scope === "fav" ? ' class="on"' : ""}${n ? "" : " disabled"} title="${esc(n
        ? I18n.t("dx.scope.fav_tip", "Только избранные диагнозы")
        : I18n.t("dx.scope.fav_empty", "Отметьте диагнозы звёздочкой в Настройки → Диагнозы"))}">${esc(I18n.t("dx.scope.fav", "Избранное"))}${n ? ` ${n}` : ""}</button>
  </span>`;
};
/** Сила отклонения — тот же переключатель, что Настройки → Формула. */
const dxMethodUi = () => {
    const m = Dx.signMethod();
    return `<span class="seg dxt-method" role="group" aria-label="${esc(I18n.t("dx.method.aria", "Сила отклонения"))}">
    <button type="button" data-dx-method="crit"${m === "crit" ? ' class="on"' : ""} title="${esc(I18n.t("dx.method.crit_tip", "по кривой критичности показателя (0–100); в безопасной зоне вклад 0"))}">${esc(I18n.t("dx.method.crit", "Критичность"))}</button>
    <button type="button" data-dx-method="dev"${m === "dev" ? ' class="on"' : ""} title="${esc(I18n.t("dx.method.dev_tip", "по проценту отклонения от нормы; лёгкие отклонения уже дают силу"))}">${esc(I18n.t("dx.method.dev", "% отклонения"))}</button>
  </span>`;
};
function labDateIso(c) {
    return selSet(c)?.date || c.labMeta?.date || "";
}
/** Уникальные даты визитов: анализы и/или осмотр, по возрастанию. */
function dxVisitDates(c) {
    const set = new Set();
    for (const s of c.labs || [])
        if (s.date)
            set.add(s.date);
    for (const d of examDates(c))
        set.add(d);
    return [...set].sort();
}
function dxMarksOnDate(c, date) {
    return {
        labs: (c.labs || []).some(s => s.date === date),
        exam: examDates(c).includes(date),
    };
}
function dxMarksHtml(labs, exam) {
    const parts = [];
    if (exam)
        parts.push(`<span class="dxt-mark" title="${esc(I18n.t("dx.src.mark_exam_tip", "осмотр"))}">${esc(I18n.t("dx.src.mark_exam", "О"))}</span>`);
    if (labs)
        parts.push(`<span class="dxt-mark" title="${esc(I18n.t("dx.src.mark_labs_tip", "анализы"))}">${esc(I18n.t("dx.src.mark_labs", "А"))}</span>`);
    return parts.length ? `<span class="dxt-marks">${parts.join("")}</span>` : "";
}
function switchDxVisit(c, date) {
    if (!date)
        return;
    const labsOn = sortedSets(c).filter(s => s.date === date);
    const hasExam = examDates(c).includes(date);
    const targetLab = labsOn.length ? labsOn[labsOn.length - 1] : null;
    const labNeed = !!(targetLab && targetLab.id !== (c.labSel || ""));
    const examNeed = hasExam && date !== (c.examSel || "");
    if (!labNeed && !examNeed)
        return;
    if (labNeed) {
        if (labDirty(c) && !confirm(I18n.t("labs.confirm_switch_date", "Анализы не сохранены. Переключить дату без сохранения? Несохранённые изменения пропадут.")))
            return;
        loadBuf(c, targetLab.values);
        c.labSel = targetLab.id;
        c.labMeta = { date: targetLab.date, ...(targetLab.time ? { time: targetLab.time } : {}) };
    }
    if (examNeed) {
        c.examSel = date;
        c.examMeta = { date };
    }
    putClient(c);
    drawDxTab(c, "");
}
function dxSrcHtml(c) {
    ensureExamSel(c);
    const dates = dxVisitDates(c);
    const filled = labFieldsOf(c).filter(f => (f.type === "number" || f.type === "select") && isFilled(f, c.values[f.code])).length;
    const ed = examDates(c).length ? examSelDate(c) : "";
    const labD = labDateIso(c);
    const selDate = (labD && dates.includes(labD)) ? labD : (ed && dates.includes(ed) ? ed : (dates[dates.length - 1] || ""));
    const mis = !!(labD && ed && labD !== ed);
    if (!dates.length) {
        if (!filled)
            return "";
        return `<div class="dxt-srcs"><span class="muted dxt-src">${esc(I18n.t("dx.src.date", "Дата"))}: ${esc(I18n.t("dx.src.unsaved_blank", "по новому, ещё не сохранённому бланку анализов"))}</span></div>`;
    }
    const marks = dxMarksOnDate(c, selDate);
    const tipParts = [];
    if (marks.labs)
        tipParts.push(I18n.t("dx.src.tip_labs", "анализы от {date}{time}", { date: ruDate(selDate), time: "" }));
    if (marks.exam) {
        const t = examTimeOnDate(c, selDate);
        tipParts.push(I18n.t("dx.src.tip_exam", "осмотр от {date}{time}", { date: ruDate(selDate), time: t ? " " + t : "" }));
    }
    if (mis)
        tipParts.push(I18n.t("dx.src.tip_mis", "сейчас даты анализов и осмотра разные — выберите одну в списке"));
    const tip = tipParts.join(". ");
    const menu = dates.map(d => {
        const m = dxMarksOnDate(c, d);
        const labsN = (c.labs || []).filter(s => s.date === d).length;
        const title = [
            m.labs ? I18n.t("dx.chip.metrics", "{n} показателей", { n: (c.labs || []).filter(s => s.date === d).reduce((n, s) => n + Object.keys(s.values).length, 0) }) + (labsN > 1 ? ` · ${labsN}` : "") : "",
            m.exam ? I18n.t("dx.src.mark_exam_tip", "осмотр") : "",
        ].filter(Boolean).join(" · ");
        return `<button type="button" role="option" data-dx-date="${esc(d)}"${d === selDate ? ' class="on" aria-selected="true"' : ""}${title ? ` title="${esc(title)}"` : ""}><span class="dxt-opt-date">${esc(ruDateShort(d))}</span>${dxMarksHtml(m.labs, m.exam)}</button>`;
    }).join("");
    return `<div class="dxt-srcs"><span class="dxt-src${mis ? " dxt-src-mis" : ""}"><span class="muted">${esc(I18n.t("dx.src.date", "Дата"))}:</span>
    <button type="button" class="dxt-date${mis ? " dxt-date-mis" : ""}" id="dxdatebtn" aria-haspopup="listbox" aria-expanded="false" aria-label="${esc(tip)}" title="${esc(tip)}">${esc(ruDateShort(selDate))} ▾</button>
    <span class="dxt-date-menu" id="dxdatemenu" hidden role="listbox">${menu}</span></span></div>`;
}
function bindDxDateMenu(box, btnId, menuId, onPick, dataAttr) {
    const btn = box.querySelector("#" + btnId);
    const menu = box.querySelector("#" + menuId);
    if (!btn || !menu)
        return;
    const close = () => { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); document.removeEventListener("click", onDoc); };
    const onDoc = (e) => {
        if (!btn.contains(e.target) && !menu.contains(e.target))
            close();
    };
    btn.addEventListener("click", ev => {
        ev.stopPropagation();
        const open = menu.hidden;
        menu.hidden = !open;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (open)
            setTimeout(() => document.addEventListener("click", onDoc), 0);
        else
            document.removeEventListener("click", onDoc);
    });
    menu.addEventListener("click", ev => {
        const b = ev.target.closest("[" + dataAttr + "]");
        if (!b)
            return;
        close();
        onPick(b.getAttribute(dataAttr) || "");
    });
}
function bindDxSrc(box, c) {
    bindDxDateMenu(box, "dxdatebtn", "dxdatemenu", v => switchDxVisit(c, v), "data-dx-date");
}
function drawDxTab(c, err) {
    const box = document.getElementById("dxtab");
    if (!box)
        return;
    if (err) {
        box.innerHTML = `<p class="err">${esc(err)}</p>`;
        return;
    }
    const values = c.values;
    const filled = labFieldsOf(c).filter(f => (f.type === "number" || f.type === "select") && isFilled(f, c.values[f.code])).length;
    ensureExamSel(c);
    const examFillsSel = examFillsOnDate(c, examSelDate(c));
    const hasExamFill = (c.examFills || []).some(f => Object.keys(f.values || {}).length > 0);
    const src = dxSrcHtml(c);
    const head = (withSort) => `<div class="dxt-head"><div class="dxt-title"><h2>${esc(I18n.t("dx.title", "Вероятные диагнозы"))}</h2><button type="button" class="dxt-info" aria-label="${esc(I18n.t("dx.about_aria", "О расчёте"))}" title="${esc(I18n.t("dx.about_aria", "О расчёте"))}">!</button>${dxScopeUi()}${withSort ? dxSortUi() : ""}${filled ? dxMethodUi() : ""}</div>${src}</div>`;
    const bindScope = () => {
        box.querySelectorAll("[data-dx-scope]").forEach(b => b.addEventListener("click", () => {
            if (b.disabled)
                return;
            const next = (b.dataset.dxScope || "all");
            if (next === Dx.dxScope())
                return;
            Dx.setDxScope(next);
            drawDxTab(c, err);
        }));
    };
    const bindMethod = () => {
        box.querySelectorAll("[data-dx-method]").forEach(b => b.addEventListener("click", () => {
            const next = (b.dataset.dxMethod === "dev" ? "dev" : "crit");
            if (next === Dx.signMethod())
                return;
            Dx.setSignMethod(next);
            drawDxTab(c, err);
        }));
    };
    if (!filled && !hasExamFill) {
        box.innerHTML = head(false) + `<div class="empty">${I18n.t("dx.empty_no_labs", "Нет данных для расчёта. Заполните <a href=\"#/client/{id}/labs\">анализы</a> или осмотр на вкладке «Параметры».", { id: esc(c.id) })}</div>`;
        bindDxNote(box);
        bindDxSrc(box, c);
        bindScope();
        return;
    }
    const all = Dx.rank(values, c, examFillsSel);
    const labHit = (r) => filled > 0 && r.score.p >= DX_SHOW_MIN && r.score.p - r.prior >= DX_LIFT_MIN && r.score.contribs.some(x => x.c > 0);
    const examHit = (r) => r.examScore.usable && r.examScore.p >= DX_SHOW_MIN && r.examScore.p - r.prior >= DX_LIFT_MIN && r.examScore.contribs.some(x => x.c > 0);
    const effP = (r) => Math.max(labHit(r) ? r.score.p : 0, examHit(r) ? r.examScore.p : 0);
    const list = [...all.filter(r => labHit(r) || examHit(r))].sort((a, b) => {
        if (dxSort === "lift") {
            const la = Math.max(labHit(a) ? a.score.p - a.prior : 0, examHit(a) ? a.examScore.p - a.prior : 0);
            const lb = Math.max(labHit(b) ? b.score.p - b.prior : 0, examHit(b) ? b.examScore.p - b.prior : 0);
            return lb - la || effP(b) - effP(a);
        }
        return effP(b) - effP(a) || (b.score.p - b.prior) - (a.score.p - a.prior);
    });
    if (!list.length) {
        const emptyMsg = Dx.dxScope() === "fav"
            ? I18n.t("dx.empty_fav", "Среди избранных ни один диагноз заметно не вырос. Переключите на «Все» или отметьте другие диагнозы.")
            : I18n.t("dx.empty_no_lift", "По этим данным вероятность ни одного диагноза заметно не выросла.");
        box.innerHTML = head(false) + `<div class="empty">${esc(emptyMsg)}</div>`;
        bindDxNote(box);
        bindDxSrc(box, c);
        bindScope();
        bindMethod();
        return;
    }
    const row = (r) => {
        const up = r.score.contribs.filter(x => x.c > 0).sort((a, b) => b.c - a.c), down = r.score.contribs.filter(x => x.c < 0).sort((a, b) => a.c - b.c);
        const chip = (x) => {
            const v = c.values[x.code], u = typeof v === "number" ? Dx.labUnit(x.code) : "", d = Norms.deviation(x.code, v, c);
            const sign = x.c > 0 ? "+" : "−";
            const contrib = Math.abs(x.c).toFixed(1).replace(".", ",");
            // рамка: зелёная, если по кривой ещё безопасная зона (как ★ на графике); красная — уже вне неё
            const k = Norms.criticality(x.code, v, c).k;
            const inSafe = typeof k === "number" && k <= Curve.SAFE_MAX;
            const tone = x.c > 0 ? (inSafe ? "safe" : "pro") : "con";
            const tip = I18n.t("dx.chip.norm_tip", "норма и кривая · вклад: {sign}{value}", { sign, value: contrib });
            let dev = "";
            if (d.cls === "up" || d.cls === "down") {
                const m = /^([↑↓])\s*(.*)$/.exec(d.text);
                if (m) {
                    // стрелка цветом, цифры обычным текстом — без второй рамки
                    dev = ` <span class="dxt-arrow ${d.cls}">${m[1]}</span> ${esc(m[2])}`;
                }
            }
            else if (d.cls !== "empty") {
                dev = ` ${esc(d.text)}`;
            }
            return `<button type="button" class="dxt-chip ${tone}" data-dx-norm="${esc(x.code)}" title="${esc(tip)}">${esc(Dx.labName(x.code))} <b>${esc(String(v).replace(".", ","))}</b>${u ? " " + esc(u) : ""}${dev}</button>`;
        };
        const weight = (code) => (Sg.labSigns(r.signs).find(l => l.code === code) || { w: 0 }).w;
        const miss = [...new Set(r.score.missing)].filter(code => weight(code) >= 5).sort((a, b) => weight(b) - weight(a));
        const look = [...(r.signs.exam || []), ...(r.signs.instr || [])]
            .filter(x => (x.w ?? 0) >= 7 && !x.lineId)
            .sort((a, b) => (b.w ?? 0) - (a.w ?? 0)).slice(0, 5);
        const exUp = r.examScore.contribs.filter(x => x.c > 0).sort((a, b) => b.c - a.c);
        const exDown = r.examScore.contribs.filter(x => x.c < 0).sort((a, b) => a.c - b.c);
        const exMiss = [...new Set(r.examScore.missing)];
        const examChip = (x) => {
            const sign = x.c > 0 ? "+" : "−";
            const contrib = Math.abs(x.c).toFixed(1).replace(".", ",");
            const tone = x.c > 0 ? "pro" : "con";
            return `<span class="dxt-chip ${tone}" title="${esc(I18n.t("dx.chip.contrib", "вклад в расчёт: {sign}{value}", { sign, value: contrib }))}">${esc(Dx.examFindingLabel(x.code))}</span>`;
        };
        const labPct = filled ? `<span class="dxt-p ${pctCls(r.score.p)}" title="${esc(I18n.t("dx.pct.labs", "анализы"))}">${pct(r.score.p)}%<small>${esc(I18n.t("dx.pct.labs", "анализы"))}</small></span>` : "";
        const examPct = r.examScore.usable
            ? `<span class="dxt-p dxt-p-exam ${pctCls(r.examScore.p)}" title="${esc(I18n.t("dx.pct.exam", "осмотр"))}">${pct(r.examScore.p)}%<small>${esc(I18n.t("dx.pct.exam", "осмотр"))}</small></span>`
            : `<span class="dxt-p dxt-p-exam dxt-p-none" title="${esc(I18n.t("dx.pct.exam_none", "нет данных"))}">—<small>${esc(I18n.t("dx.pct.exam", "осмотр"))}</small></span>`;
        const examMeta = r.examScore.usable ? pct(r.examScore.p) + "%" : I18n.t("dx.pct.exam_none", "нет данных");
        const favOn = Dx.isFavorite(r.name);
        const fav = `<button type="button" class="dx-fav${favOn ? " on" : ""}" data-dx-fav="${esc(r.name)}" aria-pressed="${favOn ? "true" : "false"}" title="${esc(favOn ? I18n.t("set.dx.fav_off", "Убрать из избранного") : I18n.t("set.dx.fav_on", "В избранное"))}" aria-label="${esc(favOn ? I18n.t("set.dx.fav_off", "Убрать из избранного") : I18n.t("set.dx.fav_on", "В избранное"))}">★</button>`;
        return `<details class="fold dxt-item" data-dx="${esc(r.name)}" data-secs="${esc(r.item.sections.join(" "))}" data-p="${effP(r)}" data-lift="${Math.max(r.score.p - r.prior, r.examScore.usable ? r.examScore.p - r.prior : 0)}">
      <summary>${fav}<span class="dx-title"><span class="fold-title">${esc(r.item.title)}</span>${(r.item.flags || []).map(f => `<span class="dx-flag f-${esc(f)}">${esc(Dx.flagTitle(f))}</span>`).join("")}</span>${Dx.sectionsShortHtml(r.name, r.item)}<span class="dxt-pcts">${examPct}${labPct}</span><button type="button" class="btn dxt-talk" data-dx-talk="${esc(r.name)}" title="${esc(I18n.t("dx.talk_title", "Поговорить с врачом по этому диагнозу"))}">${esc(I18n.t("dx.talk", "Поговорить"))}</button><span class="fold-chev" aria-hidden="true"></span></summary>
      <div class="fold-body dxt-body">
        ${up.length || down.length || miss.length ? `<div class="dxt-pros" aria-label="${esc(I18n.t("dx.lbl.for", "За"))}">${up.map(chip).join("")}</div>
        ${down.length ? `<p><span class="dxt-lbl">${esc(I18n.t("dx.lbl.against", "Против"))}</span>${down.map(chip).join("")}</p>` : ""}
        ${miss.length ? `<p><span class="dxt-lbl">${esc(I18n.t("dx.lbl.order", "Досдать"))}</span>${miss.map(code => `<button type="button" class="dxt-chip miss" data-dx-add="${esc(code)}" title="${esc(I18n.t("dx.lbl.order_title", "добавить в бланк анализов и перейти к нему"))}">${esc(Dx.labName(code))}</button>`).join("")}</p>` : ""}` : ""}
        ${exUp.length ? `<p><span class="dxt-lbl">${esc(I18n.t("dx.lbl.exam_for", "За"))}</span>${exUp.map(examChip).join("")}</p>` : ""}
        ${exDown.length ? `<p><span class="dxt-lbl">${esc(I18n.t("dx.lbl.exam_against", "Против"))}</span>${exDown.map(examChip).join("")}</p>` : ""}
        ${exMiss.length ? `<p><span class="dxt-lbl">${esc(I18n.t("dx.lbl.exam_miss", "Не заполнено"))}</span><span class="dxt-look">${exMiss.map(k => esc(Dx.examFindingLabel(k))).join(" · ")}</span></p>` : ""}
        ${look.length ? `<p><span class="dxt-lbl">${esc(I18n.t("dx.lbl.check", "Проверить"))}</span><span class="dxt-look">${look.map(x => esc(x.name)).join(" · ")}</span></p>` : ""}
        <p class="muted dxt-meta">${I18n.t("dx.meta", "prior {prior}% → анализы {p}% · осмотр {exam} · <a href=\"#/settings/diagnoses/{sec}/{name}\">признаки в настройках</a>", { prior: pct(r.prior), p: filled ? pct(r.score.p) : "—", exam: examMeta, sec: esc(r.item.sections[0] || ""), name: encodeURIComponent(r.name) })}</p>
      </div></details>`;
    };
    const favSecs = () => new Set(Dx.favoriteSections());
    const matchFav = (el) => {
        const set = favSecs();
        if (!set.size)
            return false;
        return (el.dataset.secs || "").split(" ").some(s => s && set.has(s));
    };
    const favCount = list.filter(r => {
        const set = favSecs();
        return set.size && r.item.sections.some(s => set.has(s));
    }).length;
    const hasFavSecs = favSecs().size > 0;
    const secMode = Dx.dxSecFilter();
    const editSvg = `<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
    box.innerHTML = head(true) + `<div class="dx-chips dxt-filter" role="group" aria-label="${esc(I18n.t("dx.filter.aria", "Раздел"))}">
      <button type="button" class="dx-chip${secMode === "all" ? " on" : ""}" data-sec-filter="all">${esc(I18n.t("dx.filter.all", "Все {n}", { n: list.length }))}</button>
      <button type="button" class="dx-chip${secMode === "fav" ? " on" : ""}" data-sec-filter="fav"${hasFavSecs ? "" : " disabled"} title="${esc(hasFavSecs
        ? I18n.t("dx.filter.fav_tip", "Показать только избранные разделы")
        : I18n.t("dx.filter.fav_empty", "Сначала отметьте разделы кнопкой редактирования"))}">${esc(I18n.t("dx.filter.fav", "Избранное"))}${hasFavSecs ? ` ${favCount}` : ""}</button>
      <button type="button" class="dxt-sec-edit" data-sec-edit title="${esc(I18n.t("dx.filter.fav_edit", "Выбрать разделы"))}" aria-label="${esc(I18n.t("dx.filter.fav_edit", "Выбрать разделы"))}">${editSvg}</button>
    </div>
    <div class="dx-acc" id="dxtlist">${list.map(row).join("")}</div>
    <p class="muted dxt-more" id="dxtmore" hidden><button type="button" class="btn" id="dxtmorebtn">${esc(I18n.t("dx.show_all", "Показать все"))}</button></p>`;
    let showAll = false;
    const apply = () => {
        const mode = Dx.dxSecFilter();
        let n = 0, shown = 0;
        box.querySelectorAll(".dxt-item").forEach(el => {
            const ok = mode === "all" || matchFav(el);
            if (ok)
                n++;
            el.hidden = !ok || (!showAll && n > DX_PAGE);
            if (!el.hidden)
                shown++;
        });
        const more = box.querySelector("#dxtmore");
        more.hidden = shown >= n;
        box.querySelector("#dxtmorebtn").textContent = I18n.t("dx.show_all_n", "Показать все {n}", { n });
        box.querySelectorAll("[data-sec-filter]").forEach(b => {
            b.classList.toggle("on", b.dataset.secFilter === mode);
        });
    };
    const reorder = () => {
        const listEl = box.querySelector("#dxtlist");
        const items = [...listEl.children];
        const key = dxSort === "lift" ? "lift" : "p";
        items.sort((a, b) => (+b.dataset[key] - +a.dataset[key]) || (+b.dataset.p - +a.dataset.p));
        items.forEach(el => listEl.appendChild(el));
        apply();
    };
    box.querySelectorAll("[data-dx-sort]").forEach(b => b.addEventListener("click", () => {
        const next = (b.dataset.dxSort || "p");
        if (next === dxSort)
            return;
        dxSort = next;
        box.querySelectorAll("[data-dx-sort]").forEach(x => x.classList.toggle("on", x === b));
        reorder();
    }));
    box.querySelector('[data-sec-filter="all"]').addEventListener("click", () => {
        if (Dx.dxSecFilter() === "all")
            return;
        Dx.setDxSecFilter("all");
        apply();
    });
    box.querySelector('[data-sec-filter="fav"]').addEventListener("click", () => {
        if (!Dx.favoriteSections().length || Dx.dxSecFilter() === "fav")
            return;
        Dx.setDxSecFilter("fav");
        apply();
    });
    box.querySelector("[data-sec-edit]").addEventListener("click", () => {
        openDxSecFavPopup(list, () => drawDxTab(c, err));
    });
    box.querySelector("#dxtmorebtn").addEventListener("click", () => { showAll = true; apply(); });
    box.querySelectorAll("[data-dx-fav]").forEach(btn => {
        btn.addEventListener("click", ev => {
            ev.preventDefault();
            ev.stopPropagation();
            const name = btn.dataset.dxFav;
            const on = Dx.toggleFavorite(name);
            if (Dx.dxScope() === "fav" && !on) {
                // сняли звезду в режиме избранного — пересчитать список
                drawDxTab(c, err);
                return;
            }
            btn.classList.toggle("on", on);
            btn.setAttribute("aria-pressed", on ? "true" : "false");
            btn.title = on
                ? I18n.t("set.dx.fav_off", "Убрать из избранного")
                : I18n.t("set.dx.fav_on", "В избранное");
            btn.setAttribute("aria-label", btn.title);
            // обновить чип «Избранное N» / disabled
            const scopeSlot = box.querySelector(".dxt-scope");
            if (scopeSlot) {
                scopeSlot.outerHTML = dxScopeUi();
                bindScope();
            }
        });
    });
    box.querySelectorAll("[data-dx-talk]").forEach(btn => {
        btn.addEventListener("click", ev => {
            ev.preventDefault();
            ev.stopPropagation();
            const name = btn.dataset.dxTalk;
            const r = list.find(x => x.name === name);
            if (!r)
                return;
            const up = r.score.contribs.filter(x => x.c > 0).sort((a, b) => b.c - a.c);
            const down = r.score.contribs.filter(x => x.c < 0).sort((a, b) => a.c - b.c);
            const brief = [
                I18n.t("dx.brief.pct", "{p}% (без анализов {prior}%)", { p: pct(r.score.p), prior: pct(r.prior) }),
                up.length ? I18n.t("dx.brief.for", "за:") + " " + up.slice(0, 8).map(x => Dx.labName(x.code)).join(", ") : "",
                down.length ? I18n.t("dx.brief.against", "против:") + " " + down.slice(0, 5).map(x => Dx.labName(x.code)).join(", ") : "",
            ].filter(Boolean).join("; ");
            Talk.openDxTalkDialog(c, { file: r.name, title: r.item.title, sections: r.item.sections, brief });
        });
    });
    // чип «За»/«Против» → просмотр нормы и кривой; «Редактировать» — карточка в Настройки → Нормы и веса
    box.addEventListener("click", ev => {
        const chip = ev.target.closest("[data-dx-norm]");
        if (!chip)
            return;
        const code = chip.dataset.dxNorm;
        openDxNormView(code, c);
    });
    // «Досдать» → пустая строка показателя на вкладке «Анализы» и переход к ней
    box.addEventListener("click", ev => {
        const b = ev.target.closest("[data-dx-add]");
        if (!b)
            return;
        const code = b.dataset.dxAdd;
        if (isLabValueCode(code) || Labs.has(code))
            (labAdded[c.id] = labAdded[c.id] || new Set()).add(code);
        labFocus = code;
        location.hash = "#/client/" + c.id + "/labs";
    });
    bindDxNote(box);
    bindDxSrc(box, c);
    bindScope();
    bindMethod();
    apply();
}
/** Попап: какие разделы показывать в режиме «Избранное». */
function openDxSecFavPopup(list, onSaved) {
    const picked = new Set(Dx.favoriteSections());
    const counts = new Map();
    for (const r of list)
        for (const s of r.item.sections)
            counts.set(s, (counts.get(s) || 0) + 1);
    const catalog = Dx.sectionCatalog();
    const rows = catalog.map(s => {
        const n = counts.get(s.id) || 0;
        const on = picked.has(s.id);
        return `<label class="dxt-secpick${n ? "" : " muted"}">
      <input type="checkbox" value="${esc(s.id)}"${on ? " checked" : ""}>
      <span class="dxt-secpick-name">${esc(Dx.sectionTitle(s.id))}</span>
      <span class="dxt-secpick-n">${n}</span>
    </label>`;
    }).join("");
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    ov.innerHTML = `<div class="cv-dialog dxt-secfav-dlg" role="dialog" aria-modal="true" aria-label="${esc(I18n.t("dx.filter.fav_dlg", "Избранные разделы"))}">
    <div class="cv-head"><div><b>${esc(I18n.t("dx.filter.fav_dlg", "Избранные разделы"))}</b>
      <div class="muted cv-ro">${esc(I18n.t("dx.filter.fav_hint", "Отметьте направления — в режиме «Избранное» покажутся только диагнозы из них."))}</div></div>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close", "Закрыть"))}">✕</button></div>
    <div class="dxt-secpick-list">${rows || `<p class="muted">${esc(I18n.t("dx.filter.fav_empty_cat", "Разделы ещё не загружены."))}</p>`}</div>
    <div class="dxt-secfav-actions">
      <button type="button" class="btn" data-all>${esc(I18n.t("dx.filter.fav_check_all", "Отметить все"))}</button>
      <button type="button" class="btn" data-none>${esc(I18n.t("dx.filter.fav_check_none", "Снять все"))}</button>
      <span class="grow"></span>
      <button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button>
      <button type="button" class="btn primary" data-save>${esc(I18n.t("common.save", "Сохранить"))}</button>
    </div>
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    const close = () => { document.removeEventListener("keydown", onKey); ov.remove(); unlockScroll(); };
    const onKey = (e) => { if (e.key === "Escape")
        close(); };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => { if (e.target === ov)
        close(); });
    ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
    ov.querySelector("[data-all]").addEventListener("click", () => {
        ov.querySelectorAll(".dxt-secpick input").forEach(i => { i.checked = true; });
    });
    ov.querySelector("[data-none]").addEventListener("click", () => {
        ov.querySelectorAll(".dxt-secpick input").forEach(i => { i.checked = false; });
    });
    ov.querySelector("[data-save]").addEventListener("click", () => {
        const ids = [...ov.querySelectorAll(".dxt-secpick input:checked")].map(i => i.value);
        Dx.setFavoriteSections(ids);
        close();
        onSaved();
    });
    ov.querySelector("[data-save]").focus();
}
/** Просмотр нормы/кривой показателя из чипа диагноза (без правок). */
function openDxNormView(code, c) {
    const t = Labs.LABS[code]?.type;
    const kind = t === "qual" ? "presence" : t === "text" ? "text" : "norm";
    const hasN = Norms.hasNorm(code);
    const dummy = Curve.defaultCurve(1, "до 1");
    // норма/кривая как в расчёте (с учётом клиента), чтобы ★ совпала с ↑ на чипе
    const r = hasN ? Norms.resolve(code, c) : null;
    const norm = r?.norm ?? 1;
    const normBase = r?.general.norm ?? Norms.NORMS[code]?.v ?? 1;
    const curve = r?.curve ?? dummy;
    const base = r?.general.curve ?? Norms.baseCurve(code) ?? dummy;
    const raw = c.values[code];
    const markValue = typeof raw === "number" && isFinite(raw) ? raw
        : (() => { const n = Number(String(raw ?? "").replace(",", ".")); return isFinite(n) ? n : undefined; })();
    const editHref = `${location.pathname}${location.search}#/settings/weights/${encodeURIComponent(secOfLab(code).id)}/${encodeURIComponent(code)}`;
    Curve.openEditor({
        title: Dx.labName(code),
        unit: Dx.labUnit(code) || Labs.LABS[code]?.unit || "",
        norm, normBase, curve, base,
        showKind: true, kind,
        readonly: true,
        editHref,
        editLabel: I18n.t("dx.chip.edit", "Редактировать"),
        markValue,
        onClose: () => { },
    });
}
// ---------- анализы по датам ----------
// На вкладке «Анализы» пустой бланк не показывают: только даты, загрузка через ИИ и показатели,
// которые уже появились (ИИ, справочник). Сохранённые сдачи — в c.labs; открыть сдачу = подставить
// значения в c.values. fields.ts по-прежнему задаёт коды бланка для ИИ/норм/каталога (inForm).
const LAB_STEP = STEPS.find(s => s.id === "labs");
const LAB_FIELDS = LAB_STEP ? fieldsOf(LAB_STEP).filter(f => f.type !== "aiimport" && f.type !== "files") : [];
const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const ruDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); return m ? `${m[3]}.${m[2]}.${m[1]}` : iso || I18n.t("common.date.none", "без даты"); };
const ruDateShort = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); return m ? `${m[3]}.${m[2]}.${m[1].slice(2)}` : iso || I18n.t("common.date.none", "без даты"); };
const setKey = (s) => (s.date || "") + " " + (s.time || "");
const sortedSets = (c) => [...(c.labs || [])].sort((a, b) => setKey(a).localeCompare(setKey(b)) || a.savedAt.localeCompare(b.savedAt));
// Подпись сдачи на чипе: ДД.ММ.ГГ, при нескольких сдачах в один день — ДД.ММ.ГГ-2, -3…
function labDateLabel(c, s) {
    const same = sortedSets(c).filter(x => x.date === s.date);
    const i = same.findIndex(x => x.id === s.id);
    return ruDateShort(s.date) + (i > 0 ? "-" + (i + 1) : "");
}
const OTHER_STEP_CODES = new Set(STEPS.filter(s => s.id !== "labs").flatMap(s => fieldsOf(s).map(f => f.code)));
const LAB_FORM_CODES = new Set(LAB_FIELDS.map(f => f.code));
const isExtraCode = (code) => Labs.has(code) && !LAB_FORM_CODES.has(code) && !OTHER_STEP_CODES.has(code);
const isLabValueCode = (code) => LAB_FORM_CODES.has(code) || isExtraCode(code);
const labAdded = {}; // добавлены, но ещё без значения — до перезагрузки страницы
let labFocus = ""; // какое поле открыть и подсветить после перерисовки
/** Поля анализов, которые уже есть у клиента (значения или только что добавленные из справочника). */
function labFieldsOf(c) {
    const codes = new Set([...(labAdded[c.id] || [])]);
    for (const code of Object.keys(c.values))
        if (isLabValueCode(code))
            codes.add(code);
    const out = [];
    for (const code of codes) {
        const f = Labs.resolveField(code, LAB_FIELDS.find(x => x.code === code));
        if (f && f.type !== "aiimport" && f.type !== "files")
            out.push(f);
    }
    return out.sort((a, b) => a.label.localeCompare(b.label, "ru"));
}
function bufValues(c) {
    const out = {};
    for (const f of labFieldsOf(c)) {
        const v = c.values[f.code];
        if (v !== undefined && isFilled(f, v))
            out[f.code] = JSON.parse(JSON.stringify(v));
    }
    return out;
}
function loadBuf(c, values) {
    for (const code of Object.keys(c.values))
        if (isLabValueCode(code))
            delete c.values[code];
    labAdded[c.id]?.clear();
    for (const [k, v] of Object.entries(values)) {
        c.values[k] = JSON.parse(JSON.stringify(v));
        if (isExtraCode(k))
            (labAdded[c.id] = labAdded[c.id] || new Set()).add(k);
    }
}
const sameVals = (a, b) => {
    const ka = Object.keys(a).sort(), kb = Object.keys(b).sort();
    return ka.join() === kb.join() && ka.every(k => JSON.stringify(a[k]) === JSON.stringify(b[k]));
};
const selSet = (c) => (c.labs || []).find(s => s.id === c.labSel);
function labDirty(c) {
    const s = selSet(c), buf = bufValues(c), m = c.labMeta || { date: "" };
    if (!s)
        return Object.keys(buf).length > 0;
    return !sameVals(buf, s.values) || m.date !== s.date || (m.time || "") !== (s.time || "");
}
// Уже введённые анализы (до появления дат) становятся первой сохранённой сдачей с датой последнего изменения карточки
function migrateLabs(c) {
    if (c.labs)
        return false;
    c.labs = [];
    const buf = bufValues(c);
    if (!Object.keys(buf).length) {
        c.labSel = "";
        c.labMeta = { date: todayIso() };
        return true;
    }
    const date = (c.updatedAt || c.createdAt || new Date().toISOString()).slice(0, 10);
    const s = { id: "l" + Date.now().toString(36), date, values: buf, savedAt: new Date().toISOString() };
    c.labs.push(s);
    c.labSel = s.id;
    c.labMeta = { date };
    return true;
}
// Самая высокая критичность в сдаче — цвет столбика в полосе дат
function worstCls(c, values) {
    let k = -1;
    for (const [code, v] of Object.entries(values)) {
        if (!isLabValueCode(code) || !Norms.hasNorm(code))
            continue;
        const r = Norms.criticality(code, v, c);
        if (r.k !== undefined && r.k > k)
            k = r.k;
    }
    return k < 0 ? "" : kCls(k);
}
const kCls = (k) => k <= 10 ? "k0" : k <= 35 ? "k1" : k <= 65 ? "k2" : k < 90 ? "k3" : "k4";
/** Радио «в норме»: по подписи/значению варианта (не всегда первый в списке). */
function radioIsNormal(line, value) {
    const opts = line.options || [];
    if (!opts.length)
        return true;
    const normals = opts.filter(([val, lab]) => /^(normal|none|full|ok|clear|regular)$/i.test(String(val))
        || /^(норм|обычн|нет\b|без особен|полн|ясн|правильн|достаточн|сохран)/i.test(lab || "")).map(([val]) => String(val));
    if (normals.length)
        return normals.includes(value);
    return value === String(opts[0][0]);
}
/** Цвет чипа даты осмотра: по сработавшим ready-признакам диагнозов (иначе — эвристика бланка). */
function examWorstCls(c, date) {
    const fills = examFillsOnDate(c, date);
    let hasVal = false;
    for (const f of fills) {
        for (const v of Object.values(f.values || {})) {
            if (v !== undefined && v !== null && v !== "") {
                hasVal = true;
                break;
            }
        }
        if (hasVal)
            break;
    }
    if (!hasVal)
        return "";
    Exams.applyOwn(Settings.load().exams);
    const idx = Dx.examFillIndex(fills);
    const lineExists = (examId, lineId) => Exams.isExamLineCode(Exams.lineCode(examId, lineId));
    let worst = -1;
    if (Object.keys(Sg.FILE_SIGNS).length) {
        const seen = new Set();
        for (const s of Object.values(Sg.FILE_SIGNS)) {
            for (const sg of Sg.readyExamSigns(s, lineExists)) {
                const key = sg.examId + "\0" + sg.lineId;
                if (seen.has(key))
                    continue;
                seen.add(key);
                const it = Exams.get(sg.examId);
                const line = it && Exams.findLine(it, sg.lineId);
                if (!line)
                    continue;
                const st = Sg.examStrength(Exams.replyOf(line), idx.get(sg.examId)?.get(sg.lineId), sg.pos);
                if (!st)
                    continue;
                if (st.dir === "normal") {
                    if (worst < 0)
                        worst = 0;
                    continue;
                }
                const k = Math.min(100, (sg.w ?? 5) * 10);
                if (k > worst)
                    worst = k;
            }
        }
        if (worst >= 0)
            return kCls(worst);
    }
    // без signs.json — галочки и «не норма» у radio
    for (const f of fills) {
        const it = Exams.get(f.examId);
        if (!it)
            continue;
        for (const line of Exams.flatSigns(it)) {
            const v = f.values[line.id];
            if (v === undefined || v === null || v === "")
                continue;
            if (Exams.usesCheck(line)) {
                if (v === 1 || v === "1" || v === "true") {
                    if (worst < 50)
                        worst = 50;
                }
                else if (worst < 0)
                    worst = 0;
            }
            else if (Exams.usesRadio(line)) {
                if (radioIsNormal(line, String(v))) {
                    if (worst < 0)
                        worst = 0;
                }
                else if (worst < 55)
                    worst = 55;
            }
        }
    }
    return worst < 0 ? "" : kCls(worst);
}
function labDatesHtml(c) {
    const sets = sortedSets(c), sel = selSet(c);
    const chips = sets.map(s => {
        const n = Object.keys(s.values).length, cls = worstCls(c, s.values);
        const label = labDateLabel(c, s);
        const chipTitle = I18n.t("labs.chip.title", "анализы от {date}{time} · показателей: {n}", { date: ruDate(s.date), time: s.time ? " " + s.time : "", n });
        return `<button type="button" class="ld-chip ${cls}${s.id === c.labSel ? " on" : ""}" data-ld="${esc(s.id)}" title="${esc(chipTitle)}"><span class="ld-txt">${esc(label)}${s.time ? `<small>${esc(s.time)}</small>` : ""}</span></button>`;
    }).join("");
    const tip = I18n.t("labs.new_title", "Добавить анализы");
    const aiLbl = I18n.t("labs.ai.btn", "Загрузить анализы через ИИ");
    return `<div class="lab-dates"><button type="button" class="btn n-icon ld-new${sel ? "" : " on"}" data-ld="" title="${esc(tip)}" aria-label="${esc(tip)}">${ICON_PLUS}</button>
    <div class="ld-scroll" id="ldscroll">${chips || `<span class="muted ld-none">${esc(I18n.t("labs.none_saved", "сохранённых анализов пока нет"))}</span>`}</div>
    <button type="button" class="btn ld-talk" id="lab-ai-open" title="${esc(aiLbl)}" aria-label="${esc(aiLbl)}">${esc(aiLbl).replace(/ /g, "<br>")}</button></div>`;
}
/** Показатели вне безопасной зоны — те же, что в плашке «Требуют внимания», по убыванию критичности. */
function labAttnRows(c) {
    const rows = [];
    for (const f of labFieldsOf(c)) {
        if (f.type !== "number" || !Norms.hasNorm(f.code))
            continue;
        const r = Norms.criticality(f.code, c.values[f.code], c);
        if (r.k !== undefined && r.k > Curve.SAFE_MAX)
            rows.push({ f, k: r.k, cls: r.cls });
    }
    return rows.sort((a, b) => b.k - a.k || a.f.label.localeCompare(b.f.label, "ru"));
}
/** Список показателей: сначала «требуют внимания», затем остальные по алфавиту. */
function labFieldsSorted(c) {
    const attn = labAttnRows(c);
    const top = new Set(attn.map(r => r.f.code));
    const rest = labFieldsOf(c).filter(f => !top.has(f.code));
    return [...attn.map(r => r.f), ...rest];
}
/** Вкладка «Анализы»: список уже появившихся показателей + поиск по справочнику (ИИ — кнопка у дат). */
function labSheetHtml(c) {
    const fields = labFieldsSorted(c);
    const attnCls = new Map(labAttnRows(c).map(r => [r.f.code, r.cls]));
    const head = fields.some(f => f.type === "number" && Norms.hasNorm(f.code))
        ? `<div class="field fhead" aria-hidden="true"><span></span><div class="ctl"><span class="fh-val">${esc(I18n.t("labs.col.value", "Значение"))}</span><span class="unit">${esc(I18n.t("labs.col.unit", "ед. изм."))}</span><span class="lab-cols"><span class="norm-h">${esc(I18n.t("labs.col.norm", "Норма"))}</span><span class="dev-h">${esc(I18n.t("labs.col.dev", "Отклонение"))}</span><span class="crit-h">${esc(I18n.t("labs.col.crit", "Критичность"))}</span><span class="marks-h" title="${esc(I18n.t("labs.col.marks_title", "откуда норма: серый — настройки, фиолетовый — правило по параметрам клиента, голубой — своё у клиента"))}">${esc(I18n.t("labs.col.marks", "Метка"))}</span></span></div></div>` : "";
    const rows = fields.map(f => {
        const cls = attnCls.get(f.code);
        const rowCls = cls ? `lab-extra-row lab-attn ${cls}` : "lab-extra-row";
        return `<div class="${rowCls}" data-lab-code="${esc(f.code)}">${fieldHtml(f, c.values[f.code], c)}<button type="button" class="btn lab-rm" data-rm-lab="${esc(f.code)}" title="${esc(I18n.t("common.remove", "убрать"))}" aria-label="${esc(I18n.t("common.remove", "убрать"))}">×</button></div>`;
    }).join("");
    const attn = labAttnHtml(c);
    const flash = aiFlash ? `<p class="ai-msg ok" role="status">${esc(aiFlash)}</p>` : "";
    if (aiFlash)
        aiFlash = "";
    return `${flash}${attn ? `<div class="attn" id="attn">${attn}</div>` : `<div class="attn" id="attn" hidden></div>`}
    <div class="sec lab-extra" id="labextra">
      <h3>${esc(I18n.t("labs.indicators", "Показатели"))} <small class="muted">${fields.length ? fields.length + " · " : ""}${esc(I18n.t("labs.indicators_catalog", "справочник — {n}", { n: Object.keys(Labs.LABS).length }))} · ${esc(I18n.t("labs.indicators_new_code", "новый код — в"))} <a href="#/settings/weights">${esc(I18n.t("labs.indicators_settings", "Настройки → Нормы и веса"))}</a></small></h3>
      ${rows ? head + `<div class="lab-extra-list">${rows}</div>` : `<p class="muted">${esc(I18n.t("labs.sheet_empty", "Пока пусто. Загрузите бланк через ИИ (кнопка у дат) или выберите анализ из справочника — строка появится здесь."))}</p>`}
      <div class="lab-add"><input type="search" id="labadd" placeholder="${esc(I18n.t("labs.add_ph", "Добавить из справочника: гемоглобин, ТПО, HLA-B27…"))}" aria-label="${esc(I18n.t("labs.add_aria", "Добавить анализ из справочника"))}" autocomplete="off"><div class="lab-add-res" id="labaddres"></div>
        <button type="button" class="btn" id="labpick">${esc(I18n.t("labs.pick", "Выбрать анализ…"))}</button>
      </div>
    </div>`;
}
function labAttnHtml(c) {
    const rows = labAttnRows(c);
    if (!rows.length)
        return "";
    return `<span class="attn-title">${esc(I18n.t("labs.attn_title", "Требуют внимания:"))}</span> ${rows.map(({ f, k, cls }) => `<button type="button" class="attn-item ${cls}" data-go="${esc(f.code)}" title="${esc(I18n.t("labs.attn_item_title", "критичность {k} — показать", { k }))}">${esc(f.label)}</button>`).join('<span class="attn-sep">, </span>')}`;
}
/** Обновить плашку и порядок/подсветку строк списка (после смены значения). */
function refreshLabAttnList(c) {
    const html = labAttnHtml(c);
    const box = document.getElementById("attn");
    if (box) {
        box.innerHTML = html;
        box.hidden = !html;
    }
    const list = document.querySelector(".lab-extra-list");
    if (!list)
        return;
    const attn = labAttnRows(c);
    const attnCls = new Map(attn.map(r => [r.f.code, r.cls]));
    const byCode = new Map();
    list.querySelectorAll(".lab-extra-row").forEach(row => {
        const code = row.dataset.labCode || row.querySelector("[data-code]")?.dataset.code || "";
        if (code)
            byCode.set(code, row);
        row.className = "lab-extra-row";
        const cls = code && attnCls.get(code);
        if (cls)
            row.classList.add("lab-attn", cls);
    });
    for (const { f } of attn) {
        const row = byCode.get(f.code);
        if (row) {
            list.appendChild(row);
            byCode.delete(f.code);
        }
    }
    for (const f of labFieldsOf(c)) {
        if (attnCls.has(f.code))
            continue;
        const row = byCode.get(f.code);
        if (row) {
            list.appendChild(row);
            byCode.delete(f.code);
        }
    }
    for (const row of byCode.values())
        list.appendChild(row);
}
function labSaveHtml(c) {
    const sel = selSet(c), m = c.labMeta || { date: todayIso() };
    const dirty = labDirty(c);
    return `<div class="lab-save" id="labsave">
    <label>${esc(I18n.t("labs.date", "Дата"))} <input type="date" name="lsdate" value="${esc(m.date || "")}" required></label>
    <label>${esc(I18n.t("labs.time", "Время"))} <input type="time" name="lstime" value="${esc(m.time || "")}"></label>
    <span class="ls-msg" id="lsmsg" aria-live="polite"></span>
    <span class="ls-btns">${sel ? `<button type="button" class="btn danger" data-ls="del">${esc(I18n.t("labs.delete_set", "Удалить эти анализы"))}</button>` : ""}<button type="button" class="btn${dirty ? " primary" : ""}" data-ls="save">${esc(sel ? I18n.t("labs.save_changes", "Сохранить изменения") : I18n.t("labs.save", "Сохранить анализы"))}</button></span>
    <div class="ls-ask" id="lsask" hidden></div>
  </div>`;
}
// ---------- параметры тела по датам ----------
// В историю входят меняющиеся поля; остальное (заметки и т.п.) — в c.values без дат.
const PARAM_STEP = STEPS.find(s => s.id === "params");
const PARAM_BASE_HIST = new Set();
const hasParamHist = () => PARAM_BASE_HIST.size > 0;
const isParamHistCode = (code) => PARAM_BASE_HIST.has(code);
function paramHistFields() {
    return PARAM_STEP ? PARAM_STEP.sections.flatMap(s => s.fields).filter(f => PARAM_BASE_HIST.has(f.code)) : [];
}
const sortedParamSets = (c) => [...(c.params || [])].sort((a, b) => setKey(a).localeCompare(setKey(b)) || a.savedAt.localeCompare(b.savedAt));
function paramDateLabel(c, s) {
    const same = sortedParamSets(c).filter(x => x.date === s.date);
    const i = same.findIndex(x => x.id === s.id);
    return ruDateShort(s.date) + (i > 0 ? "-" + (i + 1) : "");
}
const selParamSet = (c) => (c.params || []).find(s => s.id === c.paramSel);
function paramBufValues(c) {
    const out = {};
    for (const f of paramHistFields()) {
        const v = c.values[f.code];
        if (v !== undefined && isFilled(f, v))
            out[f.code] = JSON.parse(JSON.stringify(v));
    }
    return out;
}
function loadParamBuf(c, values) {
    for (const f of paramHistFields())
        delete c.values[f.code];
    for (const [k, v] of Object.entries(values))
        if (isParamHistCode(k))
            c.values[k] = JSON.parse(JSON.stringify(v));
}
function paramDirty(c) {
    const s = selParamSet(c), buf = paramBufValues(c), m = c.paramMeta || { date: "" };
    if (!s)
        return Object.keys(buf).length > 0;
    return !sameVals(buf, s.values) || m.date !== s.date || (m.time || "") !== (s.time || "");
}
function migrateParams(c) {
    if (c.params)
        return false;
    c.params = [];
    const buf = paramBufValues(c);
    if (!Object.keys(buf).length) {
        c.paramSel = "";
        c.paramMeta = { date: todayIso() };
        return true;
    }
    const date = (c.updatedAt || c.createdAt || new Date().toISOString()).slice(0, 10);
    const s = { id: "p" + Date.now().toString(36), date, values: buf, savedAt: new Date().toISOString() };
    c.params.push(s);
    c.paramSel = s.id;
    c.paramMeta = { date };
    return true;
}
function paramDatesHtml(c) {
    const sets = sortedParamSets(c), sel = selParamSet(c);
    const chips = sets.map(s => {
        const n = Object.keys(s.values).length;
        const label = paramDateLabel(c, s);
        const chipTitle = I18n.t("params.chip.title", "замеры от {date}{time} · показателей: {n}", { date: ruDate(s.date), time: s.time ? " " + s.time : "", n });
        return `<button type="button" class="ld-chip${s.id === c.paramSel ? " on" : ""}" data-pd="${esc(s.id)}" title="${esc(chipTitle)}"><span class="ld-txt">${esc(label)}${s.time ? `<small>${esc(s.time)}</small>` : ""}</span></button>`;
    }).join("");
    const cap = sel
        ? `${esc(I18n.t("params.cap.from", "Замеры от"))} <b>${esc(paramDateLabel(c, sel))}${sel.time ? " " + esc(sel.time) : ""}</b>`
        : `<b>${esc(I18n.t("params.cap.new", "Новые замеры"))}</b> — ${esc(I18n.t("params.cap.new_hint", "замеры по дате; осмотр — в слайдерах"))}`;
    const tip = I18n.t("params.new_title", "Добавить параметры");
    return `<div class="lab-dates"><button type="button" class="btn n-icon ld-new${sel ? "" : " on"}" data-pd="" title="${esc(tip)}" aria-label="${esc(tip)}">${ICON_PLUS}</button>
    <div class="ld-scroll" id="pdscroll">${chips || `<span class="muted ld-none">${esc(I18n.t("params.none_saved", "сохранённых замеров пока нет"))}</span>`}</div></div>
    <p class="ld-cap">${cap} <span class="ld-state" id="pdstate"></span></p>`;
}
function paramSaveHtml(c) {
    const sel = selParamSet(c), m = c.paramMeta || { date: todayIso() };
    const dirty = paramDirty(c);
    return `<div class="lab-save" id="paramsave">
    <label>${esc(I18n.t("params.date", "Дата"))} <input type="date" name="psdate" value="${esc(m.date || "")}" required></label>
    <label>${esc(I18n.t("params.time", "Время"))} <input type="time" name="pstime" value="${esc(m.time || "")}"></label>
    <span class="ls-msg" id="psmsg" aria-live="polite"></span>
    <span class="ls-btns">${sel ? `<button type="button" class="btn danger" data-ps="del">${esc(I18n.t("params.delete_set", "Удалить эти замеры"))}</button>` : ""}<button type="button" class="btn${dirty ? " primary" : ""}" data-ps="save">${esc(sel ? I18n.t("params.save_changes", "Сохранить изменения") : I18n.t("params.save", "Сохранить замеры"))}</button></span>
    <div class="ls-ask" id="psask" hidden></div>
  </div>`;
}
/** Мягкие типы исследований — без жёсткой таксономии; название и текст свободные. */
const STUDY_KINDS = [
    ["", "тип не указан"],
    ["us", "УЗИ"],
    ["mri", "МРТ"],
    ["ct", "КТ"],
    ["xray", "Рентген"],
    ["ecg", "ЭКГ"],
    ["endo", "Эндоскопия"],
    ["other", "Другое"],
];
const studyKindLabel = (k, fb) => I18n.t("studies.kind." + (k || "none"), fb);
const sortedStudies = (c) => [...(c.studies || [])].sort((a, b) => (b.date || "").localeCompare(a.date || "") || b.savedAt.localeCompare(a.savedAt));
function studiesAiHtml() {
    const rec = recognizer();
    const tab = lsGet(STUDY_AI_TAB_KEY) === "manual" ? "manual" : "auto";
    const gate = Settings.blocked() ? Settings.gateHtml() : "";
    const m = rec && (rec.conf.models || []).find(x => x.id === rec.model);
    const auto = gate ? `<div data-sai-gate>${gate}</div>` : rec ? `
      ${m && !m.caps.includes("vision") ? `<p class="err">${esc(I18n.t("studies.ai.no_vision", "У этой модели нет пометки «понимает фото» — выберите другую в Настройки → Агенты → «Распознавание анализов по фото»."))}</p>` : ""}
      <div class="dropzone" data-sai-drop>
        <div class="dz-row"><label class="btn primary dz-pick">${esc(I18n.t("studies.ai.pick_photos", "Выбрать фото заключений"))}<input type="file" data-sai-pick multiple accept="image/*,application/pdf" hidden></label>
        <span class="muted">${esc(I18n.t("studies.ai.drop_hint", "или перетащите сюда, или вставьте картинку (Ctrl+V)"))}</span></div>
        <div class="ai-thumbs" data-sai-thumbs></div>
      </div>
      <div class="grp"><button type="button" class="btn primary" data-sai-act="send" disabled>${esc(I18n.t("studies.ai.recognize", "Распознать"))}</button><button type="button" class="btn" data-sai-act="abort" hidden>${esc(I18n.t("studies.ai.abort", "Отменить"))}</button><span class="muted ai-wait" data-sai-wait></span></div>
      <details class="ai-raw" data-sai-raw hidden><summary>${esc(I18n.t("studies.ai.raw_summary", "Ответ ИИ целиком"))}</summary><pre data-sai-rawtext></pre></details>`
        : `<p class="ai-lead">${I18n.t("studies.ai.not_configured_lead", "Распознавание не настроено. Подключите провайдера в <a href=\"#/settings/providers\">Настройки → Провайдеры</a> и выберите его в <a href=\"#/settings/agents\">Настройки → Агенты → «Распознавание анализов по фото»</a>. Без провайдера — вкладка «Вручную».")}</p>`;
    return `<div class="ai study-ai" data-sai>
    <div class="ai-tabs" role="tablist">
      <button type="button" role="tab" data-sai-tab="auto" aria-selected="${tab === "auto"}" class="${tab === "auto" ? "on" : ""}">${esc(I18n.t("studies.ai.tab_auto", "Распознать"))}</button>
      <button type="button" role="tab" data-sai-tab="manual" aria-selected="${tab === "manual"}" class="${tab === "manual" ? "on" : ""}">${esc(I18n.t("studies.ai.tab_manual", "Вручную через любой ИИ"))}</button>
    </div>
    <div class="ai-pane" data-sai-pane="auto"${tab === "auto" ? "" : " hidden"}>${auto}</div>
    <div class="ai-pane" data-sai-pane="manual"${tab === "manual" ? "" : " hidden"}>
      <p class="ai-lead">${esc(I18n.t("studies.ai.manual_lead", "Скопируйте промпт, отправьте вместе с фото в любой ИИ, вставьте ответ сюда."))}</p>
      <div class="grp"><button type="button" class="btn primary" data-sai-act="copy">${esc(I18n.t("studies.ai.copy_prompt", "Скопировать промпт"))}</button><button type="button" class="btn" data-sai-act="download">${esc(I18n.t("studies.ai.download_txt", "Скачать .txt"))}</button></div>
      <textarea data-sai-text rows="4" spellcheck="false" placeholder='{ "format": "electrodoctor-studies", "version": 1, "studies": [ … ] }' aria-label="${esc(I18n.t("studies.ai.response_aria", "Ответ ИИ"))}"></textarea>
      <div class="grp"><button type="button" class="btn primary" data-sai-act="parse">${esc(I18n.t("studies.ai.parse", "Разобрать ответ"))}</button><label class="btn">${esc(I18n.t("studies.ai.upload_json", "Загрузить .json"))}<input type="file" data-sai-file accept=".json,.txt,application/json,text/plain" hidden></label></div>
    </div>
    <div class="ai-msg" data-sai-msg aria-live="polite"></div>
    <div data-sai-preview></div>
  </div>`;
}
function studiesAiPreviewHtml(drafts) {
    const kindOf = (k) => {
        const pair = AIStudy.KINDS.find(x => x[0] === k) || STUDY_KINDS.find(x => x[0] === k) || ["", "тип не указан"];
        return studyKindLabel(pair[0], pair[1]);
    };
    const n = drafts.filter(d => d.apply).length;
    return `<div class="ai-preview">
    <h3>${esc(I18n.t("studies.found_title", "Найдено исследований: {n}", { n: drafts.length }))}</h3>
    <p class="muted">${esc(I18n.t("studies.preview_hint", "Проверьте текст со своим бланком. Отмеченное добавится на вкладку «Исследования»."))}</p>
    <div class="study-ai-list">${drafts.map((d, i) => `
      <label class="study-ai-item st-${d.uncertain ? "uncertain" : "ok"}">
        <input type="checkbox" data-sai-row="${i}"${d.apply ? " checked" : ""}>
        <span class="study-ai-meta"><b>${esc(d.title || I18n.t("studies.default_title", "Исследование"))}</b>
          <small class="muted">${esc([d.date || I18n.t("common.date.none", "без даты"), kindOf(d.kind)].filter(Boolean).join(" · "))}</small>
          ${d.note ? `<small class="err">${esc(d.note)}</small>` : ""}
        </span>
        <pre class="study-ai-body">${esc(d.text || I18n.t("studies.text_empty", "(текст пуст)"))}</pre>
      </label>`).join("")}</div>
    <div class="grp"><button type="button" class="btn primary" data-sai-act="apply"${n ? "" : " disabled"}>${esc(I18n.t("studies.apply_selected", "Добавить отмеченные ({n})", { n }))}</button></div>
  </div>`;
}
function studiesHtml(c) {
    if (!c.studies)
        c.studies = [];
    const list = sortedStudies(c);
    const cards = list.map(s => {
        const opts = STUDY_KINDS.map(([v, t]) => `<option value="${esc(v)}"${(s.kind || "") === v ? " selected" : ""}>${esc(studyKindLabel(v, t))}</option>`).join("");
        return `<article class="study-card" data-study="${esc(s.id)}">
      <div class="study-row">
        <label>${esc(I18n.t("studies.date", "Дата"))} <input type="date" data-sf="date" value="${esc(s.date || "")}"></label>
        <label>${esc(I18n.t("studies.type", "Тип"))} <select data-sf="kind">${opts}</select></label>
        <button type="button" class="btn danger" data-study-del="${esc(s.id)}" title="${esc(I18n.t("studies.delete", "Удалить"))}">${esc(I18n.t("studies.delete", "Удалить"))}</button>
      </div>
      <label class="study-title">${esc(I18n.t("studies.title", "Название"))} <input type="text" data-sf="title" value="${esc(s.title || "")}" placeholder="${esc(I18n.t("studies.title_ph", "например: УЗИ щитовидной железы"))}"></label>
      <label class="study-text">${esc(I18n.t("studies.text", "Заключение"))} <textarea data-sf="text" rows="6" placeholder="${esc(I18n.t("studies.text_ph", "Текст с бланка или своё описание…"))}">${esc(s.text || "")}</textarea></label>
    </article>`;
    }).join("");
    const rec = recognizer();
    const recStatus = Settings.blocked()
        ? `<span class="fold-status err">${esc(I18n.t("studies.status.need_settings", "нужен доступ к настройкам"))}</span>`
        : rec
            ? `<span class="fold-status muted">${esc(I18n.t("studies.status.recognizer", "Распознаёт:"))} <b>${esc(rec.preset.name)}${rec.model ? " · " + esc(rec.model) : ""}</b> · <a href="#/settings/agents">${esc(I18n.t("studies.status.settings_link", "настройки"))}</a></span>`
            : `<span class="fold-status err">${esc(I18n.t("studies.status.not_configured", "распознавание не настроено"))}</span>`;
    return `<div class="studies" id="studies">
    <details class="fold study-ai-fold" data-fold="studies.ai">
      <summary><span class="fold-title">${esc(I18n.t("studies.ai_fold", "Загрузить через ИИ"))}</span>${recStatus}<span class="fold-chev" aria-hidden="true"></span></summary>
      <div class="fold-body">${studiesAiHtml()}</div>
    </details>
    <div class="studies-head">
      <p class="muted">${esc(I18n.t("studies.lead", "УЗИ, МРТ, КТ, рентген, ЭКГ и любые другие заключения — дата, тип по желанию, название и текст. Жёстких групп нет: тип только подсказка."))}</p>
      <button type="button" class="btn primary" id="study-add">${esc(I18n.t("studies.add", "+ Добавить исследование"))}</button>
    </div>
    ${cards || `<div class="empty">${esc(I18n.t("studies.empty", "Исследований пока нет. Добавьте вручную или распознайте бланк через ИИ."))}</div>`}
  </div>`;
}
function renderClient(id, stepId) {
    renderNav();
    const c = getClient(id) || drafts[id];
    if (!c) {
        view.innerHTML = `<p>${esc(I18n.t("client.not_found", "Клиент не найден."))} <a href="#/clients">${esc(I18n.t("client.to_list", "К списку"))}</a></p>`;
        return;
    }
    const si = Math.max(0, STEPS.findIndex(s => s.id === stepId));
    const step = STEPS[si];
    const isNew = !getClient(id);
    let migrated = false;
    if (migrateLabs(c))
        migrated = true;
    if (migrateParams(c))
        migrated = true;
    if (c.examFills?.length && ExamPick.migrateExamFills(c.examFills))
        migrated = true;
    if (ensureExamSel(c))
        migrated = true;
    if (migrated && getClient(id)) {
        const data = loadAll();
        data.clients[id] = c;
        saveAll(data);
    }
    const labs = step.id === "labs";
    const params = step.id === "params";
    const studies = step.id === "studies";
    const expTip = I18n.t("client.export", "Выгрузить");
    const impTip = I18n.t("client.import", "Загрузить");
    view.innerHTML = `
    <div class="head">
      <h1 id="title">${esc(isNew && !c.values.NAME ? I18n.t("client.new", "Новый клиент") : displayName(c))}</h1>
      <div class="head-actions">
        <button type="button" class="btn n-icon" id="export" ${isNew ? "disabled" : ""} title="${esc(expTip)}" aria-label="${esc(expTip)}">${ICON_UP}</button>
        <button type="button" class="btn n-icon" id="import" title="${esc(impTip)}" aria-label="${esc(impTip)}">${ICON_DOWN}</button>
        <input type="file" id="import-file" accept=".csv,.md,.markdown,.txt,text/csv,text/markdown,text/plain" hidden>
      </div>
    </div>
    <div class="steps" role="tablist">${STEPS.map((s, i) => {
        const p = progress(c, s);
        const full = p.total && p.filled === p.total;
        return `<a class="step${i === si ? " on" : ""}${full && i !== si ? " full" : ""}" role="tab" aria-selected="${i === si}" href="#/client/${esc(id)}/${s.id}"${full ? ` title="${esc(I18n.t("step.full", "всё заполнено"))}"` : ""}>${esc(stepTitle(s))}</a>`;
    }).join("")}</div>
    ${labs ? `<div class="card lab-top" id="labtop">${labDatesHtml(c)}</div>` : ""}
    ${params && hasParamHist() ? `<div class="card lab-top" id="paramtop">${paramDatesHtml(c)}</div>` : ""}
    ${params ? `<div class="card lab-top" id="examtop">${examDatesHtml(c)}</div>` : ""}
    <div class="card" id="form">${labs ? labSheetHtml(c) + labSaveHtml(c)
        : studies ? studiesHtml(c)
            : step.sections.length ? (params ? paramsExamTopHtml(c) : "") + step.sections.map(sec => sectionHtml(step, sec, c)).join("")
                : step.id === "diagnoses" ? `<div id="dxtab"><p class="muted">${esc(I18n.t("client.dx.loading", "Считаю вероятности диагнозов…"))}</p></div>`
                    : step.id === "other" ? `<div class="other-tab">
          <h2>${esc(I18n.t("client.other.title", "Прочее"))}</h2>
          <p class="muted">${esc(I18n.t("client.other.lead"))}</p>
          <div class="other-danger">
            <button type="button" class="btn danger" id="del" ${isNew ? "disabled" : ""}>${esc(I18n.t("client.other.delete", "Удалить пациента"))}</button>
            <p class="muted">${esc(I18n.t("client.other.delete_hint"))}</p>
          </div>
        </div>`
                        : `<div class="empty">${esc(I18n.t("step.empty", "Этап «{title}»: поля пока не заданы.", { title: stepTitle(step) }))}<br><small>${esc(I18n.t("step.empty_hint"))}</small></div>`}
      ${params && hasParamHist() ? paramSaveHtml(c) : ""}
      ${params ? examSaveHtml(c) : ""}
    </div>
    <div class="nav2">
      ${si > 0 ? `<a class="btn" href="#/client/${esc(id)}/${STEPS[si - 1].id}">← ${esc(stepName(si - 1))}</a>` : "<span></span>"}
      ${si < STEPS.length - 1 ? `<a class="btn primary" href="#/client/${esc(id)}/${STEPS[si + 1].id}">${esc(stepName(si + 1))} →</a>` : "<span></span>"}
    </div>`;
    let timer;
    const save = () => {
        compute(c);
        const bmi = $('[data-code="BMI"]');
        if (bmi)
            bmi.value = c.values.BMI == null ? "" : String(c.values.BMI);
        if (!isFilled(null, c.values.NAME) && !getClient(id)) {
            flashSaved(false, I18n.t("client.need_name", "Заполните имя, чтобы сохранить"));
            return;
        }
        const written = putClient(c);
        delete drafts[id];
        $("#title").textContent = displayName(c);
        ["export", "del"].forEach(b => { const el = document.querySelector("#" + b); if (el)
            el.disabled = false; });
        if (!storageOk)
            flashSaved(false, I18n.t("client.saved_fail", "Не сохраняется в браузере — выгрузите файл"));
        else
            flashSaved(true);
        written.then(folder => {
            if (folder)
                flashSaved(true, I18n.t("nav.saved_ok", "Сохранено") + " · " + I18n.t("clients.store.status_folder", "в папке «{name}»", { name: FS.state.name }));
            else if (FS.ready() && folderErr)
                flashSaved(false, I18n.t("client.folder_fail", "В папку не записалось: {err}", { err: folderErr }));
        });
        document.querySelectorAll(".step").forEach((el, i) => {
            const p = progress(c, STEPS[i]);
            el.classList.toggle("full", !!p.total && p.filled === p.total && i !== si);
        });
        for (const sec of step.sections) { // «заполнено N из M» на свёрнутых блоках
            const st = sec.fold && sec.id ? document.querySelector(`[data-fold="${step.id}.${sec.id}"] .fold-status`) : null;
            if (st)
                st.innerHTML = foldStatusHtml(sec, c);
        }
    };
    const set = (code, v) => {
        if (v === "" || v == null)
            delete c.values[code];
        else
            c.values[code] = v;
        clearTimeout(timer);
        timer = setTimeout(save, 250);
        if (labs)
            labState();
        if (params)
            paramState();
    };
    // Состояние бланка анализов: сохранён или есть изменения
    const labState = () => {
        const dirty = labDirty(c);
        const saveBtn = document.querySelector("#labsave [data-ls=save]");
        if (saveBtn)
            saveBtn.classList.toggle("primary", dirty);
    };
    const paramState = () => {
        const dirty = paramDirty(c), has = Object.keys(paramBufValues(c)).length > 0;
        const st = document.getElementById("pdstate");
        if (st) {
            st.className = "ld-state" + (dirty ? " dirty" : "");
            st.textContent = dirty ? (selParamSet(c) ? I18n.t("params.state.dirty_saved", "· есть несохранённые изменения") : has ? I18n.t("params.state.dirty_new", "· не сохранены") : "") : selParamSet(c) ? I18n.t("params.state.saved", "· сохранено") : "";
        }
        const saveBtn = document.querySelector("#paramsave [data-ps=save]");
        if (saveBtn)
            saveBtn.classList.toggle("primary", dirty);
    };
    const fieldByCode = (code) => {
        if (!code)
            return undefined;
        if (labs)
            return Labs.resolveField(code, LAB_FIELDS.find(x => x.code === code)) || undefined;
        return fieldsOf(step).find(x => x.code === code);
    };
    const form = $("#form");
    form.addEventListener("input", ev => {
        const el = ev.target;
        if (el.dataset.row !== undefined)
            return readTable(el.closest("[data-table]"));
        if (!el.dataset.code)
            return;
        const f = fieldByCode(el.dataset.code);
        if (el.dataset.slider) {
            el.removeAttribute("data-empty");
            const n = Number(el.value);
            set(el.dataset.code, n);
            const val = form.querySelector(`[data-slider-val="${el.dataset.code}"]`);
            if (val)
                val.textContent = String(n);
            el.setAttribute("aria-valuenow", String(n));
            return;
        }
        const v = f && f.type === "number" && el.value !== "" ? Number(el.value) : el.value;
        set(el.dataset.code, v);
        const dev = form.querySelector(`[data-dev="${el.dataset.code}"]`);
        if (dev) {
            const d = Norms.deviation(el.dataset.code, v, c);
            dev.textContent = d.text;
            dev.className = "dev " + d.cls;
        }
        const crit = form.querySelector(`[data-crit="${el.dataset.code}"]`);
        if (crit) {
            const k = Norms.criticality(el.dataset.code, v, c);
            crit.textContent = k.text;
            crit.className = "crit " + k.cls;
            crit.title = k.tip;
        }
    });
    form.addEventListener("click", ev => {
        const clr = ev.target.closest("[data-slider-clear]");
        if (!clr)
            return;
        const code = clr.dataset.sliderClear;
        set(code, "");
        const range = form.querySelector(`input[data-code="${code}"][data-slider]`);
        if (range) {
            range.value = String(range.min || "0");
            range.setAttribute("data-empty", "1");
            range.setAttribute("aria-valuenow", range.value);
        }
        const val = form.querySelector(`[data-slider-val="${code}"]`);
        if (val)
            val.textContent = "";
    });
    if (labs) {
        bindLabs();
        bindExtra();
    }
    if (params) {
        if (hasParamHist())
            bindParams();
        bindExam();
        bindTalk("params");
        // цвета чипов осмотра считают ready-признаки из signs.json
        if (!Object.keys(Sg.FILE_SIGNS).length) {
            Sg.loadSigns().then(() => {
                if (location.hash === `#/client/${id}/params`)
                    renderClient(id, "params");
            });
        }
    }
    if (studies)
        bindStudies();
    if (step.id === "general") {
        bindComplaints();
        bindTalk("general");
    }
    if (step.id === "diagnoses")
        Dx.ready().then(err => drawDxTab(c, err));
    function bindStudies() {
        const box = document.getElementById("studies");
        if (!box)
            return;
        if (!c.studies)
            c.studies = [];
        const redraw = () => {
            box.outerHTML = studiesHtml(c);
            bindStudies();
            document.querySelectorAll(".step").forEach((el, i) => {
                const p = progress(c, STEPS[i]);
                el.classList.toggle("full", !!p.total && p.filled === p.total && i !== si);
            });
        };
        const touch = () => { clearTimeout(timer); timer = setTimeout(save, 250); };
        box.querySelector("#study-add")?.addEventListener("click", () => {
            const s = {
                id: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
                date: todayIso(), kind: "", title: "", text: "", savedAt: new Date().toISOString(),
            };
            c.studies.unshift(s);
            clearTimeout(timer);
            save();
            redraw();
        });
        box.addEventListener("click", ev => {
            const del = ev.target.closest("[data-study-del]");
            if (!del)
                return;
            const id = del.getAttribute("data-study-del") || "";
            if (!confirm(I18n.t("studies.confirm_delete", "Удалить это исследование?")))
                return;
            c.studies = (c.studies || []).filter(x => x.id !== id);
            clearTimeout(timer);
            save();
            redraw();
        });
        box.addEventListener("input", ev => {
            const t = ev.target;
            const card = t.closest("[data-study]");
            if (!card)
                return;
            const s = (c.studies || []).find(x => x.id === card.dataset.study);
            if (!s)
                return;
            const field = t.dataset.sf;
            if (field === "date")
                s.date = t.value;
            else if (field === "kind")
                s.kind = t.value;
            else if (field === "title")
                s.title = t.value;
            else if (field === "text")
                s.text = t.value;
            else
                return;
            s.savedAt = new Date().toISOString();
            touch();
        });
        box.addEventListener("change", ev => {
            const t = ev.target;
            if (!(t instanceof HTMLSelectElement) && !(t instanceof HTMLInputElement && t.type === "date"))
                return;
            const card = t.closest("[data-study]");
            if (!card)
                return;
            const s = (c.studies || []).find(x => x.id === card.dataset.study);
            if (!s)
                return;
            const field = t.dataset.sf;
            if (field === "date")
                s.date = t.value;
            else if (field === "kind")
                s.kind = t.value;
            else
                return;
            s.savedAt = new Date().toISOString();
            touch();
        });
        bindStudiesAi(box, () => { clearTimeout(timer); save(); redraw(); });
    }
    function bindStudiesAi(root, onAdded) {
        const ai = root.querySelector("[data-sai]");
        if (!ai)
            return;
        const text = ai.querySelector("[data-sai-text]");
        const msg = ai.querySelector("[data-sai-msg]");
        const preview = ai.querySelector("[data-sai-preview]");
        let drafts = [];
        const say = (t, ok = false) => { msg.className = "ai-msg" + (t ? (ok ? " ok" : " err") : ""); msg.textContent = t; };
        const show = (list) => {
            drafts = list;
            preview.innerHTML = studiesAiPreviewHtml(drafts);
        };
        const run = (src) => {
            try {
                const parsed = AIStudy.parse(src);
                show(parsed.studies);
                say(I18n.t("studies.msg.found", "Найдено исследований: {n}. Отметьте нужные и добавьте.", { n: parsed.studies.length }), true);
            }
            catch (e) {
                drafts = [];
                preview.innerHTML = "";
                say((e instanceof Error && e.message) || String(e));
            }
        };
        ai.querySelectorAll("[data-sai-tab]").forEach(b => b.addEventListener("click", () => {
            const tab = b.dataset.saiTab || "auto";
            lsSet(STUDY_AI_TAB_KEY, tab);
            ai.querySelectorAll("[data-sai-tab]").forEach(x => {
                const on = x === b;
                x.classList.toggle("on", on);
                x.setAttribute("aria-selected", String(on));
            });
            ai.querySelectorAll("[data-sai-pane]").forEach(p => { p.hidden = p.dataset.saiPane !== tab; });
        }));
        const gateBox = ai.querySelector("[data-sai-gate]");
        if (gateBox)
            Settings.bindGate(gateBox, () => renderClient(id, "studies"));
        ai.addEventListener("click", async (ev) => {
            const t = ev.target.closest("[data-sai-act]");
            if (!t)
                return;
            const act = t.dataset.saiAct;
            if (act === "copy") {
                try {
                    await navigator.clipboard.writeText(AIStudy.buildPrompt());
                    say(I18n.t("studies.msg.copy_ok", "Промпт скопирован."), true);
                }
                catch {
                    say(I18n.t("studies.msg.copy_fail", "Не удалось скопировать — скачайте .txt."));
                }
                return;
            }
            if (act === "download") {
                const blob = new Blob([AIStudy.buildPrompt()], { type: "text/plain;charset=utf-8" });
                const a = document.createElement("a");
                a.href = URL.createObjectURL(blob);
                a.download = "промпт-исследования.txt";
                a.click();
                setTimeout(() => URL.revokeObjectURL(a.href), 2000);
                return;
            }
            if (act === "parse") {
                if (!text || !text.value.trim()) {
                    say(I18n.t("studies.msg.paste_response", "Вставьте ответ ИИ."));
                    return;
                }
                run(text.value);
                return;
            }
            if (act === "apply") {
                const chosen = drafts.filter(d => d.apply);
                if (!chosen.length) {
                    say(I18n.t("studies.msg.none_checked", "Ничего не отмечено."));
                    return;
                }
                if (!c.studies)
                    c.studies = [];
                c.studies.unshift(...AIStudy.toStudies(chosen));
                say(I18n.t("studies.msg.added", "Добавлено исследований: {n}.", { n: chosen.length }), true);
                onAdded();
                return;
            }
        });
        preview.addEventListener("change", ev => {
            const inp = ev.target.closest("input[data-sai-row]");
            if (!inp)
                return;
            const i = Number(inp.dataset.saiRow);
            if (!drafts[i])
                return;
            drafts[i].apply = inp.checked;
            const n = drafts.filter(d => d.apply).length;
            const b = preview.querySelector('[data-sai-act="apply"]');
            if (b) {
                b.textContent = I18n.t("studies.apply_selected", "Добавить отмеченные ({n})", { n });
                b.disabled = !n;
            }
        });
        const fileInput = ai.querySelector("[data-sai-file]");
        if (fileInput)
            fileInput.addEventListener("change", async () => {
                const f = fileInput.files && fileInput.files[0];
                if (!f)
                    return;
                try {
                    const src = await f.text();
                    if (text)
                        text.value = src;
                    run(src);
                }
                catch (e) {
                    say((e instanceof Error && e.message) || String(e));
                }
                fileInput.value = "";
            });
        const drop = ai.querySelector("[data-sai-drop]");
        if (!drop)
            return;
        const pick = drop.querySelector("[data-sai-pick]");
        const thumbs = ai.querySelector("[data-sai-thumbs]");
        const sendBtn = ai.querySelector('[data-sai-act="send"]');
        const abortBtn = ai.querySelector('[data-sai-act="abort"]');
        const wait = ai.querySelector("[data-sai-wait]");
        const raw = ai.querySelector("[data-sai-raw]");
        const rawText = ai.querySelector("[data-sai-rawtext]");
        const picked = [];
        let ctrl = null;
        const drawThumbs = () => {
            thumbs.innerHTML = picked.map((p, i) => `<figure class="ai-thumb">${p.file.type === "application/pdf" ? `<span class="ai-pdf">PDF</span>` : `<img src="${p.url}" alt="">`}<figcaption title="${esc(p.file.name)}">${esc(p.file.name || I18n.t("studies.thumb.image", "картинка"))}</figcaption><button type="button" class="btn danger" data-sai-rm="${i}" aria-label="${esc(I18n.t("common.remove", "убрать"))}">×</button></figure>`).join("");
            sendBtn.disabled = !picked.length || !!ctrl;
        };
        const addPicked = (list) => {
            const prov = recognizer();
            const bad = [];
            for (const f of [...list]) {
                const pdf = f.type === "application/pdf";
                if (!(f.type.startsWith("image/") || pdf) || f.size > 30 * 1024 * 1024) {
                    bad.push(f.name || "файл");
                    continue;
                }
                if (pdf && prov && !Call.takesPdf(prov.preset)) {
                    bad.push((f.name || "PDF") + " (этот провайдер не принимает PDF — снимок страницы)");
                    continue;
                }
                picked.push({ file: f, url: pdf ? "" : URL.createObjectURL(f) });
            }
            drawThumbs();
            if (bad.length)
                say(I18n.t("studies.msg.not_added", "Не добавлено: {list}.", { list: bad.join(", ") }));
            else
                say("");
        };
        pick.addEventListener("change", () => { if (pick.files)
            addPicked(pick.files); pick.value = ""; });
        drop.addEventListener("dragover", ev => { ev.preventDefault(); drop.classList.add("drag"); });
        drop.addEventListener("dragleave", () => drop.classList.remove("drag"));
        drop.addEventListener("drop", ev => { ev.preventDefault(); drop.classList.remove("drag"); if (ev.dataTransfer)
            addPicked(ev.dataTransfer.files); });
        thumbs.addEventListener("click", ev => {
            const b = ev.target.closest("[data-sai-rm]");
            if (!b)
                return;
            const [p] = picked.splice(Number(b.dataset.saiRm), 1);
            if (p && p.url)
                URL.revokeObjectURL(p.url);
            drawThumbs();
        });
        const onPaste = (ev) => {
            if (!document.body.contains(drop)) {
                document.removeEventListener("paste", onPaste);
                return;
            }
            if (drop.closest("[data-sai-pane]").hidden)
                return;
            const files = [...(ev.clipboardData?.files || [])];
            if (files.length) {
                ev.preventDefault();
                addPicked(files);
            }
        };
        document.addEventListener("paste", onPaste);
        abortBtn.addEventListener("click", () => { if (ctrl)
            ctrl.abort(); });
        sendBtn.addEventListener("click", async () => {
            const prov = recognizer();
            if (!prov) {
                say(I18n.t("studies.msg.not_configured", "Распознавание не настроено — Настройки → Агенты."));
                return;
            }
            ctrl = new AbortController();
            sendBtn.disabled = true;
            abortBtn.hidden = false;
            preview.innerHTML = "";
            raw.hidden = true;
            say("");
            wait.textContent = I18n.t("studies.msg.sending", "Отправляю в {name}… обычно 10–60 секунд.", { name: prov.preset.name });
            try {
                const files = await Promise.all(picked.map(p => Call.prepare(p.file)));
                const answer = await Call.recognize({
                    preset: prov.preset, conf: prov.conf, model: prov.model,
                    prompt: AIStudy.buildPrompt(), files, signal: ctrl.signal,
                });
                rawText.textContent = answer;
                raw.hidden = false;
                Settings.setCheck(prov.preset.id, true);
                if (text)
                    text.value = answer;
                run(answer);
            }
            catch (e) {
                say((e instanceof Error && e.message) || String(e));
            }
            finally {
                ctrl = null;
                abortBtn.hidden = true;
                wait.textContent = "";
                drawThumbs();
            }
        });
    }
    function bindComplaints() {
        const list = document.getElementById("cmplist");
        if (!list)
            return;
        const refresh = () => { list.innerHTML = Cmp.complaintsListHtml(c); };
        list.addEventListener("click", ev => {
            const b = ev.target.closest("[data-cmp]");
            if (!b)
                return;
            const def = Cmp.COMPLAINTS.find(d => d.id === b.dataset.cmp);
            if (!def)
                return;
            Cmp.openComplaintDialog(c, def, () => {
                clearTimeout(timer);
                save();
                refresh();
            });
        });
    }
    /** Подтянуть видимые поля (и чипы жалоб на «Общем») после правок из чата с доктором. */
    function syncTalkFields(stepId) {
        for (const f of Talk.talkFields(STEPS)) {
            const v = c.values[f.code];
            const s = v === undefined || v === null || v === "" ? "" : String(v);
            const radios = form.querySelectorAll(`input[type=radio][data-code="${f.code}"]`);
            if (radios.length) {
                radios.forEach(r => { r.checked = r.value === s; });
            }
            else {
                const el = form.querySelector(`[data-code="${f.code}"]`);
                if (el && el.value !== s) {
                    if (f.type === "slider") {
                        const range = el;
                        const empty = s === "";
                        range.value = empty ? String(range.min || "0") : s;
                        if (empty)
                            range.setAttribute("data-empty", "1");
                        else
                            range.removeAttribute("data-empty");
                        const val = form.querySelector(`[data-slider-val="${f.code}"]`);
                        if (val)
                            val.textContent = empty ? "" : s;
                    }
                    else
                        el.value = s;
                }
            }
            const seg = form.querySelector(`[data-choice="${f.code}"]`);
            if (seg) {
                seg.querySelectorAll("button").forEach(b => {
                    const bv = b.dataset.v ?? "";
                    b.classList.toggle("on", bv === s);
                });
            }
        }
        if (stepId === "general") {
            const list = document.getElementById("cmplist");
            if (list)
                list.innerHTML = Cmp.complaintsListHtml(c);
            const title = document.getElementById("title");
            if (title)
                title.textContent = (!getClient(id) && !c.values.NAME) ? I18n.t("client.new", "Новый клиент") : displayName(c);
        }
        if (stepId === "params")
            paramState();
    }
    function bindTalk(stepId) {
        const btn = document.getElementById("talk-doctor");
        if (!btn)
            return;
        btn.addEventListener("click", () => {
            Talk.openTalkDialog(c, {
                stepId,
                onChange: () => { clearTimeout(timer); save(); syncTalkFields(stepId); },
            });
        });
    }
    // Добавить из справочника (поиск или окно по разделам) / убрать строку
    function bindExtra() {
        const box = document.getElementById("labextra");
        if (!box)
            return;
        const q = box.querySelector("#labadd"), res = box.querySelector("#labaddres");
        const have = () => new Set(labFieldsOf(c).map(f => f.code));
        const exclude = (code) => OTHER_STEP_CODES.has(code) || have().has(code);
        const addCode = (code) => {
            (labAdded[c.id] = labAdded[c.id] || new Set()).add(code);
            labFocus = code;
            clearTimeout(timer);
            save();
            renderClient(id, step.id);
        };
        const draw = () => {
            const found = Labs.search(q.value, exclude);
            res.innerHTML = q.value.trim().length < 2 ? "" : found.length
                ? found.map(code => { const l = Labs.LABS[code]; return `<button type="button" class="lab-res" data-add="${esc(code)}"><b>${esc(l.name)}</b>${l.unit ? ` <small>${esc(l.unit)}</small>` : ""}${l.type === "qual" ? ` <small class="muted">${esc(I18n.t("labs.search_qual", "положительно / отрицательно"))}</small>` : ""}${l.aliases.length ? `<small class="muted lab-al">${esc(l.aliases.slice(0, 4).join(", "))}</small>` : ""}</button>`; }).join("")
                : `<p class="muted">${I18n.t("labs.search_none", "В справочнике ничего не нашлось. Новый анализ добавляют в <a href=\"#/settings/weights\">Настройки → Нормы и веса</a>.")}</p>`;
        };
        q.addEventListener("input", draw);
        q.addEventListener("keydown", ev => { if (ev.key === "Enter") {
            ev.preventDefault();
            const b = res.querySelector("[data-add]");
            if (b)
                b.click();
        } });
        box.querySelector("#labpick")?.addEventListener("click", () => {
            LabPick.openLabPicker({ exclude, onAdd: addCode });
        });
        box.addEventListener("click", ev => {
            const t = ev.target;
            const add = t.closest("[data-add]"), rm = t.closest("[data-rm-lab]");
            if (add)
                addCode(add.dataset.add);
            else if (rm) {
                const code = rm.dataset.rmLab;
                const name = (Labs.LABS[code] && Labs.LABS[code].name) || LAB_FIELDS.find(f => f.code === code)?.label || code;
                if (c.values[code] !== undefined && !confirm(I18n.t("labs.confirm_remove", "Убрать «{name}»? Значение в открытых анализах сотрётся.", { name })))
                    return;
                delete c.values[code];
                labAdded[c.id]?.delete(code);
                clearTimeout(timer);
                save();
                renderClient(id, step.id);
            }
        });
        focusLab();
    }
    // Открыть группу с полем, прокрутить к нему и подсветить
    function focusLab() {
        if (!labFocus)
            return;
        const code = labFocus;
        labFocus = "";
        const inp = form.querySelector(`[data-code="${code}"]`);
        if (!inp)
            return;
        const d = inp.closest("details");
        if (d && !d.open)
            d.open = true;
        const row = inp.closest(".field") || inp;
        row.scrollIntoView({ block: "center", behavior: "smooth" });
        inp.focus({ preventScroll: true });
        row.classList.remove("flash");
        void row.offsetWidth;
        row.classList.add("flash");
    }
    function bindLabs() {
        labState();
        const sc = document.getElementById("ldscroll");
        if (sc)
            sc.scrollLeft = sc.scrollWidth; // свежие — справа
        const go = (setId) => {
            if (setId === (c.labSel || ""))
                return;
            if (labDirty(c) && !confirm(I18n.t("labs.confirm_nav_unsaved", "Анализы не сохранены. Перейти без сохранения? Несохранённые изменения пропадут.")))
                return;
            const s = (c.labs || []).find(x => x.id === setId);
            loadBuf(c, s ? s.values : {});
            c.labSel = s ? s.id : "";
            c.labMeta = s ? { date: s.date, time: s.time } : { date: todayIso() };
            clearTimeout(timer);
            save();
            renderClient(id, step.id);
        };
        $("#labtop").addEventListener("click", ev => { const b = ev.target.closest("[data-ld]"); if (b)
            go(b.dataset.ld || ""); });
        document.getElementById("lab-ai-open")?.addEventListener("click", () => openLabAiDialog(c, id, () => { clearTimeout(timer); save(); }));
        const bar = $("#labsave"), msg = $("#lsmsg"), ask = $("#lsask");
        const dIn = bar.querySelector("[name=lsdate]"), tIn = bar.querySelector("[name=lstime]");
        const meta = () => { c.labMeta = { date: dIn.value, ...(tIn.value ? { time: tIn.value } : {}) }; clearTimeout(timer); timer = setTimeout(save, 250); labState(); };
        dIn.addEventListener("change", meta);
        tIn.addEventListener("change", meta);
        const finish = (s, text) => {
            c.labSel = s.id;
            c.labMeta = { date: s.date, ...(s.time ? { time: s.time } : {}) };
            loadBuf(c, s.values);
            clearTimeout(timer);
            save();
            labFlash = text;
            renderClient(id, step.id);
        };
        const write = (mode, target) => {
            const buf = bufValues(c), m = c.labMeta, now = new Date().toISOString();
            if (mode === "update" && target) {
                target.values = buf;
                target.date = m.date;
                target.time = m.time;
                target.savedAt = now;
                return finish(target, I18n.t("labs.msg.updated", "Изменения сохранены."));
            }
            if (mode === "merge" && target) {
                const vals = { ...target.values };
                for (const [k, v] of Object.entries(buf)) {
                    const old = vals[k];
                    if (Array.isArray(v) && Array.isArray(old)) { // таблицы и файлы — дописываем строки, без повторов
                        const seen = new Set(old.map(x => JSON.stringify(x)));
                        vals[k] = [...old, ...v.filter(x => !seen.has(JSON.stringify(x)))];
                    }
                    else
                        vals[k] = v;
                }
                target.values = vals;
                target.savedAt = now;
                return finish(target, I18n.t("labs.msg.merged", "Добавлено к анализам от {date}.", { date: ruDate(target.date) }));
            }
            const s = { id: "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), date: m.date, ...(m.time ? { time: m.time } : {}), values: buf, savedAt: now };
            (c.labs = c.labs || []).push(s);
            finish(s, I18n.t("labs.msg.saved", "Анализы от {date} сохранены.", { date: ruDate(s.date) }));
        };
        bar.addEventListener("click", ev => {
            const b = ev.target.closest("[data-ls]");
            if (!b)
                return;
            const act = b.dataset.ls;
            if (act === "cancel") {
                ask.hidden = true;
                return;
            }
            if (act === "merge" || act === "separate") {
                ask.hidden = true;
                return write(act === "merge" ? "merge" : "new", (c.labs || []).find(x => x.id === b.dataset.target));
            }
            if (act === "del") {
                const s = selSet(c);
                if (!s || !confirm(I18n.t("labs.confirm_delete", "Удалить анализы от {date}? Это нельзя отменить.", { date: ruDate(s.date) })))
                    return;
                c.labs = (c.labs || []).filter(x => x.id !== s.id);
                const last = sortedSets(c).pop();
                loadBuf(c, last ? last.values : {});
                c.labSel = last ? last.id : "";
                c.labMeta = last ? { date: last.date, time: last.time } : { date: todayIso() };
                clearTimeout(timer);
                save();
                labFlash = I18n.t("labs.msg.deleted", "Анализы от {date} удалены.", { date: ruDate(s.date) });
                renderClient(id, step.id);
                return;
            }
            if (act !== "save")
                return;
            if (!getClient(id) && !isFilled(null, c.values.NAME)) {
                msg.className = "ls-msg err";
                msg.textContent = I18n.t("labs.msg.need_name", "Сначала укажите имя клиента на вкладке «Общее».");
                return;
            }
            if (!dIn.value) {
                msg.className = "ls-msg err";
                msg.textContent = I18n.t("labs.msg.need_date", "Укажите дату сдачи анализов.");
                dIn.focus();
                return;
            }
            meta();
            if (!Object.keys(bufValues(c)).length) {
                msg.className = "ls-msg err";
                msg.textContent = I18n.t("labs.msg.empty", "Бланк пустой — сохранять нечего.");
                return;
            }
            const sel = selSet(c);
            if (sel)
                return write("update", sel);
            const same = (c.labs || []).find(x => x.date === dIn.value);
            if (same) {
                ask.innerHTML = `${esc(I18n.t("labs.merge.ask", "На {date} уже есть анализы.", { date: ruDate(same.date) }))} <button type="button" class="btn primary" data-ls="merge" data-target="${esc(same.id)}">${esc(I18n.t("labs.merge.add", "Добавить к ним"))}</button><button type="button" class="btn" data-ls="separate">${esc(I18n.t("labs.merge.separate", "Сохранить отдельно"))}</button><button type="button" class="btn" data-ls="cancel">${esc(I18n.t("common.cancel", "Отмена"))}</button>`;
                ask.hidden = false;
                return;
            }
            write("new");
        });
        if (labFlash) {
            msg.className = "ls-msg ok";
            msg.textContent = labFlash;
            labFlash = "";
        }
    }
    function bindExam() {
        const box = document.getElementById("examsec");
        if (!box)
            return;
        const top = document.getElementById("examtop");
        const sc = document.getElementById("edscroll");
        if (sc)
            sc.scrollLeft = sc.scrollWidth;
        const openPick = () => {
            const date = examSelDate(c);
            const time = c.examMeta?.time;
            ExamPick.openExamPicker({
                date,
                time,
                onSaved: (fill) => {
                    fill.date = date;
                    if (time)
                        fill.time = time;
                    else
                        delete fill.time;
                    if (!(c.examFills || []).some(x => x.examId === fill.examId && x.date === date)) {
                        (c.examFills = c.examFills || []).push(fill);
                    }
                    c.examSel = date;
                    c.examMeta = { date, ...(time ? { time } : {}) };
                    clearTimeout(timer);
                    save();
                    renderClient(id, step.id);
                },
            });
        };
        document.querySelectorAll("[data-exam-add]").forEach(btn => {
            btn.addEventListener("click", openPick);
        });
        (top || box).querySelectorAll("[data-ed]").forEach(btn => {
            btn.addEventListener("click", () => {
                const d = btn.dataset.ed || "";
                c.examSel = d;
                c.examMeta = d ? examMetaFromDate(c, d) : { date: todayIso() };
                clearTimeout(timer);
                save();
                renderClient(id, step.id);
            });
        });
        const saveBar = document.getElementById("examsave");
        const dIn = saveBar?.querySelector("[name=esdate]");
        const tIn = saveBar?.querySelector("[name=estime]");
        const applyExamMeta = () => {
            if (!dIn)
                return;
            const d = dIn.value || todayIso();
            const t = tIn?.value || "";
            const old = examSelDate(c);
            if (c.examSel) {
                for (const f of c.examFills || []) {
                    if (f.date !== old)
                        continue;
                    f.date = d;
                    if (t)
                        f.time = t;
                    else
                        delete f.time;
                }
                c.examSel = d;
            }
            c.examMeta = { date: d, ...(t ? { time: t } : {}) };
            clearTimeout(timer);
            save();
            renderClient(id, step.id);
        };
        if (dIn)
            dIn.addEventListener("change", applyExamMeta);
        if (tIn)
            tIn.addEventListener("change", applyExamMeta);
        ExamPick.bindFillSignDescs(box);
        box.querySelectorAll("a.art-link").forEach(a => {
            a.addEventListener("click", ev => ev.stopPropagation());
        });
        const persistCard = (card) => {
            const fid = card.dataset.ef;
            const fill = (c.examFills || []).find(x => x.id === fid);
            if (!fill)
                return;
            Exams.applyOwn(Settings.load().exams);
            const it = Exams.get(fill.examId);
            if (!it)
                return;
            fill.values = ExamPick.readFill(card, it);
            fill.savedAt = new Date().toISOString();
            const st = card.querySelector(".fold-status");
            if (st) {
                const summary = ExamPick.fillSummary(fill);
                st.textContent = summary === "—" ? I18n.t("params.exam.not_filled", "не заполнено") : summary;
            }
            clearTimeout(timer);
            timer = setTimeout(save, 250);
        };
        box.querySelectorAll(".fold-trail").forEach(el => {
            el.addEventListener("click", ev => {
                ev.preventDefault();
                ev.stopPropagation();
                const rm = ev.target.closest("[data-ef-rm]");
                if (!rm || !el.contains(rm))
                    return;
                const fid = rm.dataset.efRm;
                const fill = (c.examFills || []).find(x => x.id === fid);
                if (!fill)
                    return;
                Exams.applyOwn(Settings.load().exams);
                const nm = Exams.get(fill.examId)?.name || fill.name;
                if (!confirm(I18n.t("params.exam.rm_confirm", "Убрать осмотр «{name}»?", { name: nm })))
                    return;
                c.examFills = (c.examFills || []).filter(x => x.id !== fid);
                clearTimeout(timer);
                save();
                renderClient(id, step.id);
            });
        });
        box.addEventListener("input", ev => {
            const t = ev.target;
            if (t instanceof HTMLInputElement && t.type === "range")
                t.dataset.touched = "1";
            const card = t.closest("[data-ef]");
            if (!card)
                return;
            if (t instanceof HTMLInputElement && (t.dataset.line === "height" || t.dataset.line === "weight")) {
                ExamPick.syncBodyBmi(card);
            }
            if (t instanceof HTMLInputElement && (t.dataset.line === "waist" || t.dataset.line === "hips")) {
                ExamPick.syncBodyWhr(card);
            }
            persistCard(card);
        });
        box.addEventListener("change", ev => {
            const card = ev.target.closest("[data-ef]");
            if (!card)
                return;
            persistCard(card);
        });
    }
    function bindParams() {
        paramState();
        const sc = document.getElementById("pdscroll");
        if (sc)
            sc.scrollLeft = sc.scrollWidth;
        const go = (setId) => {
            if (setId === (c.paramSel || ""))
                return;
            if (paramDirty(c) && !confirm(I18n.t("params.confirm_nav_unsaved", "Замеры не сохранены. Перейти без сохранения? Несохранённые изменения пропадут.")))
                return;
            const s = (c.params || []).find(x => x.id === setId);
            loadParamBuf(c, s ? s.values : {});
            c.paramSel = s ? s.id : "";
            c.paramMeta = s ? { date: s.date, time: s.time } : { date: todayIso() };
            clearTimeout(timer);
            save();
            renderClient(id, step.id);
        };
        $("#paramtop").addEventListener("click", ev => { const b = ev.target.closest("[data-pd]"); if (b)
            go(b.dataset.pd || ""); });
        const bar = $("#paramsave"), msg = $("#psmsg"), ask = $("#psask");
        const dIn = bar.querySelector("[name=psdate]"), tIn = bar.querySelector("[name=pstime]");
        const meta = () => { c.paramMeta = { date: dIn.value, ...(tIn.value ? { time: tIn.value } : {}) }; clearTimeout(timer); timer = setTimeout(save, 250); paramState(); };
        dIn.addEventListener("change", meta);
        tIn.addEventListener("change", meta);
        const finish = (s, text) => {
            c.paramSel = s.id;
            c.paramMeta = { date: s.date, ...(s.time ? { time: s.time } : {}) };
            loadParamBuf(c, s.values);
            clearTimeout(timer);
            save();
            paramFlash = text;
            renderClient(id, step.id);
        };
        const write = (mode, target) => {
            const buf = paramBufValues(c), m = c.paramMeta, now = new Date().toISOString();
            if (mode === "update" && target) {
                target.values = buf;
                target.date = m.date;
                target.time = m.time;
                target.savedAt = now;
                return finish(target, I18n.t("params.msg.updated", "Изменения сохранены."));
            }
            if (mode === "merge" && target) {
                target.values = { ...target.values, ...buf };
                target.savedAt = now;
                return finish(target, I18n.t("params.msg.merged", "Добавлено к замерам от {date}.", { date: ruDate(target.date) }));
            }
            const s = { id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), date: m.date, ...(m.time ? { time: m.time } : {}), values: buf, savedAt: now };
            (c.params = c.params || []).push(s);
            finish(s, I18n.t("params.msg.saved", "Замеры от {date} сохранены.", { date: ruDate(s.date) }));
        };
        bar.addEventListener("click", ev => {
            const b = ev.target.closest("[data-ps]");
            if (!b)
                return;
            const act = b.dataset.ps;
            if (act === "cancel") {
                ask.hidden = true;
                return;
            }
            if (act === "merge" || act === "separate") {
                ask.hidden = true;
                return write(act === "merge" ? "merge" : "new", (c.params || []).find(x => x.id === b.dataset.target));
            }
            if (act === "del") {
                const s = selParamSet(c);
                if (!s || !confirm(I18n.t("params.confirm_delete", "Удалить замеры от {date}? Это нельзя отменить.", { date: ruDate(s.date) })))
                    return;
                c.params = (c.params || []).filter(x => x.id !== s.id);
                const last = sortedParamSets(c).pop();
                loadParamBuf(c, last ? last.values : {});
                c.paramSel = last ? last.id : "";
                c.paramMeta = last ? { date: last.date, time: last.time } : { date: todayIso() };
                clearTimeout(timer);
                save();
                paramFlash = I18n.t("params.msg.deleted", "Замеры от {date} удалены.", { date: ruDate(s.date) });
                renderClient(id, step.id);
                return;
            }
            if (act !== "save")
                return;
            if (!getClient(id) && !isFilled(null, c.values.NAME)) {
                msg.className = "ls-msg err";
                msg.textContent = I18n.t("params.msg.need_name", "Сначала укажите имя клиента на вкладке «Общее».");
                return;
            }
            if (!dIn.value) {
                msg.className = "ls-msg err";
                msg.textContent = I18n.t("params.msg.need_date", "Укажите дату замеров.");
                dIn.focus();
                return;
            }
            meta();
            if (!Object.keys(paramBufValues(c)).length) {
                msg.className = "ls-msg err";
                msg.textContent = I18n.t("params.msg.empty", "Нечего сохранять — нет показателей для замера по дате.");
                return;
            }
            const sel = selParamSet(c);
            if (sel)
                return write("update", sel);
            const same = (c.params || []).find(x => x.date === dIn.value);
            if (same) {
                ask.innerHTML = `${esc(I18n.t("params.merge.ask", "На {date} уже есть замеры.", { date: ruDate(same.date) }))} <button type="button" class="btn primary" data-ps="merge" data-target="${esc(same.id)}">${esc(I18n.t("params.merge.add", "Добавить к ним"))}</button><button type="button" class="btn" data-ps="separate">${esc(I18n.t("params.merge.separate", "Сохранить отдельно"))}</button><button type="button" class="btn" data-ps="cancel">${esc(I18n.t("common.cancel", "Отмена"))}</button>`;
                ask.hidden = false;
                return;
            }
            write("new");
        });
        if (paramFlash) {
            msg.className = "ls-msg ok";
            msg.textContent = paramFlash;
            paramFlash = "";
        }
    }
    // Сводка «Требуют внимания»: обновляется при уходе из поля; на вкладке анализов — ещё порядок и подсветка строк
    const refreshAttn = () => {
        if (labs)
            refreshLabAttnList(c);
        else {
            const box = document.getElementById("attn");
            if (box)
                box.innerHTML = attnHtml(step, c);
        }
    };
    form.addEventListener("change", ev => { if (ev.target.matches("input[type=number]"))
        refreshAttn(); });
    form.addEventListener("click", ev => {
        const row = ev.target.closest("[data-go]");
        if (!row)
            return;
        const d = row.dataset.sec ? document.querySelector(`details[data-fold="${step.id}.${row.dataset.sec}"]`) : null;
        if (d && !d.open)
            d.open = true;
        const inp = form.querySelector(`[data-code="${row.dataset.go}"]`);
        if (!inp)
            return;
        const fieldRow = inp.closest(".field");
        (fieldRow || inp).scrollIntoView({ block: "center", behavior: "smooth" });
        if (fieldRow) {
            fieldRow.classList.remove("flash");
            void fieldRow.offsetWidth;
            fieldRow.classList.add("flash");
        }
    });
    // Норма и кривая у конкретного клиента: нажатие на норму → то же окно с графиком, что в настройках
    form.addEventListener("click", ev => {
        const chip = ev.target.closest("button[data-norm]");
        if (!chip)
            return;
        const code = chip.dataset.norm;
        const f = fieldByCode(code);
        const r = Norms.resolve(code, c);
        const raw = c.values[code];
        const markValue = typeof raw === "number" && isFinite(raw) ? raw
            : (() => { const n = Number(String(raw ?? "").replace(",", ".")); return isFinite(n) ? n : undefined; })();
        Curve.openEditor({
            title: (f && f.label) || code, unit: (f && f.unit) || "", subtitle: "для клиента: " + displayName(c),
            norm: r.norm, normBase: r.general.norm, curve: r.curve, base: r.general.curve, baseLabel: "Вернуть общую кривую",
            markValue,
            onClose: (cv, isBase, nv) => {
                const norms = { ...(c.norms || {}) };
                if (nv === r.general.norm)
                    delete norms[code];
                else
                    norms[code] = nv;
                if (Object.keys(norms).length)
                    c.norms = norms;
                else
                    delete c.norms;
                const curves = { ...(c.curves || {}) };
                if (isBase)
                    delete curves[code];
                else
                    curves[code] = cv;
                if (Object.keys(curves).length)
                    c.curves = curves;
                else
                    delete c.curves;
                clearTimeout(timer);
                save();
                const cols = chip.closest(".lab-cols");
                if (cols) {
                    const tmp = document.createElement("span");
                    tmp.innerHTML = Norms.colsHtml(code, (f && f.unit) || "", c.values[code], c);
                    cols.replaceWith(tmp.firstElementChild);
                }
                refreshAttn();
                for (const sec of step.sections) {
                    const st = sec.fold && sec.id ? document.querySelector(`[data-fold="${step.id}.${sec.id}"] .fold-status`) : null;
                    if (st)
                        st.innerHTML = foldStatusHtml(sec, c);
                }
                const again = form.querySelector(`button[data-norm="${code}"]`);
                if (again)
                    again.focus();
            },
        });
    });
    form.addEventListener("click", ev => {
        const b = ev.target.closest("button");
        if (!b)
            return;
        const box = b.closest("[data-choice]");
        if (box) {
            const v = b.dataset.v;
            box.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b && v !== ""));
            if (box.classList.contains("seg") && v === "")
                b.classList.add("on");
            if (v === "")
                box.querySelectorAll("input[type=radio]").forEach(r => { r.checked = false; });
            // SEX — строки M/F; yesno/scale — числа; BUILD — slim/normal/stocky
            const val = v === "" ? "" : (box.classList.contains("sex-seg") || !/^-?\d+(\.\d+)?$/.test(v) ? v : Number(v));
            set(box.dataset.choice, val);
            return;
        }
        const tbl = b.closest("[data-table]");
        if (tbl && b.dataset.act === "add") {
            addRow(tbl);
            return;
        }
        if (tbl && b.dataset.act === "rm") {
            b.closest("tr").remove();
            readTable(tbl);
        }
    });
    function addRow(tbl) {
        const f = fieldByCode(tbl.dataset.table);
        tbl.querySelector("tbody").insertAdjacentHTML("beforeend", rowHtml(f, {}));
        tbl.querySelector("tbody tr:last-child input").focus();
    }
    function readTable(tbl) {
        const f = fieldByCode(tbl.dataset.table);
        const rows = [...tbl.querySelectorAll("tbody tr")].map(tr => {
            const r = {};
            const inputs = tr.querySelectorAll("input");
            (f.columns || []).forEach((col, i) => { r[col.key] = inputs[i].value; });
            return r;
        });
        set(f.code, rows.length ? rows : "");
    }
    // ---- фото и файлы анализов ----
    const filesField = fieldsOf(step).find(f => f.type === "files" && !f.hidden);
    const fileList = () => (filesField && Array.isArray(c.values[filesField.code]) ? c.values[filesField.code] : []);
    const redrawFiles = () => {
        const box = filesField && document.querySelector(`[data-files="${filesField.code}"] .files-list`);
        if (box)
            box.innerHTML = filesListHtml(fileList());
    };
    async function addFiles(list) {
        if (!filesField)
            return;
        if (!getClient(id)) {
            alert("Сначала укажите имя клиента на вкладке «Общее» — после этого можно добавлять файлы.");
            return;
        }
        const all = [...list];
        const bad = all.filter(f => !Files.accepted(f) || f.size > Files.MAX_SIZE);
        const status = document.querySelector(`[data-files="${filesField.code}"] .files-msg`);
        if (status)
            status.textContent = all.length > bad.length ? "Сохраняю…" : "";
        const refs = [...fileList()];
        for (const f of all) {
            if (bad.includes(f))
                continue;
            try {
                const ref = await Files.add(id, f);
                refs.push(ref);
                set(filesField.code, [...refs]);
                redrawFiles();
                FS.writeAttachment(c, ref.name, f)
                    .then(saved => { if (saved) {
                    ref.savedAs = saved;
                    set(filesField.code, [...fileList()]);
                    redrawFiles();
                } })
                    .catch(folderError);
            }
            catch (e) {
                folderError(e);
                alert("Не удалось сохранить файл «" + f.name + "»: " + ((e instanceof Error && e.message) || e));
            }
        }
        if (status)
            status.textContent = bad.length
                ? "Не добавлено: " + bad.map(f => f.name || "картинка").join(", ") + " — подходят фото и PDF до " + Files.sizeText(Files.MAX_SIZE) + "."
                : "";
    }
    if (filesField) {
        const zone = document.querySelector(`[data-files="${filesField.code}"]`);
        const input = zone.querySelector("input[type=file]");
        input.addEventListener("change", () => { if (input.files)
            addFiles(input.files).finally(() => { input.value = ""; }); });
        zone.addEventListener("dragover", ev => { ev.preventDefault(); zone.classList.add("drag"); });
        zone.addEventListener("dragleave", () => zone.classList.remove("drag"));
        zone.addEventListener("drop", ev => { ev.preventDefault(); zone.classList.remove("drag"); if (ev.dataTransfer)
            addFiles(ev.dataTransfer.files); });
        zone.addEventListener("click", ev => {
            const t = ev.target;
            const rm = t.closest("[data-rmfile]"), open = t.closest("[data-openfile]");
            if (rm) {
                const ref = fileList().find(r => r.id === rm.dataset.rmfile);
                if (!ref)
                    return;
                if (!confirm("Удалить файл «" + ref.name + "»?"))
                    return;
                Files.remove(id, ref.id).catch(e => console.error(e));
                if (ref.savedAs)
                    FS.removeAttachment(c, ref.savedAs).catch(folderError);
                const rest = fileList().filter(r => r.id !== ref.id);
                set(filesField.code, rest.length ? rest : "");
                redrawFiles();
            }
            else if (open) {
                ev.preventDefault();
                Files.get(id, open.dataset.openfile).then(blob => {
                    if (!blob) {
                        alert("Этого файла нет в браузере" + (FS.ready() ? " — посмотрите в папке клиента, подпапка «файлы анализов»." : "."));
                        return;
                    }
                    const url = URL.createObjectURL(blob);
                    window.open(url, "_blank", "noopener");
                    setTimeout(() => URL.revokeObjectURL(url), 60000);
                });
            }
        });
        // Вставка картинки из буфера обмена (Ctrl+V), пока открыта эта вкладка
        const onPaste = (ev) => {
            if (!document.body.contains(zone)) {
                document.removeEventListener("paste", onPaste);
                return;
            }
            const files = [...(ev.clipboardData?.files || [])];
            if (files.length) {
                ev.preventDefault();
                addFiles(files);
            }
        };
        document.addEventListener("paste", onPaste);
    }
    $("#export").onclick = () => openExportDialog(c);
    $("#import").onclick = () => {
        const input = $("#import-file");
        input.value = "";
        input.onchange = async () => {
            const f = input.files && input.files[0];
            if (!f)
                return;
            try {
                const text = await f.text();
                const kind = detectImportKind(f.name, text);
                if (!kind) {
                    alert("Не понял формат файла. Нужен CSV или Markdown, выгруженный из кабинета.");
                    return;
                }
                const r = kind === "csv" ? fromCSV(text) : fromMarkdown(text);
                const msg = applyImport(c, r);
                if (!msg) {
                    alert("В файле не нашлось данных для загрузки.");
                    return;
                }
                if (!isFilled(null, c.values.NAME) && !getClient(id)) {
                    alert(msg + "\n\nУкажите имя на вкладке «Общее», чтобы сохранить клиента.");
                }
                labFlash = msg;
                clearTimeout(timer);
                save();
                location.hash = "#/client/" + id + "/labs";
                renderClient(id, "labs");
            }
            catch (e) {
                alert("Не удалось прочитать файл: " + ((e instanceof Error && e.message) || e));
            }
        };
        input.click();
    };
    const delBtn = document.getElementById("del");
    if (delBtn)
        delBtn.addEventListener("click", () => {
            const inFolder = FS.ready() && c.folder ? " Подпапка «" + c.folder + "» в папке «" + FS.state.name + "» тоже будет удалена." : "";
            if (!confirm(I18n.t("client.delete_confirm", "Удалить клиента «{name}» и все его данные?", { name: displayName(c) }) + inFolder))
                return;
            deleteClient(id);
            location.hash = "#/clients";
        });
    const first = form.querySelector("input, textarea, select");
    if (first && si === 0 && !c.values.NAME)
        first.focus();
}
let labFlash = ""; // сообщение после сохранения анализов
let paramFlash = ""; // сообщение после сохранения замеров параметров
let aiFlash = ""; // сообщение после переноса, показывается на перерисованной странице
const AI_TAB_KEY = "electrodoctor.ai.tab";
const STUDY_AI_TAB_KEY = "electrodoctor.study.ai.tab";
const lsGet = (k) => { try {
    return localStorage.getItem(k) || "";
}
catch (e) { /* */
    return "";
} };
const lsSet = (k, v) => { try {
    localStorage.setItem(k, v);
}
catch (e) { /* не страшно */ } };
// Провайдер распознавания из настроек (Настройки → Агенты), если он включён, заполнен и работает из браузера
function recognizer() {
    const r = Settings.recognizerRuntime();
    return r.preset && r.conf && Settings.isReady(r.preset, r.conf) && !Call.unsupportedReason(r.preset) ? { preset: r.preset, conf: r.conf, model: r.model } : null;
}
function openLabAiDialog(c, id, save) {
    const title = I18n.t("labs.ai.btn", "Загрузить анализы через ИИ");
    const { ov, close } = openOverlayDialog(title, aiImportHtml(), "ai-import-dlg");
    const ai = ov.querySelector("[data-ai]");
    if (ai)
        bindAiImport(ai, c, id, save, close);
}
/** Привязка блока распознавания анализов (всплывающее окно). */
function bindAiImport(ai, c, id, save, close) {
    const text = ai.querySelector("[data-ai-text]");
    const msg = ai.querySelector("[data-ai-msg]");
    const preview = ai.querySelector("[data-ai-preview]");
    const fileInput = ai.querySelector("[data-ai-file]");
    let parsed = null, rows = [];
    const say = (t, ok = false) => { msg.className = "ai-msg " + (ok ? "ok" : "err"); msg.textContent = t; };
    const run = (src) => {
        preview.innerHTML = "";
        say("");
        try {
            parsed = AI.parse(src);
            rows = AI.match(parsed, STEPS);
        }
        catch (e) {
            parsed = null;
            say((e instanceof Error && e.message) || String(e));
            return;
        }
        preview.innerHTML = aiPreviewHtml(parsed, rows, c);
    };
    ai.addEventListener("click", ev => {
        const t = ev.target.closest("[data-ai-act]");
        if (!t)
            return;
        const act = t.dataset.aiAct;
        if (act === "copy") {
            const prompt = AI.buildPrompt(STEPS);
            (navigator.clipboard ? navigator.clipboard.writeText(prompt) : Promise.reject(new Error("нет доступа к буферу")))
                .then(() => say("Промпт скопирован — вставьте его в ИИ вместе с фото анализов.", true))
                .catch(() => { download("промпт-анализы.txt", prompt, "text/plain"); say("Скопировать не получилось — промпт скачан файлом.", true); });
        }
        else if (act === "download")
            download("промпт-анализы.txt", AI.buildPrompt(STEPS), "text/plain");
        else if (act === "parse")
            run(text.value);
        else if (act === "cancel") {
            preview.innerHTML = "";
            parsed = null;
        }
        else if (act === "apply" && parsed) {
            if (!getClient(id) && !isFilled(null, c.values.NAME)) {
                alert("Сначала укажите имя клиента на вкладке «Общее».");
                return;
            }
            const boxes = preview.querySelectorAll("input[data-ai-row]");
            const chosen = rows.filter((_, i) => boxes[i] && boxes[i].checked);
            if (!chosen.length) {
                say("Ничего не отмечено.");
                return;
            }
            const other = Array.isArray(c.values[AI.OTHER_CODE]) ? [...c.values[AI.OTHER_CODE]].filter(r => Object.values(r).some(x => String(x).trim())) : [];
            for (const row of chosen) {
                if (row.field)
                    c.values[row.field.code] = row.value;
                else {
                    const r = AI.otherRow(row, parsed.date);
                    if (!other.some(o => o.name === r.name && o.value === r.value))
                        other.push(r);
                }
            }
            if (other.length)
                c.values[AI.OTHER_CODE] = other;
            if (parsed.date && /^\d{4}-\d{2}-\d{2}$/.test(parsed.date) && !selSet(c))
                c.labMeta = { date: parsed.date };
            save();
            aiFlash = `Перенесено показателей: ${chosen.length}.` + (parsed.date ? ` Дата анализов: ${ruDate(parsed.date)}${selSet(c) ? "" : " — поставлена внизу, у кнопки «Сохранить»"}.` : "") + " Не забудьте сохранить анализы.";
            close();
            renderClient(id, "labs");
        }
    });
    fileInput.addEventListener("change", async () => {
        const f = fileInput.files && fileInput.files[0];
        if (!f)
            return;
        text.value = await f.text();
        fileInput.value = "";
        run(text.value);
    });
    preview.addEventListener("change", () => {
        const n = preview.querySelectorAll("input[data-ai-row]:checked").length;
        const b = preview.querySelector('[data-ai-act="apply"]');
        if (b)
            b.textContent = `Перенести отмеченные (${n})`;
    });
    const gateBox = ai.querySelector("[data-ai-gate]");
    if (gateBox)
        Settings.bindGate(gateBox, () => { close(); renderClient(id, "labs"); });
    ai.querySelectorAll("[data-ai-tab]").forEach(b => b.addEventListener("click", () => {
        const tab = b.dataset.aiTab;
        lsSet(AI_TAB_KEY, tab);
        ai.querySelectorAll("[data-ai-tab]").forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-selected", String(on)); });
        ai.querySelectorAll("[data-ai-pane]").forEach(p => { p.hidden = p.dataset.aiPane !== tab; });
    }));
    const drop = ai.querySelector("[data-ai-drop]");
    if (drop) {
        const pick = drop.querySelector("[data-ai-pick]");
        const thumbs = ai.querySelector("[data-ai-thumbs]");
        const sendBtn = ai.querySelector('[data-ai-act="send"]');
        const abortBtn = ai.querySelector('[data-ai-act="abort"]');
        const wait = ai.querySelector("[data-ai-wait]");
        const raw = ai.querySelector("[data-ai-raw]");
        const rawText = ai.querySelector("[data-ai-rawtext]");
        const picked = [];
        let ctrl = null;
        const current = recognizer;
        const drawThumbs = () => {
            thumbs.innerHTML = picked.map((p, i) => `<figure class="ai-thumb">${p.file.type === "application/pdf" ? `<span class="ai-pdf">PDF</span>` : `<img src="${p.url}" alt="">`}<figcaption title="${esc(p.file.name)}">${esc(p.file.name || "картинка")}</figcaption><button type="button" class="btn danger" data-ai-rm="${i}" aria-label="убрать">×</button></figure>`).join("");
            sendBtn.disabled = !picked.length || !!ctrl;
        };
        const addPicked = (list) => {
            const prov = current();
            const bad = [];
            for (const f of [...list]) {
                const pdf = f.type === "application/pdf";
                if (!(f.type.startsWith("image/") || pdf) || f.size > 30 * 1024 * 1024) {
                    bad.push(f.name || "файл");
                    continue;
                }
                if (pdf && prov && !Call.takesPdf(prov.preset)) {
                    bad.push((f.name || "PDF") + " (этот провайдер не принимает PDF — сделайте снимок страницы)");
                    continue;
                }
                picked.push({ file: f, url: pdf ? "" : URL.createObjectURL(f) });
            }
            drawThumbs();
            if (bad.length)
                say("Не добавлено: " + bad.join(", ") + ".");
            else
                say("");
        };
        pick.addEventListener("change", () => { if (pick.files)
            addPicked(pick.files); pick.value = ""; });
        drop.addEventListener("dragover", ev => { ev.preventDefault(); drop.classList.add("drag"); });
        drop.addEventListener("dragleave", () => drop.classList.remove("drag"));
        drop.addEventListener("drop", ev => { ev.preventDefault(); drop.classList.remove("drag"); if (ev.dataTransfer)
            addPicked(ev.dataTransfer.files); });
        thumbs.addEventListener("click", ev => {
            const b = ev.target.closest("[data-ai-rm]");
            if (!b)
                return;
            const [p] = picked.splice(Number(b.dataset.aiRm), 1);
            if (p && p.url)
                URL.revokeObjectURL(p.url);
            drawThumbs();
        });
        const onPaste = (ev) => {
            if (!document.body.contains(drop)) {
                document.removeEventListener("paste", onPaste);
                return;
            }
            if (drop.closest("[data-ai-pane]").hidden)
                return;
            const files = [...(ev.clipboardData?.files || [])];
            if (files.length) {
                ev.preventDefault();
                addPicked(files);
            }
        };
        document.addEventListener("paste", onPaste);
        abortBtn.addEventListener("click", () => { if (ctrl)
            ctrl.abort(); });
        sendBtn.addEventListener("click", async () => {
            const prov = current();
            if (!prov) {
                say("Распознавание не настроено — Настройки → Агенты.");
                return;
            }
            ctrl = new AbortController();
            sendBtn.disabled = true;
            abortBtn.hidden = false;
            preview.innerHTML = "";
            raw.hidden = true;
            say("");
            wait.textContent = `Отправляю в ${prov.preset.name}… обычно это занимает 10–60 секунд.`;
            try {
                const files = await Promise.all(picked.map(p => Call.prepare(p.file)));
                const answer = await Call.recognize({ preset: prov.preset, conf: prov.conf, model: prov.model, prompt: AI.buildPrompt(STEPS), files, signal: ctrl.signal });
                rawText.textContent = answer;
                raw.hidden = false;
                Settings.setCheck(prov.preset.id, true);
                text.value = answer;
                run(answer);
                if (parsed)
                    say(`Готово: ${prov.preset.name} нашёл показателей — ${rows.length}. Проверьте их ниже и перенесите отмеченные.`, true);
            }
            catch (e) {
                say((e instanceof Error && e.message) || String(e));
            }
            finally {
                ctrl = null;
                abortBtn.hidden = true;
                wait.textContent = "";
                drawThumbs();
            }
        });
    }
}
function aiImportHtml() {
    const rec = recognizer();
    const tab = lsGet(AI_TAB_KEY) === "manual" ? "manual" : "auto";
    const gate = Settings.blocked() ? Settings.gateHtml() : "";
    const m = rec && (rec.conf.models || []).find(x => x.id === rec.model);
    const changeLink = `<a href="#/settings/agents">${esc(I18n.t("labs.ai.change", "изменить в настройках"))}</a>`;
    const who = rec ? `<b>${esc(rec.preset.name)}${rec.model ? " · " + esc(rec.model) : ""}</b>` : "";
    const notCfg = I18n.getLocale() === "en"
        ? `Recognition is not set up. Connect a provider in <a href="#/settings/providers">Settings → Providers</a> and pick it in <a href="#/settings/agents">Settings → Agents → “Lab photo recognition”</a> — once, for all clients. Without a provider you can still recognize manually via any AI (second tab).`
        : `Распознавание не настроено. Подключите провайдера в <a href="#/settings/providers">Настройки → Провайдеры</a> и выберите его в <a href="#/settings/agents">Настройки → Агенты → «Распознавание анализов по фото»</a> — один раз, для всех клиентов. Без провайдера можно распознать вручную через любой ИИ (вторая вкладка).`;
    const auto = gate ? `<div data-ai-gate>${gate}</div>` : rec ? `
      <p class="ai-lead">${I18n.t("labs.ai.recognizes", "Распознаёт: {who} — {link}. Фото уходят только этому провайдеру — напрямую из браузера.", { who, link: changeLink })}</p>
      ${m && !m.caps.includes("vision") ? `<p class="err">${esc(I18n.t("labs.ai.no_vision", "У этой модели нет пометки «понимает фото» — распознавание может не сработать. Выберите другую в Настройки → Агенты → «Распознавание анализов по фото»."))}</p>` : ""}
      <div class="dropzone" data-ai-drop>
        <div class="dz-row"><label class="btn primary dz-pick">${esc(I18n.t("labs.ai.pick", "Выбрать фото анализов"))}<input type="file" data-ai-pick multiple accept="image/*,application/pdf" hidden></label>
        <span class="muted">${esc(I18n.t("labs.ai.drop", "или перетащите сюда, или вставьте картинку (Ctrl+V)"))}</span></div>
        <div class="ai-thumbs" data-ai-thumbs></div>
      </div>
      <p class="ai-privacy muted">${esc(I18n.t("labs.ai.privacy", "Перед отправкой по возможности закройте на фото ФИО, дату рождения и номер полиса — для распознавания они не нужны."))}</p>
      <div class="grp"><button type="button" class="btn primary" data-ai-act="send" disabled>${esc(I18n.t("labs.ai.send", "Распознать"))}</button><button type="button" class="btn" data-ai-act="abort" hidden>${esc(I18n.t("labs.ai.abort", "Отменить"))}</button><span class="muted ai-wait" data-ai-wait></span></div>
      <details class="ai-raw" data-ai-raw hidden><summary>${esc(I18n.t("labs.ai.raw", "Ответ ИИ целиком"))}</summary><pre data-ai-rawtext></pre></details>`
        : `<p class="ai-lead">${notCfg}</p>`;
    return `<div class="ai" data-ai>
    <div class="ai-tabs" role="tablist">
      <button type="button" role="tab" data-ai-tab="auto" aria-selected="${tab === "auto"}" class="${tab === "auto" ? "on" : ""}">${esc(I18n.t("labs.ai.tab_auto", "Распознать"))}</button>
      <button type="button" role="tab" data-ai-tab="manual" aria-selected="${tab === "manual"}" class="${tab === "manual" ? "on" : ""}">${esc(I18n.t("labs.ai.tab_manual", "Вручную через любой ИИ"))}</button>
    </div>
    <div class="ai-pane" data-ai-pane="auto"${tab === "auto" ? "" : " hidden"}>${auto}</div>
    <div class="ai-pane" data-ai-pane="manual"${tab === "manual" ? "" : " hidden"}>
    <p class="ai-lead">${esc(I18n.t("labs.ai.manual_lead", "Распознавание делает любой ИИ, который вы выберете: ChatGPT, DeepSeek, Claude, Gemini… Фото уходят только туда, куда вы их отправите сами."))}</p>
    <ol class="ai-steps">
      <li><div>${esc(I18n.t("labs.ai.step1", "Скопируйте промпт — в нём список всех полей анкеты и формат ответа."))}</div>
        <div class="grp"><button type="button" class="btn primary" data-ai-act="copy">${esc(I18n.t("labs.ai.copy", "Скопировать промпт"))}</button><button type="button" class="btn" data-ai-act="download">${esc(I18n.t("labs.ai.download", "Скачать .txt"))}</button></div></li>
      <li><div>${esc(I18n.t("labs.ai.step2", "Откройте ИИ, вставьте промпт и приложите фото или PDF анализов."))}</div></li>
      <li><div>${esc(I18n.t("labs.ai.step3", "Вставьте ответ ИИ сюда или загрузите сохранённый .json."))}</div>
        <textarea data-ai-text rows="4" spellcheck="false" placeholder='{ "format": "electrodoctor-labs", "version": 1, "results": [ … ] }' aria-label="${esc(I18n.t("labs.ai.reply_aria", "Ответ ИИ"))}"></textarea>
        <div class="grp"><button type="button" class="btn primary" data-ai-act="parse">${esc(I18n.t("labs.ai.parse", "Разобрать ответ"))}</button><label class="btn">${esc(I18n.t("labs.ai.load_json", "Загрузить .json"))}<input type="file" data-ai-file accept=".json,.txt,application/json,text/plain" hidden></label></div></li>
    </ol>
    </div>
    <div class="ai-msg" data-ai-msg aria-live="polite"></div>
    <div data-ai-preview></div>
  </div>`;
}
function aiPreviewHtml(p, rows, c) {
    const unitOf = (r) => r.field ? (r.field.unit || "") : (r.result.unit || "");
    const now = (r) => r.field && isFilled(r.field, c.values[r.field.code]) ? String(c.values[r.field.code]) : "";
    const n = rows.filter(r => r.apply).length;
    const found = I18n.t("labs.ai.found", "Найдено показателей: {n}", { n: rows.length })
        + (p.date ? ` · ${I18n.t("labs.ai.date", "дата: {d}", { d: p.date })}` : "")
        + (p.lab ? ` · ${esc(p.lab)}` : "");
    return `<div class="ai-preview">
    <h3>${found}</h3>
    <p class="muted">${esc(I18n.t("labs.ai.check", "Проверьте значения со своим бланком. Отмеченное перенесётся в анкету; то, чему нет своего поля, — в таблицу «Другие показатели»."))}</p>
    <div class="tblwrap"><table class="ai-table"><thead><tr><th></th><th>${esc(I18n.t("labs.ai.th.marker", "Показатель"))}</th><th class="num">${esc(I18n.t("labs.ai.th.value", "Значение"))}</th><th class="num">${esc(I18n.t("labs.ai.th.now", "Сейчас"))}</th><th>${esc(I18n.t("labs.ai.th.note", "Примечание"))}</th></tr></thead><tbody>${rows.map((r, i) => `
      <tr class="st-${r.status}"><td><input type="checkbox" data-ai-row="${i}"${r.apply ? " checked" : ""} aria-label="${esc(I18n.t("labs.ai.apply_row", "перенести"))}"></td>
      <td>${esc(r.field ? r.field.label : (r.result.name || r.result.code || "—"))}${r.result.ref ? `<small class="muted">${esc(I18n.t("labs.ai.ref", "норма {r}", { r: r.result.ref }))}</small>` : ""}</td>
      <td class="num">${esc(r.value)} <span class="muted">${esc(r.status === "unit" ? r.result.unit : unitOf(r))}</span></td>
      <td class="num muted">${esc(now(r))}</td>
      <td class="ai-note">${esc(r.note)}</td></tr>`).join("")}</tbody></table></div>
    <div class="grp"><button type="button" class="btn primary" data-ai-act="apply">${esc(I18n.t("labs.ai.apply", "Перенести отмеченные ({n})", { n }))}</button><button type="button" class="btn" data-ai-act="cancel">${esc(I18n.t("common.cancel", "Отмена"))}</button></div>
  </div>`;
}
// Показатели раздела, вышедшие из безопасной зоны (критичность больше 10)
function badCount(sec, c) {
    return sec.fields.filter(f => f.type === "number" && (Norms.criticality(f.code, c.values[f.code], c).k ?? 0) > Curve.SAFE_MAX).length;
}
function foldStatusHtml(sec, c) {
    const n = badCount(sec, c);
    return esc(foldStatus(sec, c)) + (n ? ` · <span class="fs-bad">${n} вне нормы</span>` : "");
}
// Сводка над группами: названия показателей вне безопасной зоны, самые критичные — первыми; цвет — степень критичности
function attnHtml(step, c) {
    const rows = [];
    for (const sec of step.sections)
        for (const f of sec.fields) {
            if (f.type !== "number" || !Norms.hasNorm(f.code))
                continue;
            const r = Norms.criticality(f.code, c.values[f.code], c);
            if (r.k !== undefined && r.k > Curve.SAFE_MAX)
                rows.push({ f, sec, k: r.k, cls: r.cls });
        }
    if (!rows.length)
        return "";
    rows.sort((a, b) => b.k - a.k);
    return `<span class="attn-title">Требуют внимания:</span> ${rows.map(({ f, sec, k, cls }) => `<button type="button" class="attn-item ${cls}" data-go="${esc(f.code)}" data-sec="${esc(sec.id || "")}" title="критичность ${k} · ${esc(sec.title)} — показать">${esc(f.label)}</button>`).join('<span class="attn-sep">, </span>')}`;
}
function foldStatus(sec, c) {
    const fs = sec.fields.filter(counts);
    if (!fs.length)
        return "";
    const n = fs.filter(f => isFilled(f, c.values[f.code])).length;
    return n ? `заполнено ${n} из ${fs.length}` : "не заполнено";
}
/** Соседние поля с одним `row` — в одну линию; остальные по одному. */
function fieldsLayoutHtml(fields, c) {
    const parts = [];
    for (let i = 0; i < fields.length;) {
        const f = fields[i];
        if (f.row) {
            const group = [];
            while (i < fields.length && fields[i].row === f.row)
                group.push(fields[i++]);
            parts.push(`<div class="field-row" data-row="${esc(f.row)}">${group.map(x => fieldHtml(x, c.values[x.code], c)).join("")}</div>`);
        }
        else {
            parts.push(fieldHtml(f, c.values[f.code], c));
            i++;
        }
    }
    return parts.join("");
}
function examDates(c) {
    return [...new Set((c.examFills || []).map(f => f.date).filter(Boolean))].sort((a, b) => a.localeCompare(b));
}
function examFillsOnDate(c, date) {
    return (c.examFills || []).filter(f => f.date === date);
}
function examTimeOnDate(c, date) {
    return examFillsOnDate(c, date).find(f => f.time)?.time;
}
function examSelDate(c) {
    return c.examSel || c.examMeta?.date || todayIso();
}
function examMetaFromDate(c, date) {
    const t = examTimeOnDate(c, date);
    return { date, ...(t ? { time: t } : {}) };
}
/** "" = «новый осмотр»; иначе последняя дата, если выбор битый/пустой. */
function ensureExamSel(c) {
    let changed = false;
    if (!c.examMeta) {
        c.examMeta = { date: todayIso() };
        changed = true;
    }
    if (c.examSel === "")
        return changed;
    const dates = examDates(c);
    if (c.examSel && dates.includes(c.examSel))
        return changed;
    if (dates.length) {
        const last = dates[dates.length - 1];
        c.examSel = last;
        c.examMeta = examMetaFromDate(c, last);
        return true;
    }
    if (c.examSel) {
        c.examSel = "";
        return true;
    }
    return changed;
}
function examDatesHtml(c) {
    const dates = examDates(c), sel = c.examSel || "";
    const chips = dates.map(d => {
        const t = examTimeOnDate(c, d);
        const cls = examWorstCls(c, d);
        const tip = I18n.t("params.exam.chip_title", "осмотр от {date}{time} · бланков: {n}", {
            date: ruDate(d), time: t ? " " + t : "", n: examFillsOnDate(c, d).length,
        });
        return `<button type="button" class="ld-chip ${cls}${d === sel ? " on" : ""}" data-ed="${esc(d)}" title="${esc(tip)}"><span class="ld-txt">${esc(ruDateShort(d))}${t ? `<small>${esc(t)}</small>` : ""}</span></button>`;
    }).join("");
    const tip = I18n.t("params.exam.new_title", "Добавить параметры");
    const talkTip = I18n.t("talk.helper_tip", "помощник заполняет поля вкладки, это не врач из Настройки → Агенты");
    const talkLbl = I18n.t("talk.helper", "Помощник по анкете");
    return `<div class="lab-dates"><button type="button" class="btn n-icon ld-new${sel ? "" : " on"}" data-ed="" title="${esc(tip)}" aria-label="${esc(tip)}">${ICON_PLUS}</button>
    <div class="ld-scroll" id="edscroll">${chips || `<span class="muted ld-none">${esc(I18n.t("params.exam.none_dates", "сохранённых осмотров по датам пока нет"))}</span>`}</div>
    <button type="button" class="btn ld-talk" id="talk-doctor" title="${esc(talkTip)}" aria-label="${esc(talkLbl)}">${esc(talkLbl).replace(/ /g, "<br>")}</button></div>`;
}
function examSaveHtml(c) {
    const m = c.examMeta || { date: todayIso() };
    return `<div class="lab-save" id="examsave">
    <label>${esc(I18n.t("params.exam.date", "Дата"))} <input type="date" name="esdate" value="${esc(m.date || "")}" required></label>
    <label>${esc(I18n.t("params.exam.time", "Время"))} <input type="time" name="estime" value="${esc(m.time || "")}"></label>
  </div>`;
}
function examFillsListHtml(c) {
    const date = examSelDate(c);
    const fills = examFillsOnDate(c, date);
    if (!fills.length) {
        return `<p class="muted exam-fill-empty">${esc(I18n.t("params.exam.empty", "Осмотров пока нет — нажмите «Добавить»."))}</p>`;
    }
    Exams.applyOwn(Settings.load().exams);
    return `<div class="exam-fill-list dx-acc">${fills.map((f, i) => {
        const it = Exams.get(f.examId);
        if (it && f.name !== it.name)
            f.name = it.name;
        const title = it?.name || f.name;
        const form = it
            ? ExamPick.fillFormHtml(it, f.id, f.values)
            : `<p class="muted">${esc(ExamPick.fillSummary(f))}</p>`;
        const summary = ExamPick.fillSummary(f);
        const status = summary === "—"
            ? I18n.t("params.exam.not_filled", "не заполнено")
            : summary;
        const open = i === fills.length - 1 ? " open" : "";
        const rm = I18n.t("params.exam.rm", "убрать");
        const ico = it ? Exams.examTitleIcons(it.id) : "";
        const art = it ? Exams.itemArticleHref(it) : undefined;
        const nameHtml = art
            ? `<a class="art-link" href="${esc(art)}" target="_blank" rel="noopener" title="${esc(I18n.t("set.exam.article_tip", "как осматривать — статья на сайте"))}">${esc(title)}</a>`
            : esc(title);
        const titleHtml = ico
            ? `<span class="fold-title exam-title-with-ico">${ico}${nameHtml}</span>`
            : `<span class="fold-title">${nameHtml}</span>`;
        return `<details class="fold exam-item"${open} data-ef="${esc(f.id)}"${it ? ` data-exam="${esc(it.id)}"` : ""}>
      <summary>
        ${titleHtml}
        <span class="fold-status">${esc(status)}</span>
        <span class="fold-trail">
          <button type="button" class="btn n-icon danger" data-ef-rm="${esc(f.id)}" title="${esc(rm)}" aria-label="${esc(rm)}">${ICON_TRASH}</button>
        </span>
        <span class="fold-chev" aria-hidden="true"></span>
      </summary>
      <div class="fold-body exam-body exam-fill-card-b">${form}</div>
    </details>`;
    }).join("")}</div>`;
}
function sectionHtml(step, sec, c) {
    // над колонкой норм — заголовок «Норма» (если в разделе есть показатели с нормой)
    const head = sec.fields.some(f => f.type === "number" && Norms.hasNorm(f.code))
        ? `<div class="field fhead" aria-hidden="true"><span></span><div class="ctl"><span class="fh-val">${esc(I18n.t("labs.col.value", "Значение"))}</span><span class="unit">${esc(I18n.t("labs.col.unit", "ед. изм."))}</span><span class="lab-cols"><span class="norm-h">${esc(I18n.t("labs.col.norm", "Норма"))}</span><span class="dev-h">${esc(I18n.t("labs.col.dev", "Отклонение"))}</span><span class="crit-h">${esc(I18n.t("labs.col.crit", "Критичность"))}</span><span class="marks-h" title="${esc(I18n.t("labs.col.marks_title", "откуда норма: серый — настройки, фиолетовый — правило по параметрам клиента, голубой — своё у клиента"))}">${esc(I18n.t("labs.col.marks", "Метка"))}</span></span></div></div>` : "";
    const note = sec.note ? `<p class="sec-note">${esc(I18n.t("sec." + step.id + "." + (sec.id || SEC_SLUG[sec.title] || "note") + ".note", sec.note))}</p>` : "";
    if (step.id === "general" && sec.title === "Жалобы") {
        const plain = fieldsLayoutHtml(sec.fields.filter(f => !Cmp.isComplaintCode(f.code)), c);
        return `<div class="sec"><h2>${esc(secTitle(step, sec))}</h2>${note}
      <div class="cmp-list" id="cmplist">${Cmp.complaintsListHtml(c)}</div>
      ${plain}</div>`;
    }
    const fields = head + fieldsLayoutHtml(sec.fields, c);
    if (sec.fold && sec.id)
        return `<div class="sec">${fold(step.id + "." + sec.id, secTitle(step, sec), foldStatusHtml(sec, c), note + fields)}</div>`;
    if (step.id === "general" && sec.title === "Клиент") {
        return `<div class="sec"><div class="sec-head">
      <button type="button" class="btn" id="talk-doctor" title="помощник заполняет поля вкладки, это не врач из Настройки → Агенты">${esc(I18n.t("talk.helper", "Помощник по анкете"))}</button></div>${note}${fields}</div>`;
    }
    return `<div class="sec">${sec.title ? `<h2>${esc(secTitle(step, sec))}</h2>` : ""}${note}${fields}</div>`;
}
function paramsExamTopHtml(c) {
    Exams.applyOwn(Settings.load().exams);
    return `<div class="sec" id="examsec">
    <div class="params-exam-top">
      <button type="button" class="btn primary" data-exam-add>${esc(I18n.t("params.exam.add", "Добавить"))}</button>
    </div>
    ${examFillsListHtml(c)}
  </div>`;
}
function filesListHtml(refs) {
    if (!refs.length)
        return `<p class="muted files-empty">Файлов пока нет.</p>`;
    return `<ul class="files">${refs.map(r => `<li><a href="#" data-openfile="${esc(r.id)}" title="открыть">${esc(r.name)}</a><span class="muted">${Files.sizeText(r.size)} · ${fmtDate(r.addedAt)}${r.savedAs ? " · в папке" : ""}</span><button type="button" class="btn danger" data-rmfile="${esc(r.id)}" title="удалить файл" aria-label="удалить файл ${esc(r.name)}">×</button></li>`).join("")}</ul>`;
}
/** Подпись поля анкеты: `fld.<CODE>` в locale, иначе русский из fields.ts. */
const fieldLabel = (f) => I18n.t("fld." + f.code, f.label);
const fieldHint = (f) => f.hint ? I18n.t("fld." + f.code + ".hint", f.hint) : "";
const fieldUnit = (f) => f.unit ? I18n.t("fld." + f.code + ".unit", f.unit) : "";
const fieldOpt = (code, val, text) => code === "SEX" ? I18n.t("value.sex." + val, text) : I18n.t("fld." + code + ".opt." + val, text);
function fieldHtml(f, v, own) {
    const flabel = fieldLabel(f);
    const fhint = fieldHint(f);
    const funit = fieldUnit(f);
    if (f.hidden)
        return f.type === "files" ? `<p class="muted hidden-note">${esc(flabel)}: ${esc(fhint || I18n.t("field.hidden", "добавление скрыто"))}</p>` : "";
    if (f.type === "aiimport")
        return aiImportHtml();
    const la = Labs.LABS[f.code]; // название — статья; рядом иконка — норма/кривая в настройках
    const art = articleUrl(f.code) || (la && la.article ? "../articles/lab-tests/" + encodeURIComponent(la.article) + ".html" : undefined);
    const title = art
        ? `<a class="art-link" href="${art}" target="_blank" rel="noopener" title="${esc(I18n.t("field.article_title", "статья «{name}» — откроется в новой вкладке", { name: flabel }))}">${esc(flabel)}</a>`
        : esc(flabel);
    const canEditNorm = !!(la || LAB_FORM_CODES.has(f.code));
    const edit = canEditNorm
        ? `<a class="lab-norm-edit" href="#/settings/weights/${encodeURIComponent(secOfLab(f.code).id)}/${encodeURIComponent(f.code)}" title="${esc(I18n.t("field.norm_edit", "норма и кривая — Настройки → Нормы и веса"))}" aria-label="${esc(I18n.t("field.norm_aria", "настроить норму «{name}»", { name: flabel }))}"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></a>`
        : "";
    const name = edit ? `${title}<span class="lab-name-gap"></span>${edit}` : title;
    const lbl = `${name}${f.required ? ' <span class="req">*</span>' : ""}${fhint ? `<small>${esc(fhint)}</small>` : ""}`;
    const id = "f_" + f.code;
    const s = v === undefined || v === null || v === "" ? "" : String(v);
    let ctl = "";
    switch (f.type) {
        case "text":
            ctl = `<input type="text" id="${id}" data-code="${f.code}" value="${esc(v)}">`;
            break;
        case "textarea":
            return `<div class="field wide"><label for="${id}">${lbl}</label><textarea id="${id}" data-code="${f.code}">${esc(v)}</textarea></div>`;
        case "date":
            ctl = `<input type="date" id="${id}" data-code="${f.code}" value="${esc(v)}">`;
            break;
        case "select":
            if (f.code === "SEX") {
                // М / Ж — как сегментные переключатели, без слова «Пол» в подписи поля
                ctl = `<span class="seg sex-seg" data-choice="${f.code}" role="group" aria-label="${esc(flabel)}">${(f.options || []).map(([val, t]) => `<button type="button" data-v="${esc(val)}" class="${s === val ? "on" : ""}">${esc(fieldOpt(f.code, val, t))}</button>`).join("")}</span>`;
                return `<div class="field sex-field"><div class="ctl">${ctl}</div></div>`;
            }
            if (f.code === "BUILD") {
                ctl = `<span class="choice-radios" data-choice="${f.code}" role="radiogroup" aria-label="${esc(flabel)}">${(f.options || []).map(([val, t]) => `<label class="choice-radio"><input type="radio" name="${id}" data-code="${f.code}" value="${esc(val)}"${s === val ? " checked" : ""}> ${esc(fieldOpt(f.code, val, t))}</label>`).join("")}<button type="button" class="btn choice-clear" data-v="" title="${esc(I18n.t("field.clear", "очистить"))}" aria-label="${esc(I18n.t("field.clear", "очистить"))}">—</button></span>`;
                break;
            }
            ctl = `<select id="${id}" data-code="${f.code}"><option value="">—</option>${(f.options || []).map(([val, t]) => `<option value="${esc(val)}"${v === val ? " selected" : ""}>${esc(fieldOpt(f.code, val, t))}</option>`).join("")}</select>`;
            break;
        case "number": {
            ctl = `<input type="number" inputmode="decimal" id="${id}" data-code="${f.code}" value="${esc(v)}"${f.min != null ? ` min="${f.min}"` : ""}${f.max != null ? ` max="${f.max}"` : ""} step="${f.step || "any"}"${f.computed ? ` readonly tabindex="-1" title="${esc(I18n.t("field.computed", "считается автоматически"))}"` : ""}>${f.computed ? `<span class="unit">${esc(I18n.t("field.auto", "авто"))}</span>` : `<span class="unit">${esc(funit)}</span>`}${Norms.colsHtml(f.code, f.unit || "", v, own)}`;
            break;
        }
        case "yesno":
            ctl = `<span class="seg" data-choice="${f.code}" role="group" aria-label="${esc(flabel)}"><button type="button" data-v="" class="${s === "" ? "on" : ""}" title="${esc(I18n.t("value.yesno.ask", "не спрашивали"))}">?</button><button type="button" data-v="1" class="${s === "1" ? "on" : ""}">${esc(I18n.t("value.yesno.1", "да"))}</button><button type="button" data-v="0" class="${s === "0" ? "on" : ""}">${esc(I18n.t("value.yesno.0", "нет"))}</button></span>`;
            break;
        case "scale": {
            let b = "";
            for (let i = 0; i <= (f.max || 0); i++)
                b += `<button type="button" data-v="${i}" class="${s === String(i) ? "on" : ""}">${i}</button>`;
            ctl = `<span class="scale" data-choice="${f.code}" role="group" aria-label="${esc(flabel)}">${b}<button type="button" data-v="" class="clr" title="${esc(I18n.t("field.clear", "очистить"))}">—</button></span>`;
            break;
        }
        case "slider": {
            const lo = f.min ?? 0, hi = f.max ?? 100;
            const empty = s === "";
            const num = empty ? lo : Math.min(hi, Math.max(lo, Number(s) || lo));
            return `<div class="field wide slider-field">
        <div class="slider-line">
          <label for="${id}" class="slider-name">${name}${f.required ? ' <span class="req">*</span>' : ""}</label>
          <span class="slider-span">${esc(f.scaleFrom || String(lo))} — ${esc(f.scaleTo || String(hi))}</span>
          <span class="slider-control">
            <input type="range" id="${id}" data-code="${f.code}" data-slider="1" min="${lo}" max="${hi}" step="1" value="${num}"${empty ? ` data-empty="1"` : ""} aria-valuemin="${lo}" aria-valuemax="${hi}" aria-valuenow="${num}" aria-label="${esc(flabel)}">
            <span class="slider-val" data-slider-val="${esc(f.code)}">${empty ? "" : esc(num)}</span>
            <button type="button" class="btn slider-reset" data-slider-clear="${esc(f.code)}" title="${esc(I18n.t("field.reset", "сбросить"))}" aria-label="${esc(I18n.t("field.reset", "сбросить"))}">↩</button>
          </span>
        </div></div>`;
        }
        case "files": {
            const refs = Array.isArray(v) ? v : [];
            return `<div class="field wide"><div class="dropzone" data-files="${f.code}">
        <div class="dz-row"><label class="btn primary dz-pick">${esc(I18n.t("field.add_files", "Добавить фото или файлы"))}<input type="file" multiple accept="${Files.ACCEPT}" hidden></label>
        <span class="muted">${esc(I18n.t("field.drop_hint", "или перетащите сюда, или вставьте картинку (Ctrl+V)"))}</span></div>
        ${fhint ? `<small class="muted">${esc(fhint)}</small>` : ""}
        <div class="files-msg err" aria-live="polite"></div>
        <div class="files-list">${filesListHtml(refs)}</div>
      </div></div>`;
        }
        case "table": {
            const rows = Array.isArray(v) && v.length ? v : [{}];
            return `<div class="field wide"><label>${lbl}</label><div class="tblwrap" data-table="${f.code}"><table class="rows"><thead><tr>${(f.columns || []).map(col => `<th>${esc(I18n.t("fld." + f.code + ".col." + col.key, col.label))}</th>`).join("")}<th></th></tr></thead><tbody>${rows.map(r => rowHtml(f, r)).join("")}</tbody></table><button type="button" class="btn" data-act="add" style="margin-top:6px">${esc(I18n.t("field.add_row", "+ строка"))}</button></div></div>`;
        }
    }
    return `<div class="field"><label for="${id}">${lbl}</label><div class="ctl">${ctl}</div></div>`;
}
function rowHtml(f, r) {
    return `<tr>${(f.columns || []).map(col => {
        const cl = I18n.t("fld." + f.code + ".col." + col.key, col.label);
        const ph = col.placeholder ? I18n.t("fld." + f.code + ".ph." + col.key, col.placeholder) : "";
        return `<td><input type="text" data-row value="${esc(r[col.key])}" placeholder="${esc(ph)}" aria-label="${esc(cl)}"></td>`;
    }).join("")}<td><button type="button" class="btn danger" data-act="rm" title="${esc(I18n.t("field.rm_row", "удалить строку"))}" aria-label="${esc(I18n.t("field.rm_row", "удалить строку"))}">×</button></td></tr>`;
}
const fileBase = (c) => "client-" + displayName(c).replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_|_$/g, "").slice(0, 40);
const csvCell = (v) => { const s = String(v == null ? "" : v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const SOURCE = { general: "опрос", params: "осмотр", labs: "анализ", studies: "исследование", psych: "психолог" };
const FIELD_BY_CODE = {};
const STEP_OF_CODE = {};
for (const step of STEPS)
    for (const sec of step.sections) {
        for (const f of sec.fields) {
            FIELD_BY_CODE[f.code] = f;
            STEP_OF_CODE[f.code] = step.id;
        }
    }
const fieldByAny = (code) => {
    // анализы: тип/имя из каталога (Настройки), даже если код есть в бланке fields.ts
    if (Labs.has(code) || LAB_FORM_CODES.has(code)) {
        return Labs.resolveField(code, FIELD_BY_CODE[code] || null);
    }
    return FIELD_BY_CODE[code] || null;
};
const isLabCode = (code) => STEP_OF_CODE[code] === "labs" || isExtraCode(code);
// Дата в файле: ISO / дд.мм.гггг → ISO; day0, пусто, относительные — сегодня
function parseExportDate(raw) {
    const s = String(raw || "").trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s))
        return s.slice(0, 10);
    const dmy = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(s);
    if (dmy)
        return `${dmy[3]}-${dmy[2].padStart(2, "0")}-${dmy[1].padStart(2, "0")}`;
    return todayIso();
}
// Анализы для выгрузки: все сохранённые + несохранённый бланк; при правках открытых — актуальные значения
function labExportSets(c) {
    const out = sortedSets(c).map(s => ({ date: s.date, ...(s.time ? { time: s.time } : {}), values: { ...s.values } }));
    const buf = bufValues(c);
    if (!Object.keys(buf).length)
        return out;
    const metaDate = (c.labMeta && c.labMeta.date) || todayIso();
    const metaTime = c.labMeta && c.labMeta.time;
    if (!(c.labSel || "")) {
        out.push({ date: metaDate, ...(metaTime ? { time: metaTime } : {}), values: buf });
        return out;
    }
    if (labDirty(c)) {
        const sel = selSet(c);
        const i = sel ? sortedSets(c).findIndex(s => s.id === sel.id) : -1;
        if (i >= 0)
            out[i] = { date: metaDate, ...(metaTime ? { time: metaTime } : {}), values: buf };
    }
    return out;
}
function labsForExport(c, opts) {
    const sets = labExportSets(c);
    if (opts && opts.scope === "labs" && opts.labPick !== "all")
        return sets.filter(s => s.date === opts.labPick);
    return sets;
}
function paramExportSets(c) {
    const out = sortedParamSets(c).map(s => ({ date: s.date, ...(s.time ? { time: s.time } : {}), values: { ...s.values } }));
    const buf = paramBufValues(c);
    if (!Object.keys(buf).length)
        return out;
    const metaDate = (c.paramMeta && c.paramMeta.date) || todayIso();
    const metaTime = c.paramMeta && c.paramMeta.time;
    if (!(c.paramSel || "")) {
        out.push({ date: metaDate, ...(metaTime ? { time: metaTime } : {}), values: buf });
        return out;
    }
    if (paramDirty(c)) {
        const sel = selParamSet(c);
        const i = sel ? sortedParamSets(c).findIndex(s => s.id === sel.id) : -1;
        if (i >= 0)
            out[i] = { date: metaDate, ...(metaTime ? { time: metaTime } : {}), values: buf };
    }
    return out;
}
function pushCsvValue(lines, code, v, date, src) {
    const f = fieldByAny(code);
    if (f && f.type === "files")
        return;
    if (f && f.type === "table") {
        for (const r of v)
            if (r.name || r.value)
                lines.push(["LAB:" + (r.name || ""), r.value, r.unit || "", r.date || date, src].map(csvCell).join(","));
        return;
    }
    const unit = (f && f.unit) || (f && f.type === "yesno" ? "да/нет" : f && f.type === "scale" ? "0–" + f.max : "");
    lines.push([code, v, unit, date, src].map(csvCell).join(","));
}
function examExportRows(c) {
    const out = [];
    for (const f of c.examFills || []) {
        if (!f.date || !f.examId)
            continue;
        for (const [lineId, v] of Object.entries(f.values || {})) {
            if (v === undefined || v === null || v === "")
                continue;
            out.push({ code: "EXAM:" + f.examId + ":" + lineId, value: v, date: f.date });
        }
    }
    return out;
}
function toCSV(c, opts) {
    const scope = (opts && opts.scope) || "all";
    const lines = ["code,value,unit,date,source"];
    if (scope === "all") {
        for (const step of STEPS) {
            if (step.id === "labs")
                continue;
            for (const f of fieldsOf(step)) {
                if (step.id === "params" && isParamHistCode(f.code))
                    continue; // timed → paramExportSets
                const v = c.values[f.code];
                if (!isFilled(f, v) || f.code === "NAME" || f.type === "files")
                    continue;
                pushCsvValue(lines, f.code, v, todayIso(), SOURCE[step.id] || step.id);
            }
        }
        for (const s of paramExportSets(c)) {
            for (const [code, v] of Object.entries(s.values))
                pushCsvValue(lines, code, v, s.date, "осмотр");
        }
        for (const row of examExportRows(c)) {
            lines.push([row.code, row.value, "", row.date, "осмотр"].map(csvCell).join(","));
        }
    }
    for (const s of labsForExport(c, opts)) {
        for (const [code, v] of Object.entries(s.values))
            pushCsvValue(lines, code, v, s.date, "анализ");
    }
    return lines.join("\n") + "\n";
}
const mdCell = (s) => String(s == null ? "" : s).replace(/\|/g, "\\|").replace(/\r?\n/g, "<br>");
const mdShow = (f, v) => f.type === "yesno" ? (String(v) === "1" ? "да" : "нет")
    : f.type === "select" ? ((f.options || []).find(o => o[0] === v) || ["", String(v)])[1]
        : f.type === "scale" ? v + " из " + f.max
            : f.unit ? v + " " + f.unit : String(v);
function mdValuesTable(values) {
    let out = "";
    const codes = Object.keys(values);
    const simple = codes.map(code => fieldByAny(code)).filter((f) => !!f && f.type !== "table" && f.type !== "files" && isFilled(f, values[f.code]));
    const tables = codes.map(code => fieldByAny(code)).filter((f) => !!f && f.type === "table" && isFilled(f, values[f.code]));
    const extras = codes.filter(code => !fieldByAny(code));
    if (simple.length) {
        out += "| Поле | Код | Значение |\n|---|---|---|\n";
        for (const f of simple)
            out += `| ${mdCell(f.label)} | ${f.code} | ${mdCell(mdShow(f, values[f.code]))} |\n`;
    }
    for (const code of extras)
        out += (out.includes("| Поле |") ? "" : "| Поле | Код | Значение |\n|---|---|---|\n") + `| ${mdCell(code)} | ${code} | ${mdCell(values[code])} |\n`;
    for (const f of tables) {
        const cols = f.columns || [];
        out += `\n#### ${mdCell(f.label)}\n\n| ${cols.map(col => mdCell(col.label)).join(" | ")} |\n|${cols.map(() => "---").join("|")}|\n`;
        for (const r of values[f.code])
            out += `| ${cols.map(col => mdCell(r[col.key])).join(" | ")} |\n`;
    }
    return out;
}
function toMarkdown(c, opts) {
    const scope = (opts && opts.scope) || "all";
    let out = `# ${mdCell(displayName(c))}\n\nСоздан: ${fmtDate(c.createdAt)} · изменён: ${fmtDate(c.updatedAt)}\n`;
    STEPS.forEach((step, i) => {
        if (step.id === "labs") {
            const sets = labsForExport(c, opts);
            if (!sets.length)
                return;
            out += `\n## ${i + 1}. ${mdCell(step.title)}\n`;
            for (const s of sets) {
                out += `\n### ${s.date}${s.time ? " " + s.time : ""}\n\n`;
                out += mdValuesTable(s.values);
            }
            return;
        }
        if (scope !== "all")
            return;
        if (step.id === "params") {
            const stable = fieldsOf(step).filter(f => !isParamHistCode(f.code) && isFilled(f, c.values[f.code]));
            const sets = paramExportSets(c);
            const examRows = examExportRows(c);
            if (!stable.length && !sets.length && !examRows.length)
                return;
            out += `\n## ${i + 1}. ${mdCell(step.title)}\n`;
            if (stable.length) {
                out += "\n" + mdValuesTable(Object.fromEntries(stable.map(f => [f.code, c.values[f.code]])));
            }
            for (const s of sets) {
                out += `\n### ${s.date}${s.time ? " " + s.time : ""}\n\n`;
                out += mdValuesTable(s.values);
            }
            let prev = "";
            for (const row of examRows.sort((a, b) => a.date.localeCompare(b.date) || a.code.localeCompare(b.code))) {
                if (row.date !== prev) {
                    out += `\n### Осмотр ${row.date}\n\n| Поле | Код | Значение |\n|---|---|---|\n`;
                    prev = row.date;
                }
                out += `| ${mdCell(row.code.replace(/^EXAM:/, ""))} | ${mdCell(row.code)} | ${mdCell(row.value)} |\n`;
            }
            return;
        }
        const fs = fieldsOf(step).filter(f => isFilled(f, c.values[f.code]));
        if (!fs.length)
            return;
        out += `\n## ${i + 1}. ${mdCell(step.title)}\n\n`;
        const simple = fs.filter(f => f.type !== "table" && f.type !== "files");
        for (const f of fs.filter(f => f.type === "files")) {
            out += `### ${mdCell(f.label)}\n\n` + c.values[f.code].map(r => `- ${mdCell(r.savedAs ? "файлы анализов/" + r.savedAs : r.name)}`).join("\n") + "\n\n";
        }
        if (simple.length) {
            out += "| Поле | Код | Значение |\n|---|---|---|\n";
            for (const f of simple)
                out += `| ${mdCell(f.label)} | ${f.code} | ${mdCell(mdShow(f, c.values[f.code]))} |\n`;
        }
        for (const f of fs.filter(f => f.type === "table")) {
            const cols = f.columns || [];
            out += `\n### ${mdCell(f.label)}\n\n| ${cols.map(col => mdCell(col.label)).join(" | ")} |\n|${cols.map(() => "---").join("|")}|\n`;
            for (const r of c.values[f.code])
                out += `| ${cols.map(col => mdCell(r[col.key])).join(" | ")} |\n`;
        }
    });
    return out;
}
function openExportDialog(c) {
    const sets = labExportSets(c);
    const dates = [...new Set(sets.map(s => s.date))];
    const selDate = (c.labMeta && c.labMeta.date && dates.includes(c.labMeta.date)) ? c.labMeta.date
        : (selSet(c) && dates.includes(selSet(c).date) ? selSet(c).date : dates[dates.length - 1] || "");
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    ov.innerHTML = `<div class="cv-dialog exp-dlg" role="dialog" aria-modal="true" aria-labelledby="exp-title">
    <div class="cv-head"><b id="exp-title">Выгрузить</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close", "Закрыть"))}">✕</button></div>
    <div class="exp-row"><span class="exp-lbl">Формат</span>
      <span class="seg" role="group" aria-label="Формат">
        <button type="button" class="on" data-fmt="csv">CSV</button>
        <button type="button" data-fmt="md">Markdown</button>
      </span></div>
    <div class="exp-row"><span class="exp-lbl">Что</span>
      <span class="seg" role="group" aria-label="Объём">
        <button type="button" class="on" data-scope="all">Всё</button>
        <button type="button" data-scope="labs">Анализы</button>
      </span></div>
    <div class="exp-labs" data-labs hidden>
      <label class="exp-radio"><input type="radio" name="exp-pick" value="all" checked> Все анализы</label>
      <label class="exp-radio"><input type="radio" name="exp-pick" value="date" ${dates.length ? "" : "disabled"}> За дату
        <select data-exp-date ${dates.length ? "" : "disabled"}>${dates.length
        ? dates.map(d => `<option value="${esc(d)}"${d === selDate ? " selected" : ""}>${esc(ruDate(d))}</option>`).join("")
        : `<option value="">нет анализов</option>`}</select>
      </label>
      ${dates.length ? "" : `<p class="muted exp-empty">Сохранённых анализов пока нет — выгружать нечего.</p>`}
    </div>
    <div class="exp-actions">
      <button type="button" class="btn primary" data-go>Выгрузить</button>
    </div>
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    let fmt = "csv", scope = "all";
    const labsBox = ov.querySelector("[data-labs]");
    const sync = () => { labsBox.hidden = scope !== "labs"; };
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
    ov.querySelector("[data-close]").addEventListener("click", close);
    ov.querySelectorAll("[data-fmt]").forEach(b => b.addEventListener("click", () => {
        fmt = (b.dataset.fmt || "csv");
        ov.querySelectorAll("[data-fmt]").forEach(x => x.classList.toggle("on", x === b));
    }));
    ov.querySelectorAll("[data-scope]").forEach(b => b.addEventListener("click", () => {
        scope = (b.dataset.scope || "all");
        ov.querySelectorAll("[data-scope]").forEach(x => x.classList.toggle("on", x === b));
        sync();
    }));
    const dateSel = ov.querySelector("[data-exp-date]");
    if (dateSel)
        dateSel.addEventListener("change", () => {
            const r = ov.querySelector('input[name="exp-pick"][value="date"]');
            if (r && !r.disabled)
                r.checked = true;
        });
    ov.querySelector("[data-go]").addEventListener("click", () => {
        const pickRad = ov.querySelector('input[name="exp-pick"]:checked');
        const dateSel = ov.querySelector("[data-exp-date]");
        const opts = {
            scope,
            labPick: scope === "labs" && pickRad && pickRad.value === "date" ? (dateSel && dateSel.value || "") : "all",
        };
        if (scope === "labs") {
            const labs = labsForExport(c, opts);
            if (!labs.length) {
                alert(opts.labPick === "all" ? "Анализов пока нет." : "На эту дату анализов нет.");
                return;
            }
        }
        if (fmt === "csv")
            download(fileBase(c) + ".csv", toCSV(c, opts), "text/csv");
        else
            download(fileBase(c) + ".md", toMarkdown(c, opts), "text/markdown");
        close();
    });
    sync();
    ov.querySelector("[data-go]").focus();
}
function parseCsvLine(line) {
    const out = [];
    let cur = "", i = 0, q = false;
    while (i < line.length) {
        const ch = line[i];
        if (q) {
            if (ch === '"' && line[i + 1] === '"') {
                cur += '"';
                i += 2;
                continue;
            }
            if (ch === '"') {
                q = false;
                i++;
                continue;
            }
            cur += ch;
            i++;
            continue;
        }
        if (ch === '"') {
            q = true;
            i++;
            continue;
        }
        if (ch === ",") {
            out.push(cur);
            cur = "";
            i++;
            continue;
        }
        cur += ch;
        i++;
    }
    out.push(cur);
    return out;
}
function coerceImportValue(f, raw) {
    const s = String(raw == null ? "" : raw).trim();
    if (s === "")
        return undefined;
    if (!f) {
        const n = Number(s.replace(/\s/g, "").replace(",", "."));
        return isFinite(n) && /^-?\d/.test(s.replace(/\s/g, "")) ? n : s;
    }
    if (f.type === "number" || f.type === "scale") {
        const n = Number(s.replace(/\s/g, "").replace(",", "."));
        return isFinite(n) ? n : undefined;
    }
    if (f.type === "yesno") {
        if (/^(1|да|yes|true)$/i.test(s))
            return "1";
        if (/^(0|нет|no|false)$/i.test(s))
            return "0";
        return undefined;
    }
    if (f.type === "select") {
        const opts = f.options || [];
        const byVal = opts.find(o => o[0] === s);
        if (byVal)
            return byVal[0];
        const byLabel = opts.find(o => o[1].toLowerCase() === s.toLowerCase());
        return byLabel ? byLabel[0] : s;
    }
    return s;
}
function emptyImport() { return { labs: new Map(), params: new Map(), exams: new Map(), other: {} }; }
function dateBucket(map, date) {
    const d = parseExportDate(date);
    let vals = map.get(d);
    if (!vals) {
        vals = {};
        map.set(d, vals);
    }
    return vals;
}
function labBucket(data, date) { return dateBucket(data.labs, date); }
function paramBucket(data, date) { return dateBucket(data.params, date); }
function examBucket(data, examId, date) {
    const d = parseExportDate(date);
    const key = d + "\0" + examId;
    let slot = data.exams.get(key);
    if (!slot) {
        slot = { examId, date: d, values: {} };
        data.exams.set(key, slot);
    }
    return slot.values;
}
function putImported(data, code, raw, date, unit = "") {
    if (!code || code === "NAME")
        return;
    const examM = /^EXAM:([^:]+):(.+)$/i.exec(code);
    if (examM) {
        const examId = examM[1].trim();
        const lineId = examM[2].trim();
        if (!examId || !lineId)
            return;
        const s = String(raw == null ? "" : raw).trim();
        if (s === "")
            return;
        const n = Number(s.replace(/\s/g, "").replace(",", "."));
        examBucket(data, examId, date)[lineId] = isFinite(n) && /^-?\d/.test(s.replace(/\s/g, "")) ? n : s;
        return;
    }
    if (code.startsWith("LAB:")) {
        const name = code.slice(4).trim();
        if (!name)
            return;
        const vals = labBucket(data, date);
        const rows = Array.isArray(vals.LABS_OTHER) ? [...vals.LABS_OTHER] : [];
        rows.push({ name, value: raw, unit: unit || "", date: parseExportDate(date) });
        vals.LABS_OTHER = rows;
        return;
    }
    const f = fieldByAny(code);
    const v = coerceImportValue(f, raw);
    if (v === undefined)
        return;
    if (isParamHistCode(code)) {
        paramBucket(data, date)[code] = v;
        return;
    }
    if (isLabCode(code) || (f && STEP_OF_CODE[code] === "labs"))
        labBucket(data, date)[code] = v;
    else
        data.other[code] = v;
}
// По расширению, иначе по содержимому: CSV с заголовком code,value… или Markdown с ## / таблицами
function detectImportKind(name, text) {
    const n = (name || "").toLowerCase();
    if (/\.csv$/i.test(n))
        return "csv";
    if (/\.(md|markdown)$/i.test(n))
        return "md";
    const head = text.replace(/^\uFEFF/, "").trimStart().slice(0, 800);
    if (/^#\s+/m.test(head) || /^\|\s*Поле\s*\|\s*Код\s*\|/m.test(head) || /^##\s+/m.test(head))
        return "md";
    const first = head.split(/\r?\n/).find(l => l.trim()) || "";
    if (/^code\s*,\s*value\b/i.test(first) || /^[A-Z][A-Z0-9_]*\s*,/.test(first))
        return "csv";
    if (/\.txt$/i.test(n)) {
        if (head.includes("|") && /код/i.test(head))
            return "md";
        if (first.includes(","))
            return "csv";
    }
    return null;
}
function fromCSV(text) {
    const data = emptyImport();
    const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(l => l.trim());
    if (!lines.length)
        return data;
    const head = parseCsvLine(lines[0]).map(h => h.trim().toLowerCase());
    const iCode = head.indexOf("code"), iVal = head.indexOf("value");
    const start = iCode >= 0 && iVal >= 0 ? 1 : 0;
    const col = (row, name, fallback) => {
        const i = head.indexOf(name);
        return i >= 0 ? (row[i] || "") : (row[fallback] || "");
    };
    for (let li = start; li < lines.length; li++) {
        const row = parseCsvLine(lines[li]);
        if (!row.length || row.every(c => !c.trim()))
            continue;
        const code = (start ? col(row, "code", 0) : row[0] || "").trim();
        const value = start ? col(row, "value", 1) : (row[1] || "");
        const unit = start ? col(row, "unit", 2) : (row[2] || "");
        const date = start ? col(row, "date", 3) : (row[3] || "");
        putImported(data, code, value, date, unit);
    }
    return data;
}
function fromMarkdown(text) {
    const data = emptyImport();
    const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/);
    let mode = "none";
    let dated = todayIso();
    let inCodeTable = false;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const h2 = /^##\s+\d+\.\s+(.+?)\s*$/.exec(line);
        if (h2) {
            const title = h2[1].trim().toLowerCase();
            mode = title.includes("анализ") ? "labs" : title.includes("параметр") ? "params" : "other";
            dated = todayIso();
            inCodeTable = false;
            continue;
        }
        const h3 = /^###\s+(.+?)\s*$/.exec(line);
        if (h3 && (mode === "labs" || mode === "params")) {
            const raw = h3[1].trim();
            const m = /^(\d{4}-\d{2}-\d{2})/.exec(raw)
                || /^(\d{1,2}\.\d{1,2}\.\d{4})/.exec(raw)
                || /(?:от\s+)?(\d{4}-\d{2}-\d{2}|\d{1,2}\.\d{1,2}\.\d{4})/i.exec(raw);
            dated = m ? parseExportDate(m[1]) : todayIso();
            inCodeTable = false;
            continue;
        }
        if (/^\|\s*Поле\s*\|\s*Код\s*\|\s*Значение\s*\|/i.test(line)) {
            inCodeTable = true;
            continue;
        }
        if (inCodeTable) {
            if (/^\|\s*-+/.test(line))
                continue;
            if (!line.trim().startsWith("|")) {
                inCodeTable = false;
                continue;
            }
            const parts = line.split("|").map(x => x.trim());
            const cells = parts[0] === "" && parts[parts.length - 1] === "" ? parts.slice(1, -1) : parts;
            if (cells.length < 3)
                continue;
            const code = cells[1];
            const rawVal = cells[2].replace(/<br\s*\/?>/gi, "\n").trim();
            const f = fieldByAny(code);
            let vraw = rawVal;
            if (f && (f.type === "number" || f.type === "scale")) {
                const num = rawVal.match(/-?\d+(?:[.,]\d+)?/);
                if (num)
                    vraw = num[0];
            }
            else if (f && f.type === "yesno") {
                vraw = /да/i.test(rawVal) ? "1" : /нет/i.test(rawVal) ? "0" : rawVal;
            }
            if (mode === "labs")
                putImported(data, code, vraw, dated);
            else if (mode === "params") {
                const useDated = isParamHistCode(code) || /^EXAM:/i.test(code);
                putImported(data, code, vraw, useDated ? dated : todayIso());
            }
            else
                putImported(data, code, vraw, todayIso());
        }
    }
    return data;
}
function applyImport(c, data) {
    let nVals = 0, nLabSets = 0, nParamSets = 0, nExamFills = 0;
    for (const [code, v] of Object.entries(data.other)) {
        c.values[code] = v;
        nVals++;
    }
    c.labs = c.labs || [];
    let lastLab = null;
    for (const [date, values] of data.labs) {
        const keys = Object.keys(values);
        if (!keys.length)
            continue;
        nVals += keys.length;
        nLabSets++;
        for (const code of keys)
            if (isExtraCode(code))
                (labAdded[c.id] = labAdded[c.id] || new Set()).add(code);
        const now = new Date().toISOString();
        const s = { id: "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), date, values: { ...values }, savedAt: now };
        c.labs.push(s);
        lastLab = s;
    }
    if (lastLab) {
        c.labSel = lastLab.id;
        c.labMeta = { date: lastLab.date, ...(lastLab.time ? { time: lastLab.time } : {}) };
        loadBuf(c, lastLab.values);
    }
    c.params = c.params || [];
    let lastParam = null;
    for (const [date, values] of data.params) {
        const keys = Object.keys(values);
        if (!keys.length)
            continue;
        nVals += keys.length;
        nParamSets++;
        const now = new Date().toISOString();
        const s = { id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), date, values: { ...values }, savedAt: now };
        c.params.push(s);
        lastParam = s;
    }
    if (lastParam) {
        c.paramSel = lastParam.id;
        c.paramMeta = { date: lastParam.date, ...(lastParam.time ? { time: lastParam.time } : {}) };
        loadParamBuf(c, lastParam.values);
    }
    Exams.applyOwn(Settings.load().exams);
    c.examFills = c.examFills || [];
    let lastExamDate = "";
    for (const slot of data.exams.values()) {
        const keys = Object.keys(slot.values);
        if (!keys.length)
            continue;
        nVals += keys.length;
        nExamFills++;
        const it = Exams.get(slot.examId);
        const now = new Date().toISOString();
        const existing = c.examFills.find(x => x.examId === slot.examId && x.date === slot.date);
        if (existing) {
            Object.assign(existing.values, slot.values);
            existing.savedAt = now;
        }
        else {
            c.examFills.push({
                id: "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
                examId: slot.examId,
                name: it?.name || slot.examId,
                date: slot.date,
                savedAt: now,
                values: { ...slot.values },
            });
        }
        if (!lastExamDate || slot.date > lastExamDate)
            lastExamDate = slot.date;
    }
    if (lastExamDate) {
        c.examSel = lastExamDate;
        c.examMeta = { date: lastExamDate };
    }
    if (c.examFills.length)
        ExamPick.migrateExamFills(c.examFills);
    if (!nLabSets && !nParamSets && !nExamFills && !Object.keys(data.other).length)
        return "";
    const parts = [];
    if (nLabSets)
        parts.push(nLabSets === 1 ? "1 сдача анализов" : nLabSets + " сдач анализов");
    if (nParamSets)
        parts.push(nParamSets === 1 ? "1 срез параметров" : nParamSets + " срезов параметров");
    if (nExamFills)
        parts.push(nExamFills === 1 ? "1 бланк осмотра" : nExamFills + " бланков осмотра");
    if (nVals)
        parts.push(nVals + " показателей");
    return "Загружено: " + parts.join(", ");
}
function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
Settings.setClientFolderHooks({
    folderErr: () => folderErr,
    setFolderError: folderError,
    clearFolderErr: () => { folderErr = ""; },
    syncFolder,
    resetClientFolders: () => {
        const data = loadAll();
        for (const c of Object.values(data.clients))
            delete c.folder;
        saveAll(data);
    },
    clientsWord,
});
window.addEventListener("hashchange", route);
Promise.all([FS.init().catch(folderError), Settings.Store.init(), Norms.loadNorms(), Labs.loadLabs()])
    .then(() => Labs.applyOwn(Settings.load().labs))
    .finally(route);
// настройки дочитались из папки, открылся доступ или введён пароль — перерисовать страницу настроек
Settings.Store.onChange(() => { if (location.hash.startsWith("#/settings"))
    route(); });
// кнопка языка в шапке — обновить подпись; полный перевод UI — позже
window.addEventListener("electrodoctor-locale", () => {
    I18n.syncFromStorage();
    renderNav();
    // перерисовать текущий экран кабинета (меню, вкладки, настройки)
    route();
});
