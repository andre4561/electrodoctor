// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — справочник пунктов осмотра (группы по системам, плоский список признаков).
// Пока только Настройки → Осмотр (конфигурация); в карточку клиента не подключено.
// Тела описаний — docs/data/exam-descs.json (без ссылок на статьи сайта).
import type { Field } from "./types.js";

/** Стетоскоп — АД; секундомер — пульс; линейка — см/мм; весы — общее состояние. */
export const ICON_STETHOSCOPE = `<svg class="exam-ico-steth" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg>`;
export const ICON_STOPWATCH = `<svg class="exam-ico-timer" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4"/><path d="M12 14v-4"/><path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14.9"/><path d="M12 14 16 16"/></svg>`;
export const ICON_RULER = `<svg class="exam-ico-ruler" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`;
export const ICON_SCALES = `<svg class="exam-ico-scales" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`;

export interface ExamGroup {
  id: string;
  title: string;
  desc: string;
}

/** Тип ответа признака: шкала, число, текст, галочка или радио. */
export type ExamReply = "scale" | "number" | "text" | "check" | "radio";

/** Устарело: 1 = ползунок; теперь reply: "scale". */
export type ExamScale = 1;

/** Признак внутри пункта или вложенной группы. */
export interface ExamLine {
  id: string;
  label: string;
  /** Свои правки и импорт .md; у встроенных тело обычно из exam-descs.json. */
  desc?: string;
  /** Устарело: раньше имя статьи на сайте; в UI больше не используется. */
  article?: string;
  /** Как вводить значение. По умолчанию — шкала. */
  reply?: ExamReply;
  /** Устарело: 1 = reply "scale". */
  scale?: ExamScale;
  /** Края шкалы (если не вынесены в первую строку desc). */
  from?: string;
  to?: string;
  /** Варианты для reply: "radio" — [значение, подпись]. */
  options?: [string, string][];
  /** Единица (например «мм») — для подписи и иконки линейки в заголовке. */
  unit?: string;
}

/** Вложенная группа признаков внутри пункта (аккордеон). */
export interface ExamNest {
  kind: "group";
  id: string;
  name: string;
  lines: ExamLine[];
}

/** Элемент пункта: признак или вложенная группа. */
export type ExamEntry = ExamLine | ExamNest;

export function isNest(e: ExamEntry): e is ExamNest {
  return !!e && typeof e === "object" && (e as ExamNest).kind === "group";
}

export interface ExamItem {
  id: string;
  name: string;
  group: string;
  help?: string;
  /** Имя статьи в docs/articles/exams/ без .md — ссылка в заголовке пункта. */
  article?: string;
  entries: ExamEntry[];
  lines?: ExamLine[];
  tags?: string[];
  own?: boolean;
  /** Выключен в настройках — в карточку клиента не пойдёт (когда подключим). По умолчанию включён. */
  enabled?: boolean;
}

export const LINE_SEP = "__";

export function lineCode(examId: string, lineId: string): string {
  return examId + LINE_SEP + lineId;
}

export function parseLineCode(code: string): { examId: string; lineId: string } | null {
  const i = code.indexOf(LINE_SEP);
  if (i <= 0) return null;
  return { examId: code.slice(0, i), lineId: code.slice(i + LINE_SEP.length) };
}

export const GROUPS: ExamGroup[] = [
  { id: "params", title: "Параметры", desc: "Антропометрия, складки, состав тела; АД, пульс, t°, SpO₂" },
  { id: "general", title: "Общий вид и жизненные показатели", desc: "Состояние, сознание, базовые замеры" },
  { id: "skin", title: "Кожа и слизистые", desc: "Цвет, влажность, сыпь, желтуха, цианоз" },
  { id: "lymph", title: "Лимфоузлы", desc: "Увеличение, болезненность, локализация" },
  { id: "head", title: "Голова, ЛОР, глаза, шея", desc: "Зев, миндалины, глаза, щитовидная железа" },
  { id: "resp", title: "Дыхательная система", desc: "ЧДД, аускультация, хрипы, одышка" },
  { id: "cardio", title: "Сердечно-сосудистая", desc: "Тоны, шумы, ритм, отёки, пульс на периферии" },
  { id: "abdomen", title: "Живот и ЖКТ", desc: "Пальпация, печень, селезёнка, перистальтика" },
  { id: "urine", title: "Мочевыделительная", desc: "Поколачивание, отёки лица" },
  { id: "neuro", title: "Неврологический скрининг", desc: "Сознание, менингеальные знаки, сила, Ромберг" },
  { id: "msk", title: "Опорно-двигательная", desc: "Суставы, объём движений, деформация" },
  { id: "other", title: "Локальный статус и прочее", desc: "Свободное описание и пользовательские пункты" },
];

export function parseScaleEnds(desc?: string): { from: string; to: string } | null {
  if (!desc) return null;
  const first = desc.split(/\r?\n/, 1)[0].trim();
  if (!first) return null;
  const m = first.match(/^(.+?)\s*[—–−-]\s*(.+)$/);
  if (!m) return null;
  const from = m[1].trim();
  const to = m[2].trim();
  return from && to ? { from, to } : null;
}

export function descBody(desc?: string): string {
  if (!desc) return "";
  if (!parseScaleEnds(desc)) return desc.trim();
  const i = desc.search(/\r?\n/);
  return i < 0 ? "" : desc.slice(i).replace(/^\r?\n/, "").trim();
}

