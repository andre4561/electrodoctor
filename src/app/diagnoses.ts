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
import { foldOpen, lockScroll, unlockScroll } from "./ui.js";

export interface DxSection { id: string; title: string; desc: string; tags: string[] }
export interface DxFlag { id: string; title: string; tags: string[] }
export type DxRole = "PR" | "SL";
export interface DxItem {
  title: string;
  sections: string[];
  flags?: string[];
  /** PR — “причина” (эвристика), SL — “следствие” (эвристика). */
  role?: DxRole;
  /** Для SL: список типичных причин/триггеров (в tooltip). */
  roleCauses?: string[];
}
export interface DxData { sections: DxSection[]; flags: DxFlag[]; items: Record<string, DxItem> }

export const DX_URL = "../data/diagnoses.json";
export const DX_ARCHIVE_URL = "../data/diagnoses-archive.json";
export const DX_ARTICLES_EN_URL = "../data/dx-articles-en.json";
export const PROTOCOL_ARTICLES_EN_URL = "../data/protocol-articles-en.json";
export const signsArchiveUrl = (name: string) =>
  "../data/signs-archive/" + encodeURIComponent(name) + ".json";
export const articleArchiveUrl = (name: string) => {
  if (I18n.getLocale() === "en") {
    // архивных en-статей пока нет — та же заглушка soon
    return "../articles/diagnoses/en/soon.en.html#stem=" + encodeURIComponent(name);
  }
  return "../articles/diagnoses-archive/ru/" + encodeURIComponent(name) + ".ru.html";
};

export interface ArchiveItem {
  title: string;
  sections: string[];
  archivedAt?: string;
  reason?: string;
  mergedInto?: string;
}
export interface ArchiveData {
  format: string;
  about?: string;
  items: Record<string, ArchiveItem>;
}

let signsReady = false;
let data: DxData | null = null, loadError = "", loading: Promise<void> | null = null;
let archiveData: ArchiveData | null = null, archiveError = "", archiveLoading: Promise<void> | null = null;
const archiveSignsCache: Record<string, Sg.Signs | null> = {};
export function loadDiagnoses(): Promise<void> {
  return loading || (loading = Promise.all([
    fetch(DX_URL, { cache: "no-cache" })
      .then(r => { if (!r.ok) throw new Error("ответ " + r.status); return r.json(); })
      .then(j => { if (j.format !== "electrodoctor-diagnoses") throw new Error("это не файл разделов диагнозов"); data = j; }),
    loadDxArticlesEn(),
    loadProtocolArticlesEn(),
  ])
    .then(() => { /* ok */ })
    .catch(e => { loadError = "Не загрузились разделы диагнозов (" + DX_URL + "): " + ((e && e.message) || e); loading = null; }));
}
export function loadArchive(): Promise<void> {
  return archiveLoading || (archiveLoading = fetch(DX_ARCHIVE_URL, { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error("ответ " + r.status); return r.json(); })
    .then(j => {
      if (j.format !== "electrodoctor-diagnoses-archive") throw new Error("это не файл архива диагнозов");
      archiveData = j;
      archiveError = "";
    })
    .catch(e => {
      archiveError = "Не загрузился архив (" + DX_ARCHIVE_URL + "): " + ((e && e.message) || e);
      archiveData = { format: "electrodoctor-diagnoses-archive", items: {} };
      archiveLoading = null;
    }));
}
function loadArchiveSigns(name: string): Promise<Sg.Signs | null> {
  if (Object.prototype.hasOwnProperty.call(archiveSignsCache, name)) {
    return Promise.resolve(archiveSignsCache[name]);
  }
  return fetch(signsArchiveUrl(name), { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error("ответ " + r.status); return r.json(); })
    .then(j => {
      try {
        const parsed = parseSignsOne(j);
        archiveSignsCache[name] = parsed.signs;
        return parsed.signs;
      } catch {
        archiveSignsCache[name] = null;
        return null;
      }
    })
    .catch(() => { archiveSignsCache[name] = null; return null; });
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
  // образ жизни: идущий человек
  lifestyle: '<circle cx="13" cy="5" r="2"/><path d="M8.5 21 11 13l-2-2-3.5 2.5"/><path d="m14 13 3 8"/><path d="M9 10.5 13 12l3.5-4"/>',
};
const icon = (id: string, size = 20) => `<svg class="dx-ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" ${S}>${ICONS[id] || ICONS.other}</svg>`;
const esc = (s: unknown) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as Record<string, string>)[c]);
export function plural(n: number): string {
  if (I18n.getLocale() === "en") return I18n.t(n === 1 ? "set.dx.diag.one" : "set.dx.diag.many", n === 1 ? "diagnosis" : "diagnoses");
  if (n % 10 === 1 && n % 100 !== 11) return I18n.t("set.dx.diag.one", "диагноз");
  if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) return I18n.t("set.dx.diag.few", "диагноза");
  return I18n.t("set.dx.diag.many", "диагнозов");
}
function secLabel(id: string, fallback: string): string {
  return I18n.t("set.dx.sec." + id, fallback);
}
function secDesc(id: string, fallback: string): string {
  return I18n.t("set.dx.sec." + id + ".desc", fallback);
}
/** Подпись группы причин (слайдер); id канонический, fallback — title из JSON. */
function causeGroupLabel(id: string, fallback: string): string {
  return I18n.t("set.causes.g." + id, fallback);
}
function causePartLabel(id: string, fallback: string): string {
  return I18n.t("set.causes.part." + id, fallback);
}
/** Англ. статьи диагнозов: stem → { title }. Пусто → ссылки на soon.en.html. */
let dxEnArticles: Record<string, { title: string }> = {};
let dxEnLoading: Promise<void> | null = null;

export function loadDxArticlesEn(): Promise<void> {
  return dxEnLoading || (dxEnLoading = fetch(DX_ARTICLES_EN_URL, { cache: "no-cache" })
    .then(r => (r.ok ? r.json() : null))
    .then(j => {
      dxEnArticles = (j && j.items && typeof j.items === "object") ? j.items : {};
    })
    .catch(() => { dxEnArticles = {}; })
    .then(() => { /* keep resolved */ }));
}

/** Подпись диагноза в UI: при en — Title из <stem>.en.md, иначе русское из каталога. */
export function dxDisplayTitle(name: string, fallback: string): string {
  if (I18n.getLocale() === "en") {
    const t = (dxEnArticles[name]?.title || "").trim();
    if (t) return t;
  }
  return fallback || name;
}

let protocolEnArticles: Record<string, { title: string }> = {};
let protocolEnLoading: Promise<void> | null = null;

export function loadProtocolArticlesEn(): Promise<void> {
  return protocolEnLoading || (protocolEnLoading = fetch(PROTOCOL_ARTICLES_EN_URL, { cache: "no-cache" })
    .then(r => (r.ok ? r.json() : null))
    .then(j => {
      protocolEnArticles = (j && j.items && typeof j.items === "object") ? j.items : {};
    })
    .catch(() => { protocolEnArticles = {}; })
    .then(() => { /* keep resolved */ }));
}

/** Подпись протокола: при en — Title из <stem>.en.md, иначе канонический title группы. */
export function protocolDisplayTitle(stem: string, fallback: string): string {
  const key = (stem || "").trim();
  if (key && I18n.getLocale() === "en") {
    const t = (protocolEnArticles[key]?.title || "").trim();
    if (t) return t;
  }
  return fallback || key;
}

/** Статья диагноза: …/diagnoses/ru|<en>/<stem>[.en].html (короткий путь). */
export const articleUrl = (name: string) => {
  if (I18n.getLocale() === "en") {
    if (dxEnArticles[name]) {
      return "../articles/diagnoses/en/" + encodeURIComponent(name) + ".en.html";
    }
    return "../articles/diagnoses/en/soon.en.html#stem=" + encodeURIComponent(name);
  }
  return "../articles/diagnoses/ru/" + encodeURIComponent(name) + ".ru.html";
};

function dxArtTip(name: string): string {
  if (I18n.getLocale() === "en" && !dxEnArticles[name]) {
    return I18n.t("set.dx.art_soon_tip", "English article coming soon");
  }
  return I18n.t("set.dx.art_tip", "статья о диагнозе — откроется в новой вкладке");
}

/** Протокол: protocols/ru|<en>/<title>[.ru|.en].md; нет en — soon. */
export const protocolUrl = (title: string) => {
  const stem = (title || "").trim();
  if (I18n.getLocale() === "en") {
    if (protocolEnArticles[stem]) {
      return "../articles/protocols/en/" + encodeURIComponent(stem) + ".en.html";
    }
    return "../articles/protocols/en/soon.en.html#stem=" + encodeURIComponent(stem);
  }
  return "../articles/protocols/ru/" + encodeURIComponent(stem) + ".ru.html";
};

function protocolArtTip(stem: string): string {
  const key = (stem || "").trim();
  if (I18n.getLocale() === "en" && key && !protocolEnArticles[key]) {
    return I18n.t("set.dx.proto_soon_tip", "English protocol article coming soon");
  }
  return I18n.t("set.dx.proto_tip", "протокол лечения — откроется в новой вкладке");
}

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

/** Наборы диагнозов: Все / выбранный набор (настройки + расчёт в кабинете). */
export type DxScope = string; // "all" | id набора
export interface DxSet { id: string; name: string; diagnoses: string[] }

