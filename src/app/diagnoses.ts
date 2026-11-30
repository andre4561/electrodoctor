// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — разделы диагнозов по врачебным специальностям (Настройки → Диагнозы).
// Данные — docs/data/diagnoses.json; его собирает tools/diagnoses_sections.py по тегам статей.
// Карточки разделов — в том же стиле, что главная страница статей: иконка, название, подпись, число.

import * as Settings from "./settings.js";
import * as Sg from "./signs.js";
import type * as Norms from "./norms.js";
import { STEPS } from "./fields.js";
import * as Labs from "./labs.js";
import * as Exams from "./exams.js";
import * as I18n from "./i18n.js";
import { lockScroll, unlockScroll } from "./ui.js";

export interface DxSection { id: string; title: string; desc: string; tags: string[] }
export interface DxFlag { id: string; title: string; tags: string[] }
export interface DxItem { title: string; sections: string[]; flags?: string[] }
export interface DxData { sections: DxSection[]; flags: DxFlag[]; items: Record<string, DxItem> }

export const DX_URL = "../data/diagnoses.json";
let signsReady = false;
let data: DxData | null = null, loadError = "", loading: Promise<void> | null = null;
export function loadDiagnoses(): Promise<void> {
  return loading || (loading = fetch(DX_URL, { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error("ответ " + r.status); return r.json(); })
    .then(j => { if (j.format !== "electrodoctor-diagnoses") throw new Error("это не файл разделов диагнозов"); data = j; })
    .catch(e => { loadError = "Не загрузились разделы диагнозов (" + DX_URL + "): " + ((e && e.message) || e); loading = null; }));
}

const S = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
const ICONS: Record<string, string> = {
  cardio: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M5.5 12H8l1.5-2.5 3 5 1.5-2.5h4"/>',
  pulmo: '<path d="M12 3v8"/><path d="M12 9.5c-.8 1-1.7 1.5-2.6 1.5M12 9.5c.8 1 1.7 1.5 2.6 1.5"/><path d="M9 6.5C6 6.5 4 11.5 4 16.5c0 2 1 3.5 3 3.5s3-1.2 3-3.2V9c0-1.6-.4-2.5-1-2.5z"/><path d="M15 6.5c3 0 5 5 5 10 0 2-1 3.5-3 3.5s-3-1.2-3-3.2V9c0-1.6.4-2.5 1-2.5z"/>',
  gastro: '<path d="M10 3v4c0 2.2-4 3.2-4 8a6 6 0 0 0 6 6c4 0 7-3 7-7 0-3-2-5-5-5-1.5 0-2.3 1-2.3 2.2"/><path d="M9 3h3"/>',
  endo: '<path d="M12 8c-1-3.2-6-4.2-7 0-1 4.2 2 8 5 8 1.1 0 2-.9 2-2"/><path d="M12 8c1-3.2 6-4.2 7 0 1 4.2-2 8-5 8-1.1 0-2-.9-2-2"/><path d="M12 8v6M12 4v1.5"/>',
  neuro: '<path d="M9 4.2A3 3 0 0 0 6 7a3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1.2V5.5A2.2 2.2 0 0 0 9 4.2z"/><path d="M15 4.2A3 3 0 0 1 18 7a3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1.2V5.5a2.2 2.2 0 0 1 3-1.3z"/><path d="M8 10h2M14 14h2"/>',
  psych: '<path d="M6 21v-4a7 7 0 1 1 11.5-5.4L19 15h-2v2a2 2 0 0 1-2 2h-2v2"/><path d="M10 9.5a1.5 1.5 0 0 1 3-.4 1.5 1.5 0 0 1 3 .4c0 1.6-3 3.5-3 3.5s-3-1.9-3-3.5z"/>',
  nephro: '<path d="M10 4C6 4 4 8 4 12s2 8 6 8c2 0 3-1.5 3-3.5S11 14 11 12s2-2.5 2-4.5S12 4 10 4z"/><path d="M13 12h3l3 6"/>',
  gyn: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>',
  andro: '<circle cx="10" cy="14" r="5"/><path d="M13.5 10.5L20 4M15 4h5v5"/>',
  hemat: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/><path d="M9.5 14.5A2.5 2.5 0 0 0 12 17"/>',
  rheum: '<path d="M8 3v5.5a4 4 0 0 0 8 0V3"/><path d="M8 21v-4.5a4 4 0 0 1 8 0V21"/><path d="M6 12.5h2M16 12.5h2"/>',
  ortho: '<path d="M8 7l9 10"/><circle cx="6.2" cy="4.8" r="1.9"/><circle cx="4.8" cy="7.8" r="1.9"/><circle cx="19.2" cy="16.2" r="1.9"/><circle cx="17.8" cy="19.2" r="1.9"/>',
  derma: '<path d="M3 8c3-2 6 2 9 0s6-2 9 0"/><path d="M3 13h18M3 18h18"/><path d="M8 13v5M15 13v5"/>',
  ophth: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  ent: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0c0 1-1 1.5-1.5 2"/>',
  dent: '<path d="M7 3C5 3 4 5 4 7c0 3 1 5 2 8s1 6 3 6 2-5 3-5 1 5 3 5 2-3 3-6 2-5 2-8c0-2-1-4-3-4s-3 1-5 1-3-1-5-1z"/>',
  infect: '<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.9 2.9M15.5 15.5l2.9 2.9M5.6 18.4l2.9-2.9M15.5 8.5l2.9-2.9"/>',
  immuno: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  onco: '<path d="M12 3a3 3 0 0 0-3 3c0 3 6 9 9 15"/><path d="M12 3a3 3 0 0 1 3 3c0 3-6 9-9 15"/>',
  genetic: '<path d="M7 3c0 5 10 7 10 12 0 3-2 5-2 6"/><path d="M17 3c0 5-10 7-10 12 0 3 2 5 2 6"/><path d="M8.5 7h7M8 17h8M10 12h4"/>',
  other: '<circle cx="12" cy="12" r="9"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
};
const icon = (id: string, size = 20) => `<svg class="dx-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" ${S}>${ICONS[id] || ICONS.other}</svg>`;
const esc = (s: unknown) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as Record<string, string>)[c]);
export function plural(n: number): string {
  if (I18n.getLocale() === "en") return I18n.t(n === 1 ? "set.dx.diag.one" : "set.dx.diag.many", n === 1 ? "diagnosis" : "diagnoses");
  if (n % 10 === 1 && n % 100 !== 11) return I18n.t("set.dx.diag.one", "диагноз");
  if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) return I18n.t("set.dx.diag.few", "диагноза");
  return I18n.t("set.dx.diag.many", "диагнозов");
}
function secWord(n: number): string {
  if (I18n.getLocale() === "en") return I18n.t(n === 1 ? "set.dx.sec.one" : "set.dx.sec.many", n === 1 ? "section" : "sections");
  return n % 10 === 1 && n % 100 !== 11
    ? I18n.t("set.dx.sec.one", "разделе")
    : I18n.t("set.dx.sec.many", "разделах");
}
function secLabel(id: string, fallback: string): string {
  return I18n.t("set.dx.sec." + id, fallback);
}
function secDesc(id: string, fallback: string): string {
  return I18n.t("set.dx.sec." + id + ".desc", fallback);
}
export const articleUrl = (name: string) => "../articles/diagnoses/" + encodeURIComponent(name) + ".html";

/** Свои оверлеи без полной копии настроек (load() делает JSON deep-clone — дорого в циклах). */
function dxSectionsOwn(): Record<string, string[]> {
  return (Settings.Store.getData()?.dxSections || {}) as Record<string, string[]>;
}
function signsOwn(): Record<string, Sg.Signs> {
  return (Settings.Store.getData()?.signs || {}) as Record<string, Sg.Signs>;
}
function ownDiagnoses(): Record<string, DxItem> {
  return (Settings.Store.getData()?.ownDiagnoses || {}) as Record<string, DxItem>;
}
export function isOwnDx(name: string): boolean {
  return !!ownDiagnoses()[name];
}