export function scaleEnds(line: ExamLine): { from: string; to: string } | null {
  const fromDesc = parseScaleEnds(line.desc);
  if (fromDesc) return fromDesc;
  const from = (line.from || "").trim();
  const to = (line.to || "").trim();
  return from && to ? { from, to } : null;
}

export function replyOf(line: ExamLine): ExamReply {
  if (line.reply === "number" || line.reply === "text" || line.reply === "scale" || line.reply === "check" || line.reply === "radio") {
    return line.reply;
  }
  if (line.scale === 1 || (line.from && line.to)) return "scale";
  return "scale";
}

export function replyLabel(line: ExamLine): string {
  const r = replyOf(line);
  return r === "number" ? "поле"
    : r === "text" ? "текст"
      : r === "check" ? "галочка"
        : r === "radio" ? "радио"
          : "шкала";
}

export function usesSlider(line: ExamLine): boolean {
  return replyOf(line) === "scale";
}

export function usesNumber(line: ExamLine): boolean {
  return replyOf(line) === "number";
}

export function usesText(line: ExamLine): boolean {
  return replyOf(line) === "text";
}

export function usesCheck(line: ExamLine): boolean {
  return replyOf(line) === "check";
}

export function usesRadio(line: ExamLine): boolean {
  return replyOf(line) === "radio";
}

export function editorDesc(line: ExamLine): string {
  const body = line.desc || "";
  if (parseScaleEnds(body)) return body;
  const from = (line.from || "").trim();
  const to = (line.to || "").trim();
  if (!from || !to) return body;
  const rest = body.trim();
  return rest ? `${from} — ${to}\n${rest}` : `${from} — ${to}`;
}

export function resolvedDesc(examId: string, line: ExamLine): string {
  if ((line.desc || "").trim()) return editorDesc(line);
  const packed = descs[lineCode(examId, line.id)];
  const body = (packed?.body || "").trim();
  if (usesSlider(line)) {
    const ends = scaleEnds(line);
    if (ends && body) return `${ends.from} — ${ends.to}\n${body}`;
    if (ends) return `${ends.from} — ${ends.to}`;
  }
  return body;
}

/** Ссылка на статью признака (устарело для строк; у пункта — itemArticleHref). */
export function articleHref(_line: ExamLine): string | undefined {
  return undefined;
}

/** Статья пункта осмотра: docs/articles/exams/<имя>.html */
export function itemArticleHref(it: ExamItem): string | undefined {
  const name = (it.article || "").trim();
  if (!name) return undefined;
  return "../articles/exams/" + encodeURIComponent(name) + ".html";
}

export const DESCS_URL = "../data/exam-descs.json";

interface ExamDescPack {
  article?: string;
  body?: string;
  from?: string;
  to?: string;
  reply?: string;
  label?: string;
}

let descs: Record<string, ExamDescPack> = {};
let descsReady = false;
export let descsError = "";

export function descsLoaded(): boolean {
  return descsReady;
}

export async function loadDescs(): Promise<void> {
  try {
    const res = await fetch(DESCS_URL, { cache: "no-cache" });
    if (!res.ok) throw new Error("ответ " + res.status);
    const j = await res.json();
    if (j.format !== "electrodoctor-exam-descs" || !j.items) throw new Error("это не файл описаний осмотра");
    descs = j.items as Record<string, ExamDescPack>;
    descsError = "";
  } catch (e) {
    descs = {};
    descsError = "Не загрузились описания осмотра (" + DESCS_URL + "): " + ((e instanceof Error && e.message) || e);
    console.error(descsError);
  } finally {
    descsReady = true;
  }
}

function L(
  id: string,
  label: string,
  reply: ExamReply | ExamScale,
  article: string,
  from?: string,
  to?: string,
): ExamLine {
  const r: ExamReply = reply === 1 || reply === "scale" ? "scale"
    : reply === "number" ? "number"
      : reply === "text" ? "text"
        : reply === "check" ? "check"
          : reply === "radio" ? "radio"
            : "scale";
  const line: ExamLine = { id, label, reply: r, article };
  if (from && to) { line.from = from; line.to = to; }
  return line;
}

/** Числовой признак в миллиметрах — в заголовке слайдера будет линейка. */
function Lmm(id: string, label: string, article: string): ExamLine {
  return { ...L(id, label, "number", article), unit: "мм" };
}

/** Радиокнопки: варианты [значение, подпись]. */
function R(id: string, label: string, article: string, options: [string, string][]): ExamLine {
  return { id, label, reply: "radio", article, options: options.map(([v, t]) => [v, t]) };
}

function E(id: string, group: string, name: string, entries: ExamEntry[] = [], article?: string): ExamItem {
  const it: ExamItem = { id, group, name, entries };
  if (article) it.article = article;
  return it;
}

/** Раздел внутри слайдера (заголовок + признаки). */
function G(id: string, name: string, lines: ExamLine[]): ExamNest {
  return { kind: "group", id, name, lines };
}

/** Сплющить устаревшие вложенные группы в плоский список признаков. */
export function flattenEntries(entries: ExamEntry[]): ExamLine[] {
  const out: ExamLine[] = [];
  for (const e of entries || []) {
    if (isNest(e)) out.push(...e.lines.map(l => ({ ...l })));
    else out.push({ ...e });
  }
  return out;
}