function newDxSetId(): string {
  return "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function normalizeDxSets(raw: unknown): DxSet[] {
  if (!Array.isArray(raw)) return [];
  const out: DxSet[] = [];
  for (const x of raw) {
    if (!x || typeof x !== "object") continue;
    const o = x as Record<string, unknown>;
    const id = typeof o.id === "string" && o.id.trim() ? o.id.trim() : newDxSetId();
    const name = typeof o.name === "string" ? o.name.trim() : "";
    if (!name) continue;
    const diagnoses = Array.isArray(o.diagnoses)
      ? [...new Set(o.diagnoses.filter((d): d is string => typeof d === "string" && !!d))]
      : [];
    out.push({ id, name, diagnoses });
  }
  return out;
}
/** Разовое: старое избранное → один набор; звёзды больше не используются. */
function migrateFavoritesToSets(): void {
  const st = Settings.load();
  let dirty = false;
  st.dxSets = normalizeDxSets(st.dxSets);
  const fav = Array.isArray(st.favoriteDiagnoses)
    ? st.favoriteDiagnoses.filter((x): x is string => typeof x === "string" && !!x)
    : [];
  if (fav.length && !st.dxSets.length) {
    const id = newDxSetId();
    st.dxSets = [{ id, name: I18n.t("set.dx.set_migrated", "Набор"), diagnoses: [...new Set(fav)] }];
    if (st.dxScope === "fav") st.dxScope = id;
    dirty = true;
  }
  if (fav.length || st.favoriteDiagnoses) {
    st.favoriteDiagnoses = [];
    dirty = true;
  }
  if (st.dxScope === "fav") {
    st.dxScope = "all";
    dirty = true;
  }
  if (st.dxScope && st.dxScope !== "all" && !st.dxSets.some(s => s.id === st.dxScope)) {
    st.dxScope = "all";
    dirty = true;
  }
  if (dirty) Settings.save(st);
}
export function dxSets(): DxSet[] {
  migrateFavoritesToSets();
  return normalizeDxSets(Settings.Store.getData()?.dxSets);
}
export function dxSetById(id: string): DxSet | undefined {
  return dxSets().find(s => s.id === id);
}
export function dxScope(): DxScope {
  migrateFavoritesToSets();
  const d = Settings.Store.getData();
  const scope = d?.dxScope || "all";
  if (scope === "all" || scope === "fav") return "all";
  return dxSetById(scope) ? scope : "all";
}
export function setDxScope(scope: DxScope): void {
  migrateFavoritesToSets();
  const st = Settings.load();
  st.dxSets = normalizeDxSets(st.dxSets);
  if (!scope || scope === "all" || scope === "fav") st.dxScope = "all";
  else if (st.dxSets.some(s => s.id === scope)) st.dxScope = scope;
  else st.dxScope = "all";
  Settings.save(st);
}
export function activeSetDiagnoses(): Set<string> | null {
  const scope = dxScope();
  if (scope === "all") return null;
  const set = dxSetById(scope);
  return set ? new Set(set.diagnoses) : null;
}
export function createDxSet(name: string): DxSet {
  migrateFavoritesToSets();
  const st = Settings.load();
  st.dxSets = normalizeDxSets(st.dxSets);
  const set: DxSet = { id: newDxSetId(), name: name.trim() || I18n.t("set.dx.set_unnamed", "Набор"), diagnoses: [] };
  st.dxSets.push(set);
  Settings.save(st);
  return set;
}
export function deleteDxSet(id: string): void {
  const st = Settings.load();
  st.dxSets = normalizeDxSets(st.dxSets).filter(s => s.id !== id);
  if (st.dxScope === id) st.dxScope = "all";
  Settings.save(st);
}
export function removeFromDxSet(setId: string, name: string): void {
  const st = Settings.load();
  st.dxSets = normalizeDxSets(st.dxSets).map(s => {
    if (s.id !== setId) return s;
    return { ...s, diagnoses: s.diagnoses.filter(d => d !== name) };
  });
  Settings.save(st);
}
export function toggleDxInSet(setId: string, name: string): boolean {
  const st = Settings.load();
  st.dxSets = normalizeDxSets(st.dxSets);
  const set = st.dxSets.find(s => s.id === setId);
  if (!set) return false;
  const i = set.diagnoses.indexOf(name);
  if (i >= 0) set.diagnoses.splice(i, 1);
  else set.diagnoses.push(name);
  Settings.save(st);
  return set.diagnoses.includes(name);
}
/** Синхронизировать членство диагноза в наборах (какие id отмечены). */
export function setDxMembership(name: string, setIds: string[]): void {
  const want = new Set(setIds);
  const st = Settings.load();
  st.dxSets = normalizeDxSets(st.dxSets).map(s => {
    const has = s.diagnoses.includes(name);
    const should = want.has(s.id);
    if (has === should) return s;
    if (should) return { ...s, diagnoses: [...s.diagnoses, name] };
    return { ...s, diagnoses: s.diagnoses.filter(d => d !== name) };
  });
  Settings.save(st);
}
export function isInDxSet(setId: string, name: string): boolean {
  return !!dxSetById(setId)?.diagnoses.includes(name);
}
function scopeSegHtml(): string {
  const scope = dxScope();
  const sets = dxSets();
  const setBtns = sets.map(s => {
    const n = s.diagnoses.length;
    return `<button type="button" data-dx-scope="${esc(s.id)}"${scope === s.id ? ' class="on"' : ""} title="${esc(s.name)}">${esc(s.name)}${n ? ` ${n}` : ""}</button>`;
  }).join("");
  return `<span class="dx-scope-row">
    <span class="seg dx-scope" role="group" aria-label="${esc(I18n.t("set.dx.scope_aria", "Показ диагнозов"))}">
      <button type="button" data-dx-scope="all"${scope === "all" ? ' class="on"' : ""}>${esc(I18n.t("set.dx.scope_all", "Все"))}</button>
      ${setBtns}
    </span>
    <button type="button" class="btn n-icon dx-set-add" data-dx-set-add title="${esc(I18n.t("set.dx.set_add", "Создать набор"))}" aria-label="${esc(I18n.t("set.dx.set_add", "Создать набор"))}">${ICON_PLUS}</button>
  </span>`;
}
/** Обновить шапку Все/наборы целиком (не .dx-scope — иначе плодятся «+ набор»). */
function refreshScopeSeg(main: HTMLElement): void {
  const row = main.querySelector(".dx-scope-row");
  if (!row) return;
  row.outerHTML = scopeSegHtml();
  bindScopeSeg(main);
}
function bindScopeSeg(main: HTMLElement): void {
  main.querySelectorAll<HTMLButtonElement>("[data-dx-scope]").forEach(b => {
    b.addEventListener("click", () => {
      const next = b.dataset.dxScope || "all";
      // повторный клик по активному набору — попап состава
      if (next !== "all" && next === dxScope()) {
        openDxSetDialog(next, () => draw(main));
        return;
      }
      if (next === dxScope()) return;
      setDxScope(next);
      draw(main);
    });
  });
  main.querySelectorAll<HTMLButtonElement>("[data-dx-set-add]").forEach(b => {
    b.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      openCreateDxSetDialog(set => {
        setDxScope(set.id);
        draw(main);
      });
    });
  });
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
/** Краткие метки разделов: «кар», «пси»… */
function secAbbr(title: string): string {
  const letters = [...title].filter(c => /\p{L}/u.test(c));
  return letters.slice(0, 3).join("").toLocaleLowerCase("ru");
}
/** Кнопка разделов: аббревиатуры как в шапке слайдера; title у каждой — полное имя. */
function sectionsBtnHtml(name: string, item: DxItem): string {
  const tip = I18n.t("set.dx.doctors_tip", "Добавить или убрать разделы диагноза");
  const secs = sectionsOf(name, item);
  if (!secs.length) {
    const empty = I18n.t("set.dx.doctors", "Разделы");
    return `<button type="button" class="btn dx-secs-btn" data-dx-act="doctors" title="${esc(tip)}" aria-label="${esc(empty)}">${esc(empty)}</button>`;
  }
  const full = secs.map(id => sectionTitle(id)).join(", ");
  const inner = secs.map(id => {
    const t = sectionTitle(id);
    return `<span class="dx-sec-abbr" title="${esc(t)}">${esc(secAbbr(t))}</span>`;
  }).join("");
  return `<button type="button" class="btn dx-secs-btn" data-dx-act="doctors" title="${esc(tip)}" aria-label="${esc(full)}">${inner}</button>`;
}
export function sectionsShortHtml(name: string, item: DxItem): string {
  const secs = sectionsOf(name, item);
  if (!secs.length) return "";
  return `<span class="dx-sec-abbrs" data-dx-secs>${secs.map(id => {
    const t = sectionTitle(id);
    return `<span class="dx-sec-abbr" title="${esc(t)}">${esc(secAbbr(t))}</span>`;
  }).join("")}</span>`;
}

/** Индекс код анализа → диагнозы (один проход по признакам; для цифр в «Нормы и веса»). */
let labDxIndex: Map<string, { file: string; title: string; section: string }[]> | null = null;

export function invalidateLabDxIndex(): void {
  labDxIndex = null;
}

function buildLabDxIndex(): Map<string, { file: string; title: string; section: string }[]> {
  const map = new Map<string, { file: string; title: string; section: string }[]>();
  if (!data) return map;
  const own = signsOwn();
  for (const [file, item] of Object.entries(itemsAll())) {
    const s = own[file] || Sg.FILE_SIGNS[file];
    if (!s) continue;
    const section = sectionsOf(file, item)[0] || "";
    const title = item.title;
    const seen = new Set<string>();
    for (const l of Sg.labSigns(s)) {
      const code = l.code;
      if (!code || seen.has(code)) continue;
      seen.add(code);
      let arr = map.get(code);
      if (!arr) { arr = []; map.set(code, arr); }
      arr.push({ file, title, section });
    }
  }
  for (const arr of map.values()) arr.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  return map;
}

function labDxIndexReady(): Map<string, { file: string; title: string; section: string }[]> {
  if (!labDxIndex) labDxIndex = buildLabDxIndex();
  return labDxIndex;
}

/** Диагнозы, в признаках которых есть анализ с этим кодом (файл статьи → заголовок → раздел). */
export function diagnosesUsingLab(code: string): { file: string; title: string; section: string }[] {
  if (!data || !code) return [];
  return labDxIndexReady().get(code) || [];
}

/** Сколько диагнозов используют код (O(1) после построения индекса). */
export function diagnosesUsingLabCount(code: string): number {
  if (!data || !code) return 0;
  return labDxIndexReady().get(code)?.length || 0;
}

