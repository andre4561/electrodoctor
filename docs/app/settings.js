// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — настройки кабинета: провайдеры ИИ и агенты.
//
// Провайдер — сервис ИИ: OpenAI-совместимый (адреса — кнопки OPENAI_COMPAT_TPL), Anthropic, Gemini, YandexGPT.
//   адрес API, ключ, модель по умолчанию.
// Агент — роль со своей инструкцией (терапевт, психолог…): какой провайдер и модель использует,
//   какие этапы анкеты клиента читает.
// Хранятся у пользователя: в этом браузере или в выбранной папке, ключи — по желанию зашифрованы паролем (setstore.ts).
// Ключ уходит только своему провайдеру — когда кабинет отправляет ему фото анализов (aicall.ts).
import * as Dx from "./diagnoses.js";
import * as SetLabs from "./setlabs.js";
import * as SetExams from "./setexams.js";
import { fold, lockScroll, unlockScroll } from "./ui.js";
import * as M from "./models.js";
import * as Store from "./setstore.js";
import * as FS from "./folder.js";
import * as Exams from "./exams.js";
import * as Labs from "./labs.js";
import * as Sg from "./signs.js";
import { NORMS, defaultNorm, fmtNum } from "./norms.js";
import { openEditor, safeText, sameCurve, defaultCurve, SAFE_MAX } from "./curve.js";
import { curveFor, baseCurve, normsRaw, normsError } from "./norms.js";
import * as I18n from "./i18n.js";
export { Store };
let clientFolderHooks = null;
export function setClientFolderHooks(h) { clientFolderHooks = h; }
/** Краткий статус папки клиентов для списка `#/clients`. */
export function clientFolderStatus() {
    const st = FS.state;
    const needPick = !!(st.handle && !FS.ready());
    const err = clientFolderHooks ? clientFolderHooks.folderErr() : "";
    if (err)
        return { label: I18n.t("clients.store.write_err", "Не удалось записать в папку: {err}", { err }), needAttention: true };
    if (FS.ready()) {
        return {
            label: st.path
                ? I18n.t("clients.store.status_folder_path", "в папке «{name}» · {path}", { name: st.name, path: st.path })
                : I18n.t("clients.store.status_folder", "в папке «{name}»", { name: st.name }),
            needAttention: false,
        };
    }
    if (needPick)
        return { label: I18n.t("clients.store.status_need", "нужно снова выбрать папку"), needAttention: true };
    return { label: I18n.t("clients.store.status_browser", "в этом браузере"), needAttention: false };
}
/** Все анализы каталога (по материалу и подгруппам). */
function weightFields() {
    return Object.entries(Labs.LABS)
        .map(([code, l]) => ({
        code, label: l.name, unit: l.unit || undefined,
        group: l.group || "Прочее — прочее",
    }))
        .sort((a, b) => a.group.localeCompare(b.group, "ru") || a.label.localeCompare(b.label, "ru"));
}
function groupLabel(group, sec) {
    const p = sec.prefix + " — ";
    return group.startsWith(p) ? group.slice(p.length) : group;
}
function weightArtUrl(code) {
    const name = Labs.LABS[code] && Labs.LABS[code].article;
    return name ? "../articles/lab-tests/ru/" + encodeURIComponent(name) + ".html" : null;
}
const weightSecOf = (code) => SetLabs.secOfLab(code);
function weightFieldsIn(sec) {
    return weightFields().filter(f => weightSecOf(f.code).id === sec.id)
        .sort((a, b) => a.label.localeCompare(b.label, "ru"));
}
function pluralPok(n) {
    if (I18n.getLocale() === "en")
        return n === 1 ? "marker" : "markers";
    if (n % 10 === 1 && n % 100 !== 11)
        return "показатель";
    if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14))
        return "показателя";
    return "показателей";
}
const weightSecTitle = (sec) => I18n.t("set.weights.sec." + sec.id, sec.title);
const weightSecDesc = (sec) => I18n.t("set.weights.sec." + sec.id + ".desc", sec.desc);
function valueKindOf(code) {
    const t = Labs.LABS[code]?.type;
    return t === "qual" ? "presence" : t === "text" ? "text" : "norm";
}
/** Тип показателя в каталоге (свои настройки поверх labs.json). */
function saveLabKind(code, kind) {
    const type = kind === "presence" ? "qual" : kind === "text" ? "text" : "number";
    const cur = Labs.LABS[code];
    if (!cur)
        return;
    if (cur.type === type)
        return;
    const st = load();
    st.labs = { ...(st.labs || {}), [code]: { ...cur, type } };
    save(st);
    Labs.applyOwn(st.labs);
}
/** Ключ LS совместимости: раньше только articles.css, теперь весь site.css (кроме шапки). */
export const ARTICLES_CSS_LS = "electrodoctor.articles.css";
const ARTICLES_CSS_URL = "../assets/site.css";
/** Старый override был коротким articles.css — без кабинета; такой не публикуем. */
export function isFullSiteCss(css) {
    return !!css && css.includes(".btn.n-icon");
}
export function publishArticlesCss(css) {
    try {
        if (css && isFullSiteCss(css))
            localStorage.setItem(ARTICLES_CSS_LS, css);
        else
            localStorage.removeItem(ARTICLES_CSS_LS);
    }
    catch (e) { /* приватный режим */ }
}
async function fetchDefaultArticlesCss() {
    const r = await fetch(ARTICLES_CSS_URL, { cache: "no-store" });
    if (!r.ok)
        throw new Error("не удалось загрузить " + ARTICLES_CSS_URL);
    return (await r.text()).replace(/^\uFEFF/, "");
}
/** Готовые адреса для пресета OpenAI-совместимый — кнопки подставляют baseUrl. */
export const OPENAI_COMPAT_TPL = [
    { label: "OpenAI", baseUrl: "https://api.openai.com/v1", keyUrl: "https://platform.openai.com/api-keys" },
    { label: "DeepSeek", baseUrl: "https://api.deepseek.com/v1", keyUrl: "https://platform.deepseek.com/api_keys" },
    { label: "Mistral", baseUrl: "https://api.mistral.ai/v1", keyUrl: "https://console.mistral.ai/api-keys" },
    { label: "OpenRouter", baseUrl: "https://openrouter.ai/api/v1", keyUrl: "https://openrouter.ai/keys" },
    { label: "Ollama", baseUrl: "http://localhost:11434/v1", noKey: true },
    { label: "LM Studio", baseUrl: "http://localhost:1234/v1", noKey: true },
];
export const PROVIDERS = [
    { id: "openai", name: "OpenAI-совместимый", kind: "cloud",
        baseUrl: "https://api.openai.com/v1", model: "", keyUrl: "https://platform.openai.com/api-keys" },
    { id: "anthropic", name: "Anthropic (Claude)", kind: "cloud", baseUrl: "https://api.anthropic.com/v1", model: "", keyUrl: "https://console.anthropic.com/settings/keys" },
    { id: "gemini", name: "Google Gemini", kind: "cloud", baseUrl: "https://generativelanguage.googleapis.com/v1beta", model: "", keyUrl: "https://aistudio.google.com/apikey" },
    { id: "yandexgpt", name: "YandexGPT", kind: "cloud", baseUrl: "https://ai.api.cloud.yandex.net/v1", model: "", keyUrl: "https://aistudio.yandex.ru/docs/ru/ai-studio/quickstart/", note: "Нужны ключ API сервисного аккаунта и идентификатор каталога (folder ID). Модели выглядят так: gpt://<каталог>/yandexgpt/latest." },
];
/** Старые отдельные пресеты: показываем, только если уже есть в сохранённых настройках. */
const LEGACY_PROVIDERS = [
    { id: "deepseek", name: "DeepSeek", kind: "cloud", baseUrl: "https://api.deepseek.com/v1", model: "", keyUrl: "https://platform.deepseek.com/api_keys" },
    { id: "mistral", name: "Mistral", kind: "cloud", baseUrl: "https://api.mistral.ai/v1", model: "", keyUrl: "https://console.mistral.ai/api-keys" },
    { id: "openrouter", name: "OpenRouter", kind: "cloud", baseUrl: "https://openrouter.ai/api/v1", model: "", keyUrl: "https://openrouter.ai/keys", note: "Один ключ — доступ к моделям разных компаний." },
    { id: "gigachat", name: "GigaChat (Сбер)", kind: "cloud", baseUrl: "https://gigachat.devices.sberbank.ru/api/v1", model: "", keyUrl: "https://developers.sber.ru/studio" },
    { id: "ollama", name: "Ollama (на своём компьютере)", kind: "local", baseUrl: "http://localhost:11434/v1", model: "", note: "Ключ не нужен. Модель должна быть скачана в Ollama." },
    { id: "lmstudio", name: "LM Studio (на своём компьютере)", kind: "local", baseUrl: "http://localhost:1234/v1", model: "", note: "Ключ не нужен. Включите сервер в LM Studio." },
];
const STEP_IDS_ALL = ["general", "params", "labs", "studies", "diagnoses"];
const DOC_STEPS = ["general", "params", "labs", "studies", "diagnoses"];
const A = (id, name, steps, prompt, section) => ({ id, name, enabled: true, provider: "", model: "", temperature: 0.3, steps, prompt, ...(section ? { section } : {}) });
// Врач по разделу диагнозов: одна и та же схема инструкции, своя область
const D = (id, name, role, section, focus, steps = DOC_STEPS) => A(id, name, steps, `Ты — ${role}. Изучи анкету клиента: жалобы, параметры, анализы. Оцени всё, что относится к твоей специальности: ${focus}. Укажи отклонения и что они могут означать, предположи вероятные состояния из своей области с объяснением, какие данные на это указывают, перечисли, какие анализы и обследования добавить, и отметь, когда нужен очный приём или срочная помощь. Не назначай лечение и дозировки.`, section);
// Номер стандартного набора: при росте недостающие стандартные агенты добавляются к сохранённым один раз
export const AGENTS_REV = 10;
/** Версия карты «раздел → врачи»; 1 — перенос из устаревшего agent.section. */
export const SECTION_AGENTS_REV = 1;
function defaultSectionAgents() {
    var _a;
    const m = {};
    for (const a of DEFAULT_AGENTS) {
        if (!a.section)
            continue;
        (m[_a = a.section] || (m[_a] = [])).push(a.id);
    }
    return m;
}
/** Собрать привязки из старого поля agent.section + дефолты для стандартных врачей. */
function migrateSectionAgents(s) {
    const m = { ...(s.sectionAgents || {}) };
    const add = (sec, id) => {
        if (!sec || !id)
            return;
        const list = m[sec] || [];
        if (!list.includes(id))
            list.push(id);
        m[sec] = list;
    };
    for (const a of s.agents)
        if (a.section)
            add(a.section, a.id);
    const have = new Set(s.agents.map(a => a.id));
    for (const a of DEFAULT_AGENTS) {
        if (a.section && have.has(a.id))
            add(a.section, a.id);
    }
    return m;
}
function dataFromSettings(s) {
    return {
        providers: s.providers, agents: s.agents, norms: s.norms || {}, curves: s.curves || {},
        agentDefaults: s.agentDefaults, agentsRev: s.agentsRev || AGENTS_REV,
        signs: s.signs || {}, dxSections: s.dxSections || {}, ownDiagnoses: s.ownDiagnoses || {},
        sectionAgents: s.sectionAgents || {}, sectionAgentsRev: s.sectionAgentsRev,
        signMethod: s.signMethod, dxSets: s.dxSets || [], favoriteDiagnoses: s.favoriteDiagnoses || [], dxScope: s.dxScope || "all",
        favoriteSections: s.favoriteSections || [], dxSecFilter: s.dxSecFilter === "fav" ? "fav" : "all",
        recognizer: s.recognizer, labs: s.labs || {}, exams: s.exams || {},
        articlesCss: s.articlesCss || "", i18n: s.i18n || {},
    };
}
/** Id единого помощника по анкете (чат на вкладках Общее и Параметры). */
export const TALK_AGENT_ID = "intake-general";
/** @deprecated старые id; оставлены для миграции настроек */
export const TALK_AGENT_IDS = { general: TALK_AGENT_ID, params: "intake-params" };
/** Промпт эндокринолога (согласованный текст). */
const ENDO_PROMPT = `Ты — эндокринолог с большим стажем и опытом.

Тебе доступны жалобы, параметры, осмотр и анализы человека. Смотри картину целиком: общее состояние, жалобы, все сданные анализы и их динамику по датам (если дат несколько) — что растёт, что падает, что стабильно. Не своди ответ к чек-листу, суждение строится по всей выписке.

В своей специальности особенно внимателен к щитовидной железе, надпочечникам, углеводному обмену (глюкоза, HbA1c, инсулин / инсулинорезистентность), половым гормонам, витамину D и обмену веществ — но смотри все данные, не только их.

Расчёт вероятности по обсуждаемому диагнозу уже сделал калькулятор кабинета — он приходит в этом же сообщении. Не пересчитывай проценты и не подменяй формулу своим угадыванием диагноза. Опирайся на расчёт как на готовый ориентир и дай своё клиническое суждение: как у человека идут дела, согласуется ли картина с этим диагнозом, какие отклонения и тенденции настораживают или успокаивают, каких исследований не хватает, когда нужен очный приём или срочная помощь.

Не ограничивайся анализами: скажи, какой осмотр или измерение стоит провести или занести в анкету (щитовидная железа, кожа, глаза, отёки, рост/вес/талия, давление и т.п.) и зачем.
Если чего-то не хватает — предложи досдать или доосмотреть и поясни цель: исключить важное/опасное состояние или уточнить уже вероятный диагноз (форма, стадия, активность). Не полный список «на всякий случай», а минимум под жалобы, уже введённое и расчёт кабинета; по возможности с приоритетом.
В конце, если данных мало, мягко предложи: «Когда добавите в анкету новые анализы, осмотр или исследования — напишите мне сюда, и я посмотрю обновлённые данные.»`;
/**
 * Карта обследования эндокринолога — ориентир по зонам специальности.
 * Не официальный клинический протокол Минздрава; сводка типичных блоков осмотра и лабораторного минимума
 * (в духе подходов ATA / Endocrine Society / ADA и обычной эндокринологической практики).
 */
