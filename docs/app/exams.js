/** Стетоскоп — АД; секундомер — пульс; линейка — см/мм; весы — общее состояние. */
export const ICON_STETHOSCOPE = `<svg class="exam-ico-steth" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/></svg>`;
export const ICON_STOPWATCH = `<svg class="exam-ico-timer" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4"/><path d="M12 14v-4"/><path d="M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14.9"/><path d="M12 14 16 16"/></svg>`;
export const ICON_RULER = `<svg class="exam-ico-ruler" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`;
export const ICON_SCALES = `<svg class="exam-ico-scales" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`;
export function isNest(e) {
    return !!e && typeof e === "object" && e.kind === "group";
}
export const LINE_SEP = "__";
export function lineCode(examId, lineId) {
    return examId + LINE_SEP + lineId;
}
export function parseLineCode(code) {
    const i = code.indexOf(LINE_SEP);
    if (i <= 0)
        return null;
    return { examId: code.slice(0, i), lineId: code.slice(i + LINE_SEP.length) };
}
export const GROUPS = [
    { id: "params", title: "Параметры", desc: "Антропометрия, складки, состав тела; АД, пульс, t°, SpO₂" },
    { id: "general", title: "Общий вид и жизненные показатели", desc: "Состояние и сознание" },
    { id: "skin", title: "Кожа и слизистые", desc: "Осмотр кожи: окраска, влажность, сыпь" },
    { id: "lymph", title: "Лимфоузлы", desc: "Регионы, болезненность, консистенция" },
    { id: "head", title: "Голова, ЛОР, глаза, шея", desc: "Зев, глаза, щитовидная железа" },
    { id: "resp", title: "Дыхательная система", desc: "ЧДД, выслушивание, одышка, постукивание" },
    { id: "cardio", title: "Сердечно-сосудистая", desc: "Тоны, шумы, ритм, отёки, периферический пульс" },
    { id: "abdomen", title: "Живот и ЖКТ", desc: "Мягкость, болезненность, органы, перистальтика" },
    { id: "urine", title: "Мочевыделительная", desc: "Поколачивание, отёки лица" },
    { id: "neuro", title: "Неврологический скрининг", desc: "Менингеальные знаки, сила, Ромберг, зрачки" },
    { id: "msk", title: "Опорно-двигательная", desc: "Суставы и кости" },
    { id: "gyn", title: "Гинекология и молочные железы", desc: "Осмотр влагалища, таз, молочные железы" },
    { id: "androl", title: "Андрология", desc: "ПРИ, простата, гинекомастия" },
    { id: "oral", title: "Полость рта", desc: "Зубы, дёсны, слизистая рта" },
    { id: "eye", title: "Офтальмологический осмотр", desc: "Острота, среды, глазное дно (скрининг)" },
    { id: "complaints", title: "Жалобы", desc: "Тематические слайдеры жалоб и анамнеза" },
    { id: "other", title: "Локальный статус и прочее", desc: "Локальный статус и свободные находки" },
];
export function parseScaleEnds(desc) {
    if (!desc)
        return null;
    const first = desc.split(/\r?\n/, 1)[0].trim();
    if (!first)
        return null;
    const m = first.match(/^(.+?)\s*[—–−-]\s*(.+)$/);
    if (!m)
        return null;
    const from = m[1].trim();
    const to = m[2].trim();
    return from && to ? { from, to } : null;
}
export function descBody(desc) {
    if (!desc)
        return "";
    if (!parseScaleEnds(desc))
        return desc.trim();
    const i = desc.search(/\r?\n/);
    return i < 0 ? "" : desc.slice(i).replace(/^\r?\n/, "").trim();
}
export function scaleEnds(line) {
    const fromDesc = parseScaleEnds(line.desc);
    if (fromDesc)
        return fromDesc;
    const from = (line.from || "").trim();
    const to = (line.to || "").trim();
    return from && to ? { from, to } : null;
}
export function replyOf(line) {
    if (line.reply === "number" || line.reply === "text" || line.reply === "scale" || line.reply === "check" || line.reply === "radio") {
        return line.reply;
    }
    if (line.scale === 1 || (line.from && line.to))
        return "scale";
    return "scale";
}
export function replyLabel(line) {
    const r = replyOf(line);
    return r === "number" ? "поле"
        : r === "text" ? "текст"
            : r === "check" ? "галочка"
                : r === "radio" ? "радио"
                    : "шкала";
}
export function usesSlider(line) {
    return replyOf(line) === "scale";
}
export function usesNumber(line) {
    return replyOf(line) === "number";
}
export function usesText(line) {
    return replyOf(line) === "text";
}
export function usesCheck(line) {
    return replyOf(line) === "check";
}
export function usesRadio(line) {
    return replyOf(line) === "radio";
}
export function editorDesc(line) {
    const body = line.desc || "";
    if (parseScaleEnds(body))
        return body;
    const from = (line.from || "").trim();
    const to = (line.to || "").trim();
    if (!from || !to)
        return body;
    const rest = body.trim();
    return rest ? `${from} — ${to}\n${rest}` : `${from} — ${to}`;
}
export function resolvedDesc(examId, line) {
    if ((line.desc || "").trim())
        return editorDesc(line);
    const packed = descs[lineCode(examId, line.id)];
    const body = (packed?.body || "").trim();
    if (usesSlider(line)) {
        const ends = scaleEnds(line);
        if (ends && body)
            return `${ends.from} — ${ends.to}\n${body}`;
        if (ends)
            return `${ends.from} — ${ends.to}`;
    }
    return body;
}
/** Ссылка на статью признака (устарело для строк; у пункта — itemArticleHref). */
export function articleHref(_line) {
    return undefined;
}
/** Статья пункта осмотра: docs/articles/exams/ru/<имя>.html */
export function itemArticleHref(it) {
    const name = (it.article || "").trim();
    if (!name)
        return undefined;
    return "../articles/exams/ru/" + encodeURIComponent(name) + ".html";
}
export const DESCS_URL = "../data/exam-descs.json";
let descs = {};
let descsReady = false;
export let descsError = "";
export function descsLoaded() {
    return descsReady;
}
export async function loadDescs() {
    try {
        const res = await fetch(DESCS_URL, { cache: "no-cache" });
        if (!res.ok)
            throw new Error("ответ " + res.status);
        const j = await res.json();
        if (j.format !== "electrodoctor-exam-descs" || !j.items)
            throw new Error("это не файл описаний осмотра");
        descs = j.items;
        descsError = "";
    }
    catch (e) {
        descs = {};
        descsError = "Не загрузились описания осмотра (" + DESCS_URL + "): " + ((e instanceof Error && e.message) || e);
        console.error(descsError);
    }
    finally {
        descsReady = true;
    }
}
function L(id, label, reply, article, from, to) {
    const r = reply === 1 || reply === "scale" ? "scale"
        : reply === "number" ? "number"
            : reply === "text" ? "text"
                : reply === "check" ? "check"
                    : reply === "radio" ? "radio"
                        : "scale";
    const line = { id, label, reply: r, article };
    if (from && to) {
        line.from = from;
        line.to = to;
    }
    return line;
}
/** Числовой признак в миллиметрах — в заголовке слайдера будет линейка. */
function Lmm(id, label, article) {
    return { ...L(id, label, "number", article), unit: "мм" };
}
/** Радиокнопки: варианты [значение, подпись]. */
function R(id, label, article, options) {
    return { id, label, reply: "radio", article, options: options.map(([v, t]) => [v, t]) };
}
function E(id, group, name, entries = [], article) {
    const it = { id, group, name, entries };
    if (article)
        it.article = article;
    return it;
}
/** Раздел внутри слайдера (заголовок + признаки). */
function G(id, name, lines) {
    return { kind: "group", id, name, lines };
}
/** Сплющить устаревшие вложенные группы в плоский список признаков. */
export function flattenEntries(entries) {
    const out = [];
    for (const e of entries || []) {
        if (isNest(e))
            out.push(...e.lines.map(l => ({ ...l })));
        else
            out.push({ ...e });
    }
    return out;
}
/** Копия entries с сохранением разделов (для фиксированных бланков). */
export function copyEntries(entries) {
    return (entries || []).map(e => {
        if (isNest(e))
            return { kind: "group", id: e.id, name: e.name, lines: e.lines.map(l => ({ ...l })) };
        return { ...e };
    });
}
export function flatSigns(it) {
    return flattenEntries(it.entries || []);
}
/** Встроенный набор. Фиксированные бланки — см. exam-sliders.md. */
export const BUILTIN = [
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
    E("gen_exam", "general", "Общий вид", [
        G("state", "Состояние", [
            L("severity", "Тяжесть", "scale", "Общий вид", "здоров", "срочно"),
            L("position", "Положение", "scale", "Общий вид", "активен", "нет"),
            L("contact", "Контакт", "scale", "Общий вид", "полный", "нет"),
            L("face", "Лицо", "scale", "Общий вид", "спокойное", "тяжёлое"),
            L("weakness", "Слабость", "scale", "Общий вид", "нет", "адинамия"),
        ]),
        G("consciousness", "Сознание", [
            R("level", "Уровень сознания", "Общий вид", [
                ["clear", "ясное"], ["obtunded", "оглушение"], ["sopor", "сопор"], ["coma", "кома"],
            ]),
            R("orientation", "Ориентация", "Общий вид", [
                ["full", "полностью"], ["partial", "частично"], ["none", "дезориентирован"],
            ]),
            R("to_voice", "Реакция на обращение", "Общий вид", [
                ["prompt", "сразу"], ["slow", "замедленно"], ["none", "не реагирует"],
            ]),
            R("to_pain", "Реакция на боль", "Общий вид", [
                ["purposeful", "целенаправленная"], ["withdraw", "отдёргивание"], ["none", "нет реакции"],
            ]),
            R("gcs_eye", "Открывание глаз", "Общий вид", [
                ["e4", "сам"], ["e3", "на голос"], ["e2", "на боль"], ["e1", "нет"],
            ]),
            R("gcs_verbal", "Речевой ответ", "Общий вид", [
                ["v5", "ориентирован"], ["v4", "спутанная речь"], ["v3", "слова"], ["v2", "звуки"], ["v1", "нет"],
            ]),
            R("gcs_motor", "Двигательный ответ", "Общий вид", [
                ["m6", "команда"], ["m5", "локализует"], ["m4", "отдёргивает"],
                ["m3", "сгибание"], ["m2", "разгибание"], ["m1", "нет"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Общий вид"),
    ], "Общий вид"),
    E("gen_rr", "resp", "Параметры дыхания", [
        G("rate", "Частота", [
            L("rate", "ЧДД", "number", "Параметры дыхания"),
        ]),
        G("dyspnea", "Одышка", [
            R("dyspnea", "Одышка в покое", "Параметры дыхания", [
                ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резко выраженная"],
            ]),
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
        G("percussion", "Постукивание", [
            R("perc_sound", "Звук", "Параметры дыхания", [
                ["clear", "ясный"], ["dull", "притупление"], ["tympanic", "тимпанит"],
            ]),
            L("perc_left", "Слева", "check", "Параметры дыхания"),
            L("perc_right", "Справа", "check", "Параметры дыхания"),
        ]),
        L("note", "Комментарий", "text", "Параметры дыхания"),
    ], "Параметры дыхания"),
    E("skin_exam", "skin", "Осмотр кожи", [
        G("color", "Цвет", [
            R("tone", "Цвет", "Осмотр кожи", [
                ["normal", "обычный"], ["pale", "бледный"], ["flushed", "гиперемия"],
                ["sallow", "землистый"], ["other", "другой"],
            ]),
        ]),
        G("jaundice", "Желтуха", [
            R("jaundice", "Желтуха", "Осмотр кожи", [
                ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резко выраженная"],
            ]),
        ]),
        G("cyanosis", "Цианоз", [
            R("cyanosis", "Цианоз", "Осмотр кожи", [
                ["none", "нет"], ["lips", "губы"], ["acro", "акроцианоз"], ["diffuse", "распространённый"],
            ]),
        ]),
        G("moisture", "Влажность", [
            R("moisture", "Влажность", "Осмотр кожи", [
                ["dry", "сухая"], ["normal", "обычная"], ["moist", "влажная"], ["sweaty", "резко влажная"],
            ]),
        ]),
        G("rash", "Сыпь", [
            L("none", "Нет сыпи", "check", "Осмотр кожи"),
            L("macular", "Пятна / папулы", "check", "Осмотр кожи"),
            L("petechiae", "Петехии", "check", "Осмотр кожи"),
            L("vesicles", "Везикулы / пузыри", "check", "Осмотр кожи"),
            L("urticaria", "Крапивница", "check", "Осмотр кожи"),
            L("where_face", "Лицо", "check", "Осмотр кожи"),
            L("where_trunk", "Туловище", "check", "Осмотр кожи"),
            L("where_limbs", "Конечности", "check", "Осмотр кожи"),
        ]),
        L("note", "Комментарий", "text", "Осмотр кожи"),
    ], "Осмотр кожи"),
    E("lymph_exam", "lymph", "Лимфоузлы", [
        G("regions", "Регионы", [
            L("cervical", "Шейные", "check", "Лимфоузлы"),
            L("axillary", "Подмышечные", "check", "Лимфоузлы"),
            L("inguinal", "Паховые", "check", "Лимфоузлы"),
            L("other_reg", "Другие регионы", "check", "Лимфоузлы"),
        ]),
        G("character", "Характер", [
            R("pain", "Болезненность", "Лимфоузлы", [
                ["none", "безболезненные"], ["tender", "болезненные"],
            ]),
            R("feel", "Консистенция", "Лимфоузлы", [
                ["soft", "мягкие"], ["firm", "плотные"], ["matted", "спаянные"],
            ]),
            R("mobile", "Подвижность", "Лимфоузлы", [
                ["yes", "подвижные"], ["no", "неподвижные"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Лимфоузлы"),
    ], "Лимфоузлы"),
    E("head_exam", "head", "Голова и шея", [
        G("pharynx", "Зев и миндалины", [
            L("hyperemia", "Гиперемия", "check", "Голова и шея"),
            L("plaque", "Налёт", "check", "Голова и шея"),
            L("hypertrophy", "Гипертрофия миндалин", "check", "Голова и шея"),
            L("asymm", "Асимметрия", "check", "Голова и шея"),
        ]),
        G("eyes", "Глаза и склеры", [
            L("injection", "Инъекция конъюнктивы", "check", "Голова и шея"),
            L("icterus", "Иктеричность склер", "check", "Голова и шея"),
            L("discharge", "Отделяемое", "check", "Голова и шея"),
            L("edema_lid", "Отёк век", "check", "Голова и шея"),
        ]),
        G("thyroid", "Щитовидная железа", [
            R("thyroid_size", "Размер", "Голова и шея", [
                ["normal", "не увеличена"], ["enlarged", "увеличена"], ["node", "узел / узлы"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Голова и шея"),
    ], "Голова и шея"),
    E("cardio_exam", "cardio", "Осмотр сердца", [
        G("tones", "Тоны", [
            R("tones", "Тоны", "Осмотр сердца", [
                ["clear", "ясные"], ["muffled", "приглушены"], ["loud", "усилены"], ["split", "расщепление"],
            ]),
        ]),
        G("murmur", "Шумы", [
            R("murmur", "Шум", "Осмотр сердца", [
                ["none", "нет"], ["sys", "систолический"], ["dia", "диастолический"], ["both", "систоло-диастолический"],
            ]),
        ]),
        G("rhythm", "Ритм", [
            R("rhythm", "Ритм", "Осмотр сердца", [
                ["regular", "правильный"], ["irregular", "неправильный"], ["extrasyst", "перебои"],
            ]),
        ]),
        G("edema", "Отёки ног", [
            R("edema_legs", "Отёки", "Осмотр сердца", [
                ["none", "нет"], ["mild", "лёгкие"], ["mod", "умеренные"], ["severe", "резко выраженные"],
            ]),
        ]),
        G("peripheral", "Пульс на периферии", [
            R("fill", "Наполнение", "Осмотр сердца", [
                ["good", "хорошее"], ["weak", "слабое"], ["thready", "нитевидный"], ["absent", "нет"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Осмотр сердца"),
    ], "Осмотр сердца"),
    E("abd_exam", "abdomen", "Осмотр живота", [
        G("wall", "Стенка", [
            R("wall", "Живот", "Осмотр живота", [
                ["soft", "мягкий"], ["tense", "напряжён"], ["board", "доскообразный"],
            ]),
        ]),
        G("tenderness", "Болезненность", [
            R("tenderness", "Болезненность", "Осмотр живота", [
                ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резкая"],
            ]),
            L("where_upper", "Эпигастрий / верх", "check", "Осмотр живота"),
            L("where_lower", "Низ", "check", "Осмотр живота"),
            L("where_left", "Слева", "check", "Осмотр живота"),
            L("where_right", "Справа", "check", "Осмотр живота"),
        ]),
        G("organs", "Органы", [
            R("liver", "Печень", "Осмотр живота", [
                ["not_felt", "не пальпируется"], ["edge", "у края рёбер"], ["enlarged", "увеличена"],
            ]),
            R("spleen", "Селезёнка", "Осмотр живота", [
                ["not_felt", "не пальпируется"], ["enlarged", "увеличена"],
            ]),
        ]),
        G("bowel", "Перистальтика", [
            R("sounds", "Перистальтика", "Осмотр живота", [
                ["normal", "обычная"], ["hyper", "усилена"], ["hypo", "ослаблена"], ["absent", "нет"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Осмотр живота"),
    ], "Осмотр живота"),
    E("urine_exam", "urine", "Мочевыделительный осмотр", [
        G("tapping", "Поколачивание", [
            R("tap", "Симптом", "Мочевыделительный осмотр", [
                ["neg", "отрицательный"], ["left", "слева +"], ["right", "справа +"], ["both", "с обеих сторон"],
            ]),
        ]),
        G("face", "Отёки лица", [
            R("face_edema", "Отёки", "Мочевыделительный осмотр", [
                ["none", "нет"], ["mild", "лёгкие"], ["mod", "умеренные"], ["severe", "резко выраженные"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Мочевыделительный осмотр"),
    ], "Мочевыделительный осмотр"),
    E("neuro_exam", "neuro", "Неврологический скрининг", [
        G("meningeal", "Менингеальные знаки", [
            R("meningeal", "Знаки", "Неврологический скрининг", [
                ["none", "нет"], ["doubt", "сомнительные"], ["pos", "положительные"], ["severe", "резко положительные"],
            ]),
        ]),
        G("strength", "Сила", [
            R("power", "Сила", "Неврологический скрининг", [
                ["equal", "симметрична"], ["weak_l", "слабее слева"], ["weak_r", "слабее справа"], ["para", "нижний парапарез"],
            ]),
        ]),
        G("romberg", "Проба Ромберга", [
            R("romberg", "Результат", "Неврологический скрининг", [
                ["stable", "устойчив"], ["sway", "покачивание"], ["fall", "падает"],
            ]),
        ]),
        G("pupils", "Зрачки", [
            R("pupils", "Зрачки", "Неврологический скрининг", [
                ["equal", "равные, реакция есть"], ["unequal", "анизокория"], ["pin", "узкие"], ["wide", "широкие"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Неврологический скрининг"),
    ], "Неврологический скрининг"),
    E("msk_exam", "msk", "Опорно-двигательная", [
        G("joints", "Суставы", [
            // Боль → внешний вид → локальный осмотр (как в карточке диагноза; «Общее» — другие слайдеры).
            L("pain_joint", "Боль в суставе / артралгия", "check", "Опорно-двигательная"),
            L("pain_sudden", "Внезапная / острая боль", "check", "Опорно-двигательная"),
            L("pain_night", "Ночная боль / усиливается ночью", "check", "Опорно-двигательная"),
            L("pain_move", "Боль при движении", "check", "Опорно-двигательная"),
            L("pain_load", "Боль при нагрузке", "check", "Опорно-двигательная"),
            L("pain_rest", "Боль в покое", "check", "Опорно-двигательная"),
            L("swelling", "Отёк / припухлость", "check", "Опорно-двигательная"),
            L("redness", "Сустав красный", "check", "Опорно-двигательная"),
            L("crepitus", "Крепитация / хруст", "check", "Опорно-двигательная"),
            L("deformity", "Деформация сустава", "check", "Опорно-двигательная"),
            L("hypermobility", "Гипермобильность", "check", "Опорно-двигательная"),
            L("effusion", "Выпот / гемартроз (подозрение)", "check", "Опорно-двигательная"),
            L("contracture", "Контрактура", "check", "Опорно-двигательная"),
            L("mtp1", "1 ПФС стопы (боль / воспаление)", "check", "Опорно-двигательная"),
            L("tophi", "Тофусы / узлы", "check", "Опорно-двигательная"),
            L("pain", "Болезненность при пальпации", "check", "Опорно-двигательная"),
            L("heat", "Сустав горячий", "check", "Опорно-двигательная"),
            R("rom", "Объём движений", "Опорно-двигательная", [
                ["full", "полный"], ["mild", "слегка ограничен"], ["mod", "умеренно ограничен"], ["severe", "резко ограничен"],
            ]),
        ]),
        G("bones", "Кости", [
            L("pain_bone", "Боль в костях", "check", "Опорно-двигательная"),
            L("bone_tender", "Болезненность кости при пальпации", "check", "Опорно-двигательная"),
            L("bone_deformity", "Деформация / утолщение кости", "check", "Опорно-двигательная"),
            L("low_trauma_fx", "Переломы при малой травме (анамнез / клиника)", "check", "Опорно-двигательная"),
            R("shape", "Осанка / форма", "Опорно-двигательная", [
                ["normal", "без особенностей"], ["kyphosis", "кифоз"], ["scoliosis", "сколиоз"], ["other", "другое"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Опорно-двигательная"),
    ], "Опорно-двигательная"),
    E("neuro_foot", "neuro", "Стопный невростатус", [
        G("sensory", "Чувствительность", [
            R("monofilament", "Монофиламент 10 г", "Стопный невростатус", [
                ["ok", "сохранена"], ["reduced", "снижена"], ["absent", "отсутствует"],
            ]),
            R("vibration", "Вибрация 128 Гц", "Стопный невростатус", [
                ["ok", "сохранена"], ["reduced", "снижена"], ["absent", "отсутствует"],
            ]),
        ]),
        G("reflex", "Рефлексы и стопа", [
            R("achilles", "Ахиллов рефлекс", "Стопный невростатус", [
                ["ok", "есть"], ["reduced", "снижен"], ["absent", "нет"],
            ]),
            L("deformity", "Деформация / мозоли", "check", "Стопный невростатус"),
            L("ulcer", "Язва / трещины", "check", "Стопный невростатус"),
            L("dry_skin", "Сухая кожа стоп", "check", "Стопный невростатус"),
            L("infection", "Признаки инфекции стопы", "check", "Стопный невростатус"),
        ]),
        L("note", "Комментарий", "text", "Стопный невростатус"),
    ], "Стопный невростатус"),
    E("gyn_exam", "gyn", "Гинекологический осмотр", [
        G("vulva", "Вульва и влагалище", [
            L("atrophy", "Атрофия слизистой", "check", "Гинекологический осмотр"),
            L("pallor", "Бледность / истончение", "check", "Гинекологический осмотр"),
            L("folds_lost", "Утрата складчатости", "check", "Гинекологический осмотр"),
            L("labia_shrink", "Уменьшение малых половых губ", "check", "Гинекологический осмотр"),
            L("caruncle", "Карункул уретры", "check", "Гинекологический осмотр"),
            L("prolapse", "Пролапс / опущение", "check", "Гинекологический осмотр"),
        ]),
        G("uterus", "Матка и придатки", [
            R("uterus", "Матка (бимануально)", "Гинекологический осмотр", [
                ["normal", "без особенностей"], ["enlarged", "увеличена"], ["nodular", "бугристая / миома"], ["tender", "болезненная"],
            ]),
            R("pelvic_floor", "Сила тазового дна", "Гинекологический осмотр", [
                ["ok", "достаточная"], ["weak", "снижена"], ["paradox", "парадокс при натуживании"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Гинекологический осмотр"),
    ], "Гинекологический осмотр"),
    E("breast_exam", "gyn", "Осмотр молочных желёз", [
        G("look", "Осмотр", [
            L("asymmetry", "Асимметрия / увеличение", "check", "Осмотр молочных желёз"),
            L("skin_retract", "Втяжение кожи / соска", "check", "Осмотр молочных желёз"),
            L("nipple_discharge", "Выделения из соска", "check", "Осмотр молочных желёз"),
        ]),
        G("palp", "Пальпация", [
            L("diffuse", "Диффузная уплотнённость", "check", "Осмотр молочных желёз"),
            L("cyst", "Подвижные кисты", "check", "Осмотр молочных желёз"),
            L("nodule", "Локальное уплотнение", "check", "Осмотр молочных желёз"),
            L("tender", "Болезненность", "check", "Осмотр молочных желёз"),
            L("cyclic", "Связь с циклом", "check", "Осмотр молочных желёз"),
        ]),
        L("note", "Комментарий", "text", "Осмотр молочных желёз"),
    ], "Осмотр молочных желёз"),
    E("androl_exam", "androl", "Андрологический осмотр", [
        G("dre", "ПРИ", [
            R("prostate", "Простата", "Андрологический осмотр", [
                ["normal", "не увеличена"], ["enlarged_smooth", "увеличена, гладкая"], ["nodular", "узел / бугристость"], ["tender", "болезненная"],
            ]),
        ]),
        G("other", "Прочее", [
            L("gynecomastia", "Гинекомастия", "check", "Андрологический осмотр"),
            L("varicocele", "Варикоцеле (осмотр)", "check", "Андрологический осмотр"),
        ]),
        L("note", "Комментарий", "text", "Андрологический осмотр"),
    ], "Андрологический осмотр"),
    E("oral_exam", "oral", "Осмотр полости рта", [
        G("teeth", "Зубы", [
            L("caries", "Кариес / полость", "check", "Осмотр полости рта"),
            L("white_spot", "Белое пятно эмали", "check", "Осмотр полости рта"),
            L("plaque", "Налёт / плохая гигиена", "check", "Осмотр полости рта"),
            L("sensitivity", "Чувствительность зубов", "check", "Осмотр полости рта"),
        ]),
        G("gums", "Дёсны и слизистая", [
            L("bleeding", "Кровоточивость дёсен", "check", "Осмотр полости рта"),
            L("recession", "Рецессия десны", "check", "Осмотр полости рта"),
            L("xerostomia", "Сухость во рту", "check", "Осмотр полости рта"),
            L("candida", "Кандидоз / налёт", "check", "Осмотр полости рта"),
            L("halitosis", "Галитоз", "check", "Осмотр полости рта"),
        ]),
        L("note", "Комментарий", "text", "Осмотр полости рта"),
    ], "Осмотр полости рта"),
    E("eye_exam", "eye", "Офтальмологический осмотр", [
        G("front", "Передний отдел", [
            L("redness", "Покраснение глаза", "check", "Офтальмологический осмотр"),
            L("pain", "Боль в глазу", "check", "Офтальмологический осмотр"),
            L("cataract", "Помутнение хрусталика", "check", "Офтальмологический осмотр"),
            L("rubeosis", "Рубеоз радужки", "check", "Офтальмологический осмотр"),
            L("lid_edema", "Отёк век", "check", "Офтальмологический осмотр"),
        ]),
        G("fundus", "Давление и дно", [
            R("iop", "Внутриглазное давление", "Офтальмологический осмотр", [
                ["normal", "норма"], ["high", "повышено"], ["unknown", "не измерено"],
            ]),
            R("fundus", "Глазное дно", "Офтальмологический осмотр", [
                ["normal", "без особенностей"], ["retinopathy", "ретинопатия"], ["other", "другие находки"], ["unknown", "не смотрели"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Офтальмологический осмотр"),
    ], "Офтальмологический осмотр"),
    E("comp_general", "complaints", "Общие жалобы", [
        G("systemic", "Системные", [
            L("fatigue", "Слабость / утомляемость", "check", "Общие жалобы"),
            L("fever", "Лихорадка / озноб", "check", "Общие жалобы"),
            L("weight_loss", "Потеря веса", "check", "Общие жалобы"),
            L("weight_gain", "Набор веса", "check", "Общие жалобы"),
            L("thirst", "Жажда / полидипсия", "check", "Общие жалобы"),
            L("polyuria", "Полиурия", "check", "Общие жалобы"),
            L("anemia_sx", "Симптомы анемии", "check", "Общие жалобы"),
            L("syncope", "Потеря сознания / судороги", "check", "Общие жалобы"),
        ]),
        L("note", "Комментарий", "text", "Общие жалобы"),
    ], "Общие жалобы"),
    E("comp_lifestyle", "complaints", "Образ жизни", [
        G("habits", "Привычки и режим", [
            L("smoking", "Курение", "check", "Образ жизни"),
            L("alcohol", "Алкоголь", "check", "Образ жизни"),
            L("low_activity", "Низкая физическая активность", "check", "Образ жизни"),
            L("short_sleep", "Недосып / короткий сон", "check", "Образ жизни"),
            L("sweet_drinks", "Сладкие напитки часто", "check", "Образ жизни"),
            L("diet", "Особенности питания", "check", "Образ жизни"),
            L("stress", "Хронический стресс", "check", "Образ жизни"),
        ]),
        L("note", "Комментарий", "text", "Образ жизни"),
    ], "Образ жизни"),
    E("comp_resp", "complaints", "Дыхание и ЛОР (жалобы)", [
        G("airway", "Дыхание и нос", [
            L("cough", "Кашель", "check", "Дыхание и ЛОР (жалобы)"),
            L("sneeze", "Чихание", "check", "Дыхание и ЛОР (жалобы)"),
            L("nasal", "Заложенность / насморк", "check", "Дыхание и ЛОР (жалобы)"),
            L("epistaxis", "Носовое кровотечение", "check", "Дыхание и ЛОР (жалобы)"),
            L("snore", "Храп / дневная сонливость", "check", "Дыхание и ЛОР (жалобы)"),
            L("sore_throat", "Боль в горле / осиплость", "check", "Дыхание и ЛОР (жалобы)"),
            L("smell_taste", "Нарушение вкуса / обоняния", "check", "Дыхание и ЛОР (жалобы)"),
            L("swallow", "Нарушение глотания", "check", "Дыхание и ЛОР (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Дыхание и ЛОР (жалобы)"),
    ], "Дыхание и ЛОР (жалобы)"),
    E("comp_cardio", "complaints", "Сердце и сосуды (жалобы)", [
        G("cx", "Жалобы", [
            L("chest_pain", "Боль / дискомфорт в груди", "check", "Сердце и сосуды (жалобы)"),
            L("palpitations", "Сердцебиение", "check", "Сердце и сосуды (жалобы)"),
            L("claudication", "Боль в ногах при ходьбе / стоянии", "check", "Сердце и сосуды (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Сердце и сосуды (жалобы)"),
    ], "Сердце и сосуды (жалобы)"),
    E("comp_abd", "complaints", "Живот и пищеварение (жалобы)", [
        G("gi", "ЖКТ", [
            L("nausea", "Тошнота / рвота", "check", "Живот и пищеварение (жалобы)"),
            L("heartburn", "Изжога / рефлюкс", "check", "Живот и пищеварение (жалобы)"),
            L("abd_pain", "Боль в животе", "check", "Живот и пищеварение (жалобы)"),
            L("bloating", "Вздутие", "check", "Живот и пищеварение (жалобы)"),
            L("constipation", "Запор", "check", "Живот и пищеварение (жалобы)"),
            L("diarrhea", "Диарея", "check", "Живот и пищеварение (жалобы)"),
            L("appetite", "Изменение аппетита", "check", "Живот и пищеварение (жалобы)"),
            L("early_satiety", "Раннее насыщение", "check", "Живот и пищеварение (жалобы)"),
            L("hemorrhoid_sx", "Жалобы при геморрое", "check", "Живот и пищеварение (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Живот и пищеварение (жалобы)"),
    ], "Живот и пищеварение (жалобы)"),
    E("comp_urine", "complaints", "Мочевыделение (жалобы)", [
        G("void", "Мочеиспускание", [
            L("frequency", "Частые позывы", "check", "Мочевыделение (жалобы)"),
            L("urgency", "Ургентность", "check", "Мочевыделение (жалобы)"),
            L("nocturia", "Никтурия", "check", "Мочевыделение (жалобы)"),
            L("weak_stream", "Слабая струя", "check", "Мочевыделение (жалобы)"),
            L("incomplete", "Неполное опорожнение", "check", "Мочевыделение (жалобы)"),
            L("incontinence", "Недержание", "check", "Мочевыделение (жалобы)"),
            L("oliguria", "Мало мочи / олигурия", "check", "Мочевыделение (жалобы)"),
            L("retention", "Задержка мочи", "check", "Мочевыделение (жалобы)"),
            L("foam", "Пенистая моча", "check", "Мочевыделение (жалобы)"),
            L("uti_recur", "Повторные ИМП (жалоба/анамнез)", "check", "Мочевыделение (жалобы)"),
            L("ed", "Эректильная дисфункция", "check", "Мочевыделение (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Мочевыделение (жалобы)"),
    ], "Мочевыделение (жалобы)"),
    E("comp_skin", "complaints", "Кожа (жалобы)", [
        G("sx", "Жалобы", [
            L("itch", "Зуд", "check", "Кожа (жалобы)"),
            L("burn", "Жжение кожи", "check", "Кожа (жалобы)"),
            L("irritation", "Раздражение после трения", "check", "Кожа (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Кожа (жалобы)"),
    ], "Кожа (жалобы)"),
    E("comp_neuro", "complaints", "Неврология и боль (жалобы)", [
        G("sx", "Жалобы", [
            L("headache", "Головная боль", "check", "Неврология и боль (жалобы)"),
            L("dizziness", "Головокружение", "check", "Неврология и боль (жалобы)"),
            L("chronic_pain", "Хроническая боль (>3 мес)", "check", "Неврология и боль (жалобы)"),
            L("neuropathic", "Жгучая / стреляющая / онемение", "check", "Неврология и боль (жалобы)"),
            L("allodynia", "Аллодиния / гипералгезия", "check", "Неврология и боль (жалобы)"),
            L("tremor", "Тремор", "check", "Неврология и боль (жалобы)"),
            L("memory", "Нарушение памяти / когниции", "check", "Неврология и боль (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Неврология и боль (жалобы)"),
    ], "Неврология и боль (жалобы)"),
    E("comp_gyn", "complaints", "Женское здоровье (жалобы)", [
        G("sx", "Жалобы", [
            L("dyspareunia", "Боль при половом акте", "check", "Женское здоровье (жалобы)"),
            L("dryness", "Сухость влагалища", "check", "Женское здоровье (жалобы)"),
            L("vulvar_burn", "Жжение / зуд вульвы", "check", "Женское здоровье (жалобы)"),
            L("menses_pain", "Менструальная боль", "check", "Женское здоровье (жалобы)"),
            L("menses_heavy", "Обильные менструации", "check", "Женское здоровье (жалобы)"),
            L("pelvic_heaviness", "Тяжесть / давление внизу живота", "check", "Женское здоровье (жалобы)"),
            L("mastalgia", "Масталгия", "check", "Женское здоровье (жалобы)"),
            L("pms", "ПМС-симптомы", "check", "Женское здоровье (жалобы)"),
            L("infertility", "Бесплодие / выкидыши (анамнез)", "check", "Женское здоровье (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Женское здоровье (жалобы)"),
    ], "Женское здоровье (жалобы)"),
    E("comp_psych", "complaints", "Настроение и сон (жалобы)", [
        G("sx", "Жалобы", [
            L("anxiety", "Тревога / раздражительность", "check", "Настроение и сон (жалобы)"),
            L("depression", "Сниженное настроение", "check", "Настроение и сон (жалобы)"),
            L("insomnia", "Бессонница / нарушения сна", "check", "Настроение и сон (жалобы)"),
            L("suicidality", "Суицидальные мысли", "check", "Настроение и сон (жалобы)"),
            L("catastrophizing", "Катастрофизация боли", "check", "Настроение и сон (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Настроение и сон (жалобы)"),
    ], "Настроение и сон (жалобы)"),
    E("comp_eye", "complaints", "Зрение (жалобы)", [
        G("sx", "Жалобы", [
            L("blur", "Снижение остроты зрения", "check", "Зрение (жалобы)"),
            L("floaters", "Мушки / плавающие пятна", "check", "Зрение (жалобы)"),
            L("metamorphopsia", "Искажение линий", "check", "Зрение (жалобы)"),
            L("night", "Ухудшение ночного зрения", "check", "Зрение (жалобы)"),
            L("curtain", "«Занавес» в поле зрения", "check", "Зрение (жалобы)"),
            L("diplopia", "Двоение", "check", "Зрение (жалобы)"),
            L("halos", "Ореолы / щурение", "check", "Зрение (жалобы)"),
        ]),
        L("note", "Комментарий", "text", "Зрение (жалобы)"),
    ], "Зрение (жалобы)"),
    E("other_exam", "other", "Локальный статус и прочее", [
        G("local", "Локальный статус", [
            R("local_findings", "Находки", "Локальный статус и прочее", [
                ["none", "без особенностей"], ["yes", "есть находки"],
            ]),
        ]),
        G("misc", "Прочее", [
            R("other_findings", "Находки", "Локальный статус и прочее", [
                ["none", "нет"], ["yes", "есть"],
            ]),
        ]),
        L("note", "Комментарий", "text", "Локальный статус и прочее"),
    ], "Локальный статус и прочее"),
];
const byId = new Map(BUILTIN.map(x => [x.id, x]));
/** Есть ли у пункта измерения в мм (поле unit: "мм"). */
export function examHasMm(examId) {
    const it = byId.get(examId) || get(examId);
    if (!it)
        return false;
    return flatSigns(it).some(l => (l.unit || "").toLowerCase() === "мм");
}
/** Иконки инструментов в заголовке слайдера. */
export function examTitleIcons(examId) {
    const parts = [];
    if (examId === "params_bp")
        parts.push(ICON_STETHOSCOPE, ICON_STOPWATCH);
    if (examId === "params_size")
        parts.push(ICON_RULER);
    if (examId === "gen_exam")
        parts.push(ICON_SCALES);
    if (examHasMm(examId) && !parts.includes(ICON_RULER))
        parts.push(ICON_RULER);
    return parts.join("");
}
/** Все встроенные пункты — фиксированный бланк; свои entries не подменяют каталог. */
export function isLockedExam(id) {
    return byId.has(id);
}
/** Совместимость: то же, что isLockedExam. */
export const LOCKED_SIGNS = {
    has(id) { return isLockedExam(id); },
};
let own = {};
/** Встроенный пункт ещё есть в каталоге (не «своё» own_…). */
export function isBuiltin(id) {
    return byId.has(id);
}
/**
 * Свои правки поверх каталога. Правки к удалённым встроенным id (не own_*) отбрасываем —
 * иначе после удаления пункта из BUILTIN он продолжает торчать из localStorage.
 * Возвращает очищенную карту (или null, если правок не было).
 */
export function applyOwn(src) {
    own = {};
    if (!src)
        return null;
    // удалённый gen_resp_rate: если его не выключали, а gen_rr выключили — включить gen_rr
    const legacyRr = src.gen_resp_rate;
    if (legacyRr && typeof legacyRr === "object" && legacyRr.enabled !== false) {
        const cur = src.gen_rr;
        if (cur && typeof cur === "object" && cur.enabled === false) {
            src = { ...src, gen_rr: { ...cur, enabled: true } };
        }
    }
    for (const [id, raw] of Object.entries(src)) {
        if (!raw || typeof raw !== "object")
            continue;
        if (!id.startsWith("own_") && !byId.has(id))
            continue;
        own[id] = { ...raw, id: raw.id || id };
    }
    return Object.keys(own).length ? { ...own } : null;
}
function normLine(r) {
    const id = String(r.id || "").trim();
    const label = String(r.label || "").trim();
    if (!id || !label)
        return null;
    const from = r.from != null ? String(r.from).trim() : "";
    const to = r.to != null ? String(r.to).trim() : "";
    let desc = r.desc != null ? String(r.desc).trim() : "";
    const article = r.article != null ? String(r.article).trim() : "";
    const scaleRaw = r.scale != null ? Number(r.scale) : NaN;
    const replyRaw = r.reply != null ? String(r.reply) : "";
    const line = { id, label };
    if (from && to) {
        line.from = from;
        line.to = to;
    }
    if (desc)
        line.desc = desc;
    if (article)
        line.article = article;
    const unit = r.unit != null ? String(r.unit).trim() : "";
    if (unit)
        line.unit = unit;
    if (replyRaw === "number" || replyRaw === "text" || replyRaw === "scale" || replyRaw === "check" || replyRaw === "radio") {
        line.reply = replyRaw;
    }
    else if (scaleRaw === 1 || (from && to))
        line.reply = "scale";
    else
        line.reply = "scale";
    if (Array.isArray(r.options)) {
        const opts = [];
        for (const row of r.options) {
            if (!Array.isArray(row) || row.length < 2)
                continue;
            const v = String(row[0] ?? "").trim();
            const t = String(row[1] ?? "").trim();
            if (v && t)
                opts.push([v, t]);
        }
        if (opts.length)
            line.options = opts;
    }
    return line;
}
function normLines(raw, fallback) {
    if (!Array.isArray(raw))
        return fallback.map(l => ({ ...l }));
    const out = [];
    for (const row of raw) {
        if (!row || typeof row !== "object")
            continue;
        const line = normLine(row);
        if (line)
            out.push(line);
    }
    return out;
}
function normEntries(raw, fallback) {
    if (!Array.isArray(raw))
        return copyEntries(fallback);
    const out = [];
    for (const row of raw) {
        if (!row || typeof row !== "object")
            continue;
        const r = row;
        if (r.kind === "group") {
            out.push(...normLines(r.lines, []));
            continue;
        }
        if (r.label != null && r.kind !== "group") {
            const line = normLine(r);
            if (line)
                out.push(line);
        }
    }
    return out;
}
function entriesOf(src, fallback) {
    if (!src)
        return copyEntries(fallback);
    if (src.entries !== undefined)
        return normEntries(src.entries, []);
    if (src.lines !== undefined)
        return normLines(src.lines, []).map(l => ({ ...l }));
    return copyEntries(fallback);
}
function lineToField(examId, line) {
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
        return { code, label: line.label, type: "select", options: (line.options || []).map(([v, t]) => [v, t]), hint };
    }
    return { code, label: line.label, type: "text", hint };
}
export function isEnabled(it) {
    return it.enabled !== false;
}
function mergeOne(id, base, o) {
    if (o.deleted)
        return null;
    if (!base && !o.name)
        return null;
    const name = (o.name != null && String(o.name).trim()) ? String(o.name).trim() : (base ? base.name : id);
    const group = (o.group != null && String(o.group)) || (base ? base.group : "other");
    // У фиксированных пунктов признаки только из каталога (свои правки entries не берём)
    const entries = base && isLockedExam(id)
        ? copyEntries(base.entries)
        : entriesOf(o, base ? base.entries : []);
    const item = {
        id,
        name,
        group: GROUPS.some(g => g.id === group) ? group : "other",
        entries,
        own: true,
    };
    const art = (o.article != null ? String(o.article).trim() : "") || (base?.article || "").trim();
    if (art)
        item.article = art;
    if ("enabled" in o)
        item.enabled = o.enabled !== false;
    else if (base && base.enabled === false)
        item.enabled = false;
    else
        item.enabled = true;
    if (o.tags || (base && base.tags))
        item.tags = o.tags || base.tags;
    return item;
}
export function all() {
    const ids = new Set([...byId.keys(), ...Object.keys(own)]);
    const out = [];
    for (const id of ids) {
        const base = byId.get(id);
        const o = own[id];
        if (o) {
            // Свои only own_*; правки без base к бывшему встроенному — мусор, не показываем
            if (!base && !id.startsWith("own_"))
                continue;
            const m = mergeOne(id, base, o);
            if (m)
                out.push(m);
        }
        else if (base) {
            out.push({ ...base, entries: copyEntries(base.entries), own: false, enabled: base.enabled !== false });
        }
    }
    return out.sort((a, b) => a.name.localeCompare(b.name, "ru"));
}
export function inGroup(groupId) {
    return all().filter(x => x.group === groupId)
        .sort((a, b) => a.name.localeCompare(b.name, "ru"));
}
export function get(id) {
    return all().find(x => x.id === id);
}
export function groupOf(id) {
    return GROUPS.find(g => g.id === id);
}
export function newOwnId() {
    return "own_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
export function newLineId() {
    return "ln_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}
export function newNestId() {
    return "grp_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
}
export function toFields(it) {
    return flatSigns(it).map(line => lineToField(it.id, line));
}
export function topFields(it) {
    return (it.entries || []).filter((e) => !isNest(e)).map(line => lineToField(it.id, line));
}
export function nestFields(it) {
    return (it.entries || []).filter(isNest).map(nest => ({
        nest,
        fields: nest.lines.map(line => lineToField(it.id, line)),
    }));
}
export function allFields() {
    return all().flatMap(toFields);
}
export function fieldByLineCode(code) {
    const p = parseLineCode(code);
    if (!p)
        return null;
    const it = get(p.examId);
    if (!it)
        return null;
    const line = flatSigns(it).find(l => l.id === p.lineId);
    if (!line)
        return null;
    return lineToField(it.id, line);
}
export function isExamLineCode(code) {
    const p = parseLineCode(code);
    if (!p)
        return false;
    const it = get(p.examId);
    return !!(it && flatSigns(it).some(l => l.id === p.lineId));
}
export function findLine(it, lineId) {
    return flatSigns(it).find(l => l.id === lineId);
}