/** Копия entries с сохранением разделов (для фиксированных бланков). */
export function copyEntries(entries: ExamEntry[]): ExamEntry[] {
  return (entries || []).map(e => {
    if (isNest(e)) return { kind: "group" as const, id: e.id, name: e.name, lines: e.lines.map(l => ({ ...l })) };
    return { ...e };
  });
}

export function flatSigns(it: ExamItem): ExamLine[] {
  return flattenEntries(it.entries || []);
}

/** Встроенный набор. Фиксированные бланки — см. exam-sliders.md. */
export const BUILTIN: ExamItem[] = [
  E("params_size", "params", "Рост, вес, тело", [
    G("base", "База", [
      L("height", "Рост", "number", "Рост, вес, тело"),
      L("weight", "Вес", "number", "Рост, вес, тело"),
      L("bmi", "ИМТ", "number", "Рост, вес, тело"),
      R("build", "Телосложение", "Рост, вес, тело", [
        ["slim", "худощавый"], ["normal", "обычный"], ["stocky", "плотный"],
      ]),
    ]),
    G("trunk", "Окружности туловища", [
      L("waist", "Талия", "number", "Рост, вес, тело"),
      L("hips", "Бёдра", "number", "Рост, вес, тело"),
      L("chest", "Грудь", "number", "Рост, вес, тело"),
      L("neck", "Шея", "number", "Рост, вес, тело"),
      L("whr", "Талия/бёдра", "number", "Рост, вес, тело"),
    ]),
    G("limbs", "Окружности конечностей", [
      L("arm", "Плечо", "number", "Рост, вес, тело"),
      L("forearm", "Предплечье", "number", "Рост, вес, тело"),
      L("wrist", "Запястье", "number", "Рост, вес, тело"),
      L("thigh", "Бедро", "number", "Рост, вес, тело"),
      L("calf", "Голень", "number", "Рост, вес, тело"),
    ]),
    G("skeleton", "Костно-мышечные ориентиры", [
      L("arm_span", "Размах рук", "number", "Рост, вес, тело"),
      L("sit_height", "Рост сидя", "number", "Рост, вес, тело"),
      L("shoulder_w", "Ширина плеч", "number", "Рост, вес, тело"),
      L("pelvis_w", "Ширина таза", "number", "Рост, вес, тело"),
    ]),
    L("note", "Комментарий", "text", "Рост, вес, тело"),
  ], "Рост, вес, тело"),
  E("params_skinfolds", "params", "Жировые складки", [
    G("folds", "Складки калипером", [
      Lmm("sf_triceps", "Трицепс", "Жировые складки"),
      Lmm("sf_biceps", "Бицепс", "Жировые складки"),
      Lmm("sf_subscap", "Под лопаткой", "Жировые складки"),
      Lmm("sf_suprailiac", "Надвздошная", "Жировые складки"),
      Lmm("sf_abdomen", "Живот", "Жировые складки"),
      Lmm("sf_thigh", "Бедро", "Жировые складки"),
      Lmm("sf_calf", "Голень", "Жировые складки"),
      Lmm("sf_chest", "Грудь", "Жировые складки"),
    ]),
    G("sum", "Итог", [
      Lmm("sf_sum", "Сумма складок", "Жировые складки"),
      L("sf_fat_pct", "% жира (оценка)", "number", "Жировые складки"),
    ]),
    L("note", "Комментарий", "text", "Жировые складки"),
  ], "Жировые складки"),
  E("params_bodycomp", "params", "Состав тела (приборы)", [
    G("comp", "Показатели", [
      L("bc_fat_pct", "% жира", "number", "Состав тела (приборы)"),
      L("bc_lean", "Тощая масса", "number", "Состав тела (приборы)"),
      L("bc_muscle", "Мышечная масса", "number", "Состав тела (приборы)"),
      L("bc_visceral", "Висцеральный жир", "number", "Состав тела (приборы)"),
      L("bc_water", "% воды", "number", "Состав тела (приборы)"),
    ]),
    G("method", "Метод", [
      R("bc_method", "Прибор / метод", "Состав тела (приборы)", [
        ["bia", "биоимпеданс"], ["dxa", "DXA"], ["adp", "воздушная плетизмография"], ["other", "другое"],
      ]),
    ]),
    L("note", "Комментарий", "text", "Состав тела (приборы)"),
  ], "Состав тела (приборы)"),
  E("params_bp", "params", "АД, пульс, t°, SpO₂", [
    L("sys", "Систолическое", "number", "АД, пульс, t°, SpO₂"),
    L("dia", "Диастолическое", "number", "АД, пульс, t°, SpO₂"),
    L("pulse", "Пульс", "number", "АД, пульс, t°, SpO₂"),
    L("temp", "t°", "number", "АД, пульс, t°, SpO₂"),
    L("spo2", "SpO₂", "number", "АД, пульс, t°, SpO₂"),
    R("rhythm", "Ритм пульса", "АД, пульс, t°, SpO₂", [
      ["regular", "ровный"], ["irregular", "неровный"],
    ]),
    R("filling", "Наполнение пульса", "АД, пульс, t°, SpO₂", [
      ["full", "хорошее"], ["moderate", "удовлетворительное"], ["weak", "слабое"], ["thready", "нитевидный"],
    ]),
    R("tension", "Напряжение пульса", "АД, пульс, t°, SpO₂", [
      ["soft", "мягкий"], ["moderate", "умеренное"], ["hard", "твёрдый"],
    ]),
    R("symmetry", "Симметричность пульса", "АД, пульс, t°, SpO₂", [
      ["equal", "одинаковый на руках"], ["weak_l", "слабее слева"], ["weak_r", "слабее справа"],
    ]),
    L("note", "Комментарий", "text", "АД, пульс, t°, SpO₂"),
  ], "АД, пульс, t°, SpO₂"),

  E("gen_state", "general", "Общее состояние", [
    L("severity", "Тяжесть", "scale", "Тяжесть состояния", "здоров", "срочно"),
    L("position", "Положение", "scale", "Положение", "активен", "нет"),
    L("contact", "Контакт", "scale", "Контактность", "полный", "нет"),
    L("face", "Лицо", "scale", "Выражение лица", "спокойное", "тяжёлое"),
    L("weakness", "Слабость", "scale", "Слабость", "нет", "адинамия"),
    L("note", "Комментарий", "text", "Тяжесть состояния"),
  ], "Тяжесть состояния"),
  E("gen_consciousness", "general", "Сознание", [
    R("level", "Уровень сознания", "Уровень сознания", [
      ["clear", "ясное"], ["obtunded", "оглушение"], ["sopor", "сопор"], ["coma", "кома"],
    ]),
    R("orientation", "Ориентация", "Ориентация", [
      ["full", "полностью"], ["partial", "частично"], ["none", "дезориентирован"],
    ]),
    R("to_voice", "Реакция на обращение", "Реакция на обращение", [
      ["prompt", "сразу"], ["slow", "замедленно"], ["none", "не реагирует"],
    ]),
    R("to_pain", "Реакция на боль", "Реакция на боль", [
      ["purposeful", "целенаправленная"], ["withdraw", "отдёргивание"], ["none", "нет реакции"],
    ]),
    R("gcs_eye", "Открывание глаз", "Открывание глаз", [
      ["e4", "сам"], ["e3", "на голос"], ["e2", "на боль"], ["e1", "нет"],
    ]),
    R("gcs_verbal", "Речевой ответ", "Речевой ответ", [
      ["v5", "ориентирован"], ["v4", "спутанная речь"], ["v3", "слова"], ["v2", "звуки"], ["v1", "нет"],
    ]),
    R("gcs_motor", "Двигательный ответ", "Двигательный ответ", [
      ["m6", "команда"], ["m5", "локализует"], ["m4", "отдёргивает"],
      ["m3", "сгибание"], ["m2", "разгибание"], ["m1", "нет"],
    ]),
    L("note", "Комментарий", "text", "Уровень сознания"),
  ], "Уровень сознания"),
  E("gen_rr", "resp", "Параметры дыхания", [
    G("rate", "Частота", [
      L("rate", "ЧДД", "number", "Параметры дыхания"),
    ]),
    G("auscultation", "Характер", [
      L("clear", "Дыхание чистое", "check", "Параметры дыхания"),
      L("diminished", "Ослабление дыхания", "check", "Параметры дыхания"),
      L("harsh", "Усиление дыхания", "check", "Параметры дыхания"),
      L("bronchial", "Бронхиальное дыхание", "check", "Параметры дыхания"),
      L("pleural", "Шум трения плевры", "check", "Параметры дыхания"),
      L("stridor", "Стридор", "check", "Параметры дыхания"),
    ]),
    G("rales", "Хрипы", [
      L("dry", "Сухие", "check", "Параметры дыхания"),
      L("wet", "Влажные", "check", "Параметры дыхания"),
      L("crepitus", "Крепитация", "check", "Параметры дыхания"),
      L("wheeze", "Свистящие", "check", "Параметры дыхания"),
    ]),
    G("where", "Где слышно", [
      L("where_insp", "Вдох", "check", "Параметры дыхания"),
      L("where_exp", "Выдох", "check", "Параметры дыхания"),
      L("where_left", "Слева", "check", "Параметры дыхания"),
      L("where_right", "Справа", "check", "Параметры дыхания"),
      L("where_upper", "Сверху", "check", "Параметры дыхания"),
      L("where_lower", "Снизу", "check", "Параметры дыхания"),
    ]),
    L("note", "Комментарий", "text", "Параметры дыхания"),
  ], "Параметры дыхания"),

  E("skin_color", "skin", "Цвет кожи", [
    R("tone", "Цвет", "Цвет кожи", [
      ["normal", "обычный"], ["pale", "бледный"], ["flushed", "гиперемия"],
      ["sallow", "землистый"], ["other", "другой"],
    ]),
    L("note", "Комментарий", "text", "Цвет кожи"),
  ], "Цвет кожи"),
  E("skin_moisture", "skin", "Влажность кожи", [
    R("level", "Влажность", "Влажность кожи", [
      ["dry", "сухая"], ["normal", "обычная"], ["moist", "влажная"], ["sweaty", "резко влажная"],
    ]),
    L("note", "Комментарий", "text", "Влажность кожи"),
  ], "Влажность кожи"),
  E("skin_rash", "skin", "Сыпь", [
    L("none", "Нет сыпи", "check", "Сыпь"),
    L("macular", "Пятна / папулы", "check", "Сыпь"),
    L("petechiae", "Петехии", "check", "Сыпь"),
    L("vesicles", "Везикулы / пузыри", "check", "Сыпь"),
    L("urticaria", "Крапивница", "check", "Сыпь"),
    L("where_face", "Лицо", "check", "Сыпь"),
    L("where_trunk", "Туловище", "check", "Сыпь"),
    L("where_limbs", "Конечности", "check", "Сыпь"),
    L("note", "Комментарий", "text", "Сыпь"),
  ], "Сыпь"),
  E("skin_jaundice", "skin", "Желтуха", [
    R("level", "Желтуха", "Желтуха", [
      ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резко выраженная"],
    ]),
    L("note", "Комментарий", "text", "Желтуха"),
  ], "Желтуха"),
  E("skin_cyanosis", "skin", "Цианоз", [
    R("level", "Цианоз", "Цианоз", [
      ["none", "нет"], ["lips", "губы"], ["acro", "акроцианоз"], ["diffuse", "распространённый"],
    ]),
    L("note", "Комментарий", "text", "Цианоз"),
  ], "Цианоз"),

  E("lymph_enlarged", "lymph", "Увеличение лимфоузлов", [
    L("cervical", "Шейные", "check", "Увеличение лимфоузлов"),
    L("axillary", "Подмышечные", "check", "Увеличение лимфоузлов"),
    L("inguinal", "Паховые", "check", "Увеличение лимфоузлов"),
    L("other_reg", "Другие регионы", "check", "Увеличение лимфоузлов"),
    R("pain", "Болезненность", "Увеличение лимфоузлов", [
      ["none", "безболезненные"], ["tender", "болезненные"],
    ]),
    L("note", "Комментарий", "text", "Увеличение лимфоузлов"),
  ], "Увеличение лимфоузлов"),
  E("lymph_note", "lymph", "Лимфоузлы: описание", [
    R("feel", "Консистенция", "Лимфоузлы — описание", [
      ["soft", "мягкие"], ["firm", "плотные"], ["matted", "спаянные"],
    ]),
    R("mobile", "Подвижность", "Лимфоузлы — описание", [
      ["yes", "подвижные"], ["no", "неподвижные"],
    ]),
    L("note", "Комментарий", "text", "Лимфоузлы — описание"),
  ], "Лимфоузлы — описание"),

  E("head_pharynx", "head", "Зев и миндалины", [
    L("hyperemia", "Гиперемия", "check", "Зев и миндалины"),
    L("plaque", "Налёт", "check", "Зев и миндалины"),
    L("hypertrophy", "Гипертрофия миндалин", "check", "Зев и миндалины"),
    L("asymm", "Асимметрия", "check", "Зев и миндалины"),
    L("note", "Комментарий", "text", "Зев и миндалины"),
  ], "Зев и миндалины"),
  E("head_eyes", "head", "Глаза и склеры", [
    L("injection", "Инъекция конъюнктивы", "check", "Глаза и склеры"),
    L("icterus", "Иктеричность склер", "check", "Глаза и склеры"),
    L("discharge", "Отделяемое", "check", "Глаза и склеры"),
    L("edema_lid", "Отёк век", "check", "Глаза и склеры"),
    L("note", "Комментарий", "text", "Глаза и склеры"),
  ], "Глаза и склеры"),
  E("head_thyroid", "head", "Щитовидная железа", [
    R("size", "Размер", "Щитовидная железа", [
      ["normal", "не увеличена"], ["enlarged", "увеличена"], ["node", "узел / узлы"],
    ]),
    L("note", "Комментарий", "text", "Щитовидная железа"),
  ], "Щитовидная железа"),

  E("resp_dyspnea", "resp", "Одышка в покое", [
    R("level", "Одышка", "Одышка в покое", [
      ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резко выраженная"],
    ]),
    L("note", "Комментарий", "text", "Одышка в покое"),
  ], "Одышка в покое"),
  E("resp_percussion", "resp", "Постукивание грудной клетки", [
    R("sound", "Звук", "Постукивание грудной клетки", [
      ["clear", "ясный"], ["dull", "притупление"], ["tympanic", "тимпанит"],
    ]),
    L("where_left", "Слева", "check", "Постукивание грудной клетки"),
    L("where_right", "Справа", "check", "Постукивание грудной клетки"),
    L("note", "Комментарий", "text", "Постукивание грудной клетки"),
  ], "Постукивание грудной клетки"),

  E("cardio_sounds", "cardio", "Тоны сердца", [
    R("tones", "Тоны", "Тоны сердца", [
      ["clear", "ясные"], ["muffled", "приглушены"], ["loud", "усилены"], ["split", "расщепление"],
    ]),
    L("note", "Комментарий", "text", "Тоны сердца"),
  ], "Тоны сердца"),
  E("cardio_murmur", "cardio", "Шумы сердца", [
    R("murmur", "Шум", "Шумы сердца", [
      ["none", "нет"], ["sys", "систолический"], ["dia", "диастолический"], ["both", "систоло-диастолический"],
    ]),
    L("note", "Комментарий", "text", "Шумы сердца"),
  ], "Шумы сердца"),
  E("cardio_rhythm", "cardio", "Ритм", [
    R("rhythm", "Ритм", "Ритм", [
      ["regular", "правильный"], ["irregular", "неправильный"], ["extrasyst", "перебои"],
    ]),
    L("note", "Комментарий", "text", "Ритм"),
  ], "Ритм"),
  E("cardio_edema_legs", "cardio", "Отёки ног", [
    R("level", "Отёки", "Отёки ног", [
      ["none", "нет"], ["mild", "лёгкие"], ["mod", "умеренные"], ["severe", "резко выраженные"],
    ]),
    L("note", "Комментарий", "text", "Отёки ног"),
  ], "Отёки ног"),
  E("cardio_peripheral", "cardio", "Пульс на периферии", [
    R("fill", "Наполнение", "Пульс на периферии", [
      ["good", "хорошее"], ["weak", "слабое"], ["thready", "нитевидный"], ["absent", "нет"],
    ]),
    L("note", "Комментарий", "text", "Пульс на периферии"),
  ], "Пульс на периферии"),

  E("abd_soft", "abdomen", "Живот", [
    R("wall", "Живот", "Живот", [
      ["soft", "мягкий"], ["tense", "напряжён"], ["board", "доскообразный"],
    ]),
    L("note", "Комментарий", "text", "Живот"),
  ], "Живот"),
  E("abd_tenderness", "abdomen", "Болезненность живота", [
    R("level", "Болезненность", "Болезненность живота", [
      ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резкая"],
    ]),
    L("where_upper", "Верх", "check", "Болезненность живота"),
    L("where_lower", "Низ", "check", "Болезненность живота"),
    L("where_left", "Слева", "check", "Болезненность живота"),
    L("where_right", "Справа", "check", "Болезненность живота"),
    L("note", "Комментарий", "text", "Болезненность живота"),
  ], "Болезненность живота"),
  E("abd_liver", "abdomen", "Печень", [
    R("edge", "Край", "Печень", [
      ["not_felt", "не пальпируется"], ["edge", "у края рёбер"], ["enlarged", "увеличена"],
    ]),
    L("note", "Комментарий", "text", "Печень"),
  ], "Печень"),
  E("abd_spleen", "abdomen", "Селезёнка", [
    R("size", "Селезёнка", "Селезёнка", [
      ["not_felt", "не пальпируется"], ["enlarged", "увеличена"],
    ]),
    L("note", "Комментарий", "text", "Селезёнка"),
  ], "Селезёнка"),
  E("abd_bowel", "abdomen", "Перистальтика", [
    R("sounds", "Перистальтика", "Перистальтика", [
      ["normal", "обычная"], ["hyper", "усилена"], ["hypo", "ослаблена"], ["absent", "нет"],
    ]),
    L("note", "Комментарий", "text", "Перистальтика"),
  ], "Перистальтика"),

  E("urine_tapping", "urine", "Поколачивание по пояснице", [
    R("tap", "Симптом", "Поколачивание по пояснице", [
      ["neg", "отрицательный"], ["left", "слева +"], ["right", "справа +"], ["both", "с обеих сторон"],
    ]),
    L("note", "Комментарий", "text", "Поколачивание по пояснице"),
  ], "Поколачивание по пояснице"),
  E("urine_face_edema", "urine", "Отёки лица", [
    R("level", "Отёки", "Отёки лица", [
      ["none", "нет"], ["mild", "лёгкие"], ["mod", "умеренные"], ["severe", "резко выраженные"],
    ]),
    L("note", "Комментарий", "text", "Отёки лица"),
  ], "Отёки лица"),

  E("neuro_meningeal", "neuro", "Менингеальные знаки", [
    R("level", "Знаки", "Менингеальные знаки", [
      ["none", "нет"], ["doubt", "сомнительные"], ["pos", "положительные"], ["severe", "резко положительные"],
    ]),
    L("note", "Комментарий", "text", "Менингеальные знаки"),
  ], "Менингеальные знаки"),
  E("neuro_strength", "neuro", "Сила в конечностях", [
    R("power", "Сила", "Сила в конечностях", [
      ["equal", "симметрична"], ["weak_l", "слабее слева"], ["weak_r", "слабее справа"], ["para", "нижний парапарез"],
    ]),
    L("note", "Комментарий", "text", "Сила в конечностях"),
  ], "Сила в конечностях"),
  E("neuro_romberg", "neuro", "Проба Ромберга", [
    R("result", "Результат", "Проба Ромберга", [
      ["stable", "устойчив"], ["sway", "покачивание"], ["fall", "падает"],
    ]),
    L("note", "Комментарий", "text", "Проба Ромберга"),
  ], "Проба Ромберга"),
  E("neuro_pupils", "neuro", "Зрачки", [
    R("pupils", "Зрачки", "Зрачки", [
      ["equal", "равные, реакция есть"], ["unequal", "анизокория"], ["pin", "узкие"], ["wide", "широкие"],
    ]),
    L("note", "Комментарий", "text", "Зрачки"),
  ], "Зрачки"),

  E("msk_joints", "msk", "Суставы", [
    L("swelling", "Отёк / припухлость", "check", "Суставы"),
    L("redness", "Гиперемия", "check", "Суставы"),
    L("pain", "Болезненность", "check", "Суставы"),
    L("heat", "Местная гипертермия", "check", "Суставы"),
    L("note", "Комментарий", "text", "Суставы"),
  ], "Суставы"),
  E("msk_rom", "msk", "Объём движений", [
    R("rom", "Объём", "Объём движений", [
      ["full", "полный"], ["mild", "слегка ограничен"], ["mod", "умеренно ограничен"], ["severe", "резко ограничен"],
    ]),
    L("note", "Комментарий", "text", "Объём движений"),
  ], "Объём движений"),
  E("msk_deformity", "msk", "Деформация / осанка", [
    R("shape", "Осанка / форма", "Деформация — осанка", [
      ["normal", "без особенностей"], ["kyphosis", "кифоз"], ["scoliosis", "сколиоз"], ["other", "другое"],
    ]),
    L("note", "Комментарий", "text", "Деформация — осанка"),
  ], "Деформация — осанка"),

  E("other_local", "other", "Локальный статус", [
    R("findings", "Находки", "Локальный статус", [
      ["none", "без особенностей"], ["yes", "есть находки"],
    ]),
    L("note", "Комментарий", "text", "Локальный статус"),
  ], "Локальный статус"),
  E("other_note", "other", "Прочие находки осмотра", [
    R("findings", "Находки", "Прочие находки осмотра", [
      ["none", "нет"], ["yes", "есть"],
    ]),
    L("note", "Комментарий", "text", "Прочие находки осмотра"),
  ], "Прочие находки осмотра"),
];