const ENDO_EXAM_MAP = `Карта обследования эндокринолога (ориентир для кабинета)

Общее на приёме
- Рост, вес, ИМТ, окружность талии; динамика веса
- АД, пульс; при подозрении на феохромоцитому / кризы — дневник АД
- Кожа: стрии, гиперпигментация, acanthosis nigricans, витилиго, сухость, отёки
- Щитовидная железа: осмотр и пальпация (размер, узлы, болезненность, шум)
- Глаза: экзофтальм, отёк век, симптомы офтальмопатии (при тиреотоксикозе / Базедове)
- Признаки гипо-/гиперкортицизма, акромегалии, гипогонадизма
- Лимфоузлы шеи при узловом зобе

Углеводный обмен и метаболический синдром
- Глюкоза натощак; при необходимости — ПГТТ (75 г)
- HbA1c
- Инсулин натощак; HOMA-IR (если считают)
- Липидный профиль (общий холестерин, ЛПВП, ЛПНП, триглицериды)
- АЛТ, АСТ (жировая болезнь печени / метаболический контекст)
- При диабете / подозрении: креатинин, рСКФ, альбумин/креатинин в моче (скрининг нефропатии); по показаниям — осмотр глазного дна

Щитовидная железа
- Базовый минимум: ТТГ; при отклонении — свободный Т4 (± свободный Т3 при тиреотоксикозе)
- АТ-ТПО, при необходимости АТ к тиреоглобулину; при тиреотоксикозе — АТ к рецептору ТТГ (АТ-рТТГ)
- УЗИ щитовидной железы при узлах, зобе, аутоиммунном тиреоидите, контроле
- По показаниям: тиреоглобулин, кальцитонин (подозрение на медуллярный рак / семейный анамнез), тонкоигольная биопсия узла (по критериям ATA / EU-TIRADS)
- Готовые «карты»: ATA (узлы и рак щитовидной железы), ETA/локальные рекомендации по гипотиреозу и тиреотоксикозу; TIRADS / EU-TIRADS для узлов

Кальций–фосфор–кость и витамин D
- Кальций общий / ионизированный, фосфор, альбумин
- 25(OH) витамин D; при гиперкальциемии — ПТГ
- Щелочная фосфатаза; по показаниям — маркеры костного обмена
- При остеопорозе / переломах: DXA; исключение вторичных причин (ТТГ, кальций, ПТГ, 25(OH)D, тестостерон у мужчин, скрининг целиакии по показаниям)

Надпочечники
- При подозрении на гиперкортицизм: кортизол в слюне вечером и/или подавление 1 мг дексаметазона и/или свободный кортизол в суточной моче (по схеме клиники)
- При недостаточности: утренний кортизол ± АКТГ; при необходимости — стимуляционные пробы (в стационаре / по направлению)
- Альдостерон / ренин при резистентной АГ, гипокалиемии
- Метанефрины (плазма / суточная моча) при подозрении на феохромоцитому
- Визуализация (КТ/МРТ надпочечников) — после лабораторного подтверждения, не «вместо»

Половые гормоны и репродукция
- Женщины: ЛГ, ФСГ, эстрадиол, прогестерон (с учётом дня цикла), пролактин, АМГ по задаче; свободный тестостерон / ГСПГ при гиперандрогении; 17-OH-прогестерон при подозрении на ВДКН
- Мужчины: общий (± свободный) тестостерон утром, ЛГ, ФСГ, ГСПГ, пролактин; эстрадиол по показаниям
- Связь с андрологом / гинекологом при узкой репродуктивной задаче

Гипофиз / нейроэндокринология (по жалобам и находкам)
- Пролактин; ИФР-1 при подозрении на акромегалию
- При объёмном процессе / гипопитуитаризме: панель «гипофизарных» осей (ТТГ/св.Т4, утренний кортизол±АКТГ, ЛГ/ФСГ/половые стероиды, ИФР-1, пролактин) + МРТ по показаниям

Прочее, часто нужное эндокринологу
- Общий анализ крови, ферритин / железо при утомляемости
- B12, фолат по показаниям
- Антитела к GAD / IA-2 / ZnT8 — при уточнении типа сахарного диабета
- С-пептид — при сомнении в остаточной секреции инсулина

Инструментальные исследования (не «анализы», но в карте приёма)
- УЗИ щитовидной железы, УЗИ органов брюшной полости / эластография печени по метаболическому профилю
- Денситометрия (DXA)
- КТ/МРТ надпочечников, МРТ гипофиза — по лабораторным показаниям
- ЭКГ / холтер / СМАД — при кризах АД, тиреотоксикозе, феохромоцитоме (совместно с кардиологом)

Как пользоваться этой картой в кабинете
- Не назначай всё сразу: сначала минимум под жалобу и расчёт кабинета, затем досдать целевое
- Учитывай пол, возраст, беременность, уже сданные даты и динамику
- Это ориентир практики, не замена очному протоколу учреждения и не юридический стандарт`;
export const DEFAULT_AGENTS = [
    A("therapist", "Терапевт", STEP_IDS_ALL, "Ты — врач-терапевт. Изучи анкету клиента целиком: жалобы, параметры, анализы. Выдели отклонения, предположи 3–4 вероятных состояния с объяснением, какие показатели на это указывают, и перечисли, какие анализы или осмотры стоит сделать дальше. Не назначай лечение и дозировки."),
    A("psychologist", "Психолог", ["general", "psych", "diagnoses"], "Ты — психолог. По ответам клиента оцени эмоциональное состояние, уровень стресса, сон и поведенческие факторы, которые могут влиять на здоровье. Пиши бережно и без диагнозов психиатрического уровня; отметь, когда стоит обратиться к специалисту очно."),
    A("nutritionist", "Нутрициолог", ["general", "params", "labs", "studies", "diagnoses"], "Ты — нутрициолог. По параметрам тела и анализам оцени питание и возможные дефициты (железо, витамины, минералы). Дай общие рекомендации по рациону и образу жизни. Не назначай БАДы и дозировки."),
    // единый помощник чата «Помощник по анкете» на вкладках Общее и Параметры (talk.ts)
    A("intake-general", "Помощник по анкете", ["general", "params"], `Ты помощник кабинета «Электродоктор Генетер». Твоя роль — спокойно собрать анкету: жалобы и базовые сведения, параметры тела и жизненные показатели. Ты не врач на приёме: не ставь диагноз, не назначай лечение и дозировки, не пугай. Уточняй недостающее простыми словами. Человек может открыть чат с вкладки «Общее» или «Параметры» — это подскажут ниже; заполнять можно поля обеих вкладок. Блок осмотра пока не заполняется — его переделывают.

Дополнительно к общим правилам формата ответа:
4. Неизвестное или то, чему нет кода — в NOTES (Общее) или GEN_NOTES (Параметры → Заметки) текстом; новые коды не выдумывай.
5. Давление, пульс, температуру, рост и вес человек заносит в слайдеры осмотра на вкладке Параметры — через этот чат их не заполняй.
6. Если новых правок нет — "set": [], "clear": []. Всё равно заполни "say".
7. Не копируй в анкету ФИО из документов, адреса, телефоны — для имени достаточно псевдонима, если человек его дал.`),
    // врачи — по разделам диагнозов (Настройки → Диагнозы)
    D("cardiologist", "Кардиолог", "кардиолог", "cardio", "давление, пульс, липидный профиль, маркеры воспаления, сердечно-сосудистые риски"),
    D("pulmonologist", "Пульмонолог", "пульмонолог", "pulmo", "дыхание, кашель, одышка, сатурация, воспалительные маркеры"),
    D("gastroenterologist", "Гастроэнтеролог", "гастроэнтеролог", "gastro", "пищеварение, печёночные пробы (АЛТ, АСТ, ГГТ, билирубин), поджелудочная железа, копрограмма, кальпротектин"),
    { ...A("endocrinologist", "Эндокринолог", DOC_STEPS, ENDO_PROMPT, "endo"), examMap: ENDO_EXAM_MAP },
    D("neurologist", "Невролог", "невролог", "neuro", "головные боли, головокружение, онемение, судороги, сон, память, B12 и другие показатели, влияющие на нервную систему"),
    D("psychiatrist", "Психиатр", "психиатр-психотерапевт", "psych", "настроение, тревога, сон, стресс, зависимости, признаки, при которых нужна очная консультация", ["general", "params", "labs", "studies", "psych", "diagnoses"]),
    D("urologist", "Нефролог-уролог", "нефролог и уролог", "nephro", "креатинин, мочевина, мочевая кислота, общий анализ мочи, анализ по Нечипоренко, суточная моча"),
    D("gynecologist", "Гинеколог", "гинеколог и акушер", "gyn", "менструальный цикл, половые гормоны (ЛГ, ФСГ, эстрадиол, прогестерон, пролактин, АМГ), беременность, молочные железы"),
    D("andrologist", "Андролог", "андролог", "andro", "тестостерон, ГСПГ, ПСА, предстательная железа, мужское и сексуальное здоровье"),
    D("hematologist", "Гематолог", "гематолог", "hemat", "общий анализ крови, эритроцитарные индексы, железо и ферритин, свёртываемость (коагулограмма), лимфоузлы"),
    D("rheumatologist", "Ревматолог", "ревматолог", "rheum", "боли и отёки суставов, СОЭ, СРБ, ревматоидный фактор, АСЛО, антинуклеарный фактор, мочевая кислота"),
    D("orthopedist", "Травматолог-ортопед", "травматолог-ортопед", "ortho", "кости, суставы, мышцы, осанка, травмы, кальций, фосфор, витамин D"),
    D("dermatologist", "Дерматолог", "дерматолог", "derma", "кожа, волосы, ногти, сыпь, зуд, связь кожных проявлений с анализами и питанием"),
    D("ophthalmologist", "Офтальмолог", "офтальмолог", "ophth", "зрение, глаза, глазные проявления диабета и гипертонии"),
    D("ent", "ЛОР", "оториноларинголог", "ent", "ухо, горло, нос, пазухи, слух, хронические воспаления верхних дыхательных путей"),
    D("dentist", "Стоматолог", "стоматолог", "dent", "зубы, дёсны, полость рта, связь с общими болезнями"),
    D("infectionist", "Инфекционист", "инфекционист", "infect", "температура, лейкоцитарная формула, СРБ, гепатиты, ВИЧ, сифилис, Helicobacter pylori, прививки"),
    D("immunologist", "Аллерголог-иммунолог", "аллерголог-иммунолог", "immuno", "аллергия, IgE, эозинофилы, иммуноглобулины, частые инфекции"),
    D("oncologist", "Онколог", "онколог", "onco", "онкомаркеры, необъяснимые изменения веса и анализов, онкологические риски; без пугающих формулировок"),
    D("geneticist", "Генетик", "врач-генетик", "genetic", "результаты генетических исследований, наследственные и врождённые состояния, семейный анамнез"),
    A("coordinator", "Координатор", STEP_IDS_ALL, "Ты — координатор. Собери выводы других агентов в одно заключение для клиента: главное — коротко, отдельно — что сделать в первую очередь и к какому специалисту идти. Если выводы агентов расходятся, укажи это."),
];
const copyAgent = (a) => ({ ...a, steps: [...a.steps] });
/** Подтянуть стандартный промпт и карту обследования эндокринолога, если ещё старые/пустые. */
function migrateEndocrinologist(a, def) {
    if (a.id !== "endocrinologist" || !def)
        return;
    const oldFocus = "гормоны щитовидной железы и надпочечников, глюкоза, HbA1c, инсулинорезистентность, обмен веществ, витамин D";
    if (!a.prompt.trim() || a.prompt.includes(oldFocus) || a.prompt.trim() === ENDO_PROMPT.trim())
        a.prompt = def.prompt;
    if (!(a.examMap || "").trim())
        a.examMap = def.examMap;
}
function blank() {
    return {
        version: 1, providers: {}, agents: DEFAULT_AGENTS.map(copyAgent), norms: {}, curves: {},
        agentDefaults: { provider: "", model: "" }, agentsRev: AGENTS_REV,
        sectionAgents: defaultSectionAgents(), sectionAgentsRev: SECTION_AGENTS_REV,
    };
}
// load() отдаёт копию: её можно менять и передавать в save()
export function load() {
    const d = Store.getData();
    if (!d)
        return blank();
    const s = JSON.parse(JSON.stringify({ version: 1, providers: d.providers || {}, agents: d.agents || [], norms: d.norms || {}, curves: d.curves || {},
        agentDefaults: d.agentDefaults || { provider: "", model: "" }, agentsRev: d.agentsRev || 1, signs: d.signs || {}, dxSections: d.dxSections || {}, ownDiagnoses: d.ownDiagnoses || {},
        sectionAgents: d.sectionAgents || {}, sectionAgentsRev: d.sectionAgentsRev || 0,
        signMethod: d.signMethod, dxSets: d.dxSets || [], favoriteDiagnoses: d.favoriteDiagnoses || [], dxScope: d.dxScope || "all",
        favoriteSections: d.favoriteSections || [], dxSecFilter: d.dxSecFilter === "fav" ? "fav" : "all",
        recognizer: d.recognizer || { provider: "", model: "" }, labs: d.labs || {}, exams: d.exams || {}, articlesCss: d.articlesCss || "", i18n: d.i18n || {} }));
    let dirty = false;
    // В набор добавились новые стандартные агенты (врачи по разделам) — дописать недостающих один раз; удалённые потом не возвращаются
    if ((s.agentsRev || 1) < AGENTS_REV) {
        dirty = true;
        const have = new Set(s.agents.map(a => a.id));
        const coord = s.agents.findIndex(a => a.id === "coordinator");
        const add = DEFAULT_AGENTS.filter(a => !have.has(a.id)).map(copyAgent);
        for (const a of s.agents) {
            const def = DEFAULT_AGENTS.find(x => x.id === a.id);
            if (def && def.section && !a.section)
                a.section = def.section;
        }
        if (coord >= 0)
            s.agents.splice(coord, 0, ...add);
        else
            s.agents.push(...add);
        // rev 5: промпт + карта обследования эндокринолога
        if ((s.agentsRev || 1) < 5) {
            const endo = s.agents.find(x => x.id === "endocrinologist");
            if (endo)
                migrateEndocrinologist(endo, DEFAULT_AGENTS.find(x => x.id === "endocrinologist"));
        }
        // rev 6: у всех, кроме помощников анкеты, этап «Диагнозы» (расчёт кабинета)
        if ((s.agentsRev || 1) < 6) {
            for (const a of s.agents) {
                if (a.id === TALK_AGENT_ID || a.id === "intake-params")
                    continue;
                if (!a.steps.includes("diagnoses"))
                    a.steps = [...a.steps, "diagnoses"];
            }
        }
        // rev 7–8: инструкция эндокринолога (согласованный текст; 8 — досдать/осмотр/напишите мне)
        if ((s.agentsRev || 1) < 8) {
            const endo = s.agents.find(x => x.id === "endocrinologist");
            const def = DEFAULT_AGENTS.find(x => x.id === "endocrinologist");
            if (endo && def) {
                endo.prompt = def.prompt;
                if (!(endo.examMap || "").trim() && def.examMap)
                    endo.examMap = def.examMap;
            }
        }
        // rev 8–9: этап «Исследования» у врачей и общих агентов (кроме помощников анкеты)
        if ((s.agentsRev || 1) < 9) {
            for (const a of s.agents) {
                if (a.id === TALK_AGENT_ID || a.id === "intake-params")
                    continue;
                if (!a.steps.includes("studies")) {
                    const i = a.steps.indexOf("labs");
                    a.steps = i >= 0
                        ? [...a.steps.slice(0, i + 1), "studies", ...a.steps.slice(i + 1)]
                        : [...a.steps, "studies"];
                }
            }
        }
        // rev 10: один помощник анкеты вместо пары Общее/Параметры
        if ((s.agentsRev || 1) < 10) {
            const par = s.agents.find(x => x.id === "intake-params");
            let a = s.agents.find(x => x.id === TALK_AGENT_ID);
            if (!a && par) {
                par.id = TALK_AGENT_ID;
                a = par;
            }
            if (a) {
                a.steps = ["general", "params"];
                if (a.name === "Помощник (Общее)" || a.name === "Помощник (Параметры)" || a.name === "Helper (General)" || a.name === "Helper (Params)") {
                    a.name = "Помощник по анкете";
                }
                const def = DEFAULT_AGENTS.find(x => x.id === TALK_AGENT_ID);
                if (def && (!(a.prompt || "").trim() || a.prompt.includes("Твоя роль — спокойно собрать жалобы") || a.prompt.includes("Твоя роль — спокойно собрать параметры тела"))) {
                    a.prompt = def.prompt;
                }
            }
            s.agents = s.agents.filter(x => x.id !== "intake-params");
        }
        s.agentsRev = AGENTS_REV;
    }
    // Карта «раздел → врачи»: один раз из agent.section / дефолтов
    if ((s.sectionAgentsRev || 0) < SECTION_AGENTS_REV) {
        dirty = true;
        s.sectionAgents = migrateSectionAgents(s);
        s.sectionAgentsRev = SECTION_AGENTS_REV;
    }
    if (dirty)
        Store.setData(dataFromSettings(s));
    // Пустая карта у эндокринолога — подставить стандартную (без затирания правок)
    {
        const endo = s.agents.find(x => x.id === "endocrinologist");
        const def = DEFAULT_AGENTS.find(x => x.id === "endocrinologist");
        if (endo && def && !(endo.examMap || "").trim() && def.examMap)
            endo.examMap = def.examMap;
    }
    // Старый articlesCss (только статьи) больше не валиден — иначе сломает кабинет
    if (s.articlesCss && !isFullSiteCss(s.articlesCss)) {
        s.articlesCss = "";
        dirty = true;
        Store.setData(dataFromSettings(s));
    }
    publishArticlesCss(s.articlesCss || "");
    // Устаревшие правки к удалённым встроенным пунктам осмотра (не own_*) — выкинуть из настроек
    {
        const raw = s.exams;
        const cleaned = Exams.applyOwn(raw);
        const rawN = raw ? Object.keys(raw).length : 0;
        const cleanN = cleaned ? Object.keys(cleaned).length : 0;
        if (raw && rawN !== cleanN) {
            if (cleaned)
                s.exams = cleaned;
            else
                delete s.exams;
            Store.setData(dataFromSettings(s));
        }
    }
    I18n.applyOwn(s.i18n);
    return s;
}
export function save(s) {
    const rawCss = (s.articlesCss || "").trim();
    s.articlesCss = rawCss && isFullSiteCss(rawCss) ? rawCss : "";
    const cleaned = Exams.applyOwn(s.exams);
    if (s.exams) {
        const rawN = Object.keys(s.exams).length;
        const cleanN = cleaned ? Object.keys(cleaned).length : 0;
        if (rawN !== cleanN) {
            if (cleaned)
                s.exams = cleaned;
            else
                delete s.exams;
        }
    }
    Store.setData(dataFromSettings(s));
    publishArticlesCss(s.articlesCss || "");
    I18n.applyOwn(s.i18n);
}
// Чем распознаются анализы по фото: свой провайдер распознавания или общий провайдер агентов
export function recognizerRuntime(s = load()) {
    const r = s.recognizer || { provider: "", model: "" }, def = s.agentDefaults || { provider: "", model: "" };
    const shared = !r.provider;
    const preset = allProviders(s).find(p => p.id === (r.provider || def.provider));
    const conf = preset ? providerConf(s, preset) : undefined;
    return { preset, conf, model: r.model || (shared ? def.model : "") || (conf ? conf.model : ""), shared };
}
// Чем на самом деле будет работать агент: свой провайдер или общий; своя модель, общая или модель провайдера
export function agentRuntime(s, a) {
    const def = s.agentDefaults || { provider: "", model: "" };
    const shared = !a.provider;
    const pid = a.provider || def.provider;
    const preset = allProviders(s).find(p => p.id === pid);
    const conf = preset ? providerConf(s, preset) : undefined;
    const model = a.model || (shared ? def.model : "") || (conf ? conf.model : "");
    return { preset, conf, model, shared };
}
/** Врачи из настроек по разделам диагноза (порядок разделов сохраняется, без дублей). */
/** Врачи, привязанные к разделам диагноза (подсказка в «Поговорить»). */
export function agentsLinkedToSections(sections, s = load()) {
    const map = s.sectionAgents || {};
    const out = [];
    for (const sec of sections) {
        for (const id of map[sec] || []) {
            const a = s.agents.find(x => x.enabled && x.id === id);
            if (a && !out.some(o => o.id === a.id))
                out.push(a);
        }
    }
    return out;
}
/** Все включённые агенты для чата у диагноза (кроме помощника анкеты). */
export function talkDoctors(s = load()) {
    return s.agents.filter(a => a.enabled && a.id !== TALK_AGENT_ID && a.id !== "intake-params");
}
export function agentsOfSection(sec, s = load()) {
    const ids = (s.sectionAgents || {})[sec] || [];
    return ids.map(id => s.agents.find(a => a.id === id)).filter((a) => !!a);
}
export function putSectionAgents(sec, agentIds) {
    const st = load();
    const map = { ...(st.sectionAgents || {}) };
    if (!agentIds.length)
        delete map[sec];
    else
        map[sec] = agentIds.slice();
    st.sectionAgents = map;
    st.sectionAgentsRev = Math.max(st.sectionAgentsRev || 0, SECTION_AGENTS_REV);
    save(st);
}
/** @deprecated используйте agentsLinkedToSections / talkDoctors */
export function agentsForSections(sections, s = load()) {
    return agentsLinkedToSections(sections, s);
}
/** Единый помощник анкеты (чат на вкладках Общее и Параметры). */
export function talkAgent(s = load()) {
    return s.agents.find(a => a.id === TALK_AGENT_ID) || DEFAULT_AGENTS.find(a => a.id === TALK_AGENT_ID);
}
// Ключи пока недоступны: зашифрованы и пароль не введён, или нет доступа к папке настроек
export const blocked = () => Store.state.locked || (Store.state.where === "folder" && !Store.state.loaded);
export function providerConf(s, p) {
    return s.providers[p.id] || { enabled: false, apiKey: "", baseUrl: p.baseUrl, model: p.model };
}
// Свои провайдеры (совместимые с OpenAI API) хранятся с id "custom-…".
export function allProviders(s) {
    const custom = Object.entries(s.providers).filter(([id]) => id.startsWith("custom-")).map(([id, c]) => ({ id, name: c.name || I18n.t("set.prov.custom_name", "Свой провайдер"), kind: "custom", baseUrl: c.baseUrl, model: c.model, note: I18n.t("set.prov.note.custom", "Любой сервис, совместимый с OpenAI API.") }));
    const legacy = LEGACY_PROVIDERS.filter(p => !!s.providers[p.id]);
    return [...PROVIDERS, ...legacy, ...custom];
}
export const needsApiKey = (p, c) => p.kind !== "local" && !M.isLocalUrl(c.baseUrl || p.baseUrl);
export const isReady = (p, c) => c.enabled && !!c.baseUrl.trim() && (!needsApiKey(p, c) || !!c.apiKey.trim()) && (p.id !== "yandexgpt" || !!(c.folder || "").trim());
// Переключатель «вкл/выкл» вместо галочки
export const switchHtml = (name, on, label) => `<label class="sw"><input type="checkbox" role="switch" name="${name}"${on ? " checked" : ""} aria-label="${label}"><span class="sw-track" aria-hidden="true"><span class="sw-knob"></span></span></label>`;
// Записать результат проверки связи (вызывается и после распознавания анализов)
export function setCheck(id, ok, msg = "") {
    const st = load();
    const c = st.providers[id];
    if (!c)
        return;
    c.check = { ok, at: new Date().toISOString(), msg: msg || undefined };
    save(st);
}
const locTag = () => I18n.getLocale() === "en" ? "en-GB" : "ru-RU";
function connHtml(c) {
    const k = c.check;
    if (!k)
        return `<span class="conn"><i class="dot"></i>${esc(I18n.t("set.prov.conn.none", "не проверено"))}</span>`;
    const t = new Date(k.at).toLocaleString(locTag(), { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    return k.ok ? `<span class="conn ok"><i class="dot"></i>${esc(I18n.t("set.prov.conn.ok", "связь есть"))} · ${t}</span>`
        : `<span class="conn bad" title="${esc(k.msg || "")}"><i class="dot"></i>${esc(I18n.t("set.prov.conn.bad", "нет связи"))} · ${t}</span>`;
}
const fmtWhen = (iso) => iso ? new Date(iso).toLocaleString(locTag(), { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
function modelsStatus(c) {
    if (!c.models)
        return I18n.t("set.prov.models.none", "список не загружен");
    const hidden = c.modelsHidden
        ? I18n.t("set.prov.models.hidden", " (ещё {n} не для чата скрыто)", { n: c.modelsHidden })
        : "";
    return I18n.t("set.prov.models.count", "моделей: {n}", { n: c.models.length }) + hidden + " · " + fmtWhen(c.modelsAt);
}
const provName = (p) => I18n.t("set.prov.name." + p.id, p.name);
const provNote = (p) => p.note ? I18n.t("set.prov.note." + p.id, p.note) : "";
const customProvName = () => I18n.t("set.prov.custom_name", "Свой провайдер");
// ---------- страница ----------
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const q = (root, s) => root.querySelector(s);
const newId = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
export function render(view, tab, steps) {
    // старые закладки #/settings/labs → нормы и веса
    if (tab === "labs") {
        location.replace(location.hash.replace(/^#\/settings\/labs/, "#/settings/weights"));
        return;
    }
    // старый #/settings/storage → Прочее; #/settings/council → врачи
    if (tab === "storage") {
        location.replace("#/settings/misc");
        return;
    }
    if (tab === "council") {
        location.replace("#/settings/agents");
        return;
    }
    const t = tab === "agents" ? "agents" : tab === "weights" ? "weights" : tab === "exam" ? "exam" : tab === "diagnoses" ? "diagnoses" : tab === "causes" ? "causes" : tab === "protocols" ? "protocols" : tab === "formula" ? "formula" : tab === "lang" ? "lang" : tab === "misc" ? "misc" : "providers";
    view.innerHTML = `
    <div class="set">
      <aside class="set-side" aria-label="${esc(I18n.t("set.side", "Разделы настроек"))}">
        <h1 class="set-title">${esc(I18n.t("set.title", "Настройки"))}</h1>
        <a class="set-tab${t === "providers" ? " on" : ""}" href="#/settings/providers">${esc(I18n.t("set.tab.providers", "Провайдеры"))}</a>
        <a class="set-tab${t === "agents" ? " on" : ""}" href="#/settings/agents">${esc(I18n.t("set.tab.agents", "Врачи"))}</a>
        <a class="set-tab${t === "weights" ? " on" : ""}" href="#/settings/weights">${esc(I18n.t("set.tab.weights", "Нормы и веса"))}</a>
        <a class="set-tab${t === "exam" ? " on" : ""}" href="#/settings/exam">${esc(I18n.t("set.tab.exam", "Осмотр"))}</a>
        <a class="set-tab${t === "diagnoses" ? " on" : ""}" href="#/settings/diagnoses">${esc(I18n.t("set.tab.diagnoses", "Диагнозы"))}</a>
        <a class="set-tab${t === "causes" ? " on" : ""}" href="#/settings/causes">${esc(I18n.t("set.tab.causes", "Причина"))}</a>
        <a class="set-tab${t === "protocols" ? " on" : ""}" href="#/settings/protocols">${esc(I18n.t("set.tab.protocols", "Протоколы"))}</a>
        <a class="set-tab${t === "formula" ? " on" : ""}" href="#/settings/formula">${esc(I18n.t("set.tab.formula", "Формула"))}</a>
        <a class="set-tab${t === "lang" ? " on" : ""}" href="#/settings/lang">${esc(I18n.t("set.tab.lang", "Язык"))}</a>
        <a class="set-tab${t === "misc" ? " on" : ""}" href="#/settings/misc">${esc(I18n.t("set.tab.misc", "Прочее"))}</a>
      </aside>
      <section class="set-main" id="setmain"></section>
    </div>`;
    const main = q(view, "#setmain");
    const redraw = () => render(view, t, steps);
    if (t === "formula") {
        if (Store.state.where === "folder" && !Store.state.loaded) {
            main.innerHTML = gateHtml();
            bindGate(main, redraw);
            return;
        }
        drawFormula(main);
        return;
    }
    if (t === "lang") {
        if (Store.state.where === "folder" && !Store.state.loaded) {
            main.innerHTML = gateHtml();
            bindGate(main, redraw);
            return;
        }
        drawLang(main);
        return;
    }
    if (t === "misc") {
        drawMisc(main, redraw);
        return;
    }
    if (t === "exam") {
        if (Store.state.where === "folder" && !Store.state.loaded) {
            main.innerHTML = gateHtml();
            bindGate(main, redraw);
            return;
        }
        SetExams.draw(main);
        return;
    }
    if (t === "diagnoses") {
        if (Store.state.where === "folder" && !Store.state.loaded) {
            main.innerHTML = gateHtml();
            bindGate(main, redraw);
            return;
        }
        Dx.draw(main);
        return;
    }
    if (t === "causes") {
        if (Store.state.where === "folder" && !Store.state.loaded) {
            main.innerHTML = gateHtml();
            bindGate(main, redraw);
            return;
        }
        Dx.drawCauses(main);
        return;
    }
    if (t === "protocols") {
        if (Store.state.where === "folder" && !Store.state.loaded) {
            main.innerHTML = gateHtml();
            bindGate(main, redraw);
            return;
        }
        Dx.drawProtocols(main);
        return;
    }
    if (t === "weights") {
        if (Store.state.where === "folder" && !Store.state.loaded) {
            main.innerHTML = gateHtml();
            bindGate(main, redraw);
            return;
        }
        drawWeights(main);
        return;
    }
    const gate = gateHtml();
    if (gate) {
        main.innerHTML = gate;
        bindGate(main, redraw);
        if (Store.state.where === "folder" && !Store.state.loaded)
            return; // без папки нечего показывать
        const rest = document.createElement("div");
        main.appendChild(rest);
        if (t === "providers")
            drawProviders(rest);
        else
            drawAgents(rest, steps);
        return;
    }
    if (t === "providers")
        drawProviders(main);
    else
        drawAgents(main, steps);
}
/** `#/settings/agents/<id>` — сразу раскрыть и подсветить агента (как строка анализа в Нормах и весах). */
function agentFocusId() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    if (parts[0] === "settings" && parts[1] === "agents" && parts[2]) {
        try {
            return decodeURIComponent(parts[2]);
        }
        catch {
            return parts[2];
        }
    }
    return "";
}
function focusAgentCard(main, id) {
    if (!id)
        return;
    const d = main.querySelector(`details[data-fold="agent-${CSS.escape(id)}"]`);
    if (!d)
        return;
    d.open = true;
    requestAnimationFrame(() => {
        d.scrollIntoView({ block: "center", behavior: "smooth" });
        d.classList.add("moved");
        window.setTimeout(() => d.classList.remove("moved"), 1200);
    });
}
function savedFlash(el) {
    if (!el)
        return;
    el.textContent = "Сохранено";
    window.setTimeout(() => { if (el.textContent === "Сохранено")
        el.textContent = ""; }, 1500);
}
// Порядок на странице: включённые сверху (последний включённый — первым), затем выключенные в исходном порядке
function ordered(s) {
    const all = allProviders(s);
    const on = all.filter(p => providerConf(s, p).enabled)
        .sort((a, b) => (providerConf(s, b).enabledAt || "").localeCompare(providerConf(s, a).enabledAt || ""));
    return [...on, ...all.filter(p => !providerConf(s, p).enabled)];
}
function drawProviders(main, focus = "") {
    const s = load();
    const list = ordered(s);
    const ready = list.filter(p => isReady(p, providerConf(s, p))).length;
    main.innerHTML = `
    <div class="set-head"><h2>${esc(I18n.t("set.head.providers", "Провайдеры ИИ"))}</h2><span class="muted" id="provcount">${esc(provCount(ready))}</span></div>
    <p class="muted set-hint">${esc(I18n.t("set.prov.hint", "Провайдер — сервис, к которому будут обращаться агенты. Включите нужные, вставьте ключ и укажите модель."))}</p>
    <div class="set-list">${list.map(p => providerBlock(s, p)).join("")}</div>
    <div class="grp set-add"><button class="btn" id="addprov">${esc(I18n.t("set.prov.add", "Добавить свой провайдер"))}</button></div>`;
    main.querySelectorAll("[data-prov]").forEach(box => {
        const id = box.dataset.prov;
        const p = list.find(x => x.id === id);
        const details = box.closest("details");
        const enSw = details?.querySelector(".fold-trail [name=enabled]");
        const store = () => {
            const st = load();
            const prev = st.providers[id] || {};
            const c = {
                ...prev,
                enabled: !!(enSw || box.querySelector("[name=enabled]"))?.checked,
                apiKey: q(box, "[name=apiKey]").value.trim(),
                baseUrl: q(box, "[name=baseUrl]").value.trim(),
                model: q(box, "[name=model]").value.trim(),
            };
            const nm = box.querySelector("[name=pname]");
            if (nm)
                c.name = nm.value.trim();
            const fd = box.querySelector("[name=folder]");
            if (fd)
                c.folder = fd.value.trim();
            const vp = box.querySelector("[name=viaProxy]");
            if (vp)
                c.viaProxy = vp.checked;
            if (c.enabled && !prev.enabled)
                c.enabledAt = new Date().toISOString();
            if (prev.check && (prev.apiKey !== c.apiKey || prev.baseUrl !== c.baseUrl || prev.folder !== c.folder || prev.viaProxy !== c.viaProxy))
                delete c.check;
            const cr = box.querySelector("[data-conn]");
            if (cr)
                cr.innerHTML = connHtml(c);
            st.providers[id] = c;
            save(st);
            const status = details?.querySelector(".fold-status");
            if (status)
                status.innerHTML = provStatus(p, c);
            savedFlash(box.querySelector(".set-saved"));
            const cnt = main.querySelector("#provcount");
            if (cnt)
                cnt.textContent = provCount(allProviders(st).filter(x => isReady(x, providerConf(st, x))).length);
        };
        const syncKeyRow = () => {
            const row = box.querySelector("[data-keyrow]");
            if (!row)
                return;
            const url = q(box, "[name=baseUrl]").value.trim();
            const need = p.kind !== "local" && !M.isLocalUrl(url);
            row.hidden = !need;
        };
        details?.querySelector(".fold-trail")?.addEventListener("click", ev => ev.stopPropagation());
        box.querySelectorAll("input").forEach(i => i.addEventListener("change", () => { store(); syncKeyRow(); }));
        // включили или выключили — перестраиваем список, блок едет на своё место и остаётся на виду
        if (enSw)
            enSw.addEventListener("change", () => {
                store();
                try {
                    localStorage.setItem("electrodoctor.fold.prov-" + id, "1");
                }
                catch (e) { /* не страшно */ }
                window.setTimeout(() => drawProviders(main, id), 220);
            });
        box.querySelectorAll("[data-oa-tpl]").forEach(btn => {
            btn.onclick = () => {
                const url = btn.dataset.oaTpl || "";
                q(box, "[name=baseUrl]").value = url;
                const link = box.querySelector("[data-keylink]");
                if (link) {
                    const ku = btn.dataset.oaKeyurl || "";
                    if (ku) {
                        link.href = ku;
                        link.hidden = false;
                    }
                    else
                        link.hidden = true;
                }
                store();
                syncKeyRow();
            };
        });
        const picker = box.querySelector("[data-mp]");
        M.bindPicker(picker, () => providerConf(load(), p).models);
        const loadBtn = box.querySelector("[data-act=models]");
        const mstat = box.querySelector("[data-mstat]");
        const connBox = box.querySelector("[data-conn]");
        const checkBtn = box.querySelector("[data-act=check]");
        const showConn = () => {
            const c = providerConf(load(), p);
            connBox.innerHTML = connHtml(c);
            const status = box.closest("details")?.querySelector(".fold-status");
            if (status)
                status.innerHTML = provStatus(p, c);
            const err = box.querySelector("[data-connerr]");
            err.textContent = c.check && !c.check.ok ? c.check.msg || "" : "";
        };
        // Проверка связи = запрос списка моделей: дешёвый и требует того же ключа, адреса и каталога
        const probe = async (openList) => {
            store();
            loadBtn.disabled = checkBtn.disabled = true;
            connBox.innerHTML = `<span class="conn wait"><i class="dot"></i>${esc(I18n.t("set.prov.conn.wait", "проверяю…"))}</span>`;
            if (openList) {
                mstat.className = "muted";
                mstat.textContent = I18n.t("set.prov.models.loading", "Загружаю список…");
            }
            try {
                const r = await M.fetchModels(p, providerConf(load(), p));
                const st = load();
                const c = st.providers[id] || providerConf(st, p);
                c.models = r.models;
                c.modelsHidden = r.hidden;
                c.modelsAt = new Date().toISOString();
                c.check = { ok: true, at: new Date().toISOString() };
                st.providers[id] = c;
                save(st);
                mstat.className = "muted";
                mstat.textContent = modelsStatus(c);
                loadBtn.textContent = I18n.t("set.prov.models.refresh", "Обновить список");
                picker._mpRefresh?.();
                if (openList && r.models.length)
                    picker.querySelector("[data-mp-open]").click();
            }
            catch (e) {
                const msg = (e instanceof Error && e.message) || String(e);
                setCheck(id, false, msg);
                if (openList) {
                    mstat.className = "err";
                    mstat.textContent = msg;
                }
            }
            finally {
                loadBtn.disabled = checkBtn.disabled = false;
                showConn();
            }
        };
        loadBtn.onclick = () => probe(true);
        checkBtn.onclick = () => probe(false);
        const show = box.querySelector("[data-act=show]");
        if (show)
            show.onclick = () => {
                const k = q(box, "[name=apiKey]");
                k.type = k.type === "password" ? "text" : "password";
                show.textContent = k.type === "password" ? I18n.t("set.prov.show", "Показать") : I18n.t("set.prov.hide", "Скрыть");
            };
        const del = box.querySelector("[data-act=del]");
        if (del)
            del.onclick = () => {
                if (!confirm(I18n.t("set.prov.del_confirm", "Удалить этот провайдер?")))
                    return;
                const st = load();
                delete st.providers[id];
                st.agents.forEach(a => { if (a.provider === id)
                    a.provider = ""; });
                save(st);
                drawProviders(main);
            };
    });
    if (focus) {
        const d = main.querySelector(`details[data-fold="prov-${focus}"]`);
        if (d) {
            d.scrollIntoView({ block: "nearest", behavior: "smooth" });
            d.classList.add("moved");
            window.setTimeout(() => d.classList.remove("moved"), 1200);
        }
    }
    q(main, "#addprov").onclick = () => {
        const st = load();
        const id = newId("custom-");
        st.providers[id] = { enabled: true, apiKey: "", baseUrl: "", model: "", name: customProvName(), enabledAt: new Date().toISOString() };
        save(st);
        try {
            localStorage.setItem("electrodoctor.fold.prov-" + id, "1");
        }
        catch (e) { /* не страшно */ }
        drawProviders(main, id);
    };
}
const provCount = (n) => n
    ? I18n.t("set.prov.count", "настроено: {n}", { n })
    : I18n.t("set.prov.count0", "пока ни один не настроен");
function provStatus(p, c) {
    if (!c.enabled)
        return I18n.t("set.prov.off", "выключен");
    if (isReady(p, c)) {
        // в шапке — только модель; статус связи живёт рядом с кнопкой проверки
        return c.model ? esc(c.model) : `<span class="muted">${esc(I18n.t("set.prov.on", "включён"))}</span>`;
    }
    const miss = !c.baseUrl
        ? I18n.t("set.prov.miss.url", "нет адреса")
        : needsApiKey(p, c) && !c.apiKey
            ? I18n.t("set.prov.miss.key", "нет ключа")
            : I18n.t("set.prov.miss.folder", "нет каталога");
    return `<span class="err">${esc(miss)}</span>`;
}
function providerBlock(s, p) {
    const c = providerConf(s, p);
    const custom = p.kind === "custom";
    const wantKey = needsApiKey(p, c);
    const enabledLbl = I18n.t("set.prov.enabled", "Включён");
    const tpls = p.id === "openai"
        ? `<p class="muted set-tpls">${esc(I18n.t("set.prov.tpl", "Подставить адрес:"))} ${OPENAI_COMPAT_TPL.map(t => `<button type="button" class="btn" data-oa-tpl="${esc(t.baseUrl)}"${t.keyUrl ? ` data-oa-keyurl="${esc(t.keyUrl)}"` : ""}>${esc(t.label)}</button>`).join(" ")}</p>`
        : "";
    const note = provNote(p);
    const keyLink = I18n.t("set.prov.key_where", "где взять");
    const body = `<div class="set-form" data-prov="${esc(p.id)}">
    ${note ? `<p class="muted">${esc(note)}</p>` : ""}
    ${tpls}
    <div class="set-row"><span><small class="err" data-connerr>${esc(c.check && !c.check.ok ? c.check.msg || "" : "")}</small></span><span class="mp-row"><span data-conn>${connHtml(c)}</span><button type="button" class="btn" data-act="check">${esc(I18n.t("set.prov.conn.check", "Проверить связь"))}</button>${custom ? `<button class="btn danger" type="button" data-act="del">${esc(I18n.t("set.prov.del", "Удалить"))}</button>` : ""}</span></div>
    ${custom ? `<label class="set-row"><span>${esc(I18n.t("set.prov.name_lbl", "Название"))}</span><input type="text" name="pname" value="${esc(c.name || "")}"></label>` : ""}
    ${p.kind === "local" ? "" : `<label class="set-row" data-keyrow${wantKey ? "" : " hidden"}><span>${esc(I18n.t("set.prov.key", "Ключ API"))}${p.keyUrl ? ` <a href="${esc(p.keyUrl)}" target="_blank" rel="noopener" data-keylink>${esc(keyLink)}</a>` : `<a href="#" target="_blank" rel="noopener" data-keylink hidden>${esc(keyLink)}</a>`}</span>
      <span class="ctl"><input type="password" name="apiKey" value="${esc(c.apiKey)}" autocomplete="off" spellcheck="false"${Store.state.locked ? ` disabled placeholder="${esc(I18n.t("set.prov.key_locked", "зашифрован — введите пароль"))}"` : ""}><button class="btn" type="button" data-act="show">${esc(I18n.t("set.prov.show", "Показать"))}</button></span></label>`}
    ${p.kind === "local" ? `<input type="hidden" name="apiKey" value="">` : ""}
    ${p.id === "yandexgpt" ? `<label class="set-row"><span>${esc(I18n.t("set.prov.folder", "Каталог (folder ID)"))}<small>${esc(I18n.t("set.prov.folder_hint", "в консоли Yandex Cloud, вида b1g…"))}</small></span><input type="text" name="folder" value="${esc(c.folder || "")}" spellcheck="false" placeholder="b1g…"></label>` : ""}
    ${M.proxyAllowed(p) ? `<div class="set-row"><span>${esc(I18n.t("set.prov.proxy", "Через посредника"))}<small>${esc(I18n.t("set.prov.proxy_hint", "для сервисов, которые не принимают запросы прямо из браузера (YandexGPT). Работает, когда кабинет открыт через tools/preview.py"))}</small></span><span>${switchHtml("viaProxy", M.proxyOn(p, c), I18n.t("set.prov.proxy", "Через посредника"))}</span></div>` : ""}
    <label class="set-row"><span>${esc(I18n.t("set.prov.url", "Адрес API"))}</span><input type="text" name="baseUrl" value="${esc(c.baseUrl)}" spellcheck="false" placeholder="https://…"></label>
    <div class="set-row"><span>${esc(I18n.t("set.prov.model", "Модель по умолчанию"))}<small data-mstat class="muted">${esc(modelsStatus(c))}</small></span>
      <span class="mp-row">${M.pickerHtml("model", c.model, c.models, I18n.t("set.prov.model_ph", "название модели у провайдера"))}<button type="button" class="btn" data-act="models">${esc(c.models ? I18n.t("set.prov.models.refresh", "Обновить список") : I18n.t("set.prov.models.load", "Загрузить список моделей"))}</button></span></div>
    <div class="set-foot"><span class="set-saved ok"></span></div>
  </div>`;
    return fold("prov-" + p.id, custom ? (c.name || customProvName()) : provName(p), provStatus(p, c), body, {
        trail: switchHtml("enabled", c.enabled, enabledLbl),
    });
}
function drawAgents(main, steps) {
    const s = load();
    const provs = allProviders(s);
    const focusId = agentFocusId();
    if (focusId) {
        try {
            localStorage.setItem("electrodoctor.fold.agent-" + focusId, "1");
        }
        catch (e) { /* */ }
    }
    const def = s.agentDefaults || { provider: "", model: "" };
    const dp = provs.find(x => x.id === def.provider);
    const sharedStatus = dp
        ? (isReady(dp, providerConf(s, dp))
            ? esc(provName(dp))
            : `<span class="err">${esc(provName(dp))} ${esc(I18n.t("set.agents.err.not_ready", "не настроен"))}</span>`)
        : `<span class="muted">${esc(I18n.t("set.agents.shared_none", "Общий — не выбран"))}</span>`;
    const rt = recognizerRuntime(s);
    const recStatus = rt.preset
        ? (rt.conf && isReady(rt.preset, rt.conf)
            ? esc(provName(rt.preset))
            : `<span class="err">${esc(provName(rt.preset))} ${esc(I18n.t("set.agents.err.not_ready", "не настроен"))}</span>`)
        : `<span class="muted">${esc(I18n.t("set.agents.shared_none", "Общий — не выбран"))}</span>`;
    main.innerHTML = `
    <div class="set-head"><h2>${esc(I18n.t("set.head.agents", "Врачи"))}</h2><span class="muted" id="agentcount">${esc(I18n.t("set.agents.enabled", "{on} из {total} включены", { on: s.agents.filter(a => a.enabled).length, total: s.agents.length }))}</span></div>
    <div class="set-list set-agent-top">
      ${fold("agent-shared", I18n.t("set.agents.shared_title", "Общий провайдер"), sharedStatus, sharedDialogForm(s, provs))}
      ${fold("agent-rec", I18n.t("set.agents.rec.title", "Распознавание анализов"), recStatus, recognizerDialogForm(s, provs))}
    </div>
    <div class="grp set-add">
      <button class="btn" id="addagent">${esc(I18n.t("set.agents.add", "Добавить агента"))}</button>
      <button class="btn" id="resetagents">${esc(I18n.t("set.agents.reset", "Вернуть стандартных"))}</button>
    </div>
    ${agentGroups(s, provs, steps)}`;
    bindSharedPanel(main, () => drawAgents(main, steps));
    bindRecognizerPanel(main, () => drawAgents(main, steps));
    main.querySelectorAll("[data-agent]").forEach(box => {
        const id = box.dataset.agent;
        const details = box.closest("details");
        const enSw = details?.querySelector(".fold-trail [name=enabled]");
        const store = () => {
            const st = load();
            const a = st.agents.find(x => x.id === id);
            if (!a)
                return;
            a.name = q(box, "[name=name]").value.trim() || I18n.t("set.agents.unnamed", "Без названия");
            a.enabled = !!(enSw || box.querySelector("[name=enabled]"))?.checked;
            a.provider = q(box, "[name=provider]").value;
            box.querySelector("[data-mp]")?._mpRefresh?.();
            const mh = agentModelHint(st, provs, a.provider);
            q(box, "[name=model]").placeholder = mh.placeholder;
            q(box, "[name=provider]").classList.toggle("ready", mh.ready);
            a.model = q(box, "[name=model]").value.trim();
            const tv = Number(q(box, "[name=temperature]").value);
            a.temperature = isFinite(tv) ? Math.min(2, Math.max(0, tv)) : 0.3;
            a.steps = [...box.querySelectorAll("[name=step]:checked")].map(i => i.value);
            save(st);
            const d = box.closest("details");
            const title = d?.querySelector(".fold-title");
            if (title)
                title.textContent = agentDisplayName(a);
            const status = d?.querySelector(".fold-status");
            if (status)
                status.innerHTML = agentStatus(a, st);
            d?.classList.toggle("agent-off", !a.enabled);
            savedFlash(box.querySelector(".set-saved"));
            const cnt = main.querySelector("#agentcount");
            if (cnt)
                cnt.textContent = I18n.t("set.agents.enabled", "{on} из {total} включены", { on: st.agents.filter(x => x.enabled).length, total: st.agents.length });
        };
        // переключатель в шапке не должен раскрывать/сворачивать карточку
        details?.querySelector(".fold-trail")?.addEventListener("click", ev => ev.stopPropagation());
        if (enSw)
            enSw.addEventListener("change", store);
        details?.classList.toggle("agent-off", !enSw?.checked);
        box.querySelectorAll("input, select, textarea").forEach(i => i.addEventListener("change", store));
        M.bindPicker(box.querySelector("[data-mp]"), () => {
            const st = load();
            const pid = q(box, "[name=provider]").value || (st.agentDefaults || { provider: "" }).provider;
            const pr = allProviders(st).find(x => x.id === pid);
            return pr ? providerConf(st, pr).models : undefined;
        });
        q(box, "[data-act=del]").onclick = () => {
            if (!confirm(I18n.t("set.agents.del_confirm", "Удалить агента?")))
                return;
            const st = load();
            st.agents = st.agents.filter(x => x.id !== id);
            save(st);
            drawAgents(main, steps);
        };
        box.querySelectorAll("[data-edit]").forEach(btn => {
            btn.onclick = () => {
                const field = btn.dataset.edit;
                const title = field === "examMap" ? I18n.t("set.agents.exam_map", "Карта обследования")
                    : field === "protocols" ? I18n.t("set.agents.protocols", "Протоколы осмотра")
                        : I18n.t("set.agents.prompt", "Инструкция агенту");
                openAgentTextEditor({
                    agentId: id,
                    field,
                    title,
                    onSaved: () => {
                        savedFlash(box.querySelector(".set-saved"));
                    },
                });
            };
        });
    });
    q(main, "#addagent").onclick = () => {
        const st = load();
        const id = newId("a");
        st.agents.push({ id, name: I18n.t("set.agents.new", "Новый агент"), enabled: true, provider: "", model: "", temperature: 0.3, steps: steps.map(x => x.id), prompt: "" });
        save(st);
        try {
            localStorage.setItem("electrodoctor.fold.agent-" + id, "1");
        }
        catch (e) { /* не страшно */ }
        drawAgents(main, steps);
    };
    q(main, "#resetagents").onclick = () => {
        if (!confirm(I18n.t("set.agents.reset_confirm", "Вернуть стандартный набор агентов? Ваши изменения в агентах пропадут; провайдеры останутся.")))
            return;
        const st = load();
        st.agents = blank().agents;
        save(st);
        drawAgents(main, steps);
    };
    focusAgentCard(main, focusId);
}
const agentDisplayName = (a) => I18n.t("set.agent.name." + a.id, a.name);
const sharedProvLabel = (dp) => dp
    ? I18n.t("set.agents.shared_of", "Общий — {name}", { name: provName(dp) })
    : I18n.t("set.agents.shared_none", "Общий — не выбран");
function agentStatus(a, s) {
    const r = agentRuntime(s, a);
    if (!r.preset)
        return `<span class="err">${esc(r.shared ? I18n.t("set.agents.err.shared_unset", "общий провайдер не выбран") : I18n.t("set.agents.err.unset", "провайдер не выбран"))}</span>`;
    const nm = provName(r.preset);
    const tag = r.shared ? I18n.t("set.agents.tag_shared", "общий") + " · " : "";
    // в шапке после имени — провайдер (модель смотрят внутри панели)
    return isReady(r.preset, r.conf)
        ? `${esc(tag)}${esc(nm)}`
        : `<span class="err">${esc(tag)}${esc(nm)} ${esc(I18n.t("set.agents.err.not_ready", "не настроен"))}</span>`;
}
/** Содержимое окна «Общий провайдер». */
function sharedDialogForm(s, provs) {
    const def = s.agentDefaults || { provider: "", model: "" };
    const p = provs.find(x => x.id === def.provider), c = p ? providerConf(s, p) : undefined;
    const ready = !!(p && c && isReady(p, c));
    const own = s.agents.filter(a => a.provider || a.model).length;
    const users = s.agents.filter(a => !a.provider).length;
    const modelHint = c && c.model
        ? I18n.t("set.agents.model_fallback", "если пусто — модель провайдера: {model}", { model: c.model })
        : I18n.t("set.agents.model_fallback_def", "если пусто — модель провайдера по умолчанию");
    const foot = own
        ? I18n.t("set.agents.own_some", "Свой провайдер или модель — у {n} агентов.", { n: own })
        : I18n.t("set.agents.own_none", "Своих провайдеров у агентов нет — все работают на общем.");
    return `<div class="set-form" data-shared>
    <p class="muted set-hint">${esc(I18n.t("set.agents.shared_users", "на нём работают {on} из {total}", { on: users, total: s.agents.length }))}</p>
    <label class="set-row"><span>${esc(I18n.t("set.agents.provider", "Провайдер"))}</span><select name="provider" class="prov-sel${ready ? " ready" : ""}">${providerOptions(s, provs, def.provider)}</select></label>
    <div class="set-row"><span>${esc(I18n.t("set.agents.model", "Модель"))}<small>${esc(modelHint)}</small></span>${M.pickerHtml("model", def.model, c ? c.models : undefined, (c && c.model) || I18n.t("set.agents.model_ph", "модель провайдера"))}</div>
    <div class="set-foot"><span class="muted">${esc(foot)}</span>${own ? `<button class="btn" type="button" data-act="clearown">${esc(I18n.t("set.agents.clear_own", "Всех — на общий"))}</button>` : ""}<span class="set-saved ok"></span></div>
  </div>`;
}
/** Содержимое окна «Распознавание анализов». */
function recognizerDialogForm(s, provs) {
    const r = s.recognizer || { provider: "", model: "" }, def = s.agentDefaults || { provider: "", model: "" };
    const dp = provs.find(x => x.id === def.provider);
    const rt = recognizerRuntime(s);
    const ready = !!(rt.preset && rt.conf && isReady(rt.preset, rt.conf));
    const m = rt.conf && (rt.conf.models || []).find(x => x.id === rt.model);
    const warn = m && !m.caps.includes("vision")
        ? `<small class="err">${esc(I18n.t("set.agents.rec.warn", "У модели «{model}» нет пометки «понимает фото» — выберите другую.", { model: rt.model }))}</small>`
        : "";
    let modelSmall;
    if (rt.conf && (rt.shared ? def.model : rt.conf.model)) {
        const which = rt.shared && def.model
            ? I18n.t("set.agents.rec.fallback_shared", "общая")
            : I18n.t("set.agents.rec.fallback_prov", "модель провайдера");
        const val = rt.shared && def.model ? def.model : rt.conf.model;
        modelSmall = I18n.t("set.agents.rec.fallback", "если пусто — {which}: {model}", { which, model: val });
    }
    else {
        modelSmall = I18n.t("set.agents.rec.vision_hint", "с поддержкой изображений");
    }
    return `<div class="set-form" data-recognizer>
    <p class="muted set-hint">${esc(I18n.t("set.agents.rec.hint", "Этим провайдером кабинет читает фото и PDF бланков на вкладке «Анализы». Нужна модель, которая понимает изображения."))}</p>
    <label class="set-row"><span>${esc(I18n.t("set.agents.provider", "Провайдер"))}</span><select name="provider" class="prov-sel${ready ? " ready" : ""}">${providerOptions(s, provs, r.provider, sharedProvLabel(dp))}</select></label>
    <div class="set-row"><span>${esc(I18n.t("set.agents.model", "Модель"))}<small>${esc(modelSmall)}</small></span><span>${M.pickerHtml("model", r.model, rt.conf ? rt.conf.models : undefined, rt.model || I18n.t("set.agents.rec.model_ph", "модель с поддержкой изображений"))}${warn}</span></div>
    <div class="set-foot"><span class="set-saved ok"></span></div>
  </div>`;
}
function bindSharedPanel(main, redraw) {
    const sh = main.querySelector("[data-shared]");
    if (!sh)
        return;
    const store = (full) => {
        const st = load();
        st.agentDefaults = {
            provider: q(sh, "[name=provider]").value,
            model: q(sh, "[name=model]").value.trim(),
        };
        save(st);
        if (full)
            redraw();
        else
            savedFlash(sh.querySelector(".set-saved"));
    };
    sh.querySelectorAll("input, select").forEach(i => i.addEventListener("change", () => {
        store(i.matches("[name=provider]"));
    }));
    M.bindPicker(sh.querySelector("[data-mp]"), () => {
        const pid = q(sh, "[name=provider]").value;
        const pr = allProviders(load()).find(x => x.id === pid);
        return pr ? providerConf(load(), pr).models : undefined;
    });
    const clr = sh.querySelector("button[data-act=clearown]");
    if (clr)
        clr.onclick = () => {
            const st = load();
            const own = st.agents.filter(a => a.provider || a.model).length;
            if (!own || !confirm(I18n.t("set.agents.clear_own_confirm", "Убрать свои провайдеры и модели у агентов ({n}) — все будут работать на общем?", { n: own })))
                return;
            for (const a of st.agents) {
                a.provider = "";
                a.model = "";
            }
            save(st);
            redraw();
        };
}
function bindRecognizerPanel(main, redraw) {
    const rb = main.querySelector("[data-recognizer]");
    if (!rb)
        return;
    rb.querySelectorAll("input, select").forEach(i => i.addEventListener("change", () => {
        const st = load();
        st.recognizer = {
            provider: q(rb, "[name=provider]").value,
            model: q(rb, "[name=model]").value.trim(),
        };
        save(st);
        if (i.matches("[name=provider]"))
            redraw();
        else
            savedFlash(rb.querySelector(".set-saved"));
    }));
    M.bindPicker(rb.querySelector("[data-mp]"), () => {
        const r = recognizerRuntime(load());
        return r.conf ? r.conf.models : undefined;
    });
}
// Агенты: помощник анкеты, общие роли, врачи (по карте раздел → агенты)
function agentGroups(s, provs, steps) {
    const linked = new Set(Object.values(s.sectionAgents || {}).flat());
    for (const a of s.agents)
        if (a.section)
            linked.add(a.id); // старые сохранения до миграции UI
    const intake = s.agents.filter(a => a.id === TALK_AGENT_ID);
    const docs = s.agents.filter(a => a.id !== TALK_AGENT_ID && linked.has(a.id));
    const rest = s.agents.filter(a => a.id !== TALK_AGENT_ID && !linked.has(a.id));
    const list = (xs) => `<div class="set-list">${xs.map(a => agentBlock(a, provs, s, steps)).join("")}</div>`;
    return (intake.length ? `<h3 class="set-group">${esc(I18n.t("set.agents.group.intake", "Помощники по анкете"))} <span class="muted">${intake.length}</span></h3>${list(intake)}` : "")
        + (rest.length ? `<h3 class="set-group">${esc(I18n.t("set.agents.group.common", "Общие"))} <span class="muted">${rest.length}</span></h3>${list(rest)}` : "")
        + (docs.length ? `<h3 class="set-group">${esc(I18n.t("set.agents.group.docs", "Врачи"))} <span class="muted">${docs.length}</span></h3>${list(docs)}` : "");
}
// Выбор провайдера у агента: настроенные — отдельной группой сверху, с галочкой и состоянием связи
function providerOptions(s, provs, selected, empty) {
    const emptyLbl = empty != null ? empty : I18n.t("set.agents.prov_empty", "— не выбран —");
    const opt = (p) => {
        const c = providerConf(s, p);
        const ready = isReady(p, c);
        const conn = !ready ? "" : !c.check
            ? " — " + I18n.t("set.prov.conn.unchecked", "связь не проверена")
            : c.check.ok
                ? " — " + I18n.t("set.prov.conn.ok", "связь есть")
                : " — " + I18n.t("set.prov.conn.bad", "нет связи");
        return `<option value="${esc(p.id)}"${p.id === selected ? " selected" : ""}${ready ? ' class="opt-ready"' : ""}>${ready ? "✓ " : ""}${esc(provName(p))}${esc(conn)}</option>`;
    };
    const ready = provs.filter(p => isReady(p, providerConf(s, p)));
    const rest = provs.filter(p => !ready.includes(p));
    return `<option value="">${esc(emptyLbl)}</option>`
        + (ready.length ? `<optgroup label="${esc(I18n.t("set.agents.prov_ready", "Настроены"))}">${ready.map(opt).join("")}</optgroup>` : "")
        + `<optgroup label="${esc(ready.length ? I18n.t("set.agents.prov_unready", "Не настроены") : I18n.t("set.agents.prov_none", "Ни один провайдер ещё не настроен"))}">${rest.map(opt).join("")}</optgroup>`;
}
// Подсказка под полем «Своя модель»: какая модель будет использована, если поле пустое
function agentModelHint(s, provs, pid) {
    const def = s.agentDefaults || { provider: "", model: "" };
    const shared = !pid;
    const p = provs.find(x => x.id === (pid || def.provider));
    const ph = I18n.t("set.agents.model_ph", "модель провайдера");
    if (!p)
        return {
            hint: shared
                ? I18n.t("set.agents.hint_pick_shared", "необязательно — сначала выберите общий провайдер вверху")
                : I18n.t("set.agents.hint_pick_prov", "необязательно — сначала выберите провайдера"),
            placeholder: ph, ready: false,
        };
    const c = providerConf(s, p);
    const fallback = (shared ? def.model : "") || c.model;
    return {
        hint: fallback
            ? I18n.t("set.agents.hint_fallback", "необязательно — если пусто, берётся {which}: {model}", {
                which: shared && def.model
                    ? I18n.t("set.agents.rec.fallback_shared", "общая модель")
                    : I18n.t("set.agents.rec.fallback_prov", "модель провайдера"),
                model: fallback,
            })
            : I18n.t("set.agents.hint_no_def", "необязательно — у провайдера модель по умолчанию не указана"),
        placeholder: fallback || ph, ready: isReady(p, c),
    };
}
function agentBlock(a, provs, s, steps) {
    const def = s.agentDefaults || { provider: "", model: "" };
    const dp = provs.find(x => x.id === def.provider);
    const opts = providerOptions(s, provs, a.provider, sharedProvLabel(dp));
    const mh = agentModelHint(s, provs, a.provider);
    const mp = provs.find(x => x.id === (a.provider || def.provider));
    const enabledAria = I18n.t("set.prov.enabled", "Включён");
    const delTip = I18n.t("set.agents.del", "Удалить агента");
    const delBtn = `<button type="button" class="btn n-icon agent-del" data-act="del" title="${esc(delTip)}" aria-label="${esc(delTip)}"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg></button>`;
    const body = `<div class="set-form" data-agent="${esc(a.id)}">
    <div class="set-row"><span>${esc(I18n.t("set.agents.name", "Название"))}</span><span class="ctl agent-name-row"><input type="text" name="name" value="${esc(a.name)}">${delBtn}</span></div>
    <label class="set-row"><span>${esc(I18n.t("set.agents.provider", "Провайдер"))}</span><select name="provider" class="prov-sel${mh.ready ? " ready" : ""}">${opts}</select></label>
    <div class="set-row"><span>${esc(I18n.t("set.agents.model", "Модель"))}</span>${M.pickerHtml("model", a.model, mp ? providerConf(s, mp).models : undefined, mh.placeholder)}</div>
    <label class="set-row"><span>${esc(I18n.t("set.agents.temp", "Температура"))} <span class="muted">${esc(I18n.t("set.agents.temp_hint", "(0 — строго, 1 — свободнее)"))}</span></span><input type="number" name="temperature" min="0" max="2" step="0.1" value="${esc(a.temperature)}"></label>
    <div class="set-row"><span>${esc(I18n.t("set.agents.steps", "Читает этапы анкеты"))}</span><span class="set-checks">${steps.map(st => `<label><input type="checkbox" name="step" value="${esc(st.id)}"${a.steps.includes(st.id) ? " checked" : ""}> ${esc(st.title)}</label>`).join("")}</span></div>
    <div class="set-row wide set-agent-text-row"><span class="grp set-agent-texts">
      <button type="button" class="btn" data-edit="prompt">${esc(I18n.t("set.agents.prompt", "Инструкция агенту"))}</button>
      ${a.id === "endocrinologist" ? `<button type="button" class="btn" data-edit="examMap">${esc(I18n.t("set.agents.exam_map", "Карта обследования"))}</button>` : ""}
      <button type="button" class="btn" data-edit="protocols">${esc(I18n.t("set.agents.protocols", "Протоколы осмотра"))}</button>
    </span></div>
    <div class="set-foot"><span class="set-saved ok"></span></div>
  </div>`;
    return fold("agent-" + a.id, agentDisplayName(a), agentStatus(a, s), body, {
        trail: switchHtml("enabled", a.enabled, enabledAria),
    });
}
/** Редактор длинного текста агента (инструкция / карта / протоколы) во всплывающем окне. */
function openAgentTextEditor(opts) {
    const st0 = load();
    const a0 = st0.agents.find(x => x.id === opts.agentId);
    if (!a0)
        return;
    const initial = opts.field === "examMap" ? (a0.examMap || "")
        : opts.field === "protocols" ? (a0.protocols || "")
            : a0.prompt;
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    ov.innerHTML = `<div class="cv-dialog agent-text-dlg" role="dialog" aria-modal="true" aria-labelledby="agent-text-title">
    <div class="cv-head"><b id="agent-text-title">${esc(opts.title)} · ${esc(agentDisplayName(a0))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("cmp.close", "закрыть"))}">✕</button></div>
    <textarea class="agent-text-ta" spellcheck="true">${esc(initial)}</textarea>
    <div class="grp">
      <button type="button" class="btn primary" data-save>${esc(I18n.t("common.save", "Сохранить"))}</button>
      <button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button>
    </div>
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    const ta = q(ov, "textarea.agent-text-ta");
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
    q(ov, "[data-save]").onclick = () => {
        const st = load();
        const a = st.agents.find(x => x.id === opts.agentId);
        if (!a) {
            close();
            return;
        }
        if (opts.field === "examMap")
            a.examMap = ta.value;
        else if (opts.field === "protocols")
            a.protocols = ta.value;
        else
            a.prompt = ta.value;
        save(st);
        opts.onSaved();
        close();
    };
    setTimeout(() => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }, 0);
}
// ---------- хранение ----------
function whereText() {
    const st = Store.state;
    const w = st.where === "folder"
        ? I18n.t("set.where.folder", "Настройки хранятся в папке «{name}» на этом компьютере.", { name: st.folderName })
        : I18n.t("set.where.browser", "Настройки хранятся в этом браузере.");
    return w + (st.encrypted ? " " + I18n.t("set.where.encrypted", "Ключи зашифрованы паролем.") : "");
}
// Плашка над провайдерами и агентами (и во вкладке распознавания): нужен пароль или доступ к папке
export function gateHtml() {
    const st = Store.state;
    if (st.where === "folder" && !st.loaded)
        return `<div class="note gate">
      <b>${esc(I18n.t("set.gate.folder_title", "Нет доступа к папке настроек «{name}».", { name: st.folderName }))}</b> ${esc(I18n.t("set.gate.folder_hint", "Браузер спрашивает разрешение заново после перезапуска."))}
      <div class="grp"><button type="button" class="btn primary" data-gate="grant">${esc(I18n.t("set.gate.grant", "Разрешить доступ к папке"))}</button></div>
      ${st.error ? `<div class="err">${esc(st.error)}</div>` : ""}</div>`;
    if (st.locked)
        return `<form class="note gate" data-gate-form>
      <b>${esc(I18n.t("set.gate.locked_title", "Ключи API зашифрованы."))}</b> ${esc(I18n.t("set.gate.locked_hint", "Введите пароль, чтобы ими пользоваться в этой вкладке."))}
      <div class="grp"><input type="password" name="pw" autocomplete="current-password" placeholder="${esc(I18n.t("set.gate.pw_ph", "пароль"))}" aria-label="${esc(I18n.t("set.gate.pw_ph", "пароль"))}"><button type="submit" class="btn primary">${esc(I18n.t("set.gate.unlock", "Открыть"))}</button></div>
      <div class="err" data-gate-err></div></form>`;
    return st.error ? `<div class="note gate err">${esc(st.error)}</div>` : "";
}
export function bindGate(root, after) {
    const g = root.querySelector('[data-gate="grant"]');
    if (g)
        g.onclick = () => Store.grant().then(after).catch(e => alert((e instanceof Error && e.message) || e));
    const f = root.querySelector("[data-gate-form]");
    if (f)
        f.onsubmit = ev => {
            ev.preventDefault();
            const pw = f.querySelector("[name=pw]").value;
            const err = f.querySelector("[data-gate-err]");
            err.textContent = I18n.t("set.gate.checking", "Проверяю…");
            Store.unlock(pw).then(after).catch(e => { err.textContent = (e instanceof Error && e.message) || String(e); });
        };
}
/** Простая подсветка CSS для редактора в Прочее (без внешних библиотек). */
function highlightCss(code) {
    let i = 0;
    let out = "";
    const n = code.length;
    const push = (cls, s) => {
        out += cls ? `<span class="ch-${cls}">${esc(s)}</span>` : esc(s);
    };
    while (i < n) {
        if (code[i] === "/" && code[i + 1] === "*") {
            let j = code.indexOf("*/", i + 2);
            if (j < 0)
                j = n - 2;
            push("cmt", code.slice(i, Math.min(j + 2, n)));
            i = Math.min(j + 2, n);
            continue;
        }
        if (code[i] === '"' || code[i] === "'") {
            const q = code[i];
            let j = i + 1;
            while (j < n) {
                if (code[j] === "\\") {
                    j += 2;
                    continue;
                }
                if (code[j] === q) {
                    j++;
                    break;
                }
                j++;
            }
            push("str", code.slice(i, j));
            i = j;
            continue;
        }
        if (code[i] === "#") {
            let j = i + 1;
            while (j < n && /[0-9a-fA-F]/.test(code[j]))
                j++;
            if (j - i >= 4 && j - i <= 9) {
                push("col", code.slice(i, j));
                i = j;
                continue;
            }
        }
        if (code[i] === "@") {
            let j = i + 1;
            while (j < n && /[\w-]/.test(code[j]))
                j++;
            push("at", code.slice(i, j));
            i = j;
            continue;
        }
        if (/\d/.test(code[i]) || (code[i] === "." && i + 1 < n && /\d/.test(code[i + 1])) ||
            (code[i] === "-" && i + 1 < n && /\d/.test(code[i + 1]))) {
            let j = i;
            if (code[j] === "-")
                j++;
            while (j < n && /[\d.]/.test(code[j]))
                j++;
            while (j < n && /[a-z%]/i.test(code[j]))
                j++;
            push("num", code.slice(i, j));
            i = j;
            continue;
        }
        if (/[a-zA-Z_\-]/.test(code[i])) {
            let j = i;
            while (j < n && /[\w-]/.test(code[j]))
                j++;
            const word = code.slice(i, j);
            let k = j;
            while (k < n && (code[k] === " " || code[k] === "\t"))
                k++;
            if (code[k] === ":")
                push("prop", word);
            else if (word === "important" || word === "inherit" || word === "initial" || word === "unset" || word === "none" || word === "auto")
                push("kw", word);
            else
                push("id", word);
            i = j;
            continue;
        }
        if ("{}:;,()[]!".includes(code[i])) {
            push("pun", code[i]);
            i++;
            continue;
        }
        push("", code[i]);
        i++;
    }
    return out + "\n";
}
function openArticlesCssEditor(onDone) {
    const own = load().articlesCss || "";
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    // Стили редактора — в самом диалоге: иначе свой override site.css их не увидит
    ov.innerHTML = `<style>
.css-ed{position:relative;flex:1 1 auto;min-height:min(55vh,480px);border:1px solid var(--line);border-radius:8px;background:var(--bg);overflow:hidden}
.css-ed-hl,.articles-css{margin:0;box-sizing:border-box;width:100%;height:100%;min-height:min(55vh,480px);padding:10px 12px;border:0;border-radius:8px;font:18px/1.45 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:2;white-space:pre;overflow:auto;word-wrap:normal;overflow-wrap:normal}
.css-ed-hl{position:absolute;inset:0;pointer-events:none;z-index:0;color:var(--ink);background:transparent}
.articles-css{position:relative;z-index:1;resize:none;background:transparent;color:transparent;caret-color:var(--ink);outline:none}
.articles-css::selection{background:color-mix(in srgb,var(--accent) 35%,transparent);color:transparent}
.css-ed .ch-cmt{color:#6a737d;font-style:italic}.css-ed .ch-str{color:#032f62}.css-ed .ch-at{color:#d73a49;font-weight:600}
.css-ed .ch-prop{color:#005cc5}.css-ed .ch-num{color:#e36209}.css-ed .ch-col{color:#6f42c1}
.css-ed .ch-pun{color:var(--muted)}.css-ed .ch-kw{color:#d73a49}.css-ed .ch-id{color:var(--ink)}
html[data-theme="dark"] .css-ed .ch-cmt{color:#8b949e}html[data-theme="dark"] .css-ed .ch-str{color:#a5d6ff}
html[data-theme="dark"] .css-ed .ch-at{color:#ff7b72}html[data-theme="dark"] .css-ed .ch-prop{color:#79c0ff}
html[data-theme="dark"] .css-ed .ch-num{color:#ffa657}html[data-theme="dark"] .css-ed .ch-col{color:#d2a8ff}
html[data-theme="dark"] .css-ed .ch-pun{color:#8b949e}html[data-theme="dark"] .css-ed .ch-kw{color:#ff7b72}
.articles-css-dlg{width:min(960px,100%)}
</style>
  <div class="cv-dialog articles-css-dlg" role="dialog" aria-modal="true" aria-labelledby="articles-css-title">
    <div class="cv-head"><b id="articles-css-title">${esc(I18n.t("set.misc.css", "CSS"))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close", "Закрыть"))}">✕</button></div>
    <div class="css-ed">
      <pre class="css-ed-hl" aria-hidden="true"></pre>
      <textarea class="articles-css" spellcheck="false" disabled autocomplete="off" autocorrect="off" autocapitalize="off">${esc(I18n.t("set.misc.css_loading", "Загрузка…"))}</textarea>
    </div>
    <p class="muted small" data-css-hint></p>
    <div class="grp">
      <button type="button" class="btn primary" data-css="save" disabled>${esc(I18n.t("common.save", "Сохранить"))}</button>
      <button type="button" class="btn" data-css="reset" disabled>${esc(I18n.t("set.misc.css_reset", "Сбросить к исходному"))}</button>
      <button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button>
      <span class="muted" data-css-flash></span>
    </div>
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    const ta = q(ov, "textarea.articles-css");
    const hl = q(ov, "pre.css-ed-hl");
    const hint = q(ov, "[data-css-hint]");
    const flash = q(ov, "[data-css-flash]");
    const saveBtn = q(ov, '[data-css="save"]');
    const resetBtn = q(ov, '[data-css="reset"]');
    let defaultCss = "";
    let dirty = false;
    const norm = (t) => t.replace(/\r\n/g, "\n").trimEnd() + "\n";
    const paintHl = () => {
        hl.innerHTML = highlightCss(ta.value);
        hl.scrollTop = ta.scrollTop;
        hl.scrollLeft = ta.scrollLeft;
    };
    const refreshHint = () => {
        const saved = load().articlesCss || "";
        const cur = norm(ta.value);
        const def = defaultCss ? norm(defaultCss) : "";
        const savedN = saved ? norm(saved) : "";
        if (def && cur === def && !saved)
            hint.textContent = I18n.t("set.misc.css_hint_base", "Исходный CSS.");
        else if (savedN && cur === savedN)
            hint.textContent = I18n.t("set.misc.css_hint_own", "Свой CSS (сохранён в этом браузере).");
        else if (def && cur === def && saved)
            hint.textContent = I18n.t("set.misc.css_hint_mixed", "В поле исходник; в браузере ещё свой — «Сбросить» или «Сохранить».");
        else
            hint.textContent = I18n.t("set.misc.css_hint_dirty", "Изменён — нажмите «Сохранить», чтобы применить в этом браузере.");
    };
    const close = () => {
        document.removeEventListener("keydown", onKey);
        ov.remove();
        unlockScroll();
    };
    const onKey = (e) => {
        if (e.key !== "Escape")
            return;
        if (dirty && !confirm(I18n.t("set.misc.css_close_confirm", "Закрыть без сохранения?")))
            return;
        close();
    };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => {
        if (e.target !== ov)
            return;
        if (dirty && !confirm(I18n.t("set.misc.css_close_confirm", "Закрыть без сохранения?")))
            return;
        close();
    });
    ov.querySelectorAll("[data-close]").forEach(b => {
        b.onclick = () => {
            if (dirty && !confirm(I18n.t("set.misc.css_close_confirm", "Закрыть без сохранения?")))
                return;
            close();
        };
    });
    fetchDefaultArticlesCss().then(def => {
        defaultCss = norm(def);
        ta.value = own || defaultCss;
        ta.disabled = false;
        saveBtn.disabled = false;
        resetBtn.disabled = false;
        paintHl();
        refreshHint();
        ta.focus();
    }).catch(e => {
        ta.value = own || "";
        ta.disabled = false;
        saveBtn.disabled = false;
        resetBtn.disabled = !own;
        paintHl();
        hint.innerHTML = `<span class="err">${esc((e && e.message) || I18n.t("set.misc.css_load_err", "не удалось загрузить исходный CSS"))}</span>`;
        ta.focus();
    });
    ta.oninput = () => { dirty = true; paintHl(); refreshHint(); };
    ta.onscroll = () => { hl.scrollTop = ta.scrollTop; hl.scrollLeft = ta.scrollLeft; };
    saveBtn.onclick = () => {
        const text = ta.value;
        const st = load();
        if (!defaultCss || norm(text) !== norm(defaultCss))
            st.articlesCss = text;
        else
            st.articlesCss = "";
        save(st);
        dirty = false;
        refreshHint();
        savedFlash(flash);
        onDone();
    };
    resetBtn.onclick = () => {
        if (!defaultCss)
            return;
        ta.value = defaultCss;
        const st = load();
        st.articlesCss = "";
        save(st);
        dirty = false;
        paintHl();
        refreshHint();
        savedFlash(flash);
        onDone();
    };
}
/** `#/settings/lang` или `#/settings/lang/en` — какой словарь открыт. */
function langFocusId() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    if (parts[0] === "settings" && parts[1] === "lang" && parts[2]) {
        const id = parts[2];
        if (I18n.LOCALE_IDS.includes(id))
            return id;
    }
    return "ru";
}
/** JSON словаря с ключами по алфавиту — удобно копировать целиком в переводчик. */
function langDictText(dict) {
    const sorted = {};
    for (const k of Object.keys(dict).sort((a, b) => a.localeCompare(b)))
        sorted[k] = dict[k];
    return JSON.stringify(sorted, null, 2);
}
/** Разобрать JSON объекта строк; иначе ошибка. */
function parseLangDict(raw) {
    const j = JSON.parse(raw);
    if (!j || typeof j !== "object" || Array.isArray(j))
        throw new Error("нужен JSON-объект вида { \"ключ\": \"текст\" }");
    const out = {};
    for (const [k, v] of Object.entries(j)) {
        if (typeof v !== "string")
            throw new Error(`значение «${k}» должно быть строкой`);
        out[k] = v;
    }
    return out;
}
/** Оверлей = только отличия от встроенного словаря. */
function langOverlayDiff(builtin, next) {
    const ov = {};
    for (const [k, v] of Object.entries(next)) {
        if ((builtin[k] ?? "") !== v)
            ov[k] = v;
    }
    // ключ был во встроенном, в новом тексте его нет — считаем удалением (пустая строка в оверлее)
    for (const k of Object.keys(builtin)) {
        if (!Object.prototype.hasOwnProperty.call(next, k))
            ov[k] = "";
    }
    return ov;
}
/** Настройки → Язык: одно общее JSON-поле словаря (удобно копировать на перевод). Без переключения UI. */
/** Настройки → Формула: способ силы отклонения + пояснение расчёта (калибровка). */
function drawFormula(main) {
    const m = load().signMethod === "dev" ? "dev" : "crit";
    const paintDesc = (method) => {
        const common = `
      <h3>${esc(I18n.t("set.fx.common_title", "Общая схема"))}</h3>
      <pre class="fx-math">${esc(I18n.t("set.fx.common_math", `P = 1 / (1 + e^(−балл))
балл = logit(prior) + Σ вкладов
вклад = ± w × s × K × spec
  (в норме и «снижает» → −w × NORMAL_LOWER × K
   не сдан → не считается)`))}</pre>
      <p>${esc(I18n.t("set.fx.common_desc", "prior — распространённость диагноза; w — важность признака 0–10; s — сила отклонения 0…1; K = {k}; spec — специфичность анализа (чем чаще анализ у многих диагнозов, тем меньше вес).", { k: Sg.K }))}</p>`;
        if (method === "dev") {
            return `${common}
      <h3>${esc(I18n.t("set.fx.dev_title", "Сила s — по проценту отклонения"))}</h3>
      <pre class="fx-math">${esc(I18n.t("set.fx.dev_math", `если |отклонение| < {n}% → s = 0 (норма)
иначе s = min(1, |отклонение| / {f}%)`, { n: Sg.DEV_NORMAL, f: Sg.DEV_FULL }))}</pre>
      <p>${esc(I18n.t("set.fx.dev_desc", "Одинаковые пороги для всех показателей. Лёгкое отклонение уже даёт ненулевую силу, но «чуть ниже нормы» и «угрожающе» различаются только линейно по проценту — без своей кривой опасности у показателя."))}</p>
      <h3>${esc(I18n.t("set.fx.ex_title", "Пример"))}</h3>
      <p>${esc(I18n.t("set.fx.ex_dev", "ЛПВП 1,1 при норме 1,6 — отклонение −31%. s = 31 / {f} ≈ 0,62. Для метаболического синдрома такой сигнал уже участвует в сумме вкладов.", { f: Sg.DEV_FULL }))}</p>`;
        }
        return `${common}
      <h3>${esc(I18n.t("set.fx.crit_title", "Сила s — по критичности"))}</h3>
      <pre class="fx-math">${esc(I18n.t("set.fx.crit_math", `критичность k = кривая показателя (0…100)
если k ≤ {safe} → s = 0 (безопасная зона)
иначе s = k / 100`, { safe: SAFE_MAX }))}</pre>
      <p>${esc(I18n.t("set.fx.crit_desc", "У каждого показателя своя кривая критичности (Нормы и веса). Она описывает опасность отклонения. В безопасной зоне сила обнуляется — даже высокий вес признака тогда не даёт вклада (это открытый вопрос калибровки)."))}</p>
      <h3>${esc(I18n.t("set.fx.ex_title", "Пример"))}</h3>
      <p>${esc(I18n.t("set.fx.ex_crit", "ЛПВП 1,1 при норме 1,6 (−31%). По кривой критичности такое отклонение часто ещё в безопасной зоне → s = 0, и даже при большом весе ЛПВП для метаболического синдрома вклад будет 0."))}</p>`;
    };
    main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.formula", "Формула"))}</h2><span class="muted">${esc(I18n.t("set.fx.head_note", "калибровка вероятности"))}</span></div>
    <p class="muted set-hint">${esc(I18n.t("set.fx.lead", "Переключение силы отклонения меняет, насколько сильно тот же анализ поднимает или снижает процент диагноза у клиента (вкладка «Диагнозы»). Признаки и веса не меняются — только расчёт силы s. «По критичности» часто обнуляет лёгкие отклонения; «по % отклонения» учитывает их раньше. Сравните оба способа на одной анкете."))}</p>
    <div class="fx-layout">
      <div class="card fx-pick" role="radiogroup" aria-label="${esc(I18n.t("set.fx.method", "Сила отклонения"))}">
        <b>${esc(I18n.t("set.fx.method", "Сила отклонения"))}</b>
        <label class="fx-opt"><input type="radio" name="fxm" value="crit"${m === "crit" ? " checked" : ""}><span><strong>${esc(I18n.t("set.fx.opt.crit", "По критичности"))}</strong><small>${esc(I18n.t("set.fx.opt.crit_sub", "кривая показателя 0–100"))}</small></span></label>
        <label class="fx-opt"><input type="radio" name="fxm" value="dev"${m === "dev" ? " checked" : ""}><span><strong>${esc(I18n.t("set.fx.opt.dev", "По % отклонения"))}</strong><small>${esc(I18n.t("set.fx.opt.dev_sub", "норма менее {n}%, полная сила от {f}%", { n: Sg.DEV_NORMAL, f: Sg.DEV_FULL }))}</small></span></label>
      </div>
      <div class="card fx-desc" data-fx-desc>${paintDesc(m)}</div>
    </div>`;
    const desc = q(main, "[data-fx-desc]");
    main.querySelectorAll("[name=fxm]").forEach(r => r.addEventListener("change", () => {
        const next = r.value === "dev" ? "dev" : "crit";
        const st = load();
        st.signMethod = next;
        save(st);
        desc.innerHTML = paintDesc(next);
    }));
}
function drawLang(main) {
    const paint = () => {
        const loc = langFocusId();
        const builtin = I18n.builtinDict(loc);
        const eff = I18n.effectiveDict(loc);
        const ownCount = Object.keys(load().i18n?.[loc] || {}).length;
        const chips = I18n.LOCALE_IDS.map(id => {
            const code = id.toUpperCase();
            const name = I18n.LOCALE_LABEL[id];
            return `<a class="dx-chip lang-chip${id === loc ? " on" : ""}" href="#/settings/lang/${id}" title="${esc(name)}" aria-label="${esc(name)}">${esc(code)}</a>`;
        }).join("");
        const text = langDictText(eff);
        main.innerHTML = `<div class="set-head">
      <h2>${esc(I18n.t("set.head.lang", "Язык"))}</h2>
      <div class="dx-chips" role="tablist" aria-label="${esc(I18n.t("set.lang.dicts", "Словарь"))}">${chips}</div>
    </div>
      <div class="card i18n-card">
        <div class="grp">
          <button type="button" class="btn primary" data-i18n-save>${esc(I18n.t("set.lang.save", "Сохранить"))}</button>
          <button type="button" class="btn" data-i18n-reload>${esc(I18n.t("set.lang.reload", "Вернуть сохранённое"))}</button>
          <button type="button" class="btn" data-i18n-reset${ownCount ? "" : " disabled"}>${ownCount
            ? esc(I18n.t("set.lang.reset_n", "Сбросить к встроенному ({n})", { n: ownCount }))
            : esc(I18n.t("set.lang.reset", "Сбросить к встроенному"))}</button>
          <span class="muted" data-i18n-flash></span>
        </div>
        <p class="err" data-i18n-err hidden></p>
        <textarea class="i18n-ta" data-i18n-ta spellcheck="true" aria-label="${esc(I18n.t("set.lang.dicts", "Словарь"))} ${esc(I18n.LOCALE_LABEL[loc])}">${esc(text)}</textarea>
      </div>`;
        const ta = q(main, "[data-i18n-ta]");
        const errEl = q(main, "[data-i18n-err]");
        const showErr = (msg) => {
            if (!errEl)
                return;
            if (!msg) {
                errEl.hidden = true;
                errEl.textContent = "";
                return;
            }
            errEl.hidden = false;
            errEl.textContent = msg;
        };
        q(main, "[data-i18n-save]").onclick = () => {
            try {
                const next = parseLangDict(ta.value);
                const ov = langOverlayDiff(builtin, next);
                const st = load();
                if (!st.i18n)
                    st.i18n = {};
                if (Object.keys(ov).length)
                    st.i18n[loc] = ov;
                else
                    delete st.i18n[loc];
                save(st);
                showErr("");
                paint();
                savedFlash(q(main, "[data-i18n-flash]"));
            }
            catch (e) {
                showErr((e instanceof Error && e.message) || String(e));
            }
        };
        q(main, "[data-i18n-reload]").onclick = () => {
            ta.value = langDictText(I18n.effectiveDict(loc));
            showErr("");
        };
        const resetBtn = q(main, "[data-i18n-reset]");
        if (resetBtn)
            resetBtn.onclick = () => {
                if (!ownCount)
                    return;
                if (!confirm(I18n.t("set.lang.reset_confirm", "Сбросить словарь «{name}» к встроенному?", { name: I18n.LOCALE_LABEL[loc] })))
                    return;
                const st = load();
                if (st.i18n)
                    delete st.i18n[loc];
                save(st);
                paint();
                savedFlash(q(main, "[data-i18n-flash]"));
            };
    };
    paint();
}
function drawMisc(main, redraw) {
    const paint = () => {
        const st = Store.state;
        const nowFolder = I18n.t("set.store.now_folder", "в папке «{name}», файл {file}", { name: st.folderName, file: Store.FILE })
            + (st.loaded ? "" : ' — <span class="err">' + esc(I18n.t("set.store.no_access", "нет доступа")) + "</span>");
        const folderCard = `<div class="card store-card">
      <h2>${esc(I18n.t("set.store.where_title", "Где хранить настройки"))}</h2>
      <p class="muted">${esc(I18n.t("set.store.where_lead", "Провайдеры, ключи API, агенты — всё, что есть в настройках, хранится одним файлом у вас. На сервер ничего не уходит."))}</p>
      <p><b>${esc(I18n.t("set.store.now", "Сейчас:"))}</b> ${st.where === "folder" ? nowFolder : esc(I18n.t("set.store.now_browser", "в этом браузере"))}.</p>
      ${Store.folderSupported ? `<div class="grp">
        <button type="button" class="btn primary" data-st="folder">${esc(st.where === "folder"
            ? I18n.t("set.store.pick_other", "Выбрать другую папку")
            : I18n.t("set.store.pick", "Хранить в папке на компьютере"))}</button>
        ${st.where === "folder" && !st.loaded ? `<button type="button" class="btn" data-gate="grant">${esc(I18n.t("set.gate.grant", "Разрешить доступ к папке"))}</button>` : ""}
        ${st.where === "folder" ? `<button type="button" class="btn" data-st="browser">${esc(I18n.t("set.store.to_browser", "Хранить в браузере"))}</button>` : ""}
      </div>
      <p class="muted small">${esc(I18n.t("set.store.folder_hint", "В папке настройки переживут очистку браузера, и их легко перенести на другой компьютер. После перезапуска браузер может один раз спросить разрешение на доступ к папке. Выберите отдельную папку — не ту, где лежат клиенты."))}</p>`
            : noFsNoteHtml()}
    </div>`;
        const encLabel = I18n.t("set.store.enc_label", "Шифровать ключи API");
        const encCard = `<div class="card store-card">
      <h2>${esc(I18n.t("set.store.enc_title", "Шифрование ключей паролем"))}</h2>
      <div class="set-row"><span>${esc(encLabel)}<small>${esc(I18n.t("set.store.enc_hint", "если кто-то получит доступ к компьютеру или папке, ключи без пароля бесполезны"))}</small></span><span>${switchHtml("enc", st.encrypted, encLabel)}</span></div>
      <form class="enc-form" data-enc-on hidden>
        <p class="muted small">${esc(I18n.t("set.store.enc_note", "Пароль нигде не сохраняется. После перезагрузки страницы кабинет попросит его снова. Если пароль забыть, ключи придётся ввести заново."))}</p>
        <div class="grp"><input type="password" name="p1" autocomplete="new-password" placeholder="${esc(I18n.t("set.store.enc_p1", "новый пароль"))}" aria-label="${esc(I18n.t("set.store.enc_p1", "новый пароль"))}"><input type="password" name="p2" autocomplete="new-password" placeholder="${esc(I18n.t("set.store.enc_p2", "ещё раз"))}" aria-label="${esc(I18n.t("set.store.enc_p2", "ещё раз"))}"><button type="submit" class="btn primary">${esc(I18n.t("set.store.enc_go", "Зашифровать"))}</button><button type="button" class="btn" data-enc-cancel>${esc(I18n.t("common.cancel", "Отмена"))}</button></div>
      </form>
      ${st.locked ? `<p class="muted small">${esc(I18n.t("set.store.enc_locked", "Сейчас ключи закрыты — введите пароль на вкладке «Провайдеры» или здесь:"))}</p>${gateHtml()}` : ""}
      <div class="err" data-enc-err></div>
    </div>`;
        const fileCard = `<div class="card store-card">
      <h2>${esc(I18n.t("set.store.file_title", "Перенос настроек файлом"))}</h2>
      <p class="muted">${esc(I18n.t("set.store.file_lead", "Чтобы перенести настройки на другой компьютер, в другой браузер или в будущее приложение.") + (st.encrypted ? I18n.t("set.store.file_enc", " Ключи в файле останутся зашифрованными — понадобится тот же пароль.") : ""))}</p>
      <p class="muted small">${esc(I18n.t("set.store.file_what", "В файл попадают: провайдеры и ключи API, агенты (врачи и помощник), общий провайдер и распознавание анализов, свои нормы и кривые, признаки диагнозов и привязки разделов, каталог анализов, правки языка и CSS статей. Клиенты и анкеты — нет, они хранятся отдельно."))}</p>
      <div class="grp"><button type="button" class="btn" data-st="export">${esc(I18n.t("set.store.export", "Сохранить настройки в файл"))}</button><label class="btn">${esc(I18n.t("set.store.import", "Загрузить из файла"))}<input type="file" data-st-import accept=".json,application/json" hidden></label></div>
    </div>`;
        const countersCard = `<div class="card store-card">
      <h2>${esc(I18n.t("set.misc.counters", "Счётчики сайта"))}</h2>
      <p class="muted">${esc(I18n.t("set.misc.counters_lead", "Яндекс.Метрику, Google Analytics и другой код шапки вставляйте в docs/assets/site-inject.html в репозитории (или на хостинге), затем выгружайте сайт. Из кабинета это не пишется — на статическом хосте нет защиты от правок гостей."))}</p>
    </div>`;
        const cssCard = `<div class="card store-card">
      <div class="misc-css-row">
        <h2>${esc(I18n.t("set.misc.css", "CSS"))}</h2>
        <button type="button" class="btn n-icon" data-css="edit" title="${esc(I18n.t("set.misc.css_edit", "Редактировать"))}" aria-label="${esc(I18n.t("set.misc.css_edit", "Редактировать"))}"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>
        <button type="button" class="btn n-icon" data-css="reset-card"${load().articlesCss ? "" : " disabled"} title="${esc(I18n.t("set.misc.css_reset", "Сбросить к исходному"))}" aria-label="${esc(I18n.t("set.misc.css_reset", "Сбросить к исходному"))}"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg></button>
        <span class="muted" data-css-flash></span>
      </div>
    </div>`;
        main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.misc", "Прочее"))}</h2><span class="muted">${esc(whereText())}</span></div>
      ${st.error ? `<div class="note err">${esc(st.error)}</div>` : ""}
      ${folderCard}${clientsFolderCardHtml()}${encCard}${fileCard}${countersCard}${cssCard}`;
        bindStorageControls(main, redraw);
        q(main, '[data-css="edit"]').onclick = () => openArticlesCssEditor(paint);
        const resetCard = q(main, '[data-css="reset-card"]');
        resetCard.onclick = () => {
            if (!load().articlesCss)
                return;
            if (!confirm(I18n.t("set.misc.css_reset_confirm", "Сбросить свой CSS сайта в этом браузере к исходному из репозитория?")))
                return;
            const st2 = load();
            st2.articlesCss = "";
            save(st2);
            paint();
            savedFlash(q(main, "[data-css-flash]"));
        };
    };
    paint();
}
/** Одинаковое предупреждение в обоих блоках хранения, если браузер без File System Access API. */
function noFsNoteHtml() {
    return `<div class="note">${esc(I18n.t("set.store.no_fs", "Этот браузер не умеет работать с папками на компьютере — нужен Chrome, Edge, Vivaldi, Яндекс.Браузер, Opera или другой браузер на Chromium. Откройте кабинет в одном из них — на этой странице появятся кнопки выбора папки."))}</div>`;
}
function clientsFolderPathHtml() {
    const st = FS.state;
    if (!st.handle)
        return "";
    return `<label class="store-path-lab">${esc(I18n.t("clients.store.path", "Путь к папке"))}
    <input type="text" name="clientpath" value="${esc(st.path)}" placeholder="${esc(I18n.t("clients.store.path_ph", "например, D:\\{name} — браузер путь не сообщает, можно вписать сами", { name: st.name }))}" spellcheck="false" autocomplete="off">
  </label>`;
}
function clientsFolderCardHtml() {
    const st = FS.state;
    const hooks = clientFolderHooks;
    const err = hooks ? hooks.folderErr() : "";
    let body = "";
    if (FS.ready()) {
        body += `<p>${esc(I18n.t("clients.store.ready", "", { name: st.name }))}</p>${clientsFolderPathHtml()}`;
    }
    else if (st.handle) {
        body += `<p>${esc(I18n.t("clients.store.need_pick", "", { name: st.name }))}</p>${clientsFolderPathHtml()}`;
    }
    else if (FS.supported) {
        body += `<p>${esc(I18n.t("clients.store.browser"))}</p>`;
    }
    else {
        body += `<p>${esc(I18n.t("clients.store.no_fs"))}</p>${noFsNoteHtml()}`;
    }
    if (FS.supported) {
        const unpickTitle = st.handle ? "" : I18n.t("clients.store.unpick_title", "уже сохраняется в браузере");
        body += `<div class="grp">
      <button type="button" class="btn${FS.ready() ? "" : " primary"}" data-cf="pick">${esc(I18n.t("clients.store.pick", "Выбрать папку"))}</button>
      <button type="button" class="btn" data-cf="unpick"${st.handle ? "" : " disabled"} title="${esc(unpickTitle)}">${esc(I18n.t("clients.store.unpick", "Сохранять в браузере"))}</button>
    </div>`;
    }
    if (err)
        body += `<p class="err">${esc(I18n.t("clients.store.write_err", "Не удалось записать в папку: {err}", { err }))}</p>`;
    const now = clientFolderStatus().label;
    const folderHint = FS.supported
        ? `<p class="muted small">${esc(I18n.t("set.store.clients_hint", "Выберите другую папку, не ту, где лежит файл настроек. После перезапуска браузер может снова спросить доступ к папке клиентов."))}</p>`
        : "";
    return `<div class="card store-card" data-clients-folder>
      <h2>${esc(I18n.t("set.store.clients_title", "Где хранить клиентов"))}</h2>
      <p class="muted">${esc(I18n.t("set.store.clients_lead", "Анкеты клиентов — отдельно от файла настроек. Можно держать только в браузере или ещё копировать в папку на компьютере (у каждого клиента своя подпапка)."))}</p>
      <p><b>${esc(I18n.t("set.store.now", "Сейчас:"))}</b> ${esc(now)}.</p>
      ${body}
      ${folderHint}
    </div>`;
}
function bindClientsFolder(main, redraw) {
    const hooks = clientFolderHooks;
    if (!hooks)
        return;
    const pathInp = main.querySelector("[name=clientpath]");
    if (pathInp) {
        const savePath = () => { void FS.setPath(pathInp.value).then(() => redraw()); };
        pathInp.onchange = savePath;
        pathInp.onkeydown = e => { if (e.key === "Enter") {
            e.preventDefault();
            pathInp.blur();
        } };
    }
    const pick = main.querySelector('[data-cf="pick"]');
    const unpick = main.querySelector('[data-cf="unpick"]');
    if (pick)
        pick.onclick = async () => {
            const prev = { handle: FS.state.handle, name: FS.state.name, path: FS.state.path, granted: FS.state.granted };
            try {
                await FS.choose();
                const inFolder = await FS.readAll();
                if (inFolder.length) {
                    const n = inFolder.length;
                    const ok = confirm(I18n.t("clients.store.confirm_sync", "", {
                        name: FS.state.name, n, word: hooks.clientsWord(n),
                    }));
                    if (!ok) {
                        await FS.restore(prev);
                        redraw();
                        return;
                    }
                }
                hooks.resetClientFolders();
                hooks.clearFolderErr();
                await hooks.syncFolder();
                redraw();
            }
            catch (e) {
                if (e instanceof Error && e.name === "AbortError")
                    return;
                hooks.setFolderError(e);
                redraw();
            }
        };
    if (unpick)
        unpick.onclick = async () => {
            if (!FS.state.handle)
                return;
            if (!confirm(I18n.t("clients.store.confirm_unpick", "", { name: FS.state.name })))
                return;
            await FS.disconnect();
            hooks.clearFolderErr();
            redraw();
        };
}
function bindStorageControls(main, redraw) {
    const st = Store.state;
    bindGate(main, redraw);
    bindClientsFolder(main, redraw);
    const fail = (e) => { if (e instanceof DOMException && e.name === "AbortError")
        return; alert((e instanceof Error && e.message) || String(e)); };
    const fb = main.querySelector('[data-st="folder"]');
    if (fb)
        fb.onclick = () => Store.chooseFolder(name => confirm(I18n.t("set.store.confirm_folder", "В папке «{name}» уже есть файл настроек {file}.\n\nOK — взять настройки из этого файла.\nОтмена — заменить его текущими настройками.", { name, file: Store.FILE }))).then(redraw).catch(fail);
    const bb = main.querySelector('[data-st="browser"]');
    if (bb)
        bb.onclick = () => {
            if (!confirm(I18n.t("set.store.confirm_browser", "Перенести настройки обратно в браузер? Файл в папке останется, но кабинет перестанет его обновлять.")))
                return;
            Store.toBrowser().then(redraw).catch(fail);
        };
    const sw = main.querySelector("[name=enc]");
    const onForm = main.querySelector("[data-enc-on]");
    const encErr = main.querySelector("[data-enc-err]");
    if (sw && onForm && encErr) {
        sw.addEventListener("change", () => {
            encErr.textContent = "";
            if (sw.checked && !st.encrypted) {
                onForm.hidden = false;
                onForm.querySelector("[name=p1]").focus();
                return;
            }
            if (!sw.checked && st.encrypted) {
                if (st.locked) {
                    sw.checked = true;
                    encErr.textContent = I18n.t("set.store.need_unlock", "Сначала введите пароль — иначе ключи не расшифровать.");
                    return;
                }
                if (!confirm(I18n.t("set.store.confirm_plain", "Выключить шифрование? Ключи будут храниться открытым текстом."))) {
                    sw.checked = true;
                    return;
                }
                Store.disableEncryption().then(redraw).catch(fail);
            }
        });
        main.querySelector("[data-enc-cancel]").onclick = () => { onForm.hidden = true; sw.checked = false; };
        onForm.onsubmit = ev => {
            ev.preventDefault();
            const p1 = onForm.querySelector("[name=p1]").value, p2 = onForm.querySelector("[name=p2]").value;
            if (p1.length < 6) {
                encErr.textContent = I18n.t("set.store.pw_short", "Пароль — не короче 6 символов.");
                return;
            }
            if (p1 !== p2) {
                encErr.textContent = I18n.t("set.store.pw_mismatch", "Пароли не совпадают.");
                return;
            }
            encErr.textContent = I18n.t("set.store.encrypting", "Шифрую…");
            Store.enableEncryption(p1).then(redraw).catch(fail);
        };
    }
    const exp = main.querySelector('[data-st="export"]');
    if (exp)
        exp.onclick = async () => {
            if (!st.encrypted && Object.values(load().providers).some(c => c && c.apiKey)
                && !confirm(I18n.t("set.store.export_warn", "Ключи API попадут в файл открытым текстом. Храните файл в надёжном месте (или сначала включите шифрование). Сохранить?")))
                return;
            const text = await Store.exportText();
            const a = document.createElement("a");
            a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
            a.download = "electrodoctor-settings-" + new Date().toISOString().slice(0, 10) + ".json";
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        };
    const imp = main.querySelector("[data-st-import]");
    if (imp)
        imp.onchange = async () => {
            const f = imp.files && imp.files[0];
            imp.value = "";
            if (!f)
                return;
            if (!confirm(I18n.t("set.store.import_confirm", "Заменить текущие настройки настройками из файла «{name}»?", { name: f.name })))
                return;
            try {
                await Store.importText(await f.text());
                redraw();
            }
            catch (e) {
                fail(e);
            }
        };
}
// ---------- нормы и веса ----------
// Все числовые показатели анализов (качественные «обнаружено / не обнаружено» не считаются).
// Норма — значение по умолчанию для всех клиентов (у клиента её можно изменить в анкете).
// Кривая критичности — отклонение от нормы в % → 0–100; безопасный диапазон считается по ней.
function bindWeightsFiles(main) {
    const download = (name, text) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    const today = () => new Date().toISOString().slice(0, 10);
    q(main, "#wdlbase").onclick = () => {
        if (!normsRaw) {
            alert(normsError || I18n.t("set.weights.err.no_base", "Исходные нормы не загружены."));
            return;
        }
        download("norms.json", normsRaw);
    };
    q(main, "#wdlcur").onclick = () => {
        if (!normsRaw) {
            alert(normsError || I18n.t("set.weights.err.no_base", "Исходные нормы не загружены."));
            return;
        }
        const j = JSON.parse(normsRaw), st = load();
        for (const [code, it] of Object.entries(j.items || {})) {
            const nv = (st.norms || {})[code], cv = (st.curves || {})[code];
            if (typeof nv === "number")
                it.norm = nv;
            if (cv)
                it.curve = { L: cv.L, R: cv.R, pts: cv.pts, ...(cv.linear ? { linear: true } : {}) };
            if (it.source)
                delete it.source;
        }
        j.updated = today();
        download("norms-" + today() + ".json", JSON.stringify(j, null, 2));
    };
    const imp = q(main, "#wimport");
    imp.onchange = async () => {
        const file = imp.files && imp.files[0];
        imp.value = "";
        if (!file)
            return;
        let j;
        try {
            j = JSON.parse(await file.text());
        }
        catch (e) {
            alert(I18n.t("set.weights.err.bad_json", "Файл не читается как JSON."));
            return;
        }
        if (!j || j.format !== "electrodoctor-norms" || !j.items) {
            alert(I18n.t("set.weights.err.bad_format", "Это не файл норм «Электродоктор Генетер» (нужен format: \"electrodoctor-norms\")."));
            return;
        }
        const st = load();
        const norms = { ...(st.norms || {}) }, cs = { ...(st.curves || {}) };
        let nN = 0, nC = 0, skip = 0;
        for (const [code, it] of Object.entries(j.items)) {
            if (!NORMS[code]) {
                skip++;
                continue;
            }
            if (typeof it.norm === "number" && isFinite(it.norm)) {
                if (it.norm === NORMS[code].v)
                    delete norms[code];
                else {
                    norms[code] = it.norm;
                    nN++;
                }
            }
            const c = it.curve;
            if (c && Array.isArray(c.pts) && c.pts.length >= 2 && typeof c.L === "number" && typeof c.R === "number") {
                const cur = { L: c.L, R: c.R, pts: c.pts, linear: !!c.linear };
                if (sameCurve(cur, baseCurve(code)))
                    delete cs[code];
                else {
                    cs[code] = cur;
                    nC++;
                }
            }
        }
        const skipLine = skip
            ? "\n" + I18n.t("set.weights.import_skip", "Неизвестных показателей пропущено: {n}.", { n: skip })
            : "";
        if (!confirm(I18n.t("set.weights.import_confirm", "Применить файл «{name}» как свои нормы и кривые?\nОтличается от исходного: норм — {nn}, кривых — {nc}.{skip}", { name: file.name, nn: nN, nc: nC, skip: skipLine })))
            return;
        st.norms = norms;
        st.curves = cs;
        save(st);
        drawWeights(main);
    };
    q(main, "#wresetall").onclick = () => {
        if (!confirm(I18n.t("set.weights.reset_confirm", "Вернуть исходные нормы и кривые критичности для всех показателей? Нормы, изменённые у отдельных клиентов, останутся.")))
            return;
        const st = load();
        st.norms = {};
        st.curves = {};
        save(st);
        drawWeights(main);
    };
}
function bindWeightsTable(main, fields, onChanged, skipSearch = false) {
    const byCode = new Map(fields.map(f => [f.code, f]));
    const safeCell = (code, unit) => {
        if (valueKindOf(code) !== "norm" || !NORMS[code]) {
            return `<span class="muted">${esc(weightKindLabel(code))}</span>`;
        }
        const nv = defaultNorm(code), c = curveFor(code), mine = typeof (load().norms || {})[code] === "number";
        const nb = `<b class="${mine ? "own" : ""}" title="${esc(mine ? I18n.t("set.weights.norm_own_tip", "норма изменена; встроенная {v}", { v: fmtNum(NORMS[code].v) }) : I18n.t("set.weights.norm_base_tip", "встроенная норма"))}">${fmtNum(nv)}</b>`;
        if (nv === 0)
            return `${nb}<small>${esc(I18n.t("set.weights.curve_off", "кривая не применяется — норма 0"))}</small>`;
        return `${nb}<small>${esc(I18n.t("set.weights.safe", "безопасно {range}", { range: safeText(c, nv, unit).range }))}</small>`;
    };
    const setNorm = (code, v) => {
        if (!NORMS[code])
            return;
        const st = load();
        const norms = { ...(st.norms || {}) };
        if (v === null || v === NORMS[code].v)
            delete norms[code];
        else
            norms[code] = v;
        st.norms = norms;
        save(st);
    };
    const dummyCurve = () => defaultCurve(1, "до 1");
    main.querySelectorAll("tr[data-w]").forEach(tr => {
        const code = tr.dataset.w;
        const f = byCode.get(code);
        if (!f)
            return;
        const safe = tr.querySelector("[data-safe]");
        const show = () => {
            const st = load();
            const changed = typeof (st.norms || {})[code] === "number" || !!(st.curves || {})[code];
            safe.innerHTML = safeCell(code, f.unit || "");
            const cb = tr.querySelector("[data-curve]");
            cb.classList.toggle("own", changed);
            const tag = tr.querySelector(".w-own");
            if (changed && !tag)
                cb.insertAdjacentHTML("afterend", `<span class="w-own" title="${esc(I18n.t("set.weights.own_tip", "норма или кривая изменены"))}">${esc(I18n.t("set.weights.own", "своя"))}</span>`);
            if (!changed && tag)
                tag.remove();
            onChanged && onChanged();
        };
        tr.querySelector("[data-curve]").onclick = () => {
            const hasN = !!NORMS[code];
            const base = hasN ? baseCurve(code) : dummyCurve();
            openEditor({
                title: f.label, unit: f.unit || "",
                norm: hasN ? defaultNorm(code) : 1,
                normBase: hasN ? NORMS[code].v : 1,
                curve: hasN ? curveFor(code) : dummyCurve(),
                base,
                showKind: true, kind: valueKindOf(code),
                onClose: (c, isBase, nv, kind) => {
                    saveLabKind(code, kind);
                    if (kind === "norm" && hasN) {
                        setNorm(code, nv);
                        const st = load();
                        const cs = { ...(st.curves || {}) };
                        if (isBase)
                            delete cs[code];
                        else
                            cs[code] = c;
                        st.curves = cs;
                        save(st);
                    }
                    show();
                    tr.querySelector("[data-curve]").focus();
                },
            });
        };
    });
    if (skipSearch)
        return;
    const qi = main.querySelector("#wq");
    if (!qi)
        return;
    qi.addEventListener("input", () => {
        const k = qi.value.trim().toLowerCase();
        let any = false;
        main.querySelectorAll("tr[data-w]").forEach(tr => {
            const ok = !k || (tr.dataset.k || "").includes(k);
            tr.hidden = !ok;
            if (ok)
                any = true;
        });
        const empty = main.querySelector("#wempty");
        if (empty)
            empty.hidden = any;
    });
}
function weightKindLabel(code) {
    const k = valueKindOf(code);
    return k === "presence"
        ? I18n.t("set.weights.kind.presence", "наличие")
        : k === "text"
            ? I18n.t("set.weights.kind.text", "текст")
            : I18n.t("set.weights.kind.norm", "норма");
}
function weightSearchKey(f) {
    return ((Labs.LABS[f.code]?.aliases || []).join(" ") + " " + f.label + " " + f.code).toLowerCase();
}
/** Признаки для цифр «в диагнозах» уже загружены и проиндексированы. */
let weightsDxReady = false;
let weightsDxLoading = null;
function weightRowHtml(f) {
    const own = load().norms || {}, curves = load().curves || {};
    const kind = valueKindOf(f.code);
    const n = NORMS[f.code], mine = typeof own[f.code] === "number", myCurve = !!curves[f.code];
    const art = weightArtUrl(f.code);
    const nameHtml = art
        ? `<a class="lab-name-link" href="${esc(art)}" target="_blank" rel="noopener" title="${esc(I18n.t("set.weights.article", "статья об анализе"))}"><b>${esc(f.label)}</b></a>`
        : `<b>${esc(f.label)}</b>`;
    const unit = f.unit ? `<span class="lab-unit">${esc(f.unit)}</span>` : "";
    const refsBtn = weightRefsHtml(f.code);
    const search = weightSearchKey(f);
    let mid;
    if (kind !== "norm" || !n) {
        mid = `<span class="muted">${esc(weightKindLabel(f.code))}</span>`;
    }
    else {
        const nv = defaultNorm(f.code), c = curveFor(f.code);
        const nb = `<b class="${mine ? "own" : ""}" title="${esc(mine ? I18n.t("set.weights.norm_own_tip", "норма изменена; встроенная {v}", { v: fmtNum(NORMS[f.code].v) }) : I18n.t("set.weights.norm_base_tip", "встроенная норма"))}">${fmtNum(nv)}</b>`;
        mid = nv === 0
            ? `${nb}<small>${esc(I18n.t("set.weights.curve_off", "кривая не применяется — норма 0"))}</small>`
            : `${nb}<small>${esc(I18n.t("set.weights.safe", "безопасно {range}", { range: safeText(c, nv, f.unit || "").range }))}</small>`;
    }
    const tip = n
        ? I18n.t("set.weights.norm_tip", "норма и безопасный диапазон; интервал {range}", { range: n.range })
        : I18n.t("set.weights.type_tip", "тип: {kind}", { kind: weightKindLabel(f.code) });
    const ownMark = myCurve || mine
        ? `<span class="w-own" title="${esc(I18n.t("set.weights.own_tip", "норма или кривая изменены"))}">${esc(I18n.t("set.weights.own", "своя"))}</span>`
        : "";
    return `<tr data-w="${esc(f.code)}" data-g="${esc(f.group)}" data-k="${esc(search)}">
    <td><span class="lab-name">${nameHtml}${unit}${refsBtn}</span><small>${esc(f.code)}${n && n.note ? " · " + esc(n.note) : ""}</small></td>
    <td class="w-safe" title="${esc(tip)}" data-safe>${mid}</td>
    <td><span class="w-curvecell"><button type="button" class="btn w-curve${myCurve || mine ? " own" : ""}" data-curve>${esc(I18n.t("set.weights.edit", "Настроить"))}</button>${ownMark}</span></td>
  </tr>`;
}
function openDxRefsPopup(code, label) {
    const list = Dx.diagnosesUsingLab(code);
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    const body = list.length
        ? `<ul class="w-dxrefs">${list.map(d => {
            const href = d.section
                ? `#/settings/diagnoses/${encodeURIComponent(d.section)}/${encodeURIComponent(d.file)}`
                : Dx.articleUrl(d.file);
            return `<li><a href="${esc(href)}" target="_blank" rel="noopener">${esc(d.title)}</a></li>`;
        }).join("")}</ul>`
        : `<p class="muted">${esc(I18n.t("set.weights.refs_empty", "Этот анализ пока не входит в признаки ни одного диагноза."))}</p>`;
    ov.innerHTML = `<div class="cv-dialog w-dxrefs-dlg" role="dialog" aria-modal="true" aria-labelledby="w-dxrefs-title">
    <div class="cv-head"><b id="w-dxrefs-title">${esc(label)} · ${esc(I18n.t("set.weights.refs_title", "в диагнозах ({n})", { n: list.length }))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("cmp.close", "закрыть"))}">✕</button></div>
    ${body}
    <div class="grp" style="margin-top:12px"><button type="button" class="btn" data-close>${esc(I18n.t("common.close", "Закрыть"))}</button></div>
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
    ov.querySelectorAll("[data-close]").forEach(b => b.onclick = close);
    ov.querySelector("[data-close]")?.focus();
}
function drawWeightsSection(main, sec, focusCode = "") {
    Labs.applyOwn(load().labs);
    const fields = weightFieldsIn(sec);
    const counts = new Map();
    for (const f of fields)
        counts.set(f.group, (counts.get(f.group) || 0) + 1);
    const groups = [...counts.keys()].sort((a, b) => (counts.get(b) - counts.get(a))
        || groupLabel(a, sec).localeCompare(groupLabel(b, sec), "ru"));
    const chip = (g, label, n, on = false) => `<button type="button" class="dx-chip${on ? " on" : ""}" data-g="${esc(g)}">${esc(label)} <span class="dx-chip-n">${n}</span></button>`;
    const emptyMsg = fields.length
        ? I18n.t("set.weights.none_found", "Ничего не найдено")
        : I18n.t("set.weights.sec_empty", "В этом разделе пока нет анализов.");
    main.innerHTML = `<div class="dx-secbar">
      <a href="#/settings/weights">${esc(I18n.t("set.weights.back", "← Все разделы"))}</a>
      ${SetLabs.secIcon(sec, 32)}
      <h2>${esc(weightSecTitle(sec))}</h2>
      <span class="muted" id="wcount">${fields.length} ${pluralPok(fields.length)}</span>
      <button type="button" class="btn primary" id="lab-new">${esc(I18n.t("set.weights.add", "+ Добавить анализ"))}</button>
      <input type="search" id="wq" placeholder="${esc(I18n.t("set.weights.search_ph", "Поиск по названию, коду, синониму"))}" aria-label="${esc(I18n.t("set.weights.search_aria", "поиск показателя"))}">
    </div>
    <div class="lab-chips" role="group" aria-label="${esc(I18n.t("set.weights.groups", "Группы"))}">
      ${chip("", I18n.t("set.weights.all", "Все"), fields.length, true)}
      ${groups.map(g => chip(g, groupLabel(g, sec), counts.get(g) || 0)).join("")}
    </div>
    <div class="lab-newform card" id="labnewform" hidden>
      <div class="lab-newgrid">
        <label>${esc(I18n.t("set.weights.fld.name", "Название"))} <input name="name" required placeholder="${esc(I18n.t("set.weights.fld.name_ph", "например, Витамин B12"))}"></label>
        <label>${esc(I18n.t("set.weights.fld.code", "Код"))} <input name="code" required placeholder="B12" pattern="[A-Za-z][A-Za-z0-9_]*" title="${esc(I18n.t("set.weights.fld.code_tip", "латиница, цифры, подчёркивание"))}"></label>
        <label>${esc(I18n.t("set.weights.fld.unit", "Единица"))} <input name="unit" placeholder="${esc(I18n.t("set.weights.fld.unit_ph", "пмоль/л"))}"></label>
        <label>${esc(I18n.t("set.weights.fld.type", "Тип"))} <select name="type"><option value="number">${esc(I18n.t("set.weights.kind.norm_num", "норма (число)"))}</option><option value="qual">${esc(I18n.t("set.weights.kind.presence", "наличие"))}</option><option value="text">${esc(I18n.t("set.weights.kind.text", "текст"))}</option></select></label>
        <label>${esc(I18n.t("set.weights.fld.group", "Группа"))} <select name="group">${groups.map(g => `<option value="${esc(g)}">${esc(groupLabel(g, sec))} (${counts.get(g) || 0})</option>`).join("")}
          <option value="${esc(sec.prefix + " — прочее")}">${esc(I18n.t("set.weights.other_group", "прочее"))}</option></select></label>
      </div>
      <p class="muted">${esc(I18n.t("set.weights.add_note", "Анализ попадёт в справочник и станет доступен в кабинете и признаках диагнозов."))}</p>
      <div class="grp"><button type="button" class="btn primary" data-lab-save>${esc(I18n.t("common.save", "Сохранить"))}</button><button type="button" class="btn" data-lab-cancel>${esc(I18n.t("common.cancel", "Отмена"))}</button><span class="err" data-lab-err></span></div>
    </div>
    <p class="muted set-hint">${esc(I18n.t("set.weights.sec_hint", "Тип показателя — «Настроить». Цифра у названия — в скольких диагнозах анализ в признаках (клик — список со ссылками на статьи)."))}</p>
    ${normsError ? `<div class="note err">${esc(normsError)}</div>` : ""}
    <div class="card tblwrap w-card"><table class="w-table">
      <thead><tr><th>${esc(I18n.t("set.weights.col.marker", "Показатель"))}</th><th>${esc(I18n.t("set.weights.col.norm", "Норма / тип"))}</th><th></th></tr></thead>
      <tbody>${fields.map(weightRowHtml).join("")}</tbody>
    </table>
    <p class="muted empty" id="wempty"${fields.length ? " hidden" : ""}>${esc(emptyMsg)}</p></div>`;
    const form = main.querySelector("#labnewform");
    let group = "";
    const applyFilter = () => {
        const s = (main.querySelector("#wq")?.value || "").trim().toLowerCase();
        let n = 0;
        main.querySelectorAll("tr[data-w]").forEach(tr => {
            const ok = (!group || tr.dataset.g === group) && (!s || (tr.dataset.k || "").includes(s));
            tr.hidden = !ok;
            if (ok)
                n++;
        });
        const empty = main.querySelector("#wempty");
        if (empty) {
            empty.hidden = n > 0;
            empty.textContent = fields.length
                ? I18n.t("set.weights.none_found", "Ничего не найдено")
                : I18n.t("set.weights.sec_empty", "В этом разделе пока нет анализов.");
        }
        const wc = main.querySelector("#wcount");
        if (wc) {
            wc.textContent = n !== fields.length
                ? I18n.t("set.weights.count_of", "{n} {word} из {total}", { n, word: pluralPok(n), total: fields.length })
                : `${n} ${pluralPok(n)}`;
        }
    };
    main.querySelectorAll(".lab-chips .dx-chip").forEach(b => b.addEventListener("click", () => {
        group = b.dataset.g || "";
        main.querySelectorAll(".lab-chips .dx-chip").forEach(x => x.classList.toggle("on", x === b));
        const gs = form.querySelector("[name=group]");
        if (gs && group)
            gs.value = group;
        applyFilter();
    }));
    main.querySelector("#lab-new").onclick = () => {
        form.hidden = false;
        const gs = form.querySelector("[name=group]");
        if (gs && group)
            gs.value = group;
        form.querySelector("[name=name]").focus();
    };
    form.querySelector("[data-lab-cancel]").onclick = () => {
        form.hidden = true;
        form.querySelector("[data-lab-err]").textContent = "";
    };
    form.querySelector("[data-lab-save]").onclick = () => {
        const err = form.querySelector("[data-lab-err]");
        const name = form.querySelector("[name=name]").value.trim();
        let code = form.querySelector("[name=code]").value.trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_");
        const unit = form.querySelector("[name=unit]").value.trim();
        const type = form.querySelector("[name=type]").value;
        const g = form.querySelector("[name=group]").value || `${sec.prefix} — прочее`;
        if (!name) {
            err.textContent = I18n.t("set.weights.err.name", "Укажите название.");
            return;
        }
        if (!code || !/^[A-Z][A-Z0-9_]*$/.test(code)) {
            err.textContent = I18n.t("set.weights.err.code", "Код: латиница, можно цифры и _ , начинается с буквы.");
            return;
        }
        Labs.applyOwn(load().labs);
        if (Labs.has(code)) {
            err.textContent = I18n.t("set.weights.err.code_exists", "Код {code} уже есть в справочнике.", { code });
            return;
        }
        const lab = { name, aliases: [], type, unit, group: g, inForm: false, refs: 0 };
        const st = load();
        st.labs = { ...(st.labs || {}), [code]: lab };
        save(st);
        Labs.applyOwn(st.labs);
        drawWeightsSection(main, sec);
    };
    bindWeightsTable(main, fields, undefined, true);
    main.querySelector("#wq")?.addEventListener("input", applyFilter);
    bindWeightRefButtons(main, fields);
    // Цифры «в диагнозах» — в фоне; без полной перерисовки (не сбиваем открытый редактор кривой).
    if (!weightsDxReady) {
        ensureWeightsDx().then(() => refreshWeightRefBadges(main, fields));
    }
    // переход из кабинета: #/settings/weights/<раздел>/<КОД> — прокрутить к строке, подсветить и открыть редактор
    if (focusCode) {
        const tr = main.querySelector(`tr[data-w="${CSS.escape(focusCode)}"]`);
        if (tr) {
            const g = tr.dataset.g || "";
            if (g) {
                const chipBtn = [...main.querySelectorAll(".lab-chips .dx-chip")].find(b => b.dataset.g === g);
                if (chipBtn)
                    chipBtn.click();
            }
            tr.classList.add("w-focus");
            requestAnimationFrame(() => {
                tr.scrollIntoView({ block: "center", behavior: "smooth" });
                const btn = tr.querySelector("[data-curve]");
                if (btn)
                    btn.click();
            });
        }
    }
}
/** Признаки/разделы для цифр «в диагнозах» — в фоне, UI Норм не блокируем. */
function ensureWeightsDx() {
    if (weightsDxReady)
        return Promise.resolve();
    if (weightsDxLoading)
        return weightsDxLoading;
    weightsDxLoading = Promise.all([Sg.loadSigns(), Dx.loadDiagnoses()])
        .then(() => {
        Dx.invalidateLabDxIndex();
        weightsDxReady = true;
        weightsDxLoading = null;
    })
        .catch(() => { weightsDxLoading = null; });
    return weightsDxLoading;
}
function weightRefsHtml(code) {
    if (!weightsDxReady) {
        return `<span class="lab-refs muted" title="${esc(I18n.t("set.weights.refs_loading", "считаю по признакам…"))}">…</span>`;
    }
    const dxN = Dx.diagnosesUsingLabCount(code);
    return dxN
        ? `<button type="button" class="lab-refs" data-refs="${esc(code)}" title="${esc(I18n.t("set.weights.refs_tip", "в скольких диагнозах используется"))}">${dxN}</button>`
        : `<span class="lab-refs zero" title="${esc(I18n.t("set.weights.refs0", "нет в признаках диагнозов"))}">0</span>`;
}
function bindWeightRefButtons(main, fields) {
    main.querySelectorAll("[data-refs]").forEach(b => {
        b.onclick = ev => {
            ev.preventDefault();
            ev.stopPropagation();
            const code = b.dataset.refs;
            const f = fields.find(x => x.code === code);
            const open = () => openDxRefsPopup(code, (f && f.label) || code);
            if (weightsDxReady)
                open();
            else
                ensureWeightsDx().then(open);
        };
    });
}
/** Подставить цифры диагнозов в уже нарисованную таблицу (после фоновой загрузки signs). */
function refreshWeightRefBadges(main, fields) {
    if (!weightsDxReady)
        return;
    main.querySelectorAll("tr[data-w]").forEach(tr => {
        const code = tr.dataset.w || "";
        const name = tr.querySelector(".lab-name");
        if (!code || !name)
            return;
        const old = name.querySelector(".lab-refs");
        if (!old)
            return;
        old.outerHTML = weightRefsHtml(code);
    });
    bindWeightRefButtons(main, fields);
}
function drawWeights(main) {
    if (!Object.keys(Labs.LABS).length) {
        main.innerHTML = `<p class="muted">${esc(I18n.t("set.weights.loading_labs", "Загружаю каталог анализов…"))}</p>`;
        Labs.loadLabs().then(() => { Labs.applyOwn(load().labs); drawWeights(main); });
        return;
    }
    Labs.applyOwn(load().labs);
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const sub = decodeURIComponent(parts[2] || "");
    const focusCode = decodeURIComponent(parts[3] || "");
    const sec = SetLabs.SECS.find(s => s.id === sub);
    if (sec) {
        drawWeightsSection(main, sec, focusCode);
        return;
    }
    // Главный экран: только карточки разделов. Таблицу поиска строим по запросу, signs — в фоне.
    const all = weightFields();
    const counts = SetLabs.SECS.map(s => ({ s, n: weightFieldsIn(s).length }));
    const totalLabel = I18n.t("set.weights.count", "{n} {word}", { n: all.length, word: pluralPok(all.length) });
    main.innerHTML = `
    <div class="set-head w-head">
      <h2>${esc(I18n.t("set.head.weights", "Нормы и веса"))}</h2>
      <span class="muted" id="wcount">${esc(totalLabel)}</span>
      <input type="search" id="wq" placeholder="${esc(I18n.t("set.weights.search_ph", "Поиск по названию, коду, синониму"))}" aria-label="${esc(I18n.t("set.weights.search_aria", "поиск показателя"))}">
    </div>
    ${normsError ? `<div class="note err">${esc(normsError)}</div>` : ""}
    <div class="w-bar">
      <span class="grp w-files">
        <button type="button" class="btn" id="wdlbase" title="${esc(I18n.t("set.weights.dl_base_tip", "файл docs/data/norms.json как есть"))}">${esc(I18n.t("set.weights.dl_base", "Скачать исходные"))}</button>
        <button type="button" class="btn" id="wdlcur" title="${esc(I18n.t("set.weights.dl_cur_tip", "тот же формат, но с вашими нормами и кривыми"))}">${esc(I18n.t("set.weights.dl_cur", "Скачать текущие"))}</button>
        <label class="btn" title="${esc(I18n.t("set.weights.import_tip", "применить нормы и кривые из файла как свои"))}">${esc(I18n.t("set.weights.import", "Загрузить из файла"))}<input type="file" id="wimport" accept=".json,application/json" hidden></label>
        <button type="button" class="btn" id="wresetall">${esc(I18n.t("set.weights.reset", "Вернуть всё исходное"))}</button>
      </span></div>
    <div class="dx-grid" id="wgrid">${counts.map(({ s, n }) => `<a class="dx-card" href="#/settings/weights/${esc(s.id)}">${SetLabs.secIcon(s)}<span class="dx-name">${esc(weightSecTitle(s))}</span><span class="dx-desc">${esc(weightSecDesc(s))}</span><span class="dx-count">${n} ${pluralPok(n)}</span></a>`).join("")}</div>
    <div class="card tblwrap w-card" id="wsearchhits" hidden>
      <table class="w-table">
        <thead><tr><th>${esc(I18n.t("set.weights.col.marker", "Показатель"))}</th><th>${esc(I18n.t("set.weights.col.norm", "Норма / тип"))}</th><th></th></tr></thead>
        <tbody id="wsearchbody"></tbody>
      </table>
      <p class="muted empty" id="wempty" hidden>${esc(I18n.t("set.weights.none_found", "Ничего не найдено"))}</p>
    </div>`;
    bindWeightsFiles(main);
    const grid = main.querySelector("#wgrid");
    const hits = main.querySelector("#wsearchhits");
    const body = main.querySelector("#wsearchbody");
    const empty = main.querySelector("#wempty");
    const wc = main.querySelector("#wcount");
    let painted = [];
    const paintHits = (list) => {
        painted = list;
        if (body)
            body.innerHTML = list.map(weightRowHtml).join("");
        bindWeightsTable(main, list, undefined, true);
        bindWeightRefButtons(main, list);
    };
    ensureWeightsDx().then(() => {
        if (painted.length)
            refreshWeightRefBadges(main, painted);
    });
    const applySearch = () => {
        const s = (main.querySelector("#wq")?.value || "").trim().toLowerCase();
        const searching = !!s;
        if (grid)
            grid.hidden = searching;
        if (hits)
            hits.hidden = !searching;
        if (!searching) {
            if (wc)
                wc.textContent = totalLabel;
            if (body)
                body.innerHTML = "";
            painted = [];
            return;
        }
        const list = all.filter(f => weightSearchKey(f).includes(s));
        paintHits(list);
        if (empty)
            empty.hidden = list.length > 0;
        if (wc) {
            wc.textContent = I18n.t("set.weights.count_of", "{n} {word} из {total}", {
                n: list.length, word: pluralPok(list.length), total: all.length,
            });
        }
    };
    main.querySelector("#wq")?.addEventListener("input", applySearch);
}
