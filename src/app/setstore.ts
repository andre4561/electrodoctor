// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — где и как хранятся настройки (провайдеры, ключи, агенты).
//
// Где:   в этом браузере (localStorage) — по умолчанию;
//        или в выбранной папке на компьютере — файл electrodoctor-settings.json
//        (тогда в браузере остаётся только пометка, что настройки в папке).
// Как:   ключи API открытым текстом в том же файле настроек.
// Файл одного формата и в папке, и при выгрузке «Сохранить настройки в файл».
import { tx } from "./db.js";

export const FILE = "electrodoctor-settings.json";
export const FORMAT = "electrodoctor-settings";
const LS_KEY = "electrodoctor.settings.v1";
const LS_WHERE = "electrodoctor.settings.where";       // "folder" — настройки в папке
const IDB_KEY = "settingsFolder";

// Сохранённый вид (старый vault с шифрованием ключей при чтении игнорируется)
export interface DxSetStored { id: string; name: string; diagnoses: string[] }
export interface StoredFile { format: string; version: 1; providers: Record<string, any>; agents: any[]; norms?: Record<string, number>; curves?: Record<string, any>; agentDefaults?: any; agentsRev?: number; signs?: Record<string, any>; dxSections?: Record<string, string[]>; ownDiagnoses?: Record<string, any>; sectionAgents?: Record<string, string[]>; sectionAgentsRev?: number; signMethod?: string; dxSets?: DxSetStored[]; favoriteDiagnoses?: string[]; dxScope?: string; favoriteSections?: string[]; dxSecFilter?: "all" | "fav"; recognizer?: any; labs?: Record<string, any>; exams?: Record<string, any>; articlesCss?: string; i18n?: Record<string, Record<string, string>>; vault?: unknown; savedAt?: string }
export interface Data { providers: Record<string, any>; agents: any[]; norms?: Record<string, number>; curves?: Record<string, any>; agentDefaults?: any; agentsRev?: number; signs?: Record<string, any>; dxSections?: Record<string, string[]>; ownDiagnoses?: Record<string, any>; sectionAgents?: Record<string, string[]>; sectionAgentsRev?: number; signMethod?: string; dxSets?: DxSetStored[]; favoriteDiagnoses?: string[]; dxScope?: string; favoriteSections?: string[]; dxSecFilter?: "all" | "fav"; recognizer?: any; labs?: Record<string, any>; exams?: Record<string, any>; articlesCss?: string; i18n?: Record<string, Record<string, string>> }

type Dir = FileSystemDirectoryHandle;
export const folderSupported = typeof window.showDirectoryPicker === "function" && typeof indexedDB !== "undefined";

export const state = {
  where: "browser" as "browser" | "folder",
  folderName: "",
  folderGranted: false,
  loaded: false,          // настройки прочитаны (для папки — асинхронно)
  error: "",
};
let handle: Dir | null = null;
let data: Data | null = null;
const listeners: (() => void)[] = [];
export const onChange = (f: () => void) => { listeners.push(f); };
const changed = () => listeners.forEach(f => { try { f(); } catch (e) { console.error(e); } });

// ---------- сериализация ----------
function toFile(): StoredFile {
  const d = data || { providers: {}, agents: [] };
  const providers: Record<string, any> = JSON.parse(JSON.stringify(d.providers));
  return { format: FORMAT, version: 1, providers, agents: d.agents, norms: d.norms || {}, curves: d.curves || {}, agentDefaults: d.agentDefaults, agentsRev: d.agentsRev, signs: d.signs || {}, dxSections: d.dxSections || {}, ownDiagnoses: d.ownDiagnoses || {}, sectionAgents: d.sectionAgents || {}, sectionAgentsRev: d.sectionAgentsRev, signMethod: d.signMethod, dxSets: d.dxSets || [], favoriteDiagnoses: [], dxScope: d.dxScope || "all", favoriteSections: d.favoriteSections || [], dxSecFilter: d.dxSecFilter === "fav" ? "fav" : "all", recognizer: d.recognizer, labs: d.labs || {}, exams: d.exams || {}, articlesCss: d.articlesCss || "", i18n: d.i18n || {}, savedAt: new Date().toISOString() };
}
function fromFile(f: StoredFile): void {
  if (!f || !f.providers || !Array.isArray(f.agents)) throw new Error("это не файл настроек «Электродоктор Генетер»");
  data = { providers: f.providers, agents: f.agents, norms: f.norms || {}, curves: f.curves || {}, agentDefaults: f.agentDefaults, agentsRev: f.agentsRev, signs: f.signs || {}, dxSections: f.dxSections || {}, ownDiagnoses: f.ownDiagnoses || {}, sectionAgents: f.sectionAgents || {}, sectionAgentsRev: f.sectionAgentsRev, signMethod: f.signMethod, dxSets: f.dxSets || [], favoriteDiagnoses: f.favoriteDiagnoses || [], dxScope: f.dxScope || "all", favoriteSections: f.favoriteSections || [], dxSecFilter: f.dxSecFilter === "fav" ? "fav" : "all", recognizer: f.recognizer, labs: f.labs || {}, exams: f.exams || {}, articlesCss: f.articlesCss || "", i18n: f.i18n || {} };
}