// Настройки → Диагнозы: карточки разделов; #/settings/diagnoses/<раздел> — список;
// #/settings/diagnoses/<раздел>/<имя файла статьи> — сразу раскрытый диагноз с признаками;
// #/settings/diagnoses/archive[/<имя>] — архив (не в расчёте)
export function draw(main: HTMLElement): void {
  const needArchive = !archiveData && !archiveError;
  // causeExtra нужен для строки «Причины» у SL (группы + ссылки в Настройки → Причина)
  if ((!data && !loadError) || !signsReady || needArchive || causeExtra === null) {
    main.innerHTML = `<p class="muted">${esc(I18n.t("set.dx.loading", "Загружаю разделы…"))}</p>`;
    Promise.all([loadDiagnoses(), Sg.loadSigns(), loadArchive(), loadCauseExtra()]).then(() => { signsReady = true; draw(main); });
    return;
  }
  if (!data) { main.innerHTML = `<div class="card"><p class="err">${esc(loadError)}</p></div>`; return; }
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const sub = decodeURIComponent(parts[2] || "");
  const focusDx = decodeURIComponent(parts[3] || "");
  if (sub === "archive") return drawArchive(main, focusDx || undefined);
  const sec = data.sections.find(s => s.id === sub);
  if (sec) return drawSection(main, sec, focusDx || undefined);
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
  /** Короткие подписи только на карточке раздела (имя агента в настройках не трогаем). */
  const cardAgentName = (a: Settings.Agent): string => {
    if (a.id === "orthopedist") return "Травматолог";
    if (a.id === "immunologist") return "Аллерголог";
    return a.name;
  };
  const agentsLabel = (secId: string) => {
    const xs = agentsOnCard(secId);
    const text = xs.length
      ? xs.map(a => esc(cardAgentName(a))).join(", ")
      : esc(I18n.t("set.dx.sec_agents_none", "врачи не привязаны"));
    const empty = xs.length ? "" : " empty";
    return `<button type="button" class="dx-card-agent-link${empty}" data-sec-agents="${esc(secId)}" title="${esc(agentsTip)}">${text}</button>`;
  };
  const scope = dxScope();
  const activeSet = scope === "all" ? null : dxSetById(scope);
  const setHits = activeSet
    ? all.filter(x => activeSet.diagnoses.includes(x.name))
    : [];
  const headCount = activeSet
    ? String(setHits.length)
    : String(names.length);
  const dxHeadHtml = (opts: { countId?: boolean; searchId: string; sort?: boolean }) => {
    const count = opts.countId
      ? `<span class="muted" id="dxcount">${esc(headCount)}</span>`
      : `<span class="muted">${esc(headCount)}</span>`;
    const sort = opts.sort
      ? `<span class="seg dx-sec-sort" role="group" aria-label="${esc(I18n.t("set.dx.sort_aria", "Сортировка"))}">
          <button type="button" data-sec-sort="prior"${secSort === "prior" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_prior", "по распространённости (как часто встречается)"))}">${I18n.getLocale() === "en" ? "By %" : "По %"}</button>
          <button type="button" data-sec-sort="alpha"${secSort === "alpha" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_alpha", "по алфавиту"))}">${I18n.getLocale() === "en" ? "A–Z" : "А–Я"}</button>
        </span>`
      : "";
    return `<div class="set-head dx-dxhead">
      <h2>${esc(I18n.t("set.head.diagnoses", "Диагнозы"))}</h2>
      ${count}
      ${scopeSegHtml()}
      ${sort}
      <input type="search" id="${esc(opts.searchId)}" class="dx-q" size="17" placeholder="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}" aria-label="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}">
      <button type="button" class="btn primary n-icon" id="dx-add" title="${esc(I18n.t("set.dx.add", "Добавить диагноз"))}" aria-label="${esc(I18n.t("set.dx.add", "Добавить диагноз"))}">${ICON_PLUS}</button>
    </div>`;
  };
  // «Все» — карточки разделов. Набор — плоский список диагнозов набора (любые разделы).
  if (activeSet) {
    const setList = sortSecList(setHits.map(x => [x.name, items[x.name]] as [string, DxItem]));
    main.innerHTML = `${dxHeadHtml({ countId: true, searchId: "dxq", sort: true })}
      <div class="dx-acc" id="dx-setlist">${setList.map(([name, it]) => dxItemRowHtml(name, it)).join("")
        || `<p class="muted">${esc(I18n.t("set.dx.set_list_empty", "В наборе пока пусто — откройте диагноз и нажмите «Наборы»."))}</p>`}</div>
      <p class="muted empty" id="dxempty" hidden>${esc(I18n.t("set.dx.empty", "Ничего не найдено"))}</p>`;
    const acc = main.querySelector<HTMLElement>("#dx-setlist")!;
    const total = setList.length;
    bindDxItemAcc(main, acc);
    bindScopeSeg(main);
    const qi = main.querySelector<HTMLInputElement>("#dxq")!;
    const apply = () => {
      const s = qi.value.trim().toLowerCase(); let n = 0;
      acc.querySelectorAll<HTMLElement>(".dx-item").forEach(li => {
        const ok = !s || (li.dataset.k || "").includes(s);
        li.hidden = !ok; if (ok) n++;
      });
      main.querySelector<HTMLElement>("#dxempty")!.hidden = n > 0 || !total;
      const cnt = main.querySelector<HTMLElement>("#dxcount");
      if (cnt) cnt.textContent = n !== total && total ? `${n} · ${total}` : String(n);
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
    main.querySelector<HTMLButtonElement>("#dx-add")!.addEventListener("click", () => openAddDxDialog());
    return;
  }

  const archN = archiveData ? Object.keys(archiveData.items || {}).length : 0;
  const archiveCard = `<div class="dx-card dx-card-archive" data-sec-card="archive">
        <a class="dx-card-link" href="#/settings/diagnoses/archive"><span class="dx-card-top">${icon("other")}<span class="dx-name">${esc(I18n.t("set.dx.archive", "Архив"))}</span></span><span class="dx-desc">${esc(I18n.t("set.dx.archive_desc", "Снятые с каталога; не в расчёте"))}</span></a>
        <div class="dx-card-foot"><span class="dx-count">${archN}</span></div>
      </div>`;
  main.innerHTML = `${dxHeadHtml({ searchId: "dxq-all" })}
    <div class="dx-acc" id="dx-hits" hidden></div>
    <p class="muted empty" id="dxempty" hidden>${esc(I18n.t("set.dx.empty", "Ничего не найдено"))}</p>
    <div class="dx-grid" id="dx-secs">${data.sections.map(s => {
      const n = counts[s.id] || 0;
      return `<div class="dx-card" data-sec-card="${esc(s.id)}">
        <a class="dx-card-link" href="#/settings/diagnoses/${esc(s.id)}"><span class="dx-card-top">${icon(s.id)}<span class="dx-name">${esc(secLabel(s.id, s.title))}</span></span><span class="dx-desc">${esc(secDesc(s.id, s.desc))}</span></a>
        <div class="dx-card-foot">
          <div class="dx-card-agents" data-sec-agents-label="${esc(s.id)}">${agentsLabel(s.id)}</div>
          <span class="dx-count">${n}</span>
        </div>
      </div>`;
    }).join("")}${archiveCard}</div>`;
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
  bindScopeSeg(main);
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
export interface Ranked {
  name: string;
  item: DxItem;
  signs: Sg.Signs;
  score: Sg.DxScore;
  examScore: Sg.ExamDxScore;
  prior: number;
}
// Все диагнозы с признаками, посчитанные по анализам клиента; самые вероятные — первыми
// Пол клиента: диагнозы только андрологии не показываем женщинам, только гинекологии — мужчинам.
// ⚠ Временное правило по разделам; точнее — пометить пол у каждого диагноза (см. TODO.md).
function sexFits(item: DxItem, sex: string): boolean {
  const s = item.sections;
  if (sex === "F" && s.length && s.every(x => x === "andro")) return false;
  if (sex === "M" && s.length && s.every(x => x === "gyn")) return false;
  return true;
}
/** Значения осмотра из заполнений: ключ examId → lineId → value. */
export function examFillIndex(fills: { examId: string; values: Record<string, string | number> }[] | undefined): Map<string, Map<string, unknown>> {
  const by = new Map<string, Map<string, unknown>>();
  for (const f of fills || []) {
    let m = by.get(f.examId);
    if (!m) { m = new Map(); by.set(f.examId, m); }
    for (const [lid, v] of Object.entries(f.values || {})) {
      if (v === undefined || v === "") continue;
      m.set(lid, v);
    }
  }
  return by;
}
function examLineMeta(examId: string, lineId: string): { reply: Sg.ExamReplyKind } | null {
  Exams.applyOwn(Settings.load().exams as Record<string, Partial<Exams.ExamItem> & { id?: string }> | undefined);
  const it = Exams.get(examId);
  const line = it && Exams.flatSigns(it).find(l => l.id === lineId);
  if (!line) return null;
  const reply = (line.reply || "scale") as Sg.ExamReplyKind;
  return { reply };
}
export function rank(values: Record<string, unknown>, ctx: Norms.Ctx, fills?: { examId: string; values: Record<string, string | number> }[]): Ranked[] {
  if (!data) return [];
  const m = method(), out: Ranked[] = [], sex = String(values.SEX || "");
  const catalog = itemsAll();
  const only = activeSetDiagnoses();
  let withSigns = Object.keys(catalog).map(n => ({ n, s: signsFor(n) })).filter(x => {
    if (!x.s) return false;
    return Sg.labSigns(x.s).length > 0 || Sg.readyExamSigns(x.s, examLineExists).length > 0 || (x.s.exam || []).length > 0;
  }) as { n: string; s: Sg.Signs }[];
  // для лаборатории по-прежнему нужны lab-признаки; в список попадут и диагнозы только с exam (для колонки осмотра)
  if (only) withSigns = withSigns.filter(x => only.has(x.n));
  const withLabs = withSigns.filter(x => Sg.labSigns(x.s).length > 0);
  const spec = Sg.specificity(withLabs.map(x => x.s));
  const examSpec = Sg.examSpecificity(withSigns.map(x => x.s), examLineExists);
  const idx = examFillIndex(fills);
  const getVal = (examId: string, lineId: string) => idx.get(examId)?.get(lineId);
  for (const { n: name, s } of withSigns) {
    const base = catalog[name];
    const item = { ...base, sections: sectionsOf(name, base) };
    if (!sexFits(item, sex)) continue;
    const score = Sg.labSigns(s).length
      ? Sg.evaluate(s, values, ctx, m, spec)
      : { p: s.prior ?? Sg.DEFAULT_PRIOR, contribs: [], missing: [] };
    const examScore = Sg.evaluateExam(s, getVal, examLineMeta, examLineExists, examSpec);
    out.push({ name, item, signs: s, score, examScore, prior: s.prior ?? Sg.DEFAULT_PRIOR });
  }
  return out.sort((a, b) => b.score.p - a.score.p || (b.score.p - b.prior) - (a.score.p - a.prior));
}
/** Подпись находки осмотра по ключу examId__lineId. */
export function examFindingLabel(key: string): string {
  const p = Exams.parseLineCode(key);
  if (!p) return key;
  Exams.applyOwn(Settings.load().exams as Record<string, Partial<Exams.ExamItem> & { id?: string }> | undefined);
  const it = Exams.get(p.examId);
  const line = it && Exams.flatSigns(it).find(l => l.id === p.lineId);
  if (line && it) return `${it.name}: ${line.label}`;
  return key;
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
  invalidateLabDxIndex();
}
// Анализы для выбора — числовые поля вкладки «Анализы», по группам
const LAB_GROUPS = (() => {
  const st = STEPS.find(s => s.id === "labs");
  return st ? st.sections.map(s => ({ title: s.title, fields: s.fields.filter(f => f.type === "number") })).filter(g => g.fields.length) : [];
})();
const LAB_NAME: Record<string, string> = {}, LAB_UNIT: Record<string, string> = {};
for (const g of LAB_GROUPS) for (const f of g.fields) { LAB_NAME[f.code] = f.label; LAB_UNIT[f.code] = f.unit || ""; }
function dirTip(d: Sg.Dir): string {
  if (d === "down") return I18n.t("set.dx.dir.down", "↓ ниже нормы");
  if (d === "any") return I18n.t("set.dx.dir.any", "↕ любое отклонение");
  return I18n.t("set.dx.dir.up", "↑ выше нормы");
}
/** Направление: ↑ красная / ↓ жёлтая / ↕ обе (экономия места). */
function dirMark(d: Sg.Dir): string {
  const tip = dirTip(d);
  if (d === "down") return `<span class="dx-dir" title="${esc(tip)}"><span class="dx-dir-down" aria-label="${esc(tip)}">↓</span></span>`;
  if (d === "any") return `<span class="dx-dir" title="${esc(tip)}"><span class="dx-dir-any" aria-label="${esc(tip)}"><span class="dx-dir-up">↑</span><span class="dx-dir-down">↓</span></span></span>`;
  return `<span class="dx-dir" title="${esc(tip)}"><span class="dx-dir-up" aria-label="${esc(tip)}">↑</span></span>`;
}
/** Одна ячейка сетки анализов: важность · стрелка · шарик lower · название. */
function labItem(sg: Sg.LabSign): string {
  const known = !!LAB_NAME[sg.code];
  const note = (sg.why || sg.kind === "risk" || sg.src === "knowledge")
    ? `<small class="dx-why">${sg.kind === "risk" ? `<span class="dx-tag">${esc(I18n.t("set.dx.tag.risk", "фактор риска"))}</span> ` : ""}${sg.src === "knowledge" ? `<span class="dx-tag">${esc(I18n.t("set.dx.tag.knowledge", "не из статьи"))}</span> ` : ""}${esc(sg.why || "")}</small>`
    : "";
  const lowerTip = I18n.t("set.dx.normal.lower_tip", "В норме снижает вероятность этого диагноза");
  const lower = sg.normal === "lower"
    ? `<span class="dx-norm-dot" title="${esc(lowerTip)}" aria-label="${esc(lowerTip)}"></span>`
    : "";
  return `<div class="dx-lab">
    <span class="dx-w" title="${esc(I18n.t("set.dx.th.w", "Важность"))}">${esc(String(sg.w))}</span>
    ${dirMark(sg.dir)}
    <span class="dx-norm">${lower}</span>
    <span class="dx-lab-body"><span class="dx-lab-name">${esc(labName(sg.code))}${known ? "" : ` <small class="muted">${esc(I18n.t("set.dx.not_in_form", "(нет в анкете)"))}</small>`}</span>${note}</span>
  </div>`;
}
function labsGrid(labs: Sg.LabSign[]): string {
  return `<div class="dx-labs-grid">${labs.map(labItem).join("")}</div>`;
}
/** Подсказка полей в выгрузке JSON (стандартный JSON не умеет // комментарии). Кабинет и сборка игнорируют. */
const SIGNS_ONE_DOC = {
  about: "Подсказка полей. Не участвует в расчёте; можно удалить. Правьте признаки в этом файле, затем «Загрузить» в карточке или положите в docs/data/signs/ и python tools/signs_build.py.",
  prior: "распространённость в процентах, 0.01…99 (не доли)",
  "labs[].code": "код показателя из каталога / бланка",
  "labs[].dir": "up | down | any",
  "labs[].w": "важность 0…10",
  "labs[].normal": "опционально: lower — в норме снижает вероятность",
  "labs[].kind": "опционально: risk",
  "labs[].src": "опционально: knowledge (не из статьи)",
  "labs[].why": "опционально: пояснение",
  "exam[] / instr[]": "{ name, w?, note?, examId?, lineId?, bind?, pos? }; examId — слайдер; lineId — строка бланка (расчёт осмотра); bind: ready|slider|orphan|todo; pos — значения radio «за»",
  "nolist[]": "{ name, code?, dir?, w?, why? } — анализ не из бланка; с code участвует в расчёте",
};
/** Ссылка на слайдер осмотра в настройках (новая вкладка, сразу раскрытый пункт). */
function examSettingsHref(examId: string): string | null {
  Exams.applyOwn(Settings.load().exams as Record<string, Partial<Exams.ExamItem> & { id?: string }> | undefined);
  const it = Exams.get(examId);
  if (!it) return null;
  // Полный путь — иначе target=_blank с одним `#/...` открывает пустую вкладку
  return `${location.pathname}${location.search}#/settings/exam/${encodeURIComponent(it.group)}/${encodeURIComponent(it.id)}`;
}
function examLineExists(examId: string, lineId: string): boolean {
  Exams.applyOwn(Settings.load().exams as Record<string, Partial<Exams.ExamItem> & { id?: string }> | undefined);
  const it = Exams.get(examId);
  return !!(it && Exams.flatSigns(it).some(l => l.id === lineId));
}
function examBindBadge(x: Sg.TextSign): string {
  const bind = Sg.examBindOf(x, examLineExists);
  const tip = bind === "ready" ? I18n.t("set.dx.bind.ready", "в расчёте осмотра (examId + lineId)")
    : bind === "slider" ? I18n.t("set.dx.bind.slider", "есть слайдер, нужен lineId")
    : bind === "orphan" ? I18n.t("set.dx.bind.orphan", "без бланка — не в расчёте")
    : I18n.t("set.dx.bind.todo", "нужна привязка к полю бланка");
  const label = bind === "ready" ? "ready" : bind === "slider" ? "slider" : bind === "orphan" ? "orphan" : "todo";
  return `<span class="dx-bind dx-bind-${esc(bind)}" title="${esc(tip)}">${esc(label)}</span>`;
}
function examNameHtml(x: Sg.TextSign): string {
  const href = x.examId ? examSettingsHref(x.examId) : null;
  if (!href) return esc(x.name);
  const tip = I18n.t("set.dx.exam_link_tip", "открыть слайдер осмотра в настройках");
  return `<a class="dx-exam-link" href="${esc(href)}" target="_blank" rel="noopener" title="${esc(tip)}">${esc(x.name)}</a>`;
}
function examItemHtml(x: Sg.TextSign, linkExam: boolean): string {
  return `<li>${linkExam ? examNameHtml(x) : esc(x.name)}${linkExam ? " " + examBindBadge(x) : ""}${x.lineId ? ` <small class="muted">· ${esc(x.lineId)}</small>` : ""}${x.w != null ? ` <small class="muted">${esc(I18n.t("set.dx.w_label", "важность {w}", { w: x.w }))}</small>` : ""}${x.note ? ` <small class="muted">— ${esc(x.note)}</small>` : ""}</li>`;
}
/** Подгруппы осмотра в карточке диагноза (только отображение). */
type ExamUiGroup = "pain" | "look" | "local" | "systemic";
const EXAM_UI_GROUP_ORDER: ExamUiGroup[] = ["pain", "look", "local", "systemic"];
const EXAM_LINE_GROUP: Record<string, ExamUiGroup> = {
  pain_joint: "pain", pain_sudden: "pain", pain_night: "pain", pain_move: "pain",
  pain_load: "pain", pain_rest: "pain", pain_bone: "pain",
  swelling: "look", redness: "look", tophi: "look", deformity: "look", bone_deformity: "look",
  crepitus: "look", hypermobility: "look", effusion: "look", contracture: "look",
  mtp1: "look", low_trauma_fx: "look",
  pain: "local", heat: "local", bone_tender: "local", rom: "local", shape: "local",
  fever: "systemic", fatigue: "systemic", nausea: "systemic", alcohol: "systemic",
  smoking: "systemic", sleep: "systemic",
};
const EXAM_SYSTEMIC_IDS = new Set([
  "comp_general", "comp_lifestyle", "comp_psych", "gen_exam", "params_bp", "params_size",
]);
function examUiGroupOf(x: Sg.TextSign): ExamUiGroup {
  const lid = (x.lineId || "").trim();
  if (lid && EXAM_LINE_GROUP[lid]) return EXAM_LINE_GROUP[lid];
  const eid = (x.examId || "").trim();
  if (eid && EXAM_SYSTEMIC_IDS.has(eid)) return "systemic";
  const n = (x.name || "").toLowerCase();
  if (/пальпац/.test(n)) return "local";
  if (/гипертерм|горяч|объём движ|осанк/.test(n)) return "local";
  if (/боль|болевой|артралг|миалг|остеалг/.test(n) && !/безболезн/.test(n)) return "pain";
  if (/отёк|отёч|припух|красн|гиперем|деформ|тофус|узел|хруст|крепитац|выпот|гемартроз|контрактур|утолщен/.test(n)) return "look";
  if (/лихорад|озноб|слабость|утомляем|тошнот|рвот|алкогол|курен|образ жизн|общ(ая|ее)/.test(n)) return "systemic";
  if (eid === "msk_exam" || eid === "cardio_exam" || eid === "abd_exam" || eid === "skin_exam" || eid === "neuro_exam") return "local";
  if (eid.startsWith("comp_")) return "systemic";
  return "local";
}
function examGroupTitle(g: ExamUiGroup): string {
  if (g === "pain") return I18n.t("set.dx.exam_g.pain", "Боль");
  if (g === "look") return I18n.t("set.dx.exam_g.look", "Внешний вид");
  if (g === "local") return I18n.t("set.dx.exam_g.local", "Локальный осмотр");
  return I18n.t("set.dx.exam_g.systemic", "Общее");
}
function sortExamSigns(xs: Sg.TextSign[]): Sg.TextSign[] {
  return [...xs].sort((a, b) => {
    const wa = a.w ?? -1, wb = b.w ?? -1;
    if (wb !== wa) return wb - wa;
    return (a.name || "").localeCompare(b.name || "", "ru");
  });
}
/** Осмотр/жалобы: подгруппы с разделителями (боль → вид → локально → общее). */
function examGroupedList(xs: Sg.TextSign[] | undefined, empty: string): string {
  if (!xs || !xs.length) return `<p class="muted dx-later">${empty}</p>`;
  const buckets: Record<ExamUiGroup, Sg.TextSign[]> = { pain: [], look: [], local: [], systemic: [] };
  for (const x of xs) buckets[examUiGroupOf(x)].push(x);
  const parts: string[] = [];
  for (const g of EXAM_UI_GROUP_ORDER) {
    const rows = sortExamSigns(buckets[g]);
    if (!rows.length) continue;
    if (parts.length) parts.push(`<hr class="dx-exam-sep" aria-hidden="true">`);
    parts.push(`<div class="dx-exam-block" data-exam-g="${esc(g)}">
      <h5 class="dx-exam-block-h">${esc(examGroupTitle(g))}</h5>
      <ul class="dx-text">${rows.map(x => examItemHtml(x, true)).join("")}</ul>
    </div>`);
  }
  return `<div class="dx-exam-blocks">${parts.join("")}</div>`;
}
const textList = (xs: Sg.TextSign[] | undefined, empty: string, linkExam = false) => xs && xs.length
  ? `<ul class="dx-text">${xs.map(x => examItemHtml(x, linkExam)).join("")}</ul>`
  : `<p class="muted dx-later">${empty}</p>`;
const signCountOf = (s: Sg.Signs) =>
  (s.labs || []).length + (s.exam || []).length + (s.instr || []).length;
/** «пр. N» в заголовке слайдера (после названия). */
function signCountLabel(n: number): string {
  return I18n.t("set.dx.pr_short", "пр. {n}", { n });
}
function signCountHtml(name: string): string {
  const n = signCountOf(signsFor(name) || { labs: [] });
  const tip = I18n.t("set.dx.status_n", "признаков: {n}", { n });
  return `<span class="dx-pr-n" data-dx-signcount title="${esc(tip)}">${esc(signCountLabel(n))}</span>`;
}
function refreshSignCount(det: HTMLElement, name: string): void {
  const el = det.querySelector<HTMLElement>("[data-dx-signcount]");
  if (!el) return;
  const n = signCountOf(signsFor(name) || { labs: [] });
  el.textContent = signCountLabel(n);
  el.title = I18n.t("set.dx.status_n", "признаков: {n}", { n });
}
/** Один диагноз — круговой JSON для выгрузки/загрузки в карточке. */
export const SIGNS_ONE_FORMAT = "electrodoctor-signs-one";

function clampW(n: unknown): number {
  const v = Math.round(Number(n));
  return Math.min(10, Math.max(0, isFinite(v) ? v : 0));
}
function clampPrior(n: unknown): number | undefined {
  if (n === "" || n == null) return undefined;
  const v = Number(n);
  if (!isFinite(v)) return undefined;
  return Math.min(99, Math.max(0.01, v));
}
function parseDir(d: unknown): Sg.Dir {
  return d === "down" || d === "any" ? d : "up";
}
function parseTextSign(x: unknown): Sg.TextSign | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const name = String(o.name || "").trim();
  if (!name) return null;
  const out: Sg.TextSign = { name };
  if (o.w != null && o.w !== "") out.w = clampW(o.w);
  if (typeof o.note === "string" && o.note.trim()) out.note = o.note.trim();
  if (typeof o.examId === "string" && o.examId.trim()) out.examId = o.examId.trim();
  if (typeof o.lineId === "string" && o.lineId.trim()) out.lineId = o.lineId.trim();
  if (o.bind === "ready" || o.bind === "slider" || o.bind === "orphan" || o.bind === "todo") out.bind = o.bind;
  if (Array.isArray(o.pos)) {
    const pos = o.pos.map(v => String(v).trim()).filter(Boolean);
    if (pos.length) out.pos = pos;
  }
  return out;
}
function parseLabSign(x: unknown): Sg.LabSign | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const code = String(o.code || "").trim();
  if (!code) return null;
  const out: Sg.LabSign = { code, dir: parseDir(o.dir), w: clampW(o.w ?? 5) };
  if (o.normal === "lower") out.normal = "lower";
  if (o.kind === "risk") out.kind = "risk";
  if (o.src === "knowledge") out.src = "knowledge";
  if (typeof o.why === "string" && o.why.trim()) out.why = o.why.trim();
  return out;
}
function parseNoList(x: unknown): Sg.NoList | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const name = String(o.name || "").trim();
  if (!name) return null;
  const out: Sg.NoList = { name };
  if (o.dir === "up" || o.dir === "down" || o.dir === "any") out.dir = o.dir;
  if (o.w != null && o.w !== "") out.w = clampW(o.w);
  if (typeof o.why === "string" && o.why.trim()) out.why = o.why.trim();
  if (typeof o.code === "string" && o.code.trim()) out.code = o.code.trim();
  return out;
}