/** Избранные диагнозы и режим Все / Избранное (настройки + расчёт в кабинете). */
export type DxScope = "all" | "fav";
export function favoriteList(): string[] {
  const raw = Settings.Store.getData()?.favoriteDiagnoses;
  return Array.isArray(raw) ? raw.filter(x => typeof x === "string" && x) : [];
}
export function favoriteSet(): Set<string> {
  return new Set(favoriteList());
}
export function favoriteCount(): number {
  return favoriteList().length;
}
export function isFavorite(name: string): boolean {
  return favoriteSet().has(name);
}
export function dxScope(): DxScope {
  const d = Settings.Store.getData();
  if (d?.dxScope === "fav" && favoriteCount() > 0) return "fav";
  return "all";
}
export function setDxScope(scope: DxScope): void {
  const st = Settings.load();
  if (scope === "fav" && !(st.favoriteDiagnoses || []).length) {
    st.dxScope = "all";
  } else {
    st.dxScope = scope === "fav" ? "fav" : "all";
  }
  Settings.save(st);
}
/** Вкл/выкл звезду. Если сняли последнюю при режиме «Избранное» — режим → Все. */
export function toggleFavorite(name: string): boolean {
  const st = Settings.load();
  const set = new Set(st.favoriteDiagnoses || []);
  if (set.has(name)) set.delete(name); else set.add(name);
  st.favoriteDiagnoses = [...set];
  if (!st.favoriteDiagnoses.length) st.dxScope = "all";
  Settings.save(st);
  return set.has(name);
}
function favBtn(name: string, on: boolean): string {
  return `<button type="button" class="dx-fav${on ? " on" : ""}" data-dx-fav="${esc(name)}" aria-pressed="${on ? "true" : "false"}" title="${esc(on
    ? I18n.t("set.dx.fav_off", "Убрать из избранного")
    : I18n.t("set.dx.fav_on", "В избранное"))}" aria-label="${esc(on
    ? I18n.t("set.dx.fav_off", "Убрать из избранного")
    : I18n.t("set.dx.fav_on", "В избранное"))}">★</button>`;
}
function scopeSegHtml(): string {
  const scope = dxScope();
  const n = favoriteCount();
  return `<span class="seg dx-scope" role="group" aria-label="${esc(I18n.t("set.dx.scope_aria", "Показ диагнозов"))}">
    <button type="button" data-dx-scope="all"${scope === "all" ? ' class="on"' : ""}>${esc(I18n.t("set.dx.scope_all", "Все"))}</button>
    <button type="button" data-dx-scope="fav"${scope === "fav" ? ' class="on"' : ""}${n ? "" : " disabled"} title="${esc(n
      ? I18n.t("set.dx.scope_fav_tip", "Только избранные, без разделов")
      : I18n.t("set.dx.scope_fav_empty", "Сначала отметьте диагнозы звёздочкой"))}">${esc(I18n.t("set.dx.scope_fav", "Избранное"))}${n ? ` ${n}` : ""}</button>
  </span>`;
}

/** Каталог + свои диагнозы из настроек (своё перекрывает ключ при совпадении). */
function itemsAll(): Record<string, DxItem> {
  if (!data) return { ...ownDiagnoses() };
  return { ...data.items, ...ownDiagnoses() };
}
function itemOf(name: string): DxItem | undefined {
  return ownDiagnoses()[name] || (data && data.items[name]) || undefined;
}

/** Разделы диагноза: своё в настройках перекрывает docs/data/diagnoses.json. */
export function sectionsOf(name: string, item?: DxItem): string[] {
  const overlay = dxSectionsOwn()[name];
  if (overlay && overlay.length) return overlay.slice();
  const base = item || itemOf(name);
  return base && base.sections.length ? base.sections.slice() : [];
}
function putSections(name: string, secs: string[] | null): void {
  const st = Settings.load();
  if (st.ownDiagnoses && st.ownDiagnoses[name]) {
    const own = { ...st.ownDiagnoses };
    own[name] = { ...own[name], sections: (secs && secs.length) ? secs.slice() : [] };
    st.ownDiagnoses = own;
    const ov = { ...(st.dxSections || {}) };
    delete ov[name];
    st.dxSections = ov;
    Settings.save(st);
    return;
  }
  const own = { ...(st.dxSections || {}) };
  const fileSecs = (data && data.items[name] && data.items[name].sections) || [];
  const same = secs && secs.length === fileSecs.length && secs.every((s, i) => s === fileSecs[i]);
  if (!secs || !secs.length || same) delete own[name];
  else own[name] = secs;
  st.dxSections = own;
  Settings.save(st);
}
function sectionsHtml(name: string, item: DxItem): string {
  const secs = sectionsOf(name, item);
  if (!secs.length) return `<span class="muted">${esc(I18n.t("set.dx.no_sec", "без специальности"))}</span>`;
  return secs.map(s => `<a href="#/settings/diagnoses/${esc(s)}">${esc(sectionTitle(s))}</a>`).join(", ");
}
/** Краткие метки разделов в строке списка: «кар», «пси»… */
function secAbbr(title: string): string {
  const letters = [...title].filter(c => /\p{L}/u.test(c));
  return letters.slice(0, 3).join("").toLocaleLowerCase("ru");
}
export function sectionsShortHtml(name: string, item: DxItem): string {
  const secs = sectionsOf(name, item);
  if (!secs.length) return "";
  return `<span class="dx-sec-abbrs" data-dx-secs>${secs.map(id => {
    const t = sectionTitle(id);
    return `<span class="dx-sec-abbr" title="${esc(t)}">${esc(secAbbr(t))}</span>`;
  }).join("")}</span>`;
}

/** Диагнозы, в признаках которых есть анализ с этим кодом (файл статьи → заголовок → раздел). */
export function diagnosesUsingLab(code: string): { file: string; title: string; section: string }[] {
  if (!data || !code) return [];
  const own = signsOwn();
  const out: { file: string; title: string; section: string }[] = [];
  for (const [file, item] of Object.entries(itemsAll())) {
    const s = own[file] || Sg.FILE_SIGNS[file];
    if (!s || !Sg.labSigns(s).some(l => l.code === code)) continue;
    out.push({ file, title: item.title, section: sectionsOf(file, item)[0] || "" });
  }
  return out.sort((a, b) => a.title.localeCompare(b.title, "ru"));
}

