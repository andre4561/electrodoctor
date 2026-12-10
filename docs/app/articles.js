// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — статьи об анализах: код → slug файла в docs/articles/lab-tests/ru/<slug>.ru.md.
// Название показателя на вкладке «Анализы» становится ссылкой на статью (открывается в новой вкладке).
// Новую статью добавить сюда одной строкой; тест проверяет, что файл существует.
export const LAB_ARTICLES = {
    HGB: "hgb",
    RBC: "rbc",
    HCT: "hct",
    MCV: "mcv",
    MCH: "mch",
    RDW: "rdw",
    WBC: "wbc",
    NEUT_PCT: "neut-pct",
    LYMPH_PCT: "lymph-pct",
    MONO_PCT: "mono-pct",
    EOS_PCT: "eos-pct",
    BASO_PCT: "baso-pct",
    PLT: "plt",
    ESR: "esr",
    HBA1C: "hba1c",
    CHOL: "chol",
    LDL: "ldl",
    HDL: "hdl",
    ALT: "alt",
    AST: "ast",
    GGT: "ggt",
    ALP: "alp",
    TBIL: "dbil",
    DBIL: "dbil",
    TP: "tp",
    CREA: "crea",
    UREA: "urea",
    UA: "ua",
    CRP: "crp",
    FE: "fe",
    FERRITIN: "ferritin",
    MG: "mg",
    INR: "inr",
    APTT: "aptt",
    FIBRINOGEN: "fibrinogen",
    TT: "tt",
    DDIMER: "ddimer",
    TSH: "tsh",
    FT4: "ft4",
    FT3: "ft3",
    VITD: "vitd",
    B12: "b12",
    FOLATE: "folate",
    CORTISOL: "cortisol",
    PRL: "prl",
    E2: "e2",
    PROG: "e2",
    TESTO: "testo",
    TESTO_FREE: "testo",
    DHEAS: "dheas",
    CA_ION: "ca-ion",
    CL: "cl",
    ZN: "zn",
    CU: "cu",
    SE: "se",
    IGA: "iga",
    IGM: "igm",
    IGG: "igg",
    RF: "rf",
    ASLO: "aslo",
    IGE: "ige",
    CALPROTECTIN: "calprotectin",
    LIPASE: "lipase",
    AMYLASE_P: "amylase-p",
    CYSC: "cysc",
    CPEP: "cpep",
    HOMA: "homa",
    ACTH: "acth",
    TROPONIN: "troponin",
    CK: "ck",
    APOB: "apoa1",
    APOA1: "apoa1",
    HCY: "hcy",
    LDH: "ldh",
};
/** Адрес статьи относительно кабинета: ../articles/lab-tests/ru/<slug>.ru.html */
export function labArticleHref(slug) {
    return "../articles/lab-tests/ru/" + encodeURIComponent(slug) + ".ru.html";
}
export function articleUrl(code) {
    const name = LAB_ARTICLES[code];
    return name ? labArticleHref(name) : undefined;
}
/** Словарь LAB_ARTICLES, иначе поле article из labs.json. */
export function articleUrlFor(code, fallbackSlug) {
    return articleUrl(code) || (fallbackSlug ? labArticleHref(fallbackSlug) : undefined);
}