/** Собрать JSON одного диагноза (признаки формулы, без разделов/статьи). */
export function signsOnePayload(name: string, s: Sg.Signs): Record<string, unknown> {
  const out: Record<string, unknown> = {
    format: SIGNS_ONE_FORMAT,
    name,
    labs: (s.labs || []).map(l => {
      const row: Record<string, unknown> = { code: l.code, dir: l.dir, w: l.w };
      if (l.normal === "lower") row.normal = "lower";
      if (l.kind === "risk") row.kind = "risk";
      if (l.src === "knowledge") row.src = "knowledge";
      if (l.why) row.why = l.why;
      return row;
    }),
    // всегда пишем блоки — чтобы в файле было видно «нужны анализы не из анкеты» (nolist)
    exam: (s.exam || []).map(x => {
      const row: Record<string, unknown> = { name: x.name };
      if (x.w != null) row.w = x.w;
      if (x.note) row.note = x.note;
      if (x.examId) row.examId = x.examId;
      if (x.lineId) row.lineId = x.lineId;
      if (x.bind) row.bind = x.bind;
      if (x.pos && x.pos.length) row.pos = x.pos.slice();
      return row;
    }),
    instr: (s.instr || []).map(x => {
      const row: Record<string, unknown> = { name: x.name };
      if (x.w != null) row.w = x.w;
      if (x.note) row.note = x.note;
      if (x.examId) row.examId = x.examId;
      if (x.lineId) row.lineId = x.lineId;
      if (x.bind) row.bind = x.bind;
      if (x.pos && x.pos.length) row.pos = x.pos.slice();
      return row;
    }),
    nolist: (s.nolist || []).map(x => {
      const row: Record<string, unknown> = { name: x.name };
      if (x.dir) row.dir = x.dir;
      if (x.w != null) row.w = x.w;
      if (x.why) row.why = x.why;
      if (x.code) row.code = x.code;
      return row;
    }),
  };
  if (s.prior != null) out.prior = s.prior;
  out._doc = SIGNS_ONE_DOC;
  return out;
}

/** Разобрать JSON одного диагноза или «голый» кусок из signs.json items[имя]. */
export function parseSignsOne(raw: unknown): { name?: string; signs: Sg.Signs } {
  if (raw == null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error(I18n.t("set.dx.import_bad", "Нужен JSON-объект с признаками диагноза."));
  }
  const o = raw as Record<string, unknown>;
  if (o.format === "electrodoctor-signs" && o.items && typeof o.items === "object") {
    throw new Error(I18n.t("set.dx.import_whole", "Это весь signs.json. Нужен файл одного диагноза (format: electrodoctor-signs-one)."));
  }
  if (o.format != null && o.format !== SIGNS_ONE_FORMAT) {
    throw new Error(I18n.t("set.dx.import_fmt", "Неизвестный format: ожидается {fmt}.", { fmt: SIGNS_ONE_FORMAT }));
  }
  const labsIn = Array.isArray(o.labs) ? o.labs : null;
  if (!labsIn) {
    throw new Error(I18n.t("set.dx.import_labs", "В файле нет массива labs."));
  }
  const labs: Sg.LabSign[] = [];
  for (const row of labsIn) {
    const l = parseLabSign(row);
    if (l) labs.push(l);
  }
  const signs: Sg.Signs = { labs };
  const prior = clampPrior(o.prior);
  if (prior != null) signs.prior = prior;
  if (Array.isArray(o.exam)) {
    const exam: Sg.TextSign[] = [];
    for (const row of o.exam) {
      const x = parseTextSign(row);
      if (x) exam.push(x);
    }
    if (exam.length) signs.exam = exam;
  }
  if (Array.isArray(o.instr)) {
    const instr: Sg.TextSign[] = [];
    for (const row of o.instr) {
      const x = parseTextSign(row);
      if (x) instr.push(x);
    }
    if (instr.length) signs.instr = instr;
  }
  if (Array.isArray(o.nolist)) {
    const nolist: Sg.NoList[] = [];
    for (const row of o.nolist) {
      const x = parseNoList(row);
      if (x) nolist.push(x);
    }
    if (nolist.length) signs.nolist = nolist;
  }
  const name = typeof o.name === "string" && o.name.trim() ? o.name.trim() : undefined;
  return { name, signs };
}