const byId = new Map(BUILTIN.map(x => [x.id, x]));

/** Есть ли у пункта измерения в мм (поле unit: "мм"). */
export function examHasMm(examId: string): boolean {
  const it = byId.get(examId) || get(examId);
  if (!it) return false;
  return flatSigns(it).some(l => (l.unit || "").toLowerCase() === "мм");
}

/** Иконки инструментов в заголовке слайдера. */
export function examTitleIcons(examId: string): string {
  const parts: string[] = [];
  if (examId === "params_bp") parts.push(ICON_STETHOSCOPE, ICON_STOPWATCH);
  if (examId === "params_size") parts.push(ICON_RULER);
  if (examId === "gen_state") parts.push(ICON_SCALES);
  if (examHasMm(examId) && !parts.includes(ICON_RULER)) parts.push(ICON_RULER);
  return parts.join("");
}

/** Все встроенные пункты — фиксированный бланк; свои entries не подменяют каталог. */
export function isLockedExam(id: string): boolean {
  return byId.has(id);
}

/** Совместимость: то же, что isLockedExam. */
export const LOCKED_SIGNS = {
  has(id: string): boolean { return isLockedExam(id); },
};

let own: Record<string, Partial<ExamItem> & { id: string }> = {};

/** Встроенный пункт ещё есть в каталоге (не «своё» own_…). */
export function isBuiltin(id: string): boolean {
  return byId.has(id);
}