// Настройки → Диагнозы: карточки разделов; #/settings/diagnoses/<раздел> — список;
// #/settings/diagnoses/<раздел>/<имя файла статьи> — сразу раскрытый диагноз с признаками
export function draw(main: HTMLElement): void {
  if ((!data && !loadError) || !signsReady) { main.innerHTML = `<p class="muted">${esc(I18n.t("set.dx.loading", "Загружаю разделы…"))}</p>`; Promise.all([loadDiagnoses(), Sg.loadSigns()]).then(() => { signsReady = true; draw(main); }); return; }
  if (!data) { main.innerHTML = `<div class="card"><p class="err">${esc(loadError)}</p></div>`; return; }
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const sub = decodeURIComponent(parts[2] || "");
  const focusDx = decodeURIComponent(parts[3] || "");
  const sec = data.sections.find(s => s.id === sub);
  if (sec) return drawSection(main, data, sec, focusDx || undefined);
  // Один проход по диагнозам: счётчики разделов + индекс поиска (без тысяч Settings.load()).
  const overlay = dxSectionsOwn();
  const items = itemsAll();
  const names = Object.keys(items);
  const counts: Record<string, number> = {};
  for (const s of data.sections) counts[s.id] = 0;
  type Hit = { name: string; title: string; sections: string[]; k: string };
  const all: Hit[] = [];
  for (const [name, item] of Object.entries(items)) {
    const o = overlay[name];
    const secs = o && o.length ? o : (item.sections.length ? item.sections : []);
    for (const id of secs) {
      if (counts[id] === undefined) continue;
      counts[id]++;
    }
    all.push({ name, title: item.title, sections: secs.slice(), k: item.title.toLowerCase() });
  }
  all.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  const agentsById = new Map(Settings.load().agents.map(a => [a.id, a]));
  const secAgentsMap = (Settings.Store.getData()?.sectionAgents || {}) as Record<string, string[]>;
  const agentsOnCard = (secId: string) => (secAgentsMap[secId] || [])
    .map(id => agentsById.get(id))
    .filter((a): a is Settings.Agent => !!a);
  const agentsTip = I18n.t("set.dx.sec_agents_tip", "Врачи раздела");
  const agentsLabel = (secId: string) => {
    const xs = agentsOnCard(secId);
    const text = xs.length
      ? xs.map(a => esc(a.name)).join(", ")
      : esc(I18n.t("set.dx.sec_agents_none", "врачи не привязаны"));
    const empty = xs.length ? "" : " empty";
    return `<button type="button" class="dx-card-agent-link${empty}" data-sec-agents="${esc(secId)}" title="${esc(agentsTip)}">${text}</button>`;
  };
  const scope = dxScope();
  const fav = favoriteSet();
  const favHits = all.filter(x => fav.has(x.name));
  const headCount = scope === "fav"
    ? I18n.t("set.dx.fav_count", "{n} в избранном", { n: favHits.length })
    : I18n.t("set.dx.count", "{n} {word} в {sections} {secWord}", { n: names.length, word: plural(names.length), sections: data.sections.length, secWord: secWord(data.sections.length) });
  // «Все» — только карточки разделов. «Избранное» — плоский список тех же строк, что в разделе.
  if (scope === "fav") {
    const favList = sortSecList(favHits.map(x => [x.name, items[x.name]] as [string, DxItem]));
    main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.diagnoses", "Диагнозы"))}</h2>${scopeSegHtml()}<span class="muted" id="dxcount">${esc(headCount)}</span></div>
      <div class="dx-secbar dx-fav-bar">
        <span class="seg dx-sec-sort" role="group" aria-label="${esc(I18n.t("set.dx.sort_aria", "Сортировка"))}">
          <button type="button" data-sec-sort="prior"${secSort === "prior" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_prior", "по распространённости (как часто встречается)"))}">${I18n.getLocale() === "en" ? "By %" : "По %"}</button>
          <button type="button" data-sec-sort="alpha"${secSort === "alpha" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_alpha", "по алфавиту"))}">${I18n.getLocale() === "en" ? "A–Z" : "А–Я"}</button>
        </span>
        <input type="search" id="dxq" placeholder="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}" aria-label="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}">
        <button type="button" class="btn primary" id="dx-add">${esc(I18n.t("set.dx.add", "Добавить диагноз"))}</button>
      </div>
      <div class="dx-acc" id="dx-favs">${favList.map(([name, it]) => dxItemRowHtml(name, it)).join("")
        || `<p class="muted">${esc(I18n.t("set.dx.fav_list_empty", "В избранном пока пусто."))}</p>`}</div>
      <p class="muted empty" id="dxempty" hidden>${esc(I18n.t("set.dx.empty", "Ничего не найдено"))}</p>`;
    const acc = main.querySelector<HTMLElement>("#dx-favs")!;
    const total = favList.length;
    bindDxItemAcc(main, acc, {
      onFavChange: (name, on) => {
        if (on) return;
        const row = acc.querySelector<HTMLElement>(`details[data-dx="${CSS.escape(name)}"]`);
        row?.remove();
        if (!favoriteCount()) { setDxScope("all"); draw(main); return; }
        const left = acc.querySelectorAll(".dx-item").length;
        const cnt = main.querySelector<HTMLElement>("#dxcount");
        if (cnt) cnt.textContent = I18n.t("set.dx.fav_count", "{n} в избранном", { n: left });
        // обновить чип «Избранное N»
        const seg = main.querySelector(".dx-scope");
        if (seg) seg.outerHTML = scopeSegHtml();
        main.querySelectorAll<HTMLButtonElement>("[data-dx-scope]").forEach(b => b.addEventListener("click", () => {
          if (b.disabled) return;
          const next = (b.dataset.dxScope || "all") as DxScope;
          if (next === dxScope()) return;
          setDxScope(next);
          draw(main);
        }));
      },
    });
    const qi = main.querySelector<HTMLInputElement>("#dxq")!;
    const apply = () => {
      const s = qi.value.trim().toLowerCase(); let n = 0;
      acc.querySelectorAll<HTMLElement>(".dx-item").forEach(li => {
        const ok = !s || (li.dataset.k || "").includes(s);
        li.hidden = !ok; if (ok) n++;
      });
      main.querySelector<HTMLElement>("#dxempty")!.hidden = n > 0 || !total;
      const cnt = main.querySelector<HTMLElement>("#dxcount");
      if (cnt) cnt.textContent = I18n.t("set.dx.fav_count", "{n} в избранном", { n }) + (n !== total && total ? ` · ${total}` : "");
    };
    const reorder = () => {
      const rows = [...acc.querySelectorAll<HTMLElement>(".dx-item")];
      rows.sort((a, b) => secSort === "prior"
        ? (+b.dataset.prior! - +a.dataset.prior!) || (a.dataset.title || "").localeCompare(b.dataset.title || "", "ru")
        : (a.dataset.title || "").localeCompare(b.dataset.title || "", "ru"));
      rows.forEach(el => acc.appendChild(el));
      apply();
    };
    qi.addEventListener("input", apply);
    main.querySelectorAll<HTMLButtonElement>("[data-sec-sort]").forEach(b => b.addEventListener("click", () => {
      const next = (b.dataset.secSort || "alpha") as SecSort;
      if (next === secSort) return;
      secSort = next;
      main.querySelectorAll("[data-sec-sort]").forEach(x => x.classList.toggle("on", x === b));
      reorder();
    }));
    main.querySelectorAll<HTMLButtonElement>("[data-dx-scope]").forEach(b => b.addEventListener("click", () => {
      if (b.disabled) return;
      const next = (b.dataset.dxScope || "all") as DxScope;
      if (next === dxScope()) return;
      setDxScope(next);
      draw(main);
    }));
    main.querySelector<HTMLButtonElement>("#dx-add")!.addEventListener("click", () => openAddDxDialog());
    return;
  }

  main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.diagnoses", "Диагнозы"))}</h2>${scopeSegHtml()}<span class="muted">${esc(headCount)}</span></div>
    <div class="dx-home-bar">
      <input type="search" id="dxq-all" placeholder="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}" aria-label="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}">
      <button type="button" class="btn primary" id="dx-add">${esc(I18n.t("set.dx.add", "Добавить диагноз"))}</button>
    </div>
    <div class="dx-acc" id="dx-hits" hidden></div>
    <p class="muted empty" id="dxempty" hidden>${esc(I18n.t("set.dx.empty", "Ничего не найдено"))}</p>
    <div class="dx-grid" id="dx-secs">${data.sections.map(s => {
      const n = counts[s.id] || 0;
      return `<div class="dx-card" data-sec-card="${esc(s.id)}">
        <a class="dx-card-link" href="#/settings/diagnoses/${esc(s.id)}"><span class="dx-card-top">${icon(s.id)}<span class="dx-name">${esc(secLabel(s.id, s.title))}</span></span><span class="dx-desc">${esc(secDesc(s.id, s.desc))}</span><span class="dx-count">${n} ${plural(n)}</span></a>
        <div class="dx-card-agents" data-sec-agents-label="${esc(s.id)}">${agentsLabel(s.id)}</div>
      </div>`;
    }).join("")}</div>`;
  const qi = main.querySelector<HTMLInputElement>("#dxq-all")!;
  const secsEl = main.querySelector<HTMLElement>("#dx-secs")!;
  const hits = main.querySelector<HTMLElement>("#dx-hits")!;
  const empty = main.querySelector<HTMLElement>("#dxempty")!;
  const apply = () => {
    const s = qi.value.trim().toLowerCase();
    if (!s) {
      secsEl.hidden = false;
      hits.hidden = true;
      hits.innerHTML = "";
      empty.hidden = true;
      return;
    }
    secsEl.hidden = true;
    const found = all.filter(x => x.k.includes(s) || x.name.toLowerCase().includes(s));
    empty.hidden = found.length > 0;
    hits.hidden = found.length === 0;
    hits.innerHTML = found.map(x => {
      const sid = x.sections[0] || "other";
      const also = x.sections.map(id => esc(sectionTitle(id))).join(", ");
      const ownTag = isOwnDx(x.name) ? ` <span class="dx-tag own">${esc(I18n.t("set.dx.own", "своё"))}</span>` : "";
      return `<a class="dx-hit" href="#/settings/diagnoses/${encodeURIComponent(sid)}/${encodeURIComponent(x.name)}">
        <span class="dx-hit-title">${esc(x.title)}${ownTag}</span>
        <small class="muted">${also || esc(I18n.t("set.dx.no_sec", "без специальности"))}</small>
      </a>`;
    }).join("");
  };
  qi.addEventListener("input", apply);
  main.querySelector<HTMLButtonElement>("#dx-add")!.addEventListener("click", () => openAddDxDialog());
  main.querySelectorAll<HTMLButtonElement>("[data-dx-scope]").forEach(b => b.addEventListener("click", () => {
    if (b.disabled) return;
    const next = (b.dataset.dxScope || "all") as DxScope;
    if (next === dxScope()) return;
    setDxScope(next);
    draw(main);
  }));
  secsEl.addEventListener("click", e => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-sec-agents]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const secId = btn.dataset.secAgents!;
    openSectionAgentsDialog(secId, () => {
      const box = main.querySelector<HTMLElement>(`[data-sec-agents-label="${CSS.escape(secId)}"]`);
      if (box) box.innerHTML = agentsLabel(secId);
    });
  });
}


// ---------- вероятность диагнозов у клиента (вкладка «Диагнозы» в карточке) ----------
export async function ready(): Promise<string> {
  await Promise.all([loadDiagnoses(), Sg.loadSigns()]); signsReady = true;
  return loadError;
}
export const labName = (code: string) => LAB_NAME[code] || (Labs.LABS[code] && Labs.LABS[code].name) || code;
export const labUnit = (code: string) => LAB_UNIT[code] || (Labs.LABS[code] && Labs.LABS[code].unit) || "";
export const sectionTitle = (id: string) => {
  const t = ((data && data.sections.find(s => s.id === id)) || { title: id }).title;
  return secLabel(id, t);
};
export const flagTitle = (id: string) => ((data && data.flags.find(f => f.id === id)) || { title: id }).title;
export const currentMethod = (): Sg.Method => method();
export interface Ranked { name: string; item: DxItem; signs: Sg.Signs; score: Sg.DxScore; prior: number }
// Все диагнозы с признаками, посчитанные по анализам клиента; самые вероятные — первыми
// Пол клиента: диагнозы только андрологии не показываем женщинам, только гинекологии — мужчинам.
// ⚠ Временное правило по разделам; точнее — пометить пол у каждого диагноза (см. TODO.md).
function sexFits(item: DxItem, sex: string): boolean {
  const s = item.sections;
  if (sex === "F" && s.length && s.every(x => x === "andro")) return false;
  if (sex === "M" && s.length && s.every(x => x === "gyn")) return false;
  return true;
}
export function rank(values: Record<string, unknown>, ctx: Norms.Ctx): Ranked[] {
  if (!data) return [];
  const m = method(), out: Ranked[] = [], sex = String(values.SEX || "");
  const catalog = itemsAll();
  const favOnly = dxScope() === "fav";
  const fav = favOnly ? favoriteSet() : null;
  let withSigns = Object.keys(catalog).map(n => ({ n, s: signsFor(n) })).filter(x => x.s && Sg.labSigns(x.s).length) as { n: string; s: Sg.Signs }[];
  if (fav) withSigns = withSigns.filter(x => fav.has(x.n));
  const spec = Sg.specificity(withSigns.map(x => x.s));
  for (const { n: name, s } of withSigns) {
    const base = catalog[name];
    const item = { ...base, sections: sectionsOf(name, base) };
    if (!sexFits(item, sex)) continue;
    out.push({ name, item, signs: s, score: Sg.evaluate(s, values, ctx, m, spec), prior: s.prior ?? Sg.DEFAULT_PRIOR });
  }
  return out.sort((a, b) => b.score.p - a.score.p || (b.score.p - b.prior) - (a.score.p - a.prior));
}

// ---------- признаки диагнозов ----------
type Own = Record<string, Sg.Signs>;
const ownSigns = (): Own => signsOwn() as Own;
const method = (): Sg.Method => (Settings.Store.getData()?.signMethod === "dev" ? "dev" : "crit");
/** Способ силы отклонения — тот же, что Настройки → Формула. */
export function signMethod(): Sg.Method { return method(); }
export function setSignMethod(m: Sg.Method): void {
  const st = Settings.load();
  st.signMethod = m === "dev" ? "dev" : "crit";
  Settings.save(st);
}

/** Фильтр по разделам на вкладке Диагнозы: Все / Избранные разделы. */
export type DxSecFilter = "all" | "fav";
export function favoriteSections(): string[] {
  const raw = Settings.Store.getData()?.favoriteSections;
  return Array.isArray(raw) ? raw.filter(x => typeof x === "string" && x) : [];
}
export function dxSecFilter(): DxSecFilter {
  const d = Settings.Store.getData();
  if (d?.dxSecFilter === "fav" && favoriteSections().length) return "fav";
  return "all";
}
export function setDxSecFilter(f: DxSecFilter): void {
  const st = Settings.load();
  if (f === "fav" && !(st.favoriteSections || []).length) st.dxSecFilter = "all";
  else st.dxSecFilter = f === "fav" ? "fav" : "all";
  Settings.save(st);
}
/** Сохранить отмеченные разделы; пустой список → режим «Все». */
export function setFavoriteSections(ids: string[]): void {
  const st = Settings.load();
  const uniq = [...new Set(ids.filter(x => typeof x === "string" && x))];
  st.favoriteSections = uniq;
  st.dxSecFilter = uniq.length ? "fav" : "all";
  Settings.save(st);
}
export function sectionCatalog(): DxSection[] {
  return data ? data.sections.slice() : [];
}
const signsFor = (name: string): Sg.Signs | undefined => ownSigns()[name] || Sg.FILE_SIGNS[name];
function putOwn(name: string, s: Sg.Signs | null): void {
  const st = Settings.load(); const own = { ...(st.signs || {}) };
  if (s) own[name] = s; else delete own[name];
  st.signs = own; Settings.save(st);
}
// Анализы для выбора — числовые поля вкладки «Анализы», по группам
const LAB_GROUPS = (() => {
  const st = STEPS.find(s => s.id === "labs");
  return st ? st.sections.map(s => ({ title: s.title, fields: s.fields.filter(f => f.type === "number") })).filter(g => g.fields.length) : [];
})();
const LAB_NAME: Record<string, string> = {}, LAB_UNIT: Record<string, string> = {};
for (const g of LAB_GROUPS) for (const f of g.fields) { LAB_NAME[f.code] = f.label; LAB_UNIT[f.code] = f.unit || ""; }
const DIRS = (): [Sg.Dir, string][] => [["up", I18n.t("set.dx.dir.up", "↑ выше нормы")], ["down", I18n.t("set.dx.dir.down", "↓ ниже нормы")], ["any", I18n.t("set.dx.dir.any", "↕ любое отклонение")]];
function labRow(sg?: Sg.LabSign): string {
  const code = sg ? sg.code : "";
  const known = !code || LAB_NAME[code];
  const meta = sg ? ` data-why="${esc(sg.why || "")}" data-kind="${esc(sg.kind || "")}" data-src="${esc(sg.src || "")}"` : "";
  const note = sg && (sg.why || sg.kind === "risk" || sg.src === "knowledge") ? `<small class="dx-why">${sg.kind === "risk" ? `<span class="dx-tag">${esc(I18n.t("set.dx.tag.risk", "фактор риска"))}</span> ` : ""}${sg.src === "knowledge" ? `<span class="dx-tag">${esc(I18n.t("set.dx.tag.knowledge", "не из статьи"))}</span> ` : ""}${esc(sg.why || "")}</small>` : "";
  // Показатель не меняют в строке: только надпись (+ скрытый code). Выбор — лишь у пустой строки «+ анализ».
  const codeCell = code
    ? `<span class="dx-lab-name">${esc(labName(code))}${known ? "" : ` <small class="muted">${esc(I18n.t("set.dx.not_in_form", "(нет в анкете)"))}</small>`}</span><input type="hidden" name="code" value="${esc(code)}">${note}`
    : `<select name="code" aria-label="${esc(I18n.t("set.dx.aria.code", "Показатель"))}"><option value="">${esc(I18n.t("set.dx.pick_lab", "— выберите анализ —"))}</option>${LAB_GROUPS.map(g =>
      `<optgroup label="${esc(g.title)}">${g.fields.map(f => `<option value="${esc(f.code)}">${esc(f.label)}</option>`).join("")}</optgroup>`).join("")}</select>${note}`;
  return `<tr data-sign${meta}><td>${codeCell}</td>
    <td><select name="dir" aria-label="${esc(I18n.t("set.dx.aria.dir", "Направление"))}">${DIRS().map(([v, l]) => `<option value="${v}"${(sg ? sg.dir : "up") === v ? " selected" : ""}>${l}</option>`).join("")}</select></td>
    <td><input type="number" name="w" min="0" max="10" step="1" value="${sg ? esc(sg.w) : 5}" aria-label="${esc(I18n.t("set.dx.aria.w", "Важность 0–10"))}"></td>
    <td><select name="normal" aria-label="${esc(I18n.t("set.dx.aria.normal", "Если в норме"))}"><option value="none"${!sg || sg.normal !== "lower" ? " selected" : ""}>${esc(I18n.t("set.dx.normal.none", "не влияет"))}</option><option value="lower"${sg && sg.normal === "lower" ? " selected" : ""}>${esc(I18n.t("set.dx.normal.lower", "снижает вероятность"))}</option></select></td>
    <td><button type="button" class="btn danger" data-dx-act="rm" title="${esc(I18n.t("set.dx.rm_sign", "убрать признак"))}" aria-label="${esc(I18n.t("set.dx.rm_sign", "убрать признак"))}">×</button></td></tr>`;
}
/** Ссылка на слайдер осмотра в настройках (новая вкладка, сразу раскрытый пункт). */
function examSettingsHref(examId: string): string | null {
  Exams.applyOwn(Settings.load().exams as Record<string, Partial<Exams.ExamItem> & { id?: string }> | undefined);
  const it = Exams.get(examId);
  if (!it) return null;
  // Полный путь — иначе target=_blank с одним `#/...` открывает пустую вкладку
  return `${location.pathname}${location.search}#/settings/exam/${encodeURIComponent(it.group)}/${encodeURIComponent(it.id)}`;
}
function examNameHtml(x: Sg.TextSign): string {
  const href = x.examId ? examSettingsHref(x.examId) : null;
  if (!href) return esc(x.name);
  const tip = I18n.t("set.dx.exam_link_tip", "открыть слайдер осмотра в настройках");
  return `<a class="dx-exam-link" href="${esc(href)}" target="_blank" rel="noopener" title="${esc(tip)}">${esc(x.name)}</a>`;
}
const textList = (xs: Sg.TextSign[] | undefined, empty: string, linkExam = false) => xs && xs.length
  ? `<ul class="dx-text">${xs.map(x => `<li>${linkExam ? examNameHtml(x) : esc(x.name)}${x.w != null ? ` <small class="muted">${esc(I18n.t("set.dx.w_label", "важность {w}", { w: x.w }))}</small>` : ""}${x.note ? ` <small class="muted">— ${esc(x.note)}</small>` : ""}</li>`).join("")}</ul>`
  : `<p class="muted dx-later">${empty}</p>`;
const signCountOf = (s: Sg.Signs) =>
  (s.labs || []).length + (s.exam || []).length + (s.instr || []).length;
const dirLabel = (d: Sg.Dir) =>
  d === "down" ? I18n.t("set.dx.dir.down", "↓ ниже нормы")
    : d === "any" ? I18n.t("set.dx.dir.any", "↕ любое отклонение")
      : I18n.t("set.dx.dir.up", "↑ выше нормы");
function signsMd(name: string, s: Sg.Signs): string {
  const item = itemOf(name);
  const title = (item && item.title) || name;
  const secs = sectionsOf(name, item);
  const lines: string[] = [`# ${title}`, ""];
  if (s.prior != null) lines.push(`${I18n.t("set.dx.prior", "Распространённость")}: ${String(s.prior).replace(".", ",")} %`, "");
  if (secs.length) {
    lines.push(`## ${I18n.t("set.dx.doctors", "Разделы")}`, ...secs.map(id => `- ${sectionTitle(id)}`), "");
  }
  lines.push(`## ${I18n.t("set.dx.labs_h", "Анализы")}`);
  if (s.labs && s.labs.length) {
    lines.push("| " + [I18n.t("set.dx.th.code", "Показатель"), "Код", I18n.t("set.dx.th.dir", "Направление"), I18n.t("set.dx.th.w", "Важность"), I18n.t("set.dx.th.normal", "Если в норме")].join(" | ") + " |");
    lines.push("| --- | --- | --- | --- | --- |");
    for (const l of s.labs) {
      const normal = l.normal === "lower"
        ? I18n.t("set.dx.normal.lower", "снижает вероятность")
        : I18n.t("set.dx.normal.none", "не влияет");
      const extra = [l.kind === "risk" ? I18n.t("set.dx.tag.risk", "фактор риска") : "", l.why || ""].filter(Boolean).join("; ");
      lines.push(`| ${labName(l.code)}${extra ? ` (${extra})` : ""} | ${l.code} | ${dirLabel(l.dir)} | ${l.w} | ${normal} |`);
    }
  } else lines.push("_—_");
  lines.push("");
  if (s.nolist && s.nolist.length) {
    lines.push(`## ${I18n.t("set.dx.nolist", "Нужны анализы, которых нет в анкете:")}`);
    for (const x of s.nolist) {
      const bits = [x.name, x.w != null ? `важность ${x.w}` : "", x.dir ? dirLabel(x.dir) : "", x.code || "", x.why || ""].filter(Boolean);
      lines.push(`- ${bits.join(" — ")}`);
    }
    lines.push("");
  }
  lines.push(`## ${I18n.t("set.dx.exam_h", "Осмотр и жалобы")}`);
  if (s.exam && s.exam.length) {
    for (const x of s.exam) {
      lines.push(`- ${x.name}${x.w != null ? ` (важность ${x.w})` : ""}${x.note ? ` — ${x.note}` : ""}`);
    }
  } else lines.push("_—_");
  lines.push("");
  lines.push(`## ${I18n.t("set.dx.instr_h", "Инструментальные исследования")}`);
  if (s.instr && s.instr.length) {
    for (const x of s.instr) {
      lines.push(`- ${x.name}${x.w != null ? ` (важность ${x.w})` : ""}${x.note ? ` — ${x.note}` : ""}`);
    }
  } else lines.push("_—_");
  lines.push("");
  return lines.join("\n");
}
function downloadSignsMd(name: string, form: HTMLElement): void {
  const s = collect(form, name);
  const title = (itemOf(name) && itemOf(name)!.title) || name;
  const md = signsMd(name, s);
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  const safe = title.replace(/[\\/:*?"<>|]+/g, " ").trim().slice(0, 120) || name;
  a.href = URL.createObjectURL(blob);
  a.download = safe + ".md";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function dxBody(name: string): string {
  const s = signsFor(name) || { labs: [] }, own = !!ownSigns()[name];
  const item = itemOf(name) || { title: name, sections: [] };
  const n = signCountOf(s);
  return `<div class="dx-form" data-dxform="${esc(name)}">
    <div class="dx-meta">
      <label>${esc(I18n.t("set.dx.prior", "Распространённость"))} <input type="number" name="prior" min="0.01" max="99" step="0.1" value="${esc(s.prior ?? "")}" placeholder="${Sg.DEFAULT_PRIOR}"> %</label>
      <span class="dx-meta-secs"><button type="button" class="btn" data-dx-act="doctors">${esc(I18n.t("set.dx.doctors", "Разделы"))}</button><small class="muted dx-also">${sectionsHtml(name, item)}</small></span>
    </div>
    <div class="dx-signs-bar">
      <span class="muted" data-dx-signcount>${esc(I18n.t("set.dx.status_n", "признаков: {n}", { n }))}</span>
      <button type="button" class="btn" data-dx-act="export">${esc(I18n.t("set.dx.export", "Выгрузить"))}</button>
      <button type="button" class="btn" data-dx-act="import" disabled title="${esc(I18n.t("set.dx.import_soon", "Скоро"))}">${esc(I18n.t("set.dx.import", "Загрузить"))}</button>
    </div>
    <h4>${esc(I18n.t("set.dx.labs_h", "Анализы"))} <small class="muted">${esc(I18n.t("set.dx.labs_hint", "важность 0–10: насколько отклонение указывает на этот диагноз"))}</small></h4>
    <div class="tblwrap"><table class="dx-signs"><thead><tr><th>${esc(I18n.t("set.dx.th.code", "Показатель"))}</th><th>${esc(I18n.t("set.dx.th.dir", "Направление"))}</th><th>${esc(I18n.t("set.dx.th.w", "Важность"))}</th><th>${esc(I18n.t("set.dx.th.normal", "Если в норме"))}</th><th></th></tr></thead>
      <tbody>${(s.labs || []).map(labRow).join("")}</tbody></table></div>
    <button type="button" class="btn" data-dx-act="add">${esc(I18n.t("set.dx.add_lab", "+ анализ"))}</button>
    ${s.nolist && s.nolist.length ? `<p class="dx-nolist"><b>${esc(I18n.t("set.dx.nolist", "Нужны анализы, которых нет в анкете:"))}</b> ${s.nolist.map(x => `<span title="${esc(x.why || "")}">${esc(x.name)}${x.w != null ? ` (${esc(x.w)})` : ""}</span>`).join(", ")}</p>` : ""}
    <h4>${esc(I18n.t("set.dx.exam_h", "Осмотр и жалобы"))}</h4>${textList(s.exam, I18n.t("set.dx.exam_empty", "Появится следующим шагом: давление, пульс, отёки, жалобы — с той же важностью 0–10."), true)}
    <h4>${esc(I18n.t("set.dx.instr_h", "Инструментальные исследования"))} <small class="muted">${esc(I18n.t("set.dx.instr_hint", "ЭКГ, УЗИ, МРТ, рентген…"))}</small></h4>${textList(s.instr, I18n.t("set.dx.instr_empty", "Пока без значений: в карточке клиента ещё нет полей для таких исследований."))}
    <div class="dx-foot"><span class="set-saved ok" data-dxsaved></span>${own ? `<button type="button" class="btn" data-dx-act="reset">${Sg.FILE_SIGNS[name] ? I18n.t("set.dx.reset_file", "Вернуть исходные признаки") : I18n.t("set.dx.reset_clear", "Очистить признаки")}</button>` : ""}</div>
  </div>`;
}
/** В строке списка — только метка «своё»; число признаков смотрят внутри раскрытия. */
function dxStatus(name: string): string {
  return (!!ownSigns()[name] || isOwnDx(name))
    ? `<span class="dx-tag own">${esc(I18n.t("set.dx.own", "своё"))}</span>`
    : "";
}
function collect(form: HTMLElement, name: string): Sg.Signs {
  const base = signsFor(name) || { labs: [] };
  const labs: Sg.LabSign[] = [];
  form.querySelectorAll<HTMLElement>("tr[data-sign]").forEach(tr => {
    const code = tr.querySelector<HTMLInputElement | HTMLSelectElement>("[name=code]")!.value; if (!code) return;
    const w = Math.min(10, Math.max(0, Math.round(Number(tr.querySelector<HTMLInputElement>("[name=w]")!.value) || 0)));
    const dir = tr.querySelector<HTMLSelectElement>("[name=dir]")!.value as Sg.Dir;
    const normal = tr.querySelector<HTMLSelectElement>("[name=normal]")!.value === "lower" ? "lower" as const : undefined;
    const d = tr.dataset;   // пояснения ИИ сохраняем вместе со строкой
    labs.push({ code, dir, w, ...(normal ? { normal } : {}), ...(d.kind === "risk" ? { kind: "risk" as const } : {}), ...(d.src === "knowledge" ? { src: "knowledge" as const } : {}), ...(d.why ? { why: d.why } : {}) });
  });
  const pr = Number(form.querySelector<HTMLInputElement>("[name=prior]")!.value);
  const out: Sg.Signs = { labs };
  if (form.querySelector<HTMLInputElement>("[name=prior]")!.value !== "" && isFinite(pr)) out.prior = Math.min(99, Math.max(0.01, pr));
  if (base.exam) out.exam = base.exam;
  if (base.instr) out.instr = base.instr;
  if (base.nolist) out.nolist = base.nolist;
  return out;
}

type SecSort = "alpha" | "prior";
let secSort: SecSort = "prior";
const priorOf = (name: string) => signsFor(name)?.prior ?? Sg.DEFAULT_PRIOR;
/** Подпись распространённости в списке раздела: целое %, дробь отбрасываем. */
function priorBadge(name: string): string {
  const text = String(Math.trunc(priorOf(name)));
  return `<span class="dx-prior" title="${esc(I18n.t("set.dx.prior", "Распространённость"))}">${esc(text)}%</span>`;
}
function sortSecList(list: [string, DxItem][]): [string, DxItem][] {
  return [...list].sort((a, b) => secSort === "prior"
    ? priorOf(b[0]) - priorOf(a[0]) || a[1].title.localeCompare(b[1].title, "ru")
    : a[1].title.localeCompare(b[1].title, "ru"));
}

const ICON_COPY = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16V4a2 2 0 0 1 2-2h10"/></svg>`;

/** Короткий указатель диагноза для агента. */
function dxCopyBrief(name: string, it: DxItem): string {
  const secs = sectionsOf(name, it);
  const sid = secs[0] || "other";
  // Для агента — читаемый кириллический путь, без %D0… encodeURIComponent
  const hash = `#/settings/diagnoses/${sid}/${name}`;
  return [
    `диагноз · ${name} — ${it.title}`,
    secs.length ? `разделы: ${secs.join(", ")}` : null,
    hash,
    `статья: docs/articles/diagnoses/${name}.md`,
  ].filter(Boolean).join("\n");
}

function dxCopyBtnHtml(name: string): string {
  const tip = I18n.t("set.dx.copy_tip", "Скопировать для агента");
  return `<button type="button" class="dx-card-copy" data-dx-copy="${esc(name)}" title="${esc(tip)}" aria-label="${esc(tip)}">${ICON_COPY}</button>`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* fallback */ }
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
  } catch {
    return false;
  }
}

/** Одна строка списка диагноза: ★ · % · название · статус · копировать · краткие разделы · шеврон. */
function dxItemRowHtml(name: string, it: DxItem): string {
  const title = data && data.items[name]
    ? `<a class="fold-title dx-art" href="${articleUrl(name)}" target="_blank" rel="noopener" title="${esc(I18n.t("set.dx.art_tip", "статья о диагнозе — откроется в новой вкладке"))}">${esc(it.title)}</a>`
    : `<span class="fold-title">${esc(it.title)}</span>`;
  return `<details class="fold dx-item" data-dx="${esc(name)}" data-k="${esc(it.title.toLowerCase())}" data-prior="${priorOf(name)}" data-title="${esc(it.title)}">
    <summary>${favBtn(name, isFavorite(name))}${priorBadge(name)}<span class="dx-title">${title}</span><span class="fold-status" data-dxstatus>${dxStatus(name)}</span>${dxCopyBtnHtml(name)}${sectionsShortHtml(name, it)}<span class="fold-chev" aria-hidden="true"></span></summary>
    <div class="fold-body" data-dxbody></div></details>`;
}

/** Раскрытие, правка признаков, звезда. secId — текущий раздел (если убрали раздел — строка исчезает). */
function bindDxItemAcc(main: HTMLElement, acc: HTMLElement, opts?: {
  secId?: string;
  onFavChange?: (name: string, on: boolean) => void;
}): void {
  acc.querySelectorAll<HTMLAnchorElement>("a.dx-art").forEach(a => {
    a.addEventListener("click", e => e.stopPropagation());
  });
  acc.querySelectorAll<HTMLButtonElement>("[data-dx-copy]").forEach(btn => {
    btn.addEventListener("click", async e => {
      e.preventDefault();
      e.stopPropagation();
      const name = btn.dataset.dxCopy || "";
      const it = itemOf(name) || { title: btn.closest<HTMLElement>("[data-dx]")?.dataset.title || name, sections: [] };
      const ok = await copyText(dxCopyBrief(name, it));
      btn.querySelector(".dx-copy-flash")?.remove();
      const flash = document.createElement("span");
      flash.className = "dx-copy-flash" + (ok ? "" : " bad");
      flash.setAttribute("role", "status");
      flash.textContent = ok
        ? I18n.t("set.exam.group_copy_ok", "Скопировано в буфер")
        : I18n.t("set.exam.group_copy_fail", "Не удалось скопировать");
      btn.appendChild(flash);
      btn.classList.toggle("on", ok);
      window.setTimeout(() => { flash.remove(); btn.classList.remove("on"); }, 1600);
    });
  });
  acc.querySelectorAll<HTMLButtonElement>("[data-dx-fav]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      const name = btn.dataset.dxFav!;
      const on = toggleFavorite(name);
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.title = on
        ? I18n.t("set.dx.fav_off", "Убрать из избранного")
        : I18n.t("set.dx.fav_on", "В избранное");
      btn.setAttribute("aria-label", btn.title);
      opts?.onFavChange?.(name, on);
    });
  });
  acc.addEventListener("toggle", ev => {
    const d = ev.target as HTMLDetailsElement;
    if (!d.matches || !d.matches("details[data-dx]") || !d.open) return;
    const body = d.querySelector<HTMLElement>("[data-dxbody]")!;
    if (!body.firstChild) body.innerHTML = dxBody(d.dataset.dx!);
  }, true);
  const store = (form: HTMLElement) => {
    const name = form.dataset.dxform!;
    const s = collect(form, name);
    putOwn(name, s);
    const d = form.closest("details")!;
    d.querySelector("[data-dxstatus]")!.innerHTML = dxStatus(name);
    const cnt = form.querySelector<HTMLElement>("[data-dx-signcount]");
    if (cnt) cnt.textContent = I18n.t("set.dx.status_n", "признаков: {n}", { n: signCountOf(s) });
    const foot = form.querySelector<HTMLElement>(".dx-foot");
    if (foot && !foot.querySelector("[data-dx-act=reset]")) {
      foot.insertAdjacentHTML("beforeend", `<button type="button" class="btn" data-dx-act="reset">${Sg.FILE_SIGNS[name] ? I18n.t("set.dx.reset_file", "Вернуть исходные признаки") : I18n.t("set.dx.reset_clear", "Очистить признаки")}</button>`);
    }
    const sv = form.querySelector<HTMLElement>("[data-dxsaved]");
    if (sv) { sv.textContent = I18n.t("set.dx.saved", "Сохранено"); setTimeout(() => { sv.textContent = ""; }, 1500); }
  };
  acc.addEventListener("change", ev => {
    const el = ev.target as HTMLElement;
    if (el.matches("[name=code]")) {
      const tr = el.closest<HTMLElement>("tr")!;
      delete tr.dataset.why; delete tr.dataset.kind; delete tr.dataset.src;
      tr.querySelector(".dx-why")?.remove();
    }
    const f = el.closest<HTMLElement>("[data-dxform]");
    if (f) store(f);
  });
  acc.addEventListener("click", ev => {
    const b = (ev.target as HTMLElement).closest<HTMLElement>("[data-dx-act]");
    if (!b) return;
    const form = b.closest<HTMLElement>("[data-dxform]")!, name = form.dataset.dxform!;
    if (b.dataset.dxAct === "doctors") {
      openDoctorsDialog(name, secs => {
        const det = form.closest("details")!;
        const item = itemOf(name) || { title: name, sections: secs };
        const also = form.querySelector<HTMLElement>(".dx-also");
        if (also) also.innerHTML = sectionsHtml(name, item);
        const abbr = det.querySelector<HTMLElement>("[data-dx-secs]");
        const short = sectionsShortHtml(name, item);
        if (abbr) {
          if (short) abbr.outerHTML = short;
          else abbr.remove();
        } else if (short) {
          const after = det.querySelector("[data-dx-copy]") || det.querySelector(".fold-status");
          after?.insertAdjacentHTML("afterend", short);
        }
        if (opts?.secId && !secs.includes(opts.secId)) {
          det.remove();
          const left = acc.querySelectorAll(".dx-item").length;
          const cnt = main.querySelector<HTMLElement>("#dxcount");
          if (cnt) cnt.textContent = `${left} ${plural(left)}`;
        }
      });
      return;
    }
    if (b.dataset.dxAct === "export") { downloadSignsMd(name, form); return; }
    if (b.dataset.dxAct === "import") return;
    if (b.dataset.dxAct === "add") {
      form.querySelector("tbody")!.insertAdjacentHTML("beforeend", labRow());
      form.querySelector<HTMLSelectElement>("tr[data-sign]:last-child [name=code]")!.focus();
    } else if (b.dataset.dxAct === "rm") {
      b.closest("tr")!.remove();
      store(form);
    } else if (b.dataset.dxAct === "reset") {
      if (!confirm(I18n.t("set.dx.reset_confirm", "Убрать свои правки признаков у этого диагноза?"))) return;
      putOwn(name, null);
      const body = form.parentElement!;
      body.innerHTML = dxBody(name);
      body.closest("details")!.querySelector("[data-dxstatus]")!.innerHTML = dxStatus(name);
    }
  });
}