function downloadSignsJson(name: string): void {
  const s = signsFor(name) || { labs: [] };
  const payload = signsOnePayload(name, s);
  const text = JSON.stringify(payload, null, 2) + "\n";
  const a = document.createElement("a");
  const title = (itemOf(name) && itemOf(name)!.title) || name;
  const safe = title.replace(/[\\/:*?"<>|]+/g, " ").trim().slice(0, 120) || name;
  a.href = URL.createObjectURL(new Blob([text], { type: "application/json;charset=utf-8" }));
  a.download = safe + ".signs.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function importSignsJson(name: string, form: HTMLElement): void {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "application/json,.json";
  input.style.display = "none";
  document.body.appendChild(input);
  input.addEventListener("change", async () => {
    const file = input.files && input.files[0];
    input.remove();
    if (!file) return;
    let parsed: { name?: string; signs: Sg.Signs };
    try {
      const text = await file.text();
      parsed = parseSignsOne(JSON.parse(text));
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      alert(I18n.t("set.dx.import_fail", "Не удалось загрузить: {err}", { err: msg }));
      return;
    }
    const title = (itemOf(name) && itemOf(name)!.title) || name;
    let ask = I18n.t("set.dx.import_confirm", "Заменить признаки диагноза «{title}» данными из файла? Сохранится в настройках поверх исходных.", { title });
    if (parsed.name && parsed.name !== name) {
      ask += "\n\n" + I18n.t("set.dx.import_name_mismatch", "В файле имя «{file}», карточка — «{card}». Всё равно применить к этой карточке?", { file: parsed.name, card: name });
    }
    if (!confirm(ask)) return;
    putOwn(name, parsed.signs);
    const body = form.parentElement!;
    const det = body.closest("details")!;
    body.innerHTML = dxBody(name);
    det.querySelector("[data-dxstatus]")!.innerHTML = dxStatus(name);
    det.dataset.prior = String(priorOf(name));
    const badge = det.querySelector(".dx-prior");
    if (badge) badge.outerHTML = priorBadge(name);
    refreshSignCount(det, name);
    const sv = body.querySelector<HTMLElement>("[data-dxsaved]");
    if (sv) { sv.textContent = I18n.t("set.dx.imported", "Загружено"); setTimeout(() => { sv.textContent = ""; }, 2000); }
  });
  input.click();
}
/** Кнопка «Наборы» в карточке → попап с галочками. */
function dxSetPickBtnHtml(name: string): string {
  const sets = dxSets();
  const inSets = sets.filter(s => s.diagnoses.includes(name));
  const tip = inSets.length
    ? inSets.map(s => s.name).join(", ")
    : I18n.t("set.dx.set_btn_tip", "Выбрать, в какие наборы входит диагноз");
  const label = inSets.length
    ? I18n.t("set.dx.set_btn_n", "Наборы ({n})", { n: inSets.length })
    : I18n.t("set.dx.set_pick", "Наборы");
  return `<button type="button" class="btn dx-set-pick${inSets.length ? " on" : ""}" data-dx-set-pick title="${esc(tip)}">${esc(label)}</button>`;
}

function dxBody(name: string): string {
  const s = signsFor(name) || { labs: [] }, own = !!ownSigns()[name];
  const item = itemOf(name) || { title: name, sections: [] };
  const priorText = String(Math.trunc(s.prior ?? Sg.DEFAULT_PRIOR));
  const labs = s.labs || [];
  const labsTbl = labs.length
    ? labsGrid(labs)
    : `<p class="muted dx-later">${esc(I18n.t("set.dx.labs_empty", "Пока нет анализов в признаках — добавьте через JSON."))}</p>`;
  return `<div class="dx-form" data-dxform="${esc(name)}">
    <div class="dx-meta">
      <p class="dx-prior-line">${esc(I18n.t("set.dx.prior", "Распространённость"))}: <strong>${esc(priorText)}</strong> % ${roleWordHtml(item)}</p>
      ${causePartMarksLineHtml(name)}
      ${slCausesLineHtml(name, item)}
      ${dxSetPickBtnHtml(name)}
      <span class="dx-meta-secs">${sectionsBtnHtml(name, item)}</span>
      <span class="dx-meta-json">
        <button type="button" class="btn n-icon" data-dx-act="export" title="${esc(I18n.t("set.dx.export_tip", "Скачать признаки этого диагноза в JSON"))}" aria-label="${esc(I18n.t("set.dx.export", "Выгрузить"))}">${ICON_UP}</button>
        <button type="button" class="btn n-icon" data-dx-act="import" title="${esc(I18n.t("set.dx.import_tip", "Загрузить JSON и перезаписать признаки"))}" aria-label="${esc(I18n.t("set.dx.import", "Загрузить"))}">${ICON_DOWN}</button>
      </span>
    </div>
    <h4>${esc(I18n.t("set.dx.labs_h", "Анализы"))} <small class="muted dx-labs-leg">(${ICON_BANG} ${esc(I18n.t("set.dx.labs_leg", "важность — показатель"))})</small></h4>
    ${labsTbl}
    ${s.nolist && s.nolist.length ? `<p class="dx-nolist"><b>${esc(I18n.t("set.dx.nolist", "Нужны анализы, которых нет в анкете:"))}</b> ${s.nolist.map(x => `<span title="${esc(x.why || "")}">${esc(x.name)}${x.w != null ? ` (${esc(x.w)})` : ""}</span>`).join(", ")}</p>` : ""}
    <h4>${esc(I18n.t("set.dx.exam_h", "Осмотр и жалобы"))}</h4>${examGroupedList(s.exam, I18n.t("set.dx.exam_empty", "Появится следующим шагом: давление, пульс, отёки, жалобы — с той же важностью 0–10."))}
    <h4>${esc(I18n.t("set.dx.instr_h", "Инструментальные исследования"))} <small class="muted">${esc(I18n.t("set.dx.instr_hint", "ЭКГ, УЗИ, МРТ, рентген…"))}</small></h4>${textList(s.instr, I18n.t("set.dx.instr_empty", "Пока без значений: в карточке клиента ещё нет полей для таких исследований."))}
    <div class="dx-foot"><span class="set-saved ok" data-dxsaved></span>${own ? `<button type="button" class="btn" data-dx-act="reset">${Sg.FILE_SIGNS[name] ? I18n.t("set.dx.reset_file", "Вернуть исходные признаки") : I18n.t("set.dx.reset_clear", "Очистить признаки")}</button>` : ""}</div>
  </div>`;
}
/** В строке списка — только метка «своё»; число признаков — «пр. N» у названия. */
function dxStatus(name: string): string {
  return (!!ownSigns()[name] || isOwnDx(name))
    ? `<span class="dx-tag own">${esc(I18n.t("set.dx.own", "своё"))}</span>`
    : "";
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
/** Как у клиентов: выгрузка ↑ / загрузка ↓. */
const ICON_UP = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/><path d="M5 19h14"/></svg>`;
const ICON_DOWN = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/><path d="M5 5h14"/></svg>`;
const ICON_PLUS = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`;
const ICON_BANG = `<svg class="dx-ico-bang" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`;

function roleBadgeHtml(role: DxRole | undefined): string {
  if (role === "PR") return `<span class="dx-role-badge dx-role-pr">PR</span>`;
  if (role === "SL") return `<span class="dx-role-badge dx-role-sl">SL</span>`;
  return "";
}

/** Бейджи подразделений из Настройки → Причина (возбудители / синдромы / …). */
function causePartBadgesHtml(name: string): string {
  const marks = causePartMarksOf(name);
  if (!marks.length) return "";
  const byPart = new Map<string, CausePartMark[]>();
  for (const m of marks) {
    const list = byPart.get(m.partId);
    if (list) list.push(m);
    else byPart.set(m.partId, [m]);
  }
  return [...byPart.values()].map(arr => {
    const tip = arr.map(m => causeGroupLabel(m.groupId, m.groupTitle)).join(", ");
    const cls = arr[0].partId === "agents" ? "dx-cause-part-agents"
      : arr[0].partId === "syndromes" ? "dx-cause-part-syndromes"
      : arr[0].partId === "deficit" ? "dx-cause-part-deficit"
      : arr[0].partId === "excess" ? "dx-cause-part-excess"
      : "dx-cause-part-other";
    const label = causePartLabel(arr[0].partId, arr[0].partTitle);
    return `<span class="dx-role-badge dx-cause-part-badge ${cls}" title="${esc(tip)}">${esc(label)}</span>`;
  }).join("");
}

/** Строка в карточке: ссылки «Возбудители — Вирусная инфекция» и т.п. */
function causePartMarksLineHtml(name: string): string {
  const marks = causePartMarksOf(name);
  if (!marks.length) return "";
  const bits = marks.map(m =>
    `<a class="dx-cause-part-link" href="#/settings/causes/${encodeURIComponent(m.groupId)}" title="${esc(I18n.t("set.dx.cause_part_tip", "Открыть группу в Причинах"))}">${esc(causePartLabel(m.partId, m.partTitle))} — ${esc(causeGroupLabel(m.groupId, m.groupTitle))}</a>`
  );
  return `<p class="dx-cause-parts">${esc(I18n.t("set.dx.cause_parts", "В причинах"))}: ${bits.join(", ")}</p>`;
}

function roleWordHtml(item: DxItem): string {
  const role = item.role;
  if (role === "PR") return `<span class="dx-role-word dx-role-prword">${esc(I18n.t("set.dx.role.pr", "причина"))}</span>`;
  if (role === "SL") {
    const causes = (item.roleCauses || []).filter(Boolean);
    const tip = causes.length
      ? causes.join("\n")
      : I18n.t("set.dx.role.sl_empty", "нет данных о типичных причинах");
    const tipEsc = esc(tip);
    return `<span class="dx-role-word has-tip dx-role-slword" tabindex="0" data-tip="${tipEsc}">следствие</span>`;
  }
  return "";
}

/** Под распространённостью у SL: причины со ссылками в Настройки → Причина. */
function slCausesLineHtml(name: string, item: DxItem): string {
  if (item.role !== "SL") return "";
  const bits: string[] = [];
  const seen = new Set<string>();
  const addHtml = (key: string, html: string) => {
    if (seen.has(key)) return;
    seen.add(key);
    bits.push(html);
  };
  for (const g of causeGroups) {
    if ((g.items || []).includes(name)) {
      addHtml("g:" + g.id, `<a href="#/settings/causes/${encodeURIComponent(g.id)}">${esc(causeGroupLabel(g.id, g.title))}</a>`);
    }
  }
  const idx = dxTitleIndex();
  for (const raw of item.roleCauses || []) {
    const c = String(raw || "").trim();
    if (!c) continue;
    const linked = findDxName(c, idx);
    const linkedItem = linked ? itemOf(linked) : undefined;
    if (linked && linkedItem?.role === "PR") {
      addHtml("pr:" + linked, `<a href="#/settings/causes/${encodeURIComponent(linked)}">${esc(linkedItem.title || linked)}</a>`);
      continue;
    }
    // свободный текст про травму → группа «Травмы» (без дубля текстом)
    if (/травм|ушиб|удар|падени|ранен|перелом|растяж|вывих/i.test(c)) {
      const trauma = causeGroups.find(g => g.id === "trauma");
      if (trauma) addHtml("g:trauma", `<a href="#/settings/causes/trauma">${esc(causeGroupLabel(trauma.id, trauma.title))}</a>`);
      continue;
    }
    addHtml("t:" + normCauseKey(c), `<span class="dx-cause-text">${esc(c)}</span>`);
  }
  if (!bits.length) {
    return `<p class="dx-sl-causes muted">${esc(I18n.t("set.dx.causes_empty", "Причины: нет данных"))}</p>`;
  }
  return `<p class="dx-sl-causes">${esc(I18n.t("set.dx.causes", "Причины"))}: ${bits.join(", ")}</p>`;
}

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
    `статья: docs/articles/diagnoses/ru/${name}.md`,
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

/** Заголовки групп причин (слайдеры Настройки → Причина) — для буквы «П» у одноимённых диагнозов. */
function causeProtocolTitles(): Set<string> {
  const out = new Set<string>();
  for (const g of causeGroups) {
    if (g.title) out.add(g.title);
    if (g.id === "other") out.add(I18n.t("set.causes.root", "Другие причины"));
  }
  return out;
}

/** Slug файла протокола: id группы причин (viral…) или уже slug. */
function protocolSlug(stemOrTitle: string): string {
  const key = (stemOrTitle || "").trim();
  const byId = causeGroups.find(g => g.id === key);
  if (byId) return byId.id;
  const byTitle = causeGroups.find(g => g.title === key);
  if (byTitle) return byTitle.id;
  return key;
}

function protocolLinkHtml(titleOrId: string): string {
  const slug = protocolSlug(titleOrId);
  const tip = protocolArtTip(slug);
  return `<a class="dx-proto-link" href="${esc(protocolUrl(slug))}" target="_blank" rel="noopener" title="${esc(tip)}" aria-label="${esc(tip)}">П</a>`;
}

/** Одна строка списка диагноза: % · название · пр.N · роль · статус · копировать · краткие разделы · шеврон. */
function dxItemRowHtml(name: string, it: DxItem): string {
  const label = dxDisplayTitle(name, it.title || name);
  const title = data && data.items[name]
    ? `<a class="fold-title dx-art" href="${articleUrl(name)}" target="_blank" rel="noopener" title="${esc(dxArtTip(name))}">${esc(label)}</a>`
    : `<span class="fold-title">${esc(label)}</span>`;
  const protoTitles = causeProtocolTitles();
  const showProto = protoTitles.has(it.title) || protoTitles.has(name);
  const proto = showProto ? protocolLinkHtml(it.title || name) : "";
  const searchKey = (label + " " + (it.title || "") + " " + name).toLowerCase();
  return `<details class="fold dx-item" data-dx="${esc(name)}" data-k="${esc(searchKey)}" data-prior="${priorOf(name)}" data-title="${esc(label)}">
    <summary>${priorBadge(name)}<span class="dx-title">${title}${signCountHtml(name)}${roleBadgeHtml(it.role)}${causePartBadgesHtml(name)}</span><span class="fold-status" data-dxstatus>${dxStatus(name)}</span>${dxCopyBtnHtml(name)}${sectionsShortHtml(name, it)}${proto}<span class="fold-chev" aria-hidden="true"></span></summary>
    <div class="fold-body" data-dxbody></div></details>`;
}

/** Раскрытие, правка признаков. secId — текущий раздел (если убрали раздел — строка исчезает). */
function bindDxItemAcc(main: HTMLElement, acc: HTMLElement, opts?: {
  secId?: string;
}): void {
  acc.querySelectorAll<HTMLAnchorElement>("a.dx-art, a.dx-proto-link").forEach(a => {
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
  acc.addEventListener("toggle", ev => {
    const d = ev.target as HTMLDetailsElement;
    if (!d.matches || !d.matches("details[data-dx]") || !d.open) return;
    const body = d.querySelector<HTMLElement>("[data-dxbody]")!;
    if (!body.firstChild) body.innerHTML = dxBody(d.dataset.dx!);
  }, true);
  acc.addEventListener("click", ev => {
    const pickBtn = (ev.target as HTMLElement).closest<HTMLElement>("[data-dx-set-pick]");
    if (pickBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      const form = pickBtn.closest<HTMLElement>("[data-dxform]");
      const name = form?.dataset.dxform || "";
      if (!name) return;
      openDxSetPickDialog(name, () => {
        const btn = form?.querySelector<HTMLElement>("[data-dx-set-pick]");
        if (btn) btn.outerHTML = dxSetPickBtnHtml(name);
        refreshScopeSeg(main);
        const scope = dxScope();
        if (scope !== "all" && !isInDxSet(scope, name)) {
          form?.closest("details")?.remove();
          const left = acc.querySelectorAll(".dx-item").length;
          const cnt = main.querySelector<HTMLElement>("#dxcount");
          if (cnt) cnt.textContent = String(left);
        }
      });
      return;
    }
    const b = (ev.target as HTMLElement).closest<HTMLElement>("[data-dx-act]");
    if (!b) return;
    const form = b.closest<HTMLElement>("[data-dxform]")!, name = form.dataset.dxform!;
    if (b.dataset.dxAct === "doctors") {
      openDoctorsDialog(name, secs => {
        const det = form.closest("details")!;
        const item = itemOf(name) || { title: name, sections: secs };
        const btn = form.querySelector<HTMLElement>("[data-dx-act=doctors]");
        if (btn) btn.outerHTML = sectionsBtnHtml(name, item);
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
          if (cnt) cnt.textContent = String(left);
        }
      });
      return;
    }
    if (b.dataset.dxAct === "export") { downloadSignsJson(name); return; }
    if (b.dataset.dxAct === "import") { importSignsJson(name, form); return; }
    if (b.dataset.dxAct === "reset") {
      if (!confirm(I18n.t("set.dx.reset_confirm", "Убрать свои правки признаков у этого диагноза?"))) return;
      putOwn(name, null);
      const body = form.parentElement!;
      const det = body.closest("details")!;
      body.innerHTML = dxBody(name);
      det.querySelector("[data-dxstatus]")!.innerHTML = dxStatus(name);
      refreshSignCount(det, name);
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

/** Попап: в какие наборы входит диагноз (галочки). */
function openDxSetPickDialog(name: string, onDone: () => void): void {
  const title = itemOf(name)?.title || name;
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  const drawChecks = () => {
    const box = ov.querySelector<HTMLElement>("#dx-set-pick-list")!;
    const sets = dxSets();
    if (!sets.length) {
      box.innerHTML = `<p class="muted">${esc(I18n.t("set.dx.set_none", "Наборов пока нет — создайте кнопкой ниже или в шапке «+ набор»."))}</p>`;
      return;
    }
    box.innerHTML = sets.map(s => {
      const on = s.diagnoses.includes(name);
      return `<label class="dx-set-pick-row"><input type="checkbox" data-set-id="${esc(s.id)}"${on ? " checked" : ""}> <span>${esc(s.name)}</span> <small class="muted">${s.diagnoses.length}</small></label>`;
    }).join("");
  };
  ov.innerHTML = `<div class="cv-dialog dx-doc-dlg" role="dialog" aria-modal="true" aria-labelledby="dx-set-pick-title">
    <div class="cv-head"><b id="dx-set-pick-title">${esc(I18n.t("set.dx.set_pick_title", "Наборы: {title}", { title }))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <p class="muted">${esc(I18n.t("set.dx.set_pick_lead", "Отметьте наборы, в которые входит этот диагноз."))}</p>
    <div id="dx-set-pick-list" class="dx-set-pick-list"></div>
    <div class="dx-doc-actions">
      <button type="button" class="btn" id="dx-set-pick-new">${esc(I18n.t("set.dx.set_add_short", "+ набор"))}</button>
      <button type="button" class="btn primary" id="dx-set-pick-save">${esc(I18n.t("common.save", "Сохранить"))}</button>
      <button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button>
    </div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  drawChecks();
  const close = () => { document.removeEventListener("keydown", onKey); ov.remove(); unlockScroll(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
  ov.querySelector("#dx-set-pick-new")!.addEventListener("click", () => {
    openCreateDxSetDialog(set => {
      const picked = new Set(
        [...ov.querySelectorAll<HTMLInputElement>("#dx-set-pick-list input[data-set-id]:checked")]
          .map(inp => inp.dataset.setId || "").filter(Boolean)
      );
      picked.add(set.id);
      drawChecks();
      ov.querySelectorAll<HTMLInputElement>("#dx-set-pick-list input[data-set-id]").forEach(inp => {
        inp.checked = picked.has(inp.dataset.setId || "");
      });
    });
  });
  ov.querySelector("#dx-set-pick-save")!.addEventListener("click", () => {
    const ids = [...ov.querySelectorAll<HTMLInputElement>("#dx-set-pick-list input[data-set-id]:checked")]
      .map(inp => inp.dataset.setId || "")
      .filter(Boolean);
    setDxMembership(name, ids);
    close();
    onDone();
  });
}

function openCreateDxSetDialog(onCreated: (set: DxSet) => void): void {
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  ov.innerHTML = `<div class="cv-dialog dx-doc-dlg" role="dialog" aria-modal="true" aria-labelledby="dx-set-new-title">
    <div class="cv-head"><b id="dx-set-new-title">${esc(I18n.t("set.dx.set_add", "Создать набор"))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <p class="muted">${esc(I18n.t("set.dx.set_add_lead", "Название любое: «Нефролог», «Кардиолог», «Смена»… Диагнозы добавите позже из карточек."))}</p>
    <label class="dx-add-field">${esc(I18n.t("set.dx.set_name", "Название набора"))}
      <input type="text" id="dx-set-name" maxlength="80" placeholder="${esc(I18n.t("set.dx.set_name_ph", "например, Нефролог"))}" autocomplete="off">
    </label>
    <p class="err" id="dx-set-err" hidden></p>
    <div class="dx-doc-actions"><button type="button" class="btn primary" id="dx-set-save">${esc(I18n.t("common.save", "Сохранить"))}</button><button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button></div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  const nameInput = ov.querySelector<HTMLInputElement>("#dx-set-name")!;
  nameInput.focus();
  const close = () => { document.removeEventListener("keydown", onKey); ov.remove(); unlockScroll(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
  const save = () => {
    const err = ov.querySelector<HTMLElement>("#dx-set-err")!;
    const title = nameInput.value.trim().replace(/\s+/g, " ");
    if (!title) { err.hidden = false; err.textContent = I18n.t("set.dx.set_need_name", "Укажите название."); return; }
    if (dxSets().some(s => s.name.toLowerCase() === title.toLowerCase())) {
      err.hidden = false; err.textContent = I18n.t("set.dx.set_exists", "Такой набор уже есть."); return;
    }
    const set = createDxSet(title);
    close();
    onCreated(set);
  };
  ov.querySelector("#dx-set-save")!.addEventListener("click", save);
  nameInput.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); save(); }
  });
}

function openDxSetDialog(setId: string, onDone: () => void): void {
  const set = dxSetById(setId);
  if (!set) return;
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  const drawList = () => {
    const cur = dxSetById(setId);
    const box = ov.querySelector<HTMLElement>("#dx-set-list")!;
    if (!cur) { box.innerHTML = `<p class="muted">${esc(I18n.t("set.dx.set_gone", "Набор удалён."))}</p>`; return; }
    const rows = cur.diagnoses.map(name => {
      const it = itemOf(name);
      const title = it?.title || name;
      return `<div class="dx-doc-row" data-id="${esc(name)}"><span>${esc(title)}</span><button type="button" class="btn danger" data-rm="${esc(name)}" title="${esc(I18n.t("common.remove", "убрать"))}">×</button></div>`;
    });
    box.innerHTML = rows.length
      ? rows.join("")
      : `<p class="muted">${esc(I18n.t("set.dx.set_list_empty", "В наборе пока пусто — откройте диагноз и нажмите «Наборы»."))}</p>`;
    const head = ov.querySelector<HTMLElement>("#dx-set-title");
    if (head) head.textContent = I18n.t("set.dx.set_title", "Набор: {name}", { name: cur.name });
  };
  ov.innerHTML = `<div class="cv-dialog dx-doc-dlg" role="dialog" aria-modal="true" aria-labelledby="dx-set-title">
    <div class="cv-head"><b id="dx-set-title">${esc(I18n.t("set.dx.set_title", "Набор: {name}", { name: set.name }))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <div id="dx-set-list" class="dx-doc-list"></div>
    <div class="dx-doc-actions">
      <button type="button" class="btn danger" id="dx-set-del">${esc(I18n.t("set.dx.set_delete", "Удалить набор"))}</button>
      <button type="button" class="btn primary" data-close>${esc(I18n.t("common.close", "Закрыть"))}</button>
    </div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  drawList();
  const close = () => { document.removeEventListener("keydown", onKey); ov.remove(); unlockScroll(); onDone(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
  ov.querySelector("#dx-set-list")!.addEventListener("click", e => {
    const rm = (e.target as HTMLElement).closest<HTMLElement>("[data-rm]");
    if (!rm) return;
    removeFromDxSet(setId, rm.dataset.rm || "");
    drawList();
  });
  ov.querySelector("#dx-set-del")!.addEventListener("click", () => {
    if (!confirm(I18n.t("set.dx.set_delete_confirm", "Удалить набор «{name}»?", { name: dxSetById(setId)?.name || set.name }))) return;
    deleteDxSet(setId);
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
    <p class="muted">${esc(I18n.t("set.dx.add_lead", "Диагноз сохранится в ваших настройках (не в каталоге сайта). После создания откройте карточку и загрузите JSON с признаками."))}</p>
    <label class="dx-add-field">${esc(I18n.t("set.dx.add_name", "Название"))}
      <input type="text" id="dx-add-name" maxlength="200" placeholder="${esc(I18n.t("set.dx.add_name_ph", "например, Метаболический синдром"))}" autocomplete="off">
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
    const st = Settings.load();
    st.ownDiagnoses = { ...(st.ownDiagnoses || {}), [key]: { title, sections: picked.slice() } };
    const signs = { ...(st.signs || {}) } as Record<string, Sg.Signs>;
    signs[key] = { labs: [] };
    st.signs = signs;
    Settings.save(st);
    invalidateLabDxIndex();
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

function archiveMetaLine(it: ArchiveItem): string {
  const bits: string[] = [];
  if (it.mergedInto) {
    bits.push(I18n.t("set.dx.archive_merged", "склеено в «{name}»", { name: it.mergedInto }));
  } else if (it.reason) {
    bits.push(it.reason);
  }
  if (it.archivedAt) bits.push(it.archivedAt);
  return bits.join(" · ");
}

function archiveBodyHtml(name: string, s: Sg.Signs | null, it: ArchiveItem): string {
  const signs = s || { labs: [] };
  const priorText = String(Math.trunc(signs.prior ?? Sg.DEFAULT_PRIOR));
  const labs = signs.labs || [];
  const labsTbl = labs.length
    ? labsGrid(labs)
    : `<p class="muted dx-later">${esc(I18n.t("set.dx.labs_empty", "Пока нет анализов в признаках — добавьте через JSON."))}</p>`;
  const meta = archiveMetaLine(it);
  const secs = (it.sections || []).map(id => esc(sectionTitle(id))).join(", ");
  const mergeLink = it.mergedInto
    ? (() => {
        const target = itemOf(it.mergedInto!);
        const sid = target ? (sectionsOf(it.mergedInto!, target)[0] || "other") : "other";
        return `<p class="muted"><a href="#/settings/diagnoses/${encodeURIComponent(sid)}/${encodeURIComponent(it.mergedInto!)}">${esc(I18n.t("set.dx.archive_open_merged", "Открыть «{name}» в каталоге", { name: it.mergedInto }))}</a></p>`;
      })()
    : "";
  return `<div class="dx-form dx-archive-form" data-dx-archive="${esc(name)}">
    <p class="muted">${esc(I18n.t("set.dx.archive_note", "Только просмотр. Архив не участвует в расчёте вероятностей."))}${meta ? ` · ${esc(meta)}` : ""}</p>
    ${secs ? `<p class="muted">${esc(I18n.t("set.dx.doctors", "Разделы"))}: ${secs}</p>` : ""}
    ${mergeLink}
    <div class="dx-meta">
      <p class="dx-prior-line">${esc(I18n.t("set.dx.prior", "Распространённость"))}: <strong>${esc(priorText)}</strong> %</p>
    </div>
    <h4>${esc(I18n.t("set.dx.labs_h", "Анализы"))} <small class="muted dx-labs-leg">(${ICON_BANG} ${esc(I18n.t("set.dx.labs_leg", "важность — показатель"))})</small></h4>
    ${labsTbl}
    ${signs.nolist && signs.nolist.length ? `<p class="dx-nolist"><b>${esc(I18n.t("set.dx.nolist", "Нужны анализы, которых нет в анкете:"))}</b> ${signs.nolist.map(x => `<span title="${esc(x.why || "")}">${esc(x.name)}${x.w != null ? ` (${esc(x.w)})` : ""}</span>`).join(", ")}</p>` : ""}
    <h4>${esc(I18n.t("set.dx.exam_h", "Осмотр и жалобы"))}</h4>${examGroupedList(signs.exam, I18n.t("set.dx.exam_empty", "Появится следующим шагом: давление, пульс, отёки, жалобы — с той же важностью 0–10."))}
    <h4>${esc(I18n.t("set.dx.instr_h", "Инструментальные исследования"))} <small class="muted">${esc(I18n.t("set.dx.instr_hint", "ЭКГ, УЗИ, МРТ, рентген…"))}</small></h4>${textList(signs.instr, I18n.t("set.dx.instr_empty", "Пока без значений: в карточке клиента ещё нет полей для таких исследований."))}
  </div>`;
}

function archiveRowHtml(name: string, it: ArchiveItem): string {
  const label = dxDisplayTitle(name, it.title || name);
  const title = `<a class="fold-title dx-art" href="${articleArchiveUrl(name)}" target="_blank" rel="noopener" title="${esc(dxArtTip(name))}">${esc(label)}</a>`;
  const tag = `<span class="dx-tag">${esc(I18n.t("set.dx.archive_tag", "архив"))}</span>`;
  const meta = archiveMetaLine(it);
  const searchKey = (label + " " + (it.title || "") + " " + name).toLowerCase();
  return `<details class="fold dx-item dx-archive-item" data-dx-arch="${esc(name)}" data-k="${esc(searchKey)}" data-title="${esc(label)}">
    <summary><span class="dx-title">${title}</span>${tag}${meta ? `<small class="muted dx-arch-meta">${esc(meta)}</small>` : ""}<span class="fold-chev" aria-hidden="true"></span></summary>
    <div class="fold-body" data-dxbody><p class="muted">${esc(I18n.t("set.dx.loading", "Загружаю разделы…"))}</p></div></details>`;
}

function drawArchive(main: HTMLElement, focusDx?: string): void {
  if (archiveError && (!archiveData || !Object.keys(archiveData.items || {}).length)) {
    main.innerHTML = `<div class="card"><p class="err">${esc(archiveError)}</p>
      <p><a href="#/settings/diagnoses">${esc(I18n.t("set.dx.archive_back", "← к разделам"))}</a></p></div>`;
    return;
  }
  const items = Object.entries(archiveData?.items || {}).sort((a, b) =>
    a[1].title.localeCompare(b[1].title, "ru"));
  main.innerHTML = `<div class="dx-secbar">
      ${icon("other", 32)}
      <h2>${esc(I18n.t("set.dx.archive", "Архив"))}</h2>
      <span class="muted" id="dxcount">${items.length}</span>
      <a href="#/settings/diagnoses">${esc(I18n.t("set.dx.archive_back", "← к разделам"))}</a>
      <input type="search" id="dxq" class="dx-q" size="17" placeholder="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}" aria-label="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}">
    </div>
    <p class="muted">${esc(I18n.t("set.dx.archive_lead", "Снятые с каталога диагнозы. Признаки здесь только для просмотра — в расчёт кабинета не входят."))}</p>
    <div class="dx-acc" id="dx-arch">${items.map(([name, it]) => archiveRowHtml(name, it)).join("")
      || `<p class="muted">${esc(I18n.t("set.dx.archive_empty", "Архив пока пуст."))}</p>`}</div>
    <p class="muted empty" id="dxempty" hidden>${esc(I18n.t("set.dx.empty", "Ничего не найдено"))}</p>`;
  const acc = main.querySelector<HTMLElement>("#dx-arch")!;
  acc.querySelectorAll<HTMLAnchorElement>("a.dx-art").forEach(a => {
    a.addEventListener("click", e => e.stopPropagation());
  });
  const fillBody = (det: HTMLDetailsElement, name: string) => {
    const body = det.querySelector<HTMLElement>("[data-dxbody]")!;
    const it = archiveData!.items[name];
    if (!it) { body.innerHTML = `<p class="err">${esc(I18n.t("set.dx.archive_missing", "Нет записи в индексе архива."))}</p>`; return; }
    body.innerHTML = `<p class="muted">${esc(I18n.t("set.dx.loading", "Загружаю разделы…"))}</p>`;
    loadArchiveSigns(name).then(s => {
      if (!det.isConnected) return;
      body.innerHTML = archiveBodyHtml(name, s, it);
    });
  };
  acc.addEventListener("toggle", ev => {
    const d = ev.target as HTMLDetailsElement;
    if (!d.matches || !d.matches("details[data-dx-arch]") || !d.open) return;
    fillBody(d, d.dataset.dxArch || "");
  }, true);
  const qi = main.querySelector<HTMLInputElement>("#dxq")!;
  const apply = () => {
    const s = qi.value.trim().toLowerCase(); let n = 0;
    acc.querySelectorAll<HTMLElement>(".dx-item").forEach(li => {
      const ok = !s || (li.dataset.k || "").includes(s) || (li.dataset.dxArch || "").toLowerCase().includes(s);
      li.hidden = !ok; if (ok) n++;
    });
    main.querySelector<HTMLElement>("#dxempty")!.hidden = n > 0 || !items.length;
    main.querySelector<HTMLElement>("#dxcount")!.textContent =
      n !== items.length && items.length ? `${n} · ${items.length}` : String(n);
  };
  qi.addEventListener("input", apply);
  if (focusDx) {
    const det = [...acc.querySelectorAll<HTMLDetailsElement>("details[data-dx-arch]")].find(el => el.dataset.dxArch === focusDx);
    if (det) {
      det.open = true;
      fillBody(det, focusDx);
      scrollFocusOnce("dx-arch:" + focusDx, det);
    }
  }
}

function drawSection(main: HTMLElement, sec: DxSection, focusDx?: string): void {
  const raw = Object.entries(itemsAll()).filter(([name, it]) => sectionsOf(name, it).includes(sec.id));
  const list = sortSecList(raw);
  main.innerHTML = `<div class="dx-secbar">
      ${icon(sec.id, 32)}
      <h2>${esc(secLabel(sec.id, sec.title))}</h2>
      <span class="muted" id="dxcount">${list.length}</span>
      <span class="seg dx-sec-sort" role="group" aria-label="${esc(I18n.t("set.dx.sort_aria", "Сортировка"))}">
        <button type="button" data-sec-sort="prior"${secSort === "prior" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_prior", "по распространённости (как часто встречается)"))}">${I18n.getLocale() === "en" ? "By %" : "По %"}</button>
        <button type="button" data-sec-sort="alpha"${secSort === "alpha" ? ' class="on"' : ""} title="${esc(I18n.t("set.dx.sort_alpha", "по алфавиту"))}">${I18n.getLocale() === "en" ? "A–Z" : "А–Я"}</button>
      </span>
      <input type="search" id="dxq" class="dx-q" size="17" placeholder="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}" aria-label="${esc(I18n.t("set.dx.search_ph", "Поиск по названию"))}">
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
    main.querySelector<HTMLElement>("#dxcount")!.textContent =
      n !== list.length ? `${n} · ${list.length}` : String(n);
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
  // Ссылка с вкладки клиента / причин — сразу раскрыть нужный диагноз
  if (focusDx) {
    const det = [...acc.querySelectorAll<HTMLDetailsElement>("details[data-dx]")].find(el => el.dataset.dx === focusDx);
    if (det) {
      det.open = true;
      const body = det.querySelector<HTMLElement>("[data-dxbody]")!;
      if (!body.firstChild) body.innerHTML = dxBody(focusDx);
      scrollFocusOnce("dx:" + sec.id + "/" + focusDx, det);
    }
  }
}

/**
 * Прокрутка к раскрытому слайдеру один раз на ключ фокуса.
 * Smooth + огромный <details> даёт «резину»: анимация тянет обратно при ручном скролле.
 * Крутим к summary мгновенно; повторный route() с тем же hash не дёргает снова.
 */
let scrolledFocusKey = "";
function scrollFocusOnce(key: string, det: HTMLDetailsElement): void {
  if (scrolledFocusKey === key) return;
  scrolledFocusKey = key;
  const target = det.querySelector<HTMLElement>("summary") || det;
  requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "auto" }));
}

// ---------- Настройки → Причина ----------
export const CAUSE_EFFECTS_URL = "../data/dx-cause-effects.json";
export interface CauseGroupPart { id: string; title: string; items: string[] }
export interface CauseGroup { id: string; title: string; items: string[]; parts?: CauseGroupPart[] }
/** Участие диагноза в подразделе группы причин (возбудители / синдромы / …). */
export interface CausePartMark { groupId: string; groupTitle: string; partId: string; partTitle: string }
let causeExtra: Record<string, string[]> | null = null;
let causeGroups: CauseGroup[] = [];
let causePartIndex: Map<string, CausePartMark[]> | null = null;
let causeExtraErr = "";
let causeExtraLoading: Promise<void> | null = null;

function rebuildCausePartIndex(): void {
  const map = new Map<string, CausePartMark[]>();
  for (const g of causeGroups) {
    for (const p of g.parts || []) {
      for (const id of p.items || []) {
        const row: CausePartMark = {
          groupId: g.id,
          groupTitle: g.title,
          partId: p.id,
          partTitle: p.title,
        };
        const list = map.get(id);
        if (list) list.push(row);
        else map.set(id, [row]);
      }
    }
  }
  causePartIndex = map;
}

function causePartMarksOf(name: string): CausePartMark[] {
  if (!causePartIndex) rebuildCausePartIndex();
  return causePartIndex!.get(name) || [];
}

function loadCauseExtra(): Promise<void> {
  return causeExtraLoading || (causeExtraLoading = fetch(CAUSE_EFFECTS_URL, { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error("ответ " + r.status); return r.json(); })
    .then(j => {
      if (j.format !== "electrodoctor-cause-effects") throw new Error("неверный формат");
      causeExtra = (j.items || {}) as Record<string, string[]>;
      causeGroups = Array.isArray(j.groups) ? j.groups as CauseGroup[] : [];
      causePartIndex = null;
      causeExtraErr = "";
    })
    .catch(e => {
      causeExtra = {};
      causeGroups = [];
      causePartIndex = null;
      causeExtraErr = "Не загрузились доп. следствия (" + CAUSE_EFFECTS_URL + "): " + ((e && e.message) || e);
      causeExtraLoading = null;
    }));
}

function normCauseKey(s: string): string {
  return String(s || "").toLowerCase().replace(/ё/g, "е").replace(/["«»]/g, "").replace(/\s+/g, " ").trim();
}

function dxCardHash(name: string): string {
  const sid = sectionsOf(name)[0] || "other";
  return `#/settings/diagnoses/${encodeURIComponent(sid)}/${encodeURIComponent(name)}`;
}
/** Полный URL — иначе target=_blank с одним `#/...` может сменить hash в текущей вкладке. */
function dxCardHref(name: string): string {
  return `${location.pathname}${location.search}${dxCardHash(name)}`;
}

/** Индекс title/stem → имя файла для поиска следствий по строке. */
function dxTitleIndex(): Map<string, string> {
  const map = new Map<string, string>();
  if (!data) return map;
  for (const [name, it] of Object.entries(itemsAll())) {
    map.set(normCauseKey(it.title), name);
    map.set(normCauseKey(name), name);
  }
  return map;
}

function findDxName(title: string, idx: Map<string, string>): string | undefined {
  const n = normCauseKey(title);
  if (!n) return undefined;
  const exact = idx.get(n);
  if (exact) return exact;
  // подстрока: длинные ключи; короткие (ВИЧ, ВПЧ…) — только если это PR
  let best: string | undefined;
  let bestLen = 0;
  for (const [k, name] of idx) {
    if (k.length < 3) continue;
    if (k.length < 5 && itemOf(name)?.role !== "PR") continue;
    if (n.includes(k) || k.includes(n)) {
      if (k.length > bestLen) { best = name; bestLen = k.length; }
    }
  }
  return best;
}

export interface CauseEffectRow {
  title: string;
  /** Имя файла статьи, если диагноз есть в каталоге. */
  name?: string;
}

function causeWord(n: number): string {
  const a = Math.abs(n) % 100, d = a % 10;
  if (a > 10 && a < 20) return I18n.t("set.causes.word_many", "причин");
  if (d === 1) return I18n.t("set.causes.word_one", "причина");
  if (d >= 2 && d <= 4) return I18n.t("set.causes.word_few", "причины");
  return I18n.t("set.causes.word_many", "причин");
}
function causeEffectsWord(n: number): string {
  const a = Math.abs(n) % 100, d = a % 10;
  if (a > 10 && a < 20) return I18n.t("set.causes.eff_many", "следствий");
  if (d === 1) return I18n.t("set.causes.eff_one", "следствие");
  if (d >= 2 && d <= 4) return I18n.t("set.causes.eff_few", "следствия");
  return I18n.t("set.causes.eff_many", "следствий");
}

/** Следствия причины: инверсия SL.roleCauses + доп. из dx-cause-effects.json. */
export function effectsForCause(prName: string): CauseEffectRow[] {
  if (!data) return [];
  const pr = itemOf(prName);
  if (!pr || pr.role !== "PR") return [];
  const idx = dxTitleIndex();
  const prKeys = [normCauseKey(pr.title), normCauseKey(prName)].filter(Boolean);
  const byTitle = new Map<string, CauseEffectRow>();

  const add = (title: string, name?: string) => {
    const t = title.trim();
    if (!t) return;
    const key = normCauseKey(t);
    const prev = byTitle.get(key);
    if (prev) {
      if (!prev.name && name) prev.name = name;
      return;
    }
    byTitle.set(key, name ? { title: t, name } : { title: t });
  };

  for (const [slName, sl] of Object.entries(itemsAll())) {
    if (sl.role !== "SL") continue;
    for (const c of sl.roleCauses || []) {
      const cn = normCauseKey(c);
      if (!cn) continue;
      let hit = false;
      for (const pk of prKeys) {
        if (!pk) continue;
        if (cn === pk || (pk.length >= 5 && cn.includes(pk)) || (cn.length >= 5 && pk.includes(cn))) {
          hit = true;
          break;
        }
      }
      if (hit) add(sl.title || slName, slName);
    }
  }

  for (const t of causeExtra?.[prName] || []) {
    const linked = findDxName(t, idx);
    // не ссылаться на саму причину
    if (linked === prName) add(t);
    else add(t, linked);
  }

  return [...byTitle.values()].sort((a, b) => a.title.localeCompare(b.title, "ru"));
}

/** Настройки → Протоколы: карточки-категории (= группы причин); «П» → статья протокола причины. */
export function drawProtocols(main: HTMLElement): void {
  if (causeExtra === null) {
    main.innerHTML = `<p class="muted">${esc(I18n.t("set.protocols.loading", "Загружаю протоколы…"))}</p>`;
    loadCauseExtra().then(() => drawProtocols(main));
    return;
  }
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const sub = decodeURIComponent(parts[2] || "");
  const protoIcoOf: Record<string, string> = {
    viral: "infect", bacterial: "infect", fungal: "infect", parasite: "infect",
    alcohol: "lifestyle", smoking: "lifestyle", trauma: "lifestyle",
    nutrition: "lifestyle", metabolic: "lifestyle", occupational: "lifestyle",
    environment: "lifestyle",
  };

  if (sub) {
    const g = causeGroups.find(x => x.id === sub);
    if (!g) {
      main.innerHTML = `<div class="card"><p class="err">${esc(I18n.t("set.protocols.missing", "Нет такой категории"))}</p>
        <p><a href="#/settings/protocols">${esc(I18n.t("set.protocols.back", "← к протоколам"))}</a></p></div>`;
      return;
    }
    const canon = g.id;
    // en-статья протокола → её Title; иначе подпись группы из locale UI
    const title = protocolDisplayTitle(canon, causeGroupLabel(g.id, g.title || g.id));
    // дочерние протоколы категории пока не заведены — только заготовка списка
    main.innerHTML = `<div class="set-head">
      <h2><a class="muted" href="#/settings/protocols">${esc(I18n.t("set.head.protocols", "Протоколы"))}</a> · ${esc(title)}</h2>
      <span class="set-head-trail">${protocolLinkHtml(canon)}<span class="muted">0</span></span>
    </div>
    ${causeExtraErr ? `<p class="err">${esc(causeExtraErr)}</p>` : ""}
    <p class="muted">${esc(I18n.t("set.protocols.cat_empty", "В этой категории пока нет протоколов."))}</p>`;
    return;
  }

  const n = causeGroups.length;
  const cards = causeGroups.map(g => {
    const canon = g.id;
    const title = protocolDisplayTitle(canon, causeGroupLabel(g.id, g.title || g.id));
    const tip = protocolArtTip(canon);
    const ico = protoIcoOf[g.id];
    const top = ico
      ? `<span class="dx-card-top">${icon(ico)}<span class="dx-name">${esc(title)}</span></span>`
      : `<span class="dx-name">${esc(title)}</span>`;
    return `<div class="dx-card" data-proto-cat="${esc(g.id)}">
      <a class="dx-card-link" href="#/settings/protocols/${esc(g.id)}">${top}</a>
      <div class="dx-card-foot">
        <a class="dx-proto-link" href="${esc(protocolUrl(canon))}" target="_blank" rel="noopener" title="${esc(tip)}" aria-label="${esc(tip)}">П</a>
        <span class="dx-count">0</span>
      </div>
    </div>`;
  }).join("");

  main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.protocols", "Протоколы"))}</h2>
    <span class="muted">${esc(I18n.t("set.protocols.cats_count", "{n} {word}", { n, word: protoCatWord(n) }))}</span></div>
    ${causeExtraErr ? `<p class="err">${esc(causeExtraErr)}</p>` : ""}
    <div class="dx-grid">${cards}</div>`;
}

function protoCatWord(n: number): string {
  const a = Math.abs(n) % 100, d = a % 10;
  if (a > 10 && a < 20) return I18n.t("set.protocols.cat_many", "категорий");
  if (d === 1) return I18n.t("set.protocols.cat_one", "категория");
  if (d >= 2 && d <= 4) return I18n.t("set.protocols.cat_few", "категории");
  return I18n.t("set.protocols.cat_many", "категорий");
}

export function drawCauses(main: HTMLElement): void {
  if ((!data && !loadError) || causeExtra === null) {
    main.innerHTML = `<p class="muted">${esc(I18n.t("set.causes.loading", "Загружаю причины…"))}</p>`;
    Promise.all([loadDiagnoses(), loadCauseExtra()]).then(() => drawCauses(main));
    return;
  }
  if (!data) { main.innerHTML = `<div class="card"><p class="err">${esc(loadError)}</p></div>`; return; }

  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const focus = decodeURIComponent(parts[2] || "");

  const allDx = Object.entries(itemsAll())
    .map(([name, it]) => ({ name, title: it.title || name, role: it.role }));
  const byName = new Map(allDx.map(c => [c.name, c]));
  // старый hash #/settings/causes/root → слитый слайдер «Другие причины» (id=other)
  const focusGroup = focus === "root" ? "other" : focus;

  type CauseKid = { name: string; title: string; role: DxRole | undefined };
  const kidsOf = (ids: string[]): CauseKid[] => ids
    .map(id => byName.get(id))
    .filter((c): c is CauseKid => !!c)
    .sort((a, b) => a.title.localeCompare(b.title, "ru"));
  const causeLinksUl = (kids: CauseKid[]) => kids.length
    ? `<ul class="dx-cause-effects">${kids.map(k =>
        `<li><a href="${esc(dxCardHref(k.name))}" data-cause-dx="${esc(k.name)}" target="_blank" rel="noopener">${esc(k.title)}</a></li>`
      ).join("")}</ul>`
    : `<p class="muted">${esc(I18n.t("set.causes.group_empty", "Пока пусто."))}</p>`;
  /** Плоский список или parts с подписями и разделителем (вирусные: возбудители / синдромы). */
  const causeGroupBody = (g: { items?: string[]; parts?: CauseGroupPart[] }) => {
    const parts = (g.parts || []).filter(p => (p.items || []).length);
    if (!parts.length) return causeLinksUl(kidsOf(g.items || []));
    return parts.map((p, i) => {
      const kids = kidsOf(p.items || []);
      const head = `<p class="dx-cause-label">${esc(causePartLabel(p.id, p.title))}</p>`;
      const sep = i > 0 ? `<hr class="dx-cause-sep" />` : "";
      return `${sep}${head}${causeLinksUl(kids)}`;
    }).join("");
  };

  const causeFoldAttrs = (groupId: string, forceOpen: boolean) => {
    const foldId = "cause-" + groupId;
    const remembered = foldOpen(foldId) === true || (groupId === "other" && foldOpen("cause-root") === true);
    const open = forceOpen || remembered;
    const forced = forceOpen && !remembered ? ` data-forced="1"` : "";
    return `data-fold="${esc(foldId)}" data-cause-group="${esc(groupId)}"${open ? " open" : ""}${forced}`;
  };

  // метки у стрелки: инфекция / образ жизни (алкоголь, травмы, курение…)
  const causeMarkOf: Record<string, { cls: string; tip: string; ico: string }> = {
    viral: { cls: "infect", tip: I18n.t("set.causes.infect_tip", "Инфекция"), ico: "infect" },
    bacterial: { cls: "infect", tip: I18n.t("set.causes.infect_tip", "Инфекция"), ico: "infect" },
    fungal: { cls: "infect", tip: I18n.t("set.causes.infect_tip", "Инфекция"), ico: "infect" },
    parasite: { cls: "infect", tip: I18n.t("set.causes.infect_tip", "Инфекция"), ico: "infect" },
    alcohol: { cls: "lifestyle", tip: I18n.t("set.causes.lifestyle_tip", "Образ жизни"), ico: "lifestyle" },
    smoking: { cls: "lifestyle", tip: I18n.t("set.causes.lifestyle_tip", "Образ жизни"), ico: "lifestyle" },
    trauma: { cls: "lifestyle", tip: I18n.t("set.causes.lifestyle_tip", "Образ жизни"), ico: "lifestyle" },
    nutrition: { cls: "lifestyle", tip: I18n.t("set.causes.lifestyle_tip", "Образ жизни"), ico: "lifestyle" },
    metabolic: { cls: "lifestyle", tip: I18n.t("set.causes.lifestyle_tip", "Образ жизни"), ico: "lifestyle" },
    occupational: { cls: "lifestyle", tip: I18n.t("set.causes.lifestyle_tip", "Образ жизни"), ico: "lifestyle" },
    environment: { cls: "lifestyle", tip: I18n.t("set.causes.lifestyle_tip", "Образ жизни"), ico: "lifestyle" },
  };
  const groupFolds = causeGroups.map(g => {
    const kids = kidsOf(g.items || []);
    const n = kids.length;
    const asCauses = kids.some(k => k.role === "PR");
    const status = asCauses
      ? I18n.t("set.causes.group_n", "{n} {word}", { n, word: causeWord(n) })
      : I18n.t("set.causes.trauma_n", "{n} {word}", { n, word: causeEffectsWord(n) });
    const forceOpen = focusGroup === g.id || kids.some(k => k.name === focus);
    const title = causeGroupLabel(g.id, g.title || g.id);
    const mark = causeMarkOf[g.id];
    const endIco = mark
      ? `<span class="dx-cause-mark-ico dx-cause-${mark.cls}-ico" title="${esc(mark.tip)}" aria-hidden="true">${icon(mark.ico, 16)}</span>`
      : "";
    const markCls = mark ? ` dx-cause-marked dx-cause-${mark.cls}` : "";
    // файл протокола — slug = id группы причин (viral…), не i18n-подпись
    const proto = protocolLinkHtml(g.id);
    return `<details class="fold dx-cause-group${markCls}" ${causeFoldAttrs(g.id, forceOpen)}>
      <summary>
        <span class="fold-title">${esc(title)}</span>
        <span class="fold-status">${esc(status)}</span>
        <span class="dx-cause-end">${proto}${endIco}</span><span class="fold-chev" aria-hidden="true"></span>
      </summary>
      <div class="fold-body">${causeGroupBody(g)}</div>
    </details>`;
  }).join("");

  const groupN = causeGroups.length;
  const groupWord = (() => {
    const a = Math.abs(groupN) % 100, d = a % 10;
    if (a > 10 && a < 20) return I18n.t("set.causes.group_word_many", "групп");
    if (d === 1) return I18n.t("set.causes.group_word_one", "группа");
    if (d >= 2 && d <= 4) return I18n.t("set.causes.group_word_few", "группы");
    return I18n.t("set.causes.group_word_many", "групп");
  })();
  main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.causes", "Причина"))}</h2>
    <span class="muted">${esc(I18n.t("set.causes.count", "{n} {word}", { n: groupN, word: groupWord }))}</span></div>
    ${causeExtraErr ? `<p class="err">${esc(causeExtraErr)}</p>` : ""}
    <div class="set-list dx-cause-list">${groupFolds}</div>`;

  if (focus) {
    const det = main.querySelector<HTMLDetailsElement>(
      `details[data-cause-group="${CSS.escape(focusGroup)}"]`
    ) || [...main.querySelectorAll<HTMLDetailsElement>("details.dx-cause-group")].find(d =>
          !!d.querySelector(`a[data-cause-dx="${CSS.escape(focus)}"]`));
    if (det) {
      det.open = true;
      let p: HTMLElement | null = det.parentElement;
      while (p) {
        if (p instanceof HTMLDetailsElement) p.open = true;
        p = p.parentElement;
      }
      scrollFocusOnce("cause:" + focus, det);
    }
  }
  main.querySelectorAll<HTMLAnchorElement>("a.dx-proto-link").forEach(a => {
    a.addEventListener("click", e => e.stopPropagation());
  });
}