/**
 * Свои правки поверх каталога. Правки к удалённым встроенным id (не own_*) отбрасываем —
 * иначе после удаления пункта из BUILTIN он продолжает торчать из localStorage.
 * Возвращает очищенную карту (или null, если правок не было).
 */
export function applyOwn(src?: Record<string, Partial<ExamItem> & { id?: string }> | null): Record<string, Partial<ExamItem> & { id: string }> | null {
  own = {};
  if (!src) return null;
  // удалённый gen_resp_rate: если его не выключали, а gen_rr выключили — включить gen_rr
  const legacyRr = src.gen_resp_rate;
  if (legacyRr && typeof legacyRr === "object" && legacyRr.enabled !== false) {
    const cur = src.gen_rr;
    if (cur && typeof cur === "object" && cur.enabled === false) {
      src = { ...src, gen_rr: { ...cur, enabled: true } };
    }
  }
  for (const [id, raw] of Object.entries(src)) {
    if (!raw || typeof raw !== "object") continue;
    if (!id.startsWith("own_") && !byId.has(id)) continue;
    own[id] = { ...raw, id: raw.id || id };
  }
  return Object.keys(own).length ? { ...own } : null;
}

function normLine(r: Record<string, unknown>): ExamLine | null {
  const id = String(r.id || "").trim();
  const label = String(r.label || "").trim();
  if (!id || !label) return null;
  const from = r.from != null ? String(r.from).trim() : "";
  const to = r.to != null ? String(r.to).trim() : "";
  let desc = r.desc != null ? String(r.desc).trim() : "";
  const article = r.article != null ? String(r.article).trim() : "";
  const scaleRaw = r.scale != null ? Number(r.scale) : NaN;
  const replyRaw = r.reply != null ? String(r.reply) : "";
  const line: ExamLine = { id, label };
  if (from && to) { line.from = from; line.to = to; }
  if (desc) line.desc = desc;
  if (article) line.article = article;
  const unit = r.unit != null ? String(r.unit).trim() : "";
  if (unit) line.unit = unit;
  if (replyRaw === "number" || replyRaw === "text" || replyRaw === "scale" || replyRaw === "check" || replyRaw === "radio") {
    line.reply = replyRaw;
  } else if (scaleRaw === 1 || (from && to)) line.reply = "scale";
  else line.reply = "scale";
  if (Array.isArray(r.options)) {
    const opts: [string, string][] = [];
    for (const row of r.options) {
      if (!Array.isArray(row) || row.length < 2) continue;
      const v = String(row[0] ?? "").trim();
      const t = String(row[1] ?? "").trim();
      if (v && t) opts.push([v, t]);
    }
    if (opts.length) line.options = opts;
  }
  return line;
}

