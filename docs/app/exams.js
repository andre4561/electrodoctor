import * as I18n from "./i18n.js";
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
export const EXAM_ARTICLES_EN_URL = "../data/exam-articles-en.json";
let examEnArticles = {};
let examEnLoading = null;
export function loadExamArticlesEn() {
    return examEnLoading || (examEnLoading = fetch(EXAM_ARTICLES_EN_URL, { cache: "no-cache" })
        .then(r => (r.ok ? r.json() : null))
        .then(j => {
        examEnArticles = (j && j.items && typeof j.items === "object") ? j.items : {};
    })
        .catch(() => { examEnArticles = {}; })
        .then(() => { }));
}
/** Подпись пункта осмотра: при en — Title из <stem>.en.md, иначе русское имя. */
export function examDisplayTitle(stem, fallback) {
    const key = (stem || "").trim();
    if (key && I18n.getLocale() === "en") {
        const t = (examEnArticles[key]?.title || "").trim();
        if (t)
            return t;
    }
    return fallback || key;
}
/** Подпись ExamItem: stem = article (slug), иначе только name. */
export function examItemTitle(it) {
    return examDisplayTitle((it.article || "").trim(), it.name || it.id);
}
function examArtTip(stem) {
    const key = (stem || "").trim();
    if (I18n.getLocale() === "en" && key && !examEnArticles[key]) {
        return I18n.t("set.exam.art_soon_tip", "English exam article coming soon");
    }
    return I18n.t("set.exam.article_tip", "как осматривать — статья на сайте");
}
/** Подсказка к ссылке на статью осмотра (ru/en / soon). */
export function examArticleTip(it) {
    return examArtTip((it.article || "").trim());
}
/** Статья пункта осмотра: exams/ru|<en>/<slug>.ru|.en.html; нет en — soon. */
export function itemArticleHref(it) {
    const name = (it.article || "").trim();
    if (!name)
        return undefined;
    if (I18n.getLocale() === "en") {
        if (examEnArticles[name]) {
            return "../articles/exams/en/" + encodeURIComponent(name) + ".en.html";
        }
        return "../articles/exams/en/soon.en.html#stem=" + encodeURIComponent(name);
    }
    return "../articles/exams/ru/" + encodeURIComponent(name) + ".ru.html";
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
        const [, res] = await Promise.all([
            loadExamArticlesEn(),
            fetch(DESCS_URL, { cache: "no-cache" }),
        ]);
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
            L("height", "Рост", "number", "params-size"),
            L("weight", "Вес", "number", "params-size"),
            L("bmi", "ИМТ", "number", "params-size"),
            R("build", "Телосложение", "params-size", [
                ["slim", "худощавый"], ["normal", "обычный"], ["stocky", "плотный"],
            ]),
        ]),
        G("trunk", "Окружности туловища", [
            L("waist", "Талия", "number", "params-size"),
            L("hips", "Бёдра", "number", "params-size"),
            L("chest", "Грудь", "number", "params-size"),
            L("neck", "Шея", "number", "params-size"),
            L("whr", "Талия/бёдра", "number", "params-size"),
        ]),
        G("limbs", "Окружности конечностей", [
            L("arm", "Плечо", "number", "params-size"),
            L("forearm", "Предплечье", "number", "params-size"),
            L("wrist", "Запястье", "number", "params-size"),
            L("thigh", "Бедро", "number", "params-size"),
            L("calf", "Голень", "number", "params-size"),
        ]),
        G("skeleton", "Костно-мышечные ориентиры", [
            L("arm_span", "Размах рук", "number", "params-size"),
            L("sit_height", "Рост сидя", "number", "params-size"),
            L("shoulder_w", "Ширина плеч", "number", "params-size"),
            L("pelvis_w", "Ширина таза", "number", "params-size"),
        ]),
        L("note", "Комментарий", "text", "params-size"),
    ], "params-size"),
    E("params_skinfolds", "params", "Жировые складки", [
        G("folds", "Складки калипером", [
            Lmm("sf_triceps", "Трицепс", "params-skinfolds"),
            Lmm("sf_biceps", "Бицепс", "params-skinfolds"),
            Lmm("sf_subscap", "Под лопаткой", "params-skinfolds"),
            Lmm("sf_suprailiac", "Надвздошная", "params-skinfolds"),
            Lmm("sf_abdomen", "Живот", "params-skinfolds"),
            Lmm("sf_thigh", "Бедро", "params-skinfolds"),
            Lmm("sf_calf", "Голень", "params-skinfolds"),
            Lmm("sf_chest", "Грудь", "params-skinfolds"),
        ]),
        G("sum", "Итог", [
            Lmm("sf_sum", "Сумма складок", "params-skinfolds"),
            L("sf_fat_pct", "% жира (оценка)", "number", "params-skinfolds"),
        ]),
        L("note", "Комментарий", "text", "params-skinfolds"),
    ], "params-skinfolds"),
    E("params_bodycomp", "params", "Состав тела (приборы)", [
        G("comp", "Показатели", [
            L("bc_fat_pct", "% жира", "number", "params-bodycomp"),
            L("bc_lean", "Тощая масса", "number", "params-bodycomp"),
            L("bc_muscle", "Мышечная масса", "number", "params-bodycomp"),
            L("bc_visceral", "Висцеральный жир", "number", "params-bodycomp"),
            L("bc_water", "% воды", "number", "params-bodycomp"),
        ]),
        G("method", "Метод", [
            R("bc_method", "Прибор / метод", "params-bodycomp", [
                ["bia", "биоимпеданс"], ["dxa", "DXA"], ["adp", "воздушная плетизмография"], ["other", "другое"],
            ]),
        ]),
        L("note", "Комментарий", "text", "params-bodycomp"),
    ], "params-bodycomp"),
    E("params_bp", "params", "АД, пульс, t°, SpO₂", [
        L("sys", "Систолическое", "number", "params-bp"),
        L("dia", "Диастолическое", "number", "params-bp"),
        L("pulse", "Пульс", "number", "params-bp"),
        L("temp", "t°", "number", "params-bp"),
        L("spo2", "SpO₂", "number", "params-bp"),
        R("rhythm", "Ритм пульса", "params-bp", [
            ["regular", "ровный"], ["irregular", "неровный"],
        ]),
        R("filling", "Наполнение пульса", "params-bp", [
            ["full", "хорошее"], ["moderate", "удовлетворительное"], ["weak", "слабое"], ["thready", "нитевидный"],
        ]),
        R("tension", "Напряжение пульса", "params-bp", [
            ["soft", "мягкий"], ["moderate", "умеренное"], ["hard", "твёрдый"],
        ]),
        R("symmetry", "Симметричность пульса", "params-bp", [
            ["equal", "одинаковый на руках"], ["weak_l", "слабее слева"], ["weak_r", "слабее справа"],
        ]),
        L("note", "Комментарий", "text", "params-bp"),
    ], "params-bp"),
    E("gen_exam", "general", "Общий вид", [
        G("state", "Состояние", [
            L("severity", "Тяжесть", "scale", "gen-exam", "здоров", "срочно"),
            L("position", "Положение", "scale", "gen-exam", "активен", "нет"),
            L("contact", "Контакт", "scale", "gen-exam", "полный", "нет"),
            L("face", "Лицо", "scale", "gen-exam", "спокойное", "тяжёлое"),
            L("weakness", "Слабость", "scale", "gen-exam", "нет", "адинамия"),
        ]),
        G("consciousness", "Сознание", [
            R("level", "Уровень сознания", "gen-exam", [
                ["clear", "ясное"], ["obtunded", "оглушение"], ["sopor", "сопор"], ["coma", "кома"],
            ]),
            R("orientation", "Ориентация", "gen-exam", [
                ["full", "полностью"], ["partial", "частично"], ["none", "дезориентирован"],
            ]),
            R("to_voice", "Реакция на обращение", "gen-exam", [
                ["prompt", "сразу"], ["slow", "замедленно"], ["none", "не реагирует"],
            ]),
            R("to_pain", "Реакция на боль", "gen-exam", [
                ["purposeful", "целенаправленная"], ["withdraw", "отдёргивание"], ["none", "нет реакции"],
            ]),
            R("gcs_eye", "Открывание глаз", "gen-exam", [
                ["e4", "сам"], ["e3", "на голос"], ["e2", "на боль"], ["e1", "нет"],
            ]),
            R("gcs_verbal", "Речевой ответ", "gen-exam", [
                ["v5", "ориентирован"], ["v4", "спутанная речь"], ["v3", "слова"], ["v2", "звуки"], ["v1", "нет"],
            ]),
            R("gcs_motor", "Двигательный ответ", "gen-exam", [
                ["m6", "команда"], ["m5", "локализует"], ["m4", "отдёргивает"],
                ["m3", "сгибание"], ["m2", "разгибание"], ["m1", "нет"],
            ]),
        ]),
        L("note", "Комментарий", "text", "gen-exam"),
    ], "gen-exam"),
    E("gen_rr", "resp", "Параметры дыхания", [
        G("rate", "Частота", [
            L("rate", "ЧДД", "number", "gen-rr"),
        ]),
        G("dyspnea", "Одышка", [
            R("dyspnea", "Одышка в покое", "gen-rr", [
                ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резко выраженная"],
            ]),
        ]),
        G("auscultation", "Характер", [
            L("clear", "Дыхание чистое", "check", "gen-rr"),
            L("diminished", "Ослабление дыхания", "check", "gen-rr"),
            L("harsh", "Усиление дыхания", "check", "gen-rr"),
            L("bronchial", "Бронхиальное дыхание", "check", "gen-rr"),
            L("pleural", "Шум трения плевры", "check", "gen-rr"),
            L("stridor", "Стридор", "check", "gen-rr"),
        ]),
        G("rales", "Хрипы", [
            L("dry", "Сухие", "check", "gen-rr"),
            L("wet", "Влажные", "check", "gen-rr"),
            L("crepitus", "Крепитация", "check", "gen-rr"),
            L("wheeze", "Свистящие", "check", "gen-rr"),
        ]),
        G("where", "Где слышно", [
            L("where_insp", "Вдох", "check", "gen-rr"),
            L("where_exp", "Выдох", "check", "gen-rr"),
            L("where_left", "Слева", "check", "gen-rr"),
            L("where_right", "Справа", "check", "gen-rr"),
            L("where_upper", "Сверху", "check", "gen-rr"),
            L("where_lower", "Снизу", "check", "gen-rr"),
        ]),
        G("percussion", "Постукивание", [
            R("perc_sound", "Звук", "gen-rr", [
                ["clear", "ясный"], ["dull", "притупление"], ["tympanic", "тимпанит"],
            ]),
            L("perc_left", "Слева", "check", "gen-rr"),
            L("perc_right", "Справа", "check", "gen-rr"),
        ]),
        L("note", "Комментарий", "text", "gen-rr"),
    ], "gen-rr"),
    E("skin_exam", "skin", "Осмотр кожи", [
        G("color", "Цвет", [
            R("tone", "Цвет", "skin-exam", [
                ["normal", "обычный"], ["pale", "бледный"], ["flushed", "гиперемия"],
                ["sallow", "землистый"], ["other", "другой"],
            ]),
        ]),
        G("jaundice", "Желтуха", [
            R("jaundice", "Желтуха", "skin-exam", [
                ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резко выраженная"],
            ]),
        ]),
        G("cyanosis", "Цианоз", [
            R("cyanosis", "Цианоз", "skin-exam", [
                ["none", "нет"], ["lips", "губы"], ["acro", "акроцианоз"], ["diffuse", "распространённый"],
            ]),
        ]),
        G("moisture", "Влажность", [
            R("moisture", "Влажность", "skin-exam", [
                ["dry", "сухая"], ["normal", "обычная"], ["moist", "влажная"], ["sweaty", "резко влажная"],
            ]),
        ]),
        G("rash", "Сыпь", [
            L("none", "Нет сыпи", "check", "skin-exam"),
            L("macular", "Пятна / папулы", "check", "skin-exam"),
            L("petechiae", "Петехии", "check", "skin-exam"),
            L("vesicles", "Везикулы / пузыри", "check", "skin-exam"),
            L("urticaria", "Крапивница", "check", "skin-exam"),
            L("where_face", "Лицо", "check", "skin-exam"),
            L("where_trunk", "Туловище", "check", "skin-exam"),
            L("where_limbs", "Конечности", "check", "skin-exam"),
        ]),
        L("note", "Комментарий", "text", "skin-exam"),
    ], "skin-exam"),
    E("lymph_exam", "lymph", "Лимфоузлы", [
        G("regions", "Регионы", [
            L("cervical", "Шейные", "check", "lymph-exam"),
            L("axillary", "Подмышечные", "check", "lymph-exam"),
            L("inguinal", "Паховые", "check", "lymph-exam"),
            L("other_reg", "Другие регионы", "check", "lymph-exam"),
        ]),
        G("character", "Характер", [
            R("pain", "Болезненность", "lymph-exam", [
                ["none", "безболезненные"], ["tender", "болезненные"],
            ]),
            R("feel", "Консистенция", "lymph-exam", [
                ["soft", "мягкие"], ["firm", "плотные"], ["matted", "спаянные"],
            ]),
            R("mobile", "Подвижность", "lymph-exam", [
                ["yes", "подвижные"], ["no", "неподвижные"],
            ]),
        ]),
        L("note", "Комментарий", "text", "lymph-exam"),
    ], "lymph-exam"),
    E("head_exam", "head", "Голова и шея", [
        G("pharynx", "Зев и миндалины", [
            L("hyperemia", "Гиперемия", "check", "head-exam"),
            L("plaque", "Налёт", "check", "head-exam"),
            L("hypertrophy", "Гипертрофия миндалин", "check", "head-exam"),
            L("asymm", "Асимметрия", "check", "head-exam"),
        ]),
        G("eyes", "Глаза и склеры", [
            L("injection", "Инъекция конъюнктивы", "check", "head-exam"),
            L("icterus", "Иктеричность склер", "check", "head-exam"),
            L("discharge", "Отделяемое", "check", "head-exam"),
            L("edema_lid", "Отёк век", "check", "head-exam"),
        ]),
        G("thyroid", "Щитовидная железа", [
            R("thyroid_size", "Размер", "head-exam", [
                ["normal", "не увеличена"], ["enlarged", "увеличена"], ["node", "узел / узлы"],
            ]),
        ]),
        L("note", "Комментарий", "text", "head-exam"),
    ], "head-exam"),
    E("cardio_exam", "cardio", "Осмотр сердца", [
        G("tones", "Тоны", [
            R("tones", "Тоны", "cardio-exam", [
                ["clear", "ясные"], ["muffled", "приглушены"], ["loud", "усилены"], ["split", "расщепление"],
            ]),
        ]),
        G("murmur", "Шумы", [
            R("murmur", "Шум", "cardio-exam", [
                ["none", "нет"], ["sys", "систолический"], ["dia", "диастолический"], ["both", "систоло-диастолический"],
            ]),
        ]),
        G("rhythm", "Ритм", [
            R("rhythm", "Ритм", "cardio-exam", [
                ["regular", "правильный"], ["irregular", "неправильный"], ["extrasyst", "перебои"],
            ]),
        ]),
        G("edema", "Отёки ног", [
            R("edema_legs", "Отёки", "cardio-exam", [
                ["none", "нет"], ["mild", "лёгкие"], ["mod", "умеренные"], ["severe", "резко выраженные"],
            ]),
        ]),
        G("peripheral", "Пульс на периферии", [
            R("fill", "Наполнение", "cardio-exam", [
                ["good", "хорошее"], ["weak", "слабое"], ["thready", "нитевидный"], ["absent", "нет"],
            ]),
        ]),
        L("note", "Комментарий", "text", "cardio-exam"),
    ], "cardio-exam"),
    E("abd_exam", "abdomen", "Осмотр живота", [
        G("wall", "Стенка", [
            R("wall", "Живот", "abd-exam", [
                ["soft", "мягкий"], ["tense", "напряжён"], ["board", "доскообразный"],
            ]),
        ]),
        G("tenderness", "Болезненность", [
            R("tenderness", "Болезненность", "abd-exam", [
                ["none", "нет"], ["mild", "лёгкая"], ["mod", "умеренная"], ["severe", "резкая"],
            ]),
            L("where_upper", "Эпигастрий / верх", "check", "abd-exam"),
            L("where_lower", "Низ", "check", "abd-exam"),
            L("where_left", "Слева", "check", "abd-exam"),
            L("where_right", "Справа", "check", "abd-exam"),
        ]),
        G("organs", "Органы", [
            R("liver", "Печень", "abd-exam", [
                ["not_felt", "не пальпируется"], ["edge", "у края рёбер"], ["enlarged", "увеличена"],
            ]),
            R("spleen", "Селезёнка", "abd-exam", [
                ["not_felt", "не пальпируется"], ["enlarged", "увеличена"],
            ]),
        ]),
        G("bowel", "Перистальтика", [
            R("sounds", "Перистальтика", "abd-exam", [
                ["normal", "обычная"], ["hyper", "усилена"], ["hypo", "ослаблена"], ["absent", "нет"],
            ]),
        ]),
        L("note", "Комментарий", "text", "abd-exam"),
    ], "abd-exam"),
    E("urine_exam", "urine", "Мочевыделительный осмотр", [
        G("tapping", "Поколачивание", [
            R("tap", "Симптом", "urine-exam", [
                ["neg", "отрицательный"], ["left", "слева +"], ["right", "справа +"], ["both", "с обеих сторон"],
            ]),
        ]),
        G("face", "Отёки лица", [
            R("face_edema", "Отёки", "urine-exam", [
                ["none", "нет"], ["mild", "лёгкие"], ["mod", "умеренные"], ["severe", "резко выраженные"],
            ]),
        ]),
        L("note", "Комментарий", "text", "urine-exam"),
    ], "urine-exam"),
    E("neuro_exam", "neuro", "Неврологический скрининг", [
        G("meningeal", "Менингеальные знаки", [
            R("meningeal", "Знаки", "neuro-exam", [
                ["none", "нет"], ["doubt", "сомнительные"], ["pos", "положительные"], ["severe", "резко положительные"],
            ]),
        ]),
        G("strength", "Сила", [
            R("power", "Сила", "neuro-exam", [
                ["equal", "симметрична"], ["weak_l", "слабее слева"], ["weak_r", "слабее справа"], ["para", "нижний парапарез"],
            ]),
        ]),
        G("romberg", "Проба Ромберга", [
            R("romberg", "Результат", "neuro-exam", [
                ["stable", "устойчив"], ["sway", "покачивание"], ["fall", "падает"],
            ]),
        ]),
        G("pupils", "Зрачки", [
            R("pupils", "Зрачки", "neuro-exam", [
                ["equal", "равные, реакция есть"], ["unequal", "анизокория"], ["pin", "узкие"], ["wide", "широкие"],
            ]),
        ]),
        L("note", "Комментарий", "text", "neuro-exam"),
    ], "neuro-exam"),
    E("msk_exam", "msk", "Опорно-двигательная", [
        G("joints", "Суставы", [
            // Боль → внешний вид → локальный осмотр (как в карточке диагноза; «Общее» — другие слайдеры).
            L("pain_joint", "Боль в суставе / артралгия", "check", "msk-exam"),
            L("pain_sudden", "Внезапная / острая боль", "check", "msk-exam"),
            L("pain_night", "Ночная боль / усиливается ночью", "check", "msk-exam"),
            L("pain_move", "Боль при движении", "check", "msk-exam"),
            L("pain_load", "Боль при нагрузке", "check", "msk-exam"),
            L("pain_rest", "Боль в покое", "check", "msk-exam"),
            L("swelling", "Отёк / припухлость", "check", "msk-exam"),
            L("redness", "Сустав красный", "check", "msk-exam"),
            L("crepitus", "Крепитация / хруст", "check", "msk-exam"),
            L("deformity", "Деформация сустава", "check", "msk-exam"),
            L("hypermobility", "Гипермобильность", "check", "msk-exam"),
            L("effusion", "Выпот / гемартроз (подозрение)", "check", "msk-exam"),
            L("contracture", "Контрактура", "check", "msk-exam"),
            L("mtp1", "1 ПФС стопы (боль / воспаление)", "check", "msk-exam"),
            L("tophi", "Тофусы / узлы", "check", "msk-exam"),
            L("pain", "Болезненность при пальпации", "check", "msk-exam"),
            L("heat", "Сустав горячий", "check", "msk-exam"),
            R("rom", "Объём движений", "msk-exam", [
                ["full", "полный"], ["mild", "слегка ограничен"], ["mod", "умеренно ограничен"], ["severe", "резко ограничен"],
            ]),
        ]),
        G("bones", "Кости", [
            L("pain_bone", "Боль в костях", "check", "msk-exam"),
            L("bone_tender", "Болезненность кости при пальпации", "check", "msk-exam"),
            L("bone_deformity", "Деформация / утолщение кости", "check", "msk-exam"),
            L("low_trauma_fx", "Переломы при малой травме (анамнез / клиника)", "check", "msk-exam"),
            R("shape", "Осанка / форма", "msk-exam", [
                ["normal", "без особенностей"], ["kyphosis", "кифоз"], ["scoliosis", "сколиоз"], ["other", "другое"],
            ]),
        ]),
        L("note", "Комментарий", "text", "msk-exam"),
    ], "msk-exam"),
    E("neuro_foot", "neuro", "Стопный невростатус", [
        G("sensory", "Чувствительность", [
            R("monofilament", "Монофиламент 10 г", "neuro-foot", [
                ["ok", "сохранена"], ["reduced", "снижена"], ["absent", "отсутствует"],
            ]),
            R("vibration", "Вибрация 128 Гц", "neuro-foot", [
                ["ok", "сохранена"], ["reduced", "снижена"], ["absent", "отсутствует"],
            ]),
        ]),
        G("reflex", "Рефлексы и стопа", [
            R("achilles", "Ахиллов рефлекс", "neuro-foot", [
                ["ok", "есть"], ["reduced", "снижен"], ["absent", "нет"],
            ]),
            L("deformity", "Деформация / мозоли", "check", "neuro-foot"),
            L("ulcer", "Язва / трещины", "check", "neuro-foot"),
            L("dry_skin", "Сухая кожа стоп", "check", "neuro-foot"),
            L("infection", "Признаки инфекции стопы", "check", "neuro-foot"),
        ]),
        L("note", "Комментарий", "text", "neuro-foot"),
    ], "neuro-foot"),
    E("gyn_exam", "gyn", "Гинекологический осмотр", [
        G("vulva", "Вульва и влагалище", [
            L("atrophy", "Атрофия слизистой", "check", "gyn-exam"),
            L("pallor", "Бледность / истончение", "check", "gyn-exam"),
            L("folds_lost", "Утрата складчатости", "check", "gyn-exam"),
            L("labia_shrink", "Уменьшение малых половых губ", "check", "gyn-exam"),
            L("caruncle", "Карункул уретры", "check", "gyn-exam"),
            L("prolapse", "Пролапс / опущение", "check", "gyn-exam"),
        ]),
        G("uterus", "Матка и придатки", [
            R("uterus", "Матка (бимануально)", "gyn-exam", [
                ["normal", "без особенностей"], ["enlarged", "увеличена"], ["nodular", "бугристая / миома"], ["tender", "болезненная"],
            ]),
            R("pelvic_floor", "Сила тазового дна", "gyn-exam", [
                ["ok", "достаточная"], ["weak", "снижена"], ["paradox", "парадокс при натуживании"],
            ]),
        ]),
        L("note", "Комментарий", "text", "gyn-exam"),
    ], "gyn-exam"),
    E("breast_exam", "gyn", "Осмотр молочных желёз", [
        G("look", "Осмотр", [
            L("asymmetry", "Асимметрия / увеличение", "check", "breast-exam"),
            L("skin_retract", "Втяжение кожи / соска", "check", "breast-exam"),
            L("nipple_discharge", "Выделения из соска", "check", "breast-exam"),
        ]),
        G("palp", "Пальпация", [
            L("diffuse", "Диффузная уплотнённость", "check", "breast-exam"),
            L("cyst", "Подвижные кисты", "check", "breast-exam"),
            L("nodule", "Локальное уплотнение", "check", "breast-exam"),
            L("tender", "Болезненность", "check", "breast-exam"),
            L("cyclic", "Связь с циклом", "check", "breast-exam"),
        ]),
        L("note", "Комментарий", "text", "breast-exam"),
    ], "breast-exam"),
    E("androl_exam", "androl", "Андрологический осмотр", [
        G("dre", "ПРИ", [
            R("prostate", "Простата", "androl-exam", [
                ["normal", "не увеличена"], ["enlarged_smooth", "увеличена, гладкая"], ["nodular", "узел / бугристость"], ["tender", "болезненная"],
            ]),
        ]),
        G("other", "Прочее", [
            L("gynecomastia", "Гинекомастия", "check", "androl-exam"),
            L("varicocele", "Варикоцеле (осмотр)", "check", "androl-exam"),
        ]),
        L("note", "Комментарий", "text", "androl-exam"),
    ], "androl-exam"),
    E("oral_exam", "oral", "Осмотр полости рта", [
        G("teeth", "Зубы", [
            L("caries", "Кариес / полость", "check", "oral-exam"),
            L("white_spot", "Белое пятно эмали", "check", "oral-exam"),
            L("plaque", "Налёт / плохая гигиена", "check", "oral-exam"),
            L("sensitivity", "Чувствительность зубов", "check", "oral-exam"),
        ]),
        G("gums", "Дёсны и слизистая", [
            L("bleeding", "Кровоточивость дёсен", "check", "oral-exam"),
            L("recession", "Рецессия десны", "check", "oral-exam"),
            L("xerostomia", "Сухость во рту", "check", "oral-exam"),
            L("candida", "Кандидоз / налёт", "check", "oral-exam"),
            L("halitosis", "Галитоз", "check", "oral-exam"),
        ]),
        L("note", "Комментарий", "text", "oral-exam"),
    ], "oral-exam"),
    E("eye_exam", "eye", "Офтальмологический осмотр", [
        G("front", "Передний отдел", [
            L("redness", "Покраснение глаза", "check", "eye-exam"),
            L("pain", "Боль в глазу", "check", "eye-exam"),
            L("cataract", "Помутнение хрусталика", "check", "eye-exam"),
            L("rubeosis", "Рубеоз радужки", "check", "eye-exam"),
            L("lid_edema", "Отёк век", "check", "eye-exam"),
        ]),
        G("fundus", "Давление и дно", [
            R("iop", "Внутриглазное давление", "eye-exam", [
                ["normal", "норма"], ["high", "повышено"], ["unknown", "не измерено"],
            ]),
            R("fundus", "Глазное дно", "eye-exam", [
                ["normal", "без особенностей"], ["retinopathy", "ретинопатия"], ["other", "другие находки"], ["unknown", "не смотрели"],
            ]),
        ]),
        L("note", "Комментарий", "text", "eye-exam"),
    ], "eye-exam"),
    E("comp_general", "complaints", "Общие жалобы", [
        G("systemic", "Системные", [
            L("fatigue", "Слабость / утомляемость", "check", "comp-general"),
            L("fever", "Лихорадка / озноб", "check", "comp-general"),
            L("weight_loss", "Потеря веса", "check", "comp-general"),
            L("weight_gain", "Набор веса", "check", "comp-general"),
            L("thirst", "Жажда / полидипсия", "check", "comp-general"),
            L("polyuria", "Полиурия", "check", "comp-general"),
            L("anemia_sx", "Симптомы анемии", "check", "comp-general"),
            L("syncope", "Потеря сознания / судороги", "check", "comp-general"),
        ]),
        L("note", "Комментарий", "text", "comp-general"),
    ], "comp-general"),
    E("comp_lifestyle", "complaints", "Образ жизни", [
        G("habits", "Привычки и режим", [
            L("smoking", "Курение", "check", "comp-lifestyle"),
            L("alcohol", "Алкоголь", "check", "comp-lifestyle"),
            L("low_activity", "Низкая физическая активность", "check", "comp-lifestyle"),
            L("short_sleep", "Недосып / короткий сон", "check", "comp-lifestyle"),
            L("sweet_drinks", "Сладкие напитки часто", "check", "comp-lifestyle"),
            L("diet", "Особенности питания", "check", "comp-lifestyle"),
            L("stress", "Хронический стресс", "check", "comp-lifestyle"),
        ]),
        L("note", "Комментарий", "text", "comp-lifestyle"),
    ], "comp-lifestyle"),
    E("comp_resp", "complaints", "Дыхание и ЛОР (жалобы)", [
        G("airway", "Дыхание и нос", [
            L("cough", "Кашель", "check", "comp-resp"),
            L("sneeze", "Чихание", "check", "comp-resp"),
            L("nasal", "Заложенность / насморк", "check", "comp-resp"),
            L("epistaxis", "Носовое кровотечение", "check", "comp-resp"),
            L("snore", "Храп / дневная сонливость", "check", "comp-resp"),
            L("sore_throat", "Боль в горле / осиплость", "check", "comp-resp"),
            L("smell_taste", "Нарушение вкуса / обоняния", "check", "comp-resp"),
            L("swallow", "Нарушение глотания", "check", "comp-resp"),
        ]),
        L("note", "Комментарий", "text", "comp-resp"),
    ], "comp-resp"),
    E("comp_cardio", "complaints", "Сердце и сосуды (жалобы)", [
        G("cx", "Жалобы", [
            L("chest_pain", "Боль / дискомфорт в груди", "check", "comp-cardio"),
            L("palpitations", "Сердцебиение", "check", "comp-cardio"),
            L("claudication", "Боль в ногах при ходьбе / стоянии", "check", "comp-cardio"),
        ]),
        L("note", "Комментарий", "text", "comp-cardio"),
    ], "comp-cardio"),
    E("comp_abd", "complaints", "Живот и пищеварение (жалобы)", [
        G("gi", "ЖКТ", [
            L("nausea", "Тошнота / рвота", "check", "comp-abd"),
            L("heartburn", "Изжога / рефлюкс", "check", "comp-abd"),
            L("abd_pain", "Боль в животе", "check", "comp-abd"),
            L("bloating", "Вздутие", "check", "comp-abd"),
            L("constipation", "Запор", "check", "comp-abd"),
            L("diarrhea", "Диарея", "check", "comp-abd"),
            L("appetite", "Изменение аппетита", "check", "comp-abd"),
            L("early_satiety", "Раннее насыщение", "check", "comp-abd"),
            L("hemorrhoid_sx", "Жалобы при геморрое", "check", "comp-abd"),
        ]),
        L("note", "Комментарий", "text", "comp-abd"),
    ], "comp-abd"),
    E("comp_urine", "complaints", "Мочевыделение (жалобы)", [
        G("void", "Мочеиспускание", [
            L("frequency", "Частые позывы", "check", "comp-urine"),
            L("urgency", "Ургентность", "check", "comp-urine"),
            L("nocturia", "Никтурия", "check", "comp-urine"),
            L("weak_stream", "Слабая струя", "check", "comp-urine"),
            L("incomplete", "Неполное опорожнение", "check", "comp-urine"),
            L("incontinence", "Недержание", "check", "comp-urine"),
            L("oliguria", "Мало мочи / олигурия", "check", "comp-urine"),
            L("retention", "Задержка мочи", "check", "comp-urine"),
            L("foam", "Пенистая моча", "check", "comp-urine"),
            L("uti_recur", "Повторные ИМП (жалоба/анамнез)", "check", "comp-urine"),
            L("ed", "Эректильная дисфункция", "check", "comp-urine"),
        ]),
        L("note", "Комментарий", "text", "comp-urine"),
    ], "comp-urine"),
    E("comp_skin", "complaints", "Кожа (жалобы)", [
        G("sx", "Жалобы", [
            L("itch", "Зуд", "check", "comp-skin"),
            L("burn", "Жжение кожи", "check", "comp-skin"),
            L("irritation", "Раздражение после трения", "check", "comp-skin"),
        ]),
        L("note", "Комментарий", "text", "comp-skin"),
    ], "comp-skin"),
    E("comp_neuro", "complaints", "Неврология и боль (жалобы)", [
        G("sx", "Жалобы", [
            L("headache", "Головная боль", "check", "comp-neuro"),
            L("dizziness", "Головокружение", "check", "comp-neuro"),
            L("chronic_pain", "Хроническая боль (>3 мес)", "check", "comp-neuro"),
            L("neuropathic", "Жгучая / стреляющая / онемение", "check", "comp-neuro"),
            L("allodynia", "Аллодиния / гипералгезия", "check", "comp-neuro"),
            L("tremor", "Тремор", "check", "comp-neuro"),
            L("memory", "Нарушение памяти / когниции", "check", "comp-neuro"),
        ]),
        L("note", "Комментарий", "text", "comp-neuro"),
    ], "comp-neuro"),
    E("comp_gyn", "complaints", "Женское здоровье (жалобы)", [
        G("sx", "Жалобы", [
            L("dyspareunia", "Боль при половом акте", "check", "comp-gyn"),
            L("dryness", "Сухость влагалища", "check", "comp-gyn"),
            L("vulvar_burn", "Жжение / зуд вульвы", "check", "comp-gyn"),
            L("menses_pain", "Менструальная боль", "check", "comp-gyn"),
            L("menses_heavy", "Обильные менструации", "check", "comp-gyn"),
            L("pelvic_heaviness", "Тяжесть / давление внизу живота", "check", "comp-gyn"),
            L("mastalgia", "Масталгия", "check", "comp-gyn"),
            L("pms", "ПМС-симптомы", "check", "comp-gyn"),
            L("infertility", "Бесплодие / выкидыши (анамнез)", "check", "comp-gyn"),
        ]),
        L("note", "Комментарий", "text", "comp-gyn"),
    ], "comp-gyn"),
    E("comp_psych", "complaints", "Настроение и сон (жалобы)", [
        G("sx", "Жалобы", [
            L("anxiety", "Тревога / раздражительность", "check", "comp-psych"),
            L("depression", "Сниженное настроение", "check", "comp-psych"),
            L("insomnia", "Бессонница / нарушения сна", "check", "comp-psych"),
            L("suicidality", "Суицидальные мысли", "check", "comp-psych"),
            L("catastrophizing", "Катастрофизация боли", "check", "comp-psych"),
        ]),
        L("note", "Комментарий", "text", "comp-psych"),
    ], "comp-psych"),
    E("comp_eye", "complaints", "Зрение (жалобы)", [
        G("sx", "Жалобы", [
            L("blur", "Снижение остроты зрения", "check", "comp-eye"),
            L("floaters", "Мушки / плавающие пятна", "check", "comp-eye"),
            L("metamorphopsia", "Искажение линий", "check", "comp-eye"),
            L("night", "Ухудшение ночного зрения", "check", "comp-eye"),
            L("curtain", "«Занавес» в поле зрения", "check", "comp-eye"),
            L("diplopia", "Двоение", "check", "comp-eye"),
            L("halos", "Ореолы / щурение", "check", "comp-eye"),
        ]),
        L("note", "Комментарий", "text", "comp-eye"),
    ], "comp-eye"),
    E("other_exam", "other", "Локальный статус и прочее", [
        G("local", "Локальный статус", [
            R("local_findings", "Находки", "other-exam", [
                ["none", "без особенностей"], ["yes", "есть находки"],
            ]),
        ]),
        G("misc", "Прочее", [
            R("other_findings", "Находки", "other-exam", [
                ["none", "нет"], ["yes", "есть"],
            ]),
        ]),
        L("note", "Комментарий", "text", "other-exam"),
    ], "other-exam"),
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