function openSectionAgentsDialog(secId: string, onSaved: () => void): void {
  if (!data) return;
  const sec = data.sections.find(s => s.id === secId);
  const title = sec ? secLabel(sec.id, sec.title) : secId;
  let picked = Settings.agentsOfSection(secId).map(a => a.id);
  const st = Settings.load();
  const catalog = Settings.talkDoctors(st).concat(
    st.agents.filter(a => !a.enabled && a.id !== Settings.TALK_AGENT_ID && a.id !== "intake-params")
  );
  // уникальные по id, включённые сверху
  const seen = new Set<string>();
  const pool = catalog.filter(a => { if (seen.has(a.id)) return false; seen.add(a.id); return true; });
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  const nameOf = (id: string) => (st.agents.find(a => a.id === id) || { name: id }).name;
  const drawList = () => {
    const box = ov.querySelector<HTMLElement>("#dx-sa-list")!;
    box.innerHTML = picked.length
      ? picked.map(id => `<div class="dx-doc-row" data-id="${esc(id)}"><span>${esc(nameOf(id))}</span><button type="button" class="btn danger" data-rm="${esc(id)}" title="${esc(I18n.t("common.remove", "убрать"))}">×</button></div>`).join("")
      : `<p class="muted">${esc(I18n.t("set.dx.sec_agents_empty", "Пока никого — добавьте врача ниже. В «Поговорить» всё равно будет полный список, эти — подсказка для раздела."))}</p>`;
  };
  const addOpts = () => pool
    .filter(a => !picked.includes(a.id))
    .map(a => `<option value="${esc(a.id)}">${esc(a.name)}${a.enabled ? "" : ` (${I18n.t("set.dx.sec_agents_off", "выкл.")})`}</option>`).join("");
  ov.innerHTML = `<div class="cv-dialog dx-doc-dlg" role="dialog" aria-modal="true" aria-labelledby="dx-sa-title">
    <div class="cv-head"><b id="dx-sa-title">${esc(I18n.t("set.dx.sec_agents_title", "Врачи: {name}", { name: title }))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <p class="muted">${esc(I18n.t("set.dx.sec_agents_lead", "Кто по умолчанию предлагается в «Поговорить» для диагнозов этого раздела. Список чата при этом полный — привязанных подсвечиваем."))}</p>
    <div id="dx-sa-list" class="dx-doc-list"></div>
    <div class="dx-doc-add">
      <select id="dx-sa-pick" aria-label="${esc(I18n.t("set.dx.sec_agents_tip", "Врачи раздела"))}"><option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}</select>
    </div>
    <div class="dx-doc-actions"><button type="button" class="btn primary" id="dx-sa-save">${esc(I18n.t("common.save", "Сохранить"))}</button><button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button></div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  drawList();
  const close = () => { document.removeEventListener("keydown", onKey); ov.remove(); unlockScroll(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
  ov.querySelector("#dx-sa-list")!.addEventListener("click", e => {
    const rm = (e.target as HTMLElement).closest<HTMLElement>("[data-rm]");
    if (!rm) return;
    picked = picked.filter(id => id !== rm.dataset.rm);
    drawList();
    const sel = ov.querySelector<HTMLSelectElement>("#dx-sa-pick")!;
    sel.innerHTML = `<option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}`;
  });
  ov.querySelector<HTMLSelectElement>("#dx-sa-pick")!.addEventListener("change", e => {
    const id = (e.target as HTMLSelectElement).value;
    if (!id) return;
    if (!picked.includes(id)) picked.push(id);
    (e.target as HTMLSelectElement).value = "";
    (e.target as HTMLSelectElement).innerHTML = `<option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}`;
    drawList();
  });
  ov.querySelector("#dx-sa-save")!.addEventListener("click", () => {
    Settings.putSectionAgents(secId, picked);
    onSaved();
    close();
  });
}

function openAddDxDialog(): void {
  if (!data) return;
  let picked: string[] = [];
  const catalog = data.sections.slice();
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  const drawList = () => {
    const box = ov.querySelector<HTMLElement>("#dx-add-secs")!;
    box.innerHTML = picked.length
      ? picked.map(id => `<div class="dx-doc-row" data-id="${esc(id)}"><span>${esc(sectionTitle(id))}</span><button type="button" class="btn danger" data-rm="${esc(id)}" title="${esc(I18n.t("common.remove", "убрать"))}">×</button></div>`).join("")
      : `<p class="muted">${esc(I18n.t("set.dx.add_sec_empty", "Выберите хотя бы один раздел (специальность). От него в «Поговорить» берётся врач; у «Другое» врача может не быть."))}</p>`;
  };
  const addOpts = () => catalog
    .filter(s => !picked.includes(s.id))
    .map(s => `<option value="${esc(s.id)}">${esc(secLabel(s.id, s.title))}</option>`).join("");
  ov.innerHTML = `<div class="cv-dialog dx-doc-dlg" role="dialog" aria-modal="true" aria-labelledby="dx-add-title">
    <div class="cv-head"><b id="dx-add-title">${esc(I18n.t("set.dx.add_title", "Новый диагноз"))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <p class="muted">${esc(I18n.t("set.dx.add_lead", "Диагноз сохранится в ваших настройках (не в каталоге сайта). После создания откроется редактор признаков."))}</p>
    <label class="dx-add-field">${esc(I18n.t("set.dx.add_name", "Название"))}
      <input type="text" id="dx-add-name" maxlength="200" placeholder="${esc(I18n.t("set.dx.add_name_ph", "например, Метаболический синдром"))}" autocomplete="off">
    </label>
    <label class="dx-add-field">${esc(I18n.t("set.dx.prior", "Распространённость"))}
      <span class="dx-add-prior"><input type="number" id="dx-add-prior" min="0.01" max="99" step="0.1" placeholder="${Sg.DEFAULT_PRIOR}"> %</span>
    </label>
    <div id="dx-add-secs" class="dx-doc-list"></div>
    <div class="dx-doc-add">
      <select id="dx-add-pick" aria-label="${esc(I18n.t("set.dx.doctors", "Привязать врачей"))}"><option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}</select>
    </div>
    <p class="err" id="dx-add-err" hidden></p>
    <div class="dx-doc-actions"><button type="button" class="btn primary" id="dx-add-save">${esc(I18n.t("common.save", "Сохранить"))}</button><button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button></div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  drawList();
  const nameInput = ov.querySelector<HTMLInputElement>("#dx-add-name")!;
  nameInput.focus();
  const close = () => { document.removeEventListener("keydown", onKey); ov.remove(); unlockScroll(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
  ov.querySelector("#dx-add-secs")!.addEventListener("click", e => {
    const rm = (e.target as HTMLElement).closest<HTMLElement>("[data-rm]");
    if (!rm) return;
    picked = picked.filter(id => id !== rm.dataset.rm);
    drawList();
    const sel = ov.querySelector<HTMLSelectElement>("#dx-add-pick")!;
    sel.innerHTML = `<option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}`;
  });
  ov.querySelector<HTMLSelectElement>("#dx-add-pick")!.addEventListener("change", e => {
    const id = (e.target as HTMLSelectElement).value;
    if (!id) return;
    if (!picked.includes(id)) picked.push(id);
    (e.target as HTMLSelectElement).value = "";
    (e.target as HTMLSelectElement).innerHTML = `<option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}`;
    drawList();
  });
  ov.querySelector("#dx-add-save")!.addEventListener("click", () => {
    const err = ov.querySelector<HTMLElement>("#dx-add-err")!;
    const title = nameInput.value.trim().replace(/\s+/g, " ");
    if (!title) { err.hidden = false; err.textContent = I18n.t("set.dx.add_need_name", "Укажите название."); return; }
    if (!picked.length) { err.hidden = false; err.textContent = I18n.t("set.dx.doc_need", "Нужен хотя бы один раздел."); return; }
    const key = title;
    if (itemOf(key)) { err.hidden = false; err.textContent = I18n.t("set.dx.add_exists", "Такой диагноз уже есть."); return; }
    const priorRaw = ov.querySelector<HTMLInputElement>("#dx-add-prior")!.value.trim();
    const prior = priorRaw === "" ? undefined : Number(priorRaw);
    if (priorRaw !== "" && (!isFinite(prior!) || prior! < 0.01 || prior! > 99)) {
      err.hidden = false; err.textContent = I18n.t("set.dx.add_bad_prior", "Распространённость — число от 0,01 до 99."); return;
    }
    const st = Settings.load();
    st.ownDiagnoses = { ...(st.ownDiagnoses || {}), [key]: { title, sections: picked.slice() } };
    const signs = { ...(st.signs || {}) } as Record<string, Sg.Signs>;
    const sg: Sg.Signs = { labs: [] };
    if (prior != null) sg.prior = Math.min(99, Math.max(0.01, prior));
    signs[key] = sg;
    st.signs = signs;
    Settings.save(st);
    close();
    location.hash = `#/settings/diagnoses/${encodeURIComponent(picked[0])}/${encodeURIComponent(key)}`;
  });
  nameInput.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); ov.querySelector<HTMLButtonElement>("#dx-add-save")!.click(); }
  });
}