function normLines(raw: unknown, fallback: ExamLine[]): ExamLine[] {
  if (!Array.isArray(raw)) return fallback.map(l => ({ ...l }));
  const out: ExamLine[] = [];
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const line = normLine(row as Record<string, unknown>);
    if (line) out.push(line);
  }
  return out;
}

function normEntries(raw: unknown, fallback: ExamEntry[]): ExamEntry[] {
  if (!Array.isArray(raw)) return copyEntries(fallback);
  const out: ExamLine[] = [];
  for (const row of raw) {
    if (!row || typeof row !== "object") continue;
    const r = row as Record<string, unknown>;
    if (r.kind === "group") {
      out.push(...normLines(r.lines, []));
      continue;
    }
    if (r.label != null && r.kind !== "group") {
      const line = normLine(r);
      if (line) out.push(line);
    }
  }
  return out;
}

function entriesOf(src: { entries?: ExamEntry[]; lines?: ExamLine[] } | undefined, fallback: ExamEntry[]): ExamEntry[] {
  if (!src) return copyEntries(fallback);
  if (src.entries !== undefined) return normEntries(src.entries, []);
  if (src.lines !== undefined) return normLines(src.lines, []).map(l => ({ ...l }));
  return copyEntries(fallback);
}

function lineToField(examId: string, line: ExamLine): Field {
  const code = lineCode(examId, line.id);
  const full = resolvedDesc(examId, line);
  const hint = (usesSlider(line) ? descBody(full) : full.trim()) || undefined;
  if (usesSlider(line)) {
    const ends = scaleEnds(line) || { from: "0", to: "100" };
    return { code, label: line.label, type: "slider", min: 0, max: 100, scaleFrom: ends.from, scaleTo: ends.to, hint };
  }
  if (usesNumber(line)) {
    return { code, label: line.label, type: "number", step: "any", hint };
  }
  if (usesText(line)) {
    return { code, label: line.label, type: "textarea", hint };
  }
  if (usesCheck(line)) {
    return { code, label: line.label, type: "yesno", hint };
  }
  if (usesRadio(line)) {
    return { code, label: line.label, type: "select", options: (line.options || []).map(([v, t]) => [v, t] as [string, string]), hint };
  }
  return { code, label: line.label, type: "text", hint };
}