// ---------- запись (с задержкой, чтобы не писать на каждую букву) ----------
let timer = 0;
let writing: Promise<void> = Promise.resolve();
export function persist(): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(() => { writing = writing.then(writeNow).catch(e => { state.error = (e instanceof Error && e.message) || String(e); changed(); }); }, 250);
}
export function flush(): Promise<void> { window.clearTimeout(timer); writing = writing.then(writeNow); return writing; }
async function writeNow(): Promise<void> {
  const f = toFile();
  if (state.where === "folder") {
    if (!handle || !state.folderGranted) throw new Error("нет доступа к папке настроек — изменения пока только в памяти этой вкладки");
    const fh = await handle.getFileHandle(FILE, { create: true });
    const w = await fh.createWritable();
    await w.write(JSON.stringify(f, null, 2));
    await w.close();
  } else {
    try { localStorage.setItem(LS_KEY, JSON.stringify(f)); } catch (e) { throw new Error("браузер не даёт сохранять настройки (приватный режим?)"); }
  }
  if (state.error) { state.error = ""; changed(); }
}

// ---------- доступ для settings.ts ----------
export function getData(): Data | null { return data; }
export function setData(d: Data): void { data = d; persist(); }

// ---------- запуск ----------
function readBrowser(): void {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) { const j = JSON.parse(raw); if (j && j.providers) fromFile({ format: FORMAT, version: 1, ...j }); }
  } catch (e) { /* испорченная запись — начнём с чистых настроек */ }
}
const idb = <T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) => tx<T>("kv", mode, fn);
async function permission(h: Dir, ask: boolean): Promise<boolean> {
  if (!h.queryPermission) return true;
  if (await h.queryPermission({ mode: "readwrite" }) === "granted") return true;
  return ask && !!h.requestPermission ? await h.requestPermission({ mode: "readwrite" }) === "granted" : false;
}
async function readFolder(): Promise<boolean> {
  if (!handle) return false;
  try {
    const f = await (await handle.getFileHandle(FILE)).getFile();
    fromFile(JSON.parse(await f.text()));
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === "NotFoundError") return false;
    throw new Error("не удалось прочитать " + FILE + ": " + ((e instanceof Error && e.message) || e));
  }
}

// Синхронная часть: браузер читается сразу, папка — в init()
let where = "";
try { where = localStorage.getItem(LS_WHERE) || ""; } catch (e) { /* нет доступа */ }
if (where === "folder" && folderSupported) state.where = "folder"; else { readBrowser(); state.loaded = true; }

// Настройки поменяли в другой вкладке (режим «в браузере») — перечитываем, чтобы не затереть их старой копией
window.addEventListener("storage", ev => {
  if (ev.key !== LS_KEY || state.where !== "browser" || !ev.newValue) return;
  try { fromFile({ format: FORMAT, version: 1, ...JSON.parse(ev.newValue) }); } catch (e) { return; }
  changed();
});

export async function init(): Promise<void> {
  if (state.where !== "folder") return;
  try {
    handle = (await idb<Dir | undefined>("readonly", s => s.get(IDB_KEY))) || null;
    if (!handle) { state.where = "browser"; try { localStorage.removeItem(LS_WHERE); } catch (e) { /* нет */ } readBrowser(); state.loaded = true; changed(); return; }
    state.folderName = handle.name;
    state.folderGranted = await permission(handle, false);
    if (state.folderGranted) { await readFolder(); state.loaded = true; }
  } catch (e) { state.error = (e instanceof Error && e.message) || String(e); }
  changed();
}
// Повторный запрос доступа к папке после перезагрузки (нужно нажатие кнопки)
export async function grant(): Promise<void> {
  if (!handle) return;
  state.folderGranted = await permission(handle, true);
  if (state.folderGranted) { await readFolder(); state.loaded = true; state.error = ""; }
  changed();
}

// Перенести настройки в папку. Если там уже есть файл — спросить, чей брать.
export async function chooseFolder(preferFile: (name: string) => boolean): Promise<void> {
  const h = await window.showDirectoryPicker!({ id: "electrodoctor-settings", mode: "readwrite" });
  if (!await permission(h, true)) throw new Error("нет разрешения на запись в папку");
  const prev = handle;
  handle = h;
  let exists = false;
  try { await h.getFileHandle(FILE); exists = true; } catch (e) { /* файла нет */ }
  if (exists && preferFile(h.name)) await readFolder();
  await idb("readwrite", s => s.put(h, IDB_KEY));
  state.where = "folder"; state.folderName = h.name; state.folderGranted = true; state.loaded = true;
  try { localStorage.setItem(LS_WHERE, "folder"); } catch (e) { /* нет */ }
  try { await writeNow(); } catch (e) { handle = prev; throw e; }
  try { localStorage.removeItem(LS_KEY); } catch (e) { /* нет */ }   // в браузере ключей больше нет
  changed();
}
// Вернуть настройки в браузер (файл в папке не удаляется)
export async function toBrowser(): Promise<void> {
  state.where = "browser"; handle = null; state.folderName = ""; state.folderGranted = false;
  try { localStorage.removeItem(LS_WHERE); } catch (e) { /* нет */ }
  try { await idb("readwrite", s => s.delete(IDB_KEY)); } catch (e) { /* нет */ }
  await writeNow();
  changed();
}

// ---------- выгрузка / загрузка файлом ----------
export async function exportText(): Promise<string> { return JSON.stringify(toFile(), null, 2); }
export async function importText(text: string): Promise<void> {
  let j: StoredFile;
  try { j = JSON.parse(text); } catch (e) { throw new Error("файл не читается как JSON"); }
  if (j.format !== FORMAT) throw new Error("это не файл настроек «Электродоктор Генетер»");
  fromFile(j);
  await flush(); changed();
}