function openDoctorsDialog(name: string, onSaved: (secs: string[]) => void): void {
  if (!data) return;
  const item = itemOf(name);
  let picked = sectionsOf(name, item);
  const catalog = data.sections.slice();
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  const drawList = () => {
    const box = ov.querySelector<HTMLElement>("#dx-doc-list")!;
    box.innerHTML = picked.length
      ? picked.map(id => {
          const title = sectionTitle(id);
          return `<div class="dx-doc-row" data-id="${esc(id)}"><span>${esc(title)}</span><button type="button" class="btn danger" data-rm="${esc(id)}" title="${esc(I18n.t("common.remove", "убрать"))}">×</button></div>`;
        }).join("")
      : `<p class="muted">${esc(I18n.t("set.dx.doc_empty", "Пока ни одного раздела — добавьте ниже."))}</p>`;
  };
  const addOpts = () => catalog
    .filter(s => !picked.includes(s.id))
    .map(s => `<option value="${esc(s.id)}">${esc(secLabel(s.id, s.title))}</option>`).join("");
  ov.innerHTML = `<div class="cv-dialog dx-doc-dlg" role="dialog" aria-modal="true" aria-labelledby="dx-doc-title">
    <div class="cv-head"><b id="dx-doc-title">${esc(I18n.t("set.dx.doc_title", "Разделы: {name}", { name: item ? item.title : name }))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <p class="muted">${esc(I18n.t("set.dx.doc_lead", "В каких специальностях показывать диагноз. Чтобы перенести — уберите старый раздел и добавьте новый. От разделов берутся врачи в «Поговорить»."))}</p>
    <div id="dx-doc-list" class="dx-doc-list"></div>
    <div class="dx-doc-add">
      <select id="dx-doc-pick" aria-label="${esc(I18n.t("set.dx.doctors", "Привязать врачей"))}"><option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}</select>
    </div>
    <p class="err" id="dx-doc-err" hidden></p>
    <div class="dx-doc-actions"><button type="button" class="btn primary" id="dx-doc-save">${esc(I18n.t("common.save", "Сохранить"))}</button><button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button></div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  drawList();
  const close = () => { document.removeEventListener("keydown", onKey); ov.remove(); unlockScroll(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
  ov.querySelector("#dx-doc-list")!.addEventListener("click", e => {
    const rm = (e.target as HTMLElement).closest<HTMLElement>("[data-rm]");
    if (!rm) return;
    picked = picked.filter(id => id !== rm.dataset.rm);
    drawList();
    const sel = ov.querySelector<HTMLSelectElement>("#dx-doc-pick")!;
    sel.innerHTML = `<option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}`;
  });
  ov.querySelector<HTMLSelectElement>("#dx-doc-pick")!.addEventListener("change", e => {
    const id = (e.target as HTMLSelectElement).value;
    if (!id) return;
    if (!picked.includes(id)) picked.push(id);
    (e.target as HTMLSelectElement).value = "";
    (e.target as HTMLSelectElement).innerHTML = `<option value="">${esc(I18n.t("set.dx.doc_add", "+ добавить…"))}</option>${addOpts()}`;
    drawList();
  });
  ov.querySelector("#dx-doc-save")!.addEventListener("click", () => {
    const err = ov.querySelector<HTMLElement>("#dx-doc-err")!;
    if (!picked.length) { err.hidden = false; err.textContent = I18n.t("set.dx.doc_need", "Нужен хотя бы один раздел."); return; }
    putSections(name, picked);
    onSaved(picked.slice());
    close();
  });
}

function drawSection(main: HTMLElement, d: DxData, sec: DxSection, focusDx?: string): void {
  const raw = Object.entries(itemsAll()).filter(([name, it]) => sectionsOf(name, it).includes(sec.id));
  const list = sortSecList(raw);
  main.innerHTML = `<div class="dx-secbar">
      ${icon(sec.id, 32)}
      <h2>${esc(secLabel(sec.id, sec.title))}</h2>
      <span class="muted" id="dxcount">${list.length} ${plural(list.length)}</span>
      <span class="seg dx-sec-sort" role="group" aria-label="${esc(I18n.t("set.dx.sort_aria", "Сортировка"))}">
        <button type="button" data-sec-sort="prior"${secSort === "prior" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_prior", "по распространённости (как часто встречается)"))}">${I18n.getLocale() === "en" ? "By %" : "По %"}</button>
        <button type="button" data-sec-sort="alpha"${secSort === "alpha" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_alpha", "по алфавиту"))}">${I18n.getLocale() === "en" ? "A–Z" : "А–Я"}</button>
      </span>
      <input type="search" id="dxq" placeholder="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}" aria-label="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}">
    </div>
    <div class="dx-acc">${list.map(([name, it]) => dxItemRowHtml(name, it)).join("")}</div><p class="muted empty" id="dxempty" hidden>${esc(I18n.t("set.dx.empty", "Ничего не найдено"))}</p>`;
  const acc = main.querySelector<HTMLElement>(".dx-acc")!;
  bindDxItemAcc(main, acc, { secId: sec.id });
  const qi = main.querySelector<HTMLInputElement>("#dxq")!;
  const apply = () => {
    const s = qi.value.trim().toLowerCase(); let n = 0;
    main.querySelectorAll<HTMLElement>(".dx-item").forEach(li => {
      const ok = !s || (li.dataset.k || "").includes(s);
      li.hidden = !ok; if (ok) n++;
    });
    main.querySelector<HTMLElement>("#dxempty")!.hidden = n > 0;
    main.querySelector<HTMLElement>("#dxcount")!.textContent = `${n} ${plural(n)}${n !== list.length ? " из " + list.length : ""}`;
  };
  const reorder = () => {
    const items = [...acc.children] as HTMLElement[];
    items.sort((a, b) => secSort === "prior"
      ? (+b.dataset.prior! - +a.dataset.prior!) || (a.dataset.title || "").localeCompare(b.dataset.title || "", "ru")
      : (a.dataset.title || "").localeCompare(b.dataset.title || "", "ru"));
    items.forEach(el => acc.appendChild(el));
    apply();
  };
  qi.addEventListener("input", apply);
  main.querySelectorAll<HTMLButtonElement>("[data-sec-sort]").forEach(b => b.addEventListener("click", () => {
    const next = (b.dataset.secSort || "alpha") as SecSort;
    if (next === secSort) return;
    secSort = next;
    main.querySelectorAll("[data-sec-sort]").forEach(x => x.classList.toggle("on", x === b));
    reorder();
  }));
  // Ссылка с вкладки клиента «признаки в настройках» — сразу раскрыть нужный диагноз
  if (focusDx) {
    const det = [...acc.querySelectorAll<HTMLDetailsElement>("details[data-dx]")].find(el => el.dataset.dx === focusDx);
    if (det) {
      det.open = true;
      const body = det.querySelector<HTMLElement>("[data-dxbody]")!;
      if (!body.firstChild) body.innerHTML = dxBody(focusDx);
      requestAnimationFrame(() => det.scrollIntoView({ block: "start", behavior: "smooth" }));
    }
  }
}