export function isEnabled(it: ExamItem): boolean {
  return it.enabled !== false;
}

function mergeOne(id: string, base: ExamItem | undefined, o: Partial<ExamItem> & { id: string; deleted?: boolean }): ExamItem | null {
  if (o.deleted) return null;
  if (!base && !o.name) return null;
  const name = (o.name != null && String(o.name).trim()) ? String(o.name).trim() : (base ? base.name : id);
  const group = (o.group != null && String(o.group)) || (base ? base.group : "other");
  // У фиксированных пунктов признаки только из каталога (свои правки entries не берём)
  const entries = base && isLockedExam(id)
    ? copyEntries(base.entries)
    : entriesOf(o, base ? base.entries : []);
  const item: ExamItem = {
    id,
    name,
    group: GROUPS.some(g => g.id === group) ? group : "other",
    entries,
    own: true,
  };
  const art = (o.article != null ? String(o.article).trim() : "") || (base?.article || "").trim();
  if (art) item.article = art;
  if ("enabled" in o) item.enabled = o.enabled !== false;
  else if (base && base.enabled === false) item.enabled = false;
  else item.enabled = true;
  if (o.tags || (base && base.tags)) item.tags = o.tags || base!.tags;
  return item;
}

export function all(): ExamItem[] {
  const ids = new Set<string>([...byId.keys(), ...Object.keys(own)]);
  const out: ExamItem[] = [];
  for (const id of ids) {
    const base = byId.get(id);
    const o = own[id];
    if (o) {
      // Свои only own_*; правки без base к бывшему встроенному — мусор, не показываем
      if (!base && !id.startsWith("own_")) continue;
      const m = mergeOne(id, base, o);
      if (m) out.push(m);
    } else if (base) {
      out.push({ ...base, entries: copyEntries(base.entries), own: false, enabled: base.enabled !== false });
    }
  }
  return out.sort((a, b) => a.name.localeCompare(b.name, "ru"));
}

export function inGroup(groupId: string): ExamItem[] {
  return all().filter(x => x.group === groupId)
    .sort((a, b) => a.name.localeCompare(b.name, "ru"));
}

export function get(id: string): ExamItem | undefined {
  return all().find(x => x.id === id);
}

export function groupOf(id: string): ExamGroup | undefined {
  return GROUPS.find(g => g.id === id);
}

export function newOwnId(): string {
  return "own_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function newLineId(): string {
  return "ln_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}

export function newNestId(): string {
  return "grp_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}

export function toFields(it: ExamItem): Field[] {
  return flatSigns(it).map(line => lineToField(it.id, line));
}

export function topFields(it: ExamItem): Field[] {
  return (it.entries || []).filter((e): e is ExamLine => !isNest(e)).map(line => lineToField(it.id, line));
}

export function nestFields(it: ExamItem): { nest: ExamNest; fields: Field[] }[] {
  return (it.entries || []).filter(isNest).map(nest => ({
    nest,
    fields: nest.lines.map(line => lineToField(it.id, line)),
  }));
}

export function allFields(): Field[] {
  return all().flatMap(toFields);
}

export function fieldByLineCode(code: string): Field | null {
  const p = parseLineCode(code);
  if (!p) return null;
  const it = get(p.examId);
  if (!it) return null;
  const line = flatSigns(it).find(l => l.id === p.lineId);
  if (!line) return null;
  return lineToField(it.id, line);
}

export function isExamLineCode(code: string): boolean {
  const p = parseLineCode(code);
  if (!p) return false;
  const it = get(p.examId);
  return !!(it && flatSigns(it).some(l => l.id === p.lineId));
}

export function findLine(it: ExamItem, lineId: string): ExamLine | undefined {
  return flatSigns(it).find(l => l.id === lineId);
}
