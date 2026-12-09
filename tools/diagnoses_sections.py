# SPDX-License-Identifier: AGPL-3.0-or-later
# Разделы диагнозов по врачебным специальностям: docs/data/diagnoses.json
# Статья попадает в раздел так (по убыванию приоритета):
#   1) явное поле sections: в YAML-шапке (id вроде cardio, endo) — разовая синхронизация: tools/dx_sections_sync.py;
#   2) OVERRIDES ниже;
#   3) пересечение tags статьи с тегами раздела;
#   4) раздел «Другое».
# «Дети», «Пожилые», «Неотложно» — не разделы, а пометки у диагноза (по tags).
# Запуск после добавления статей:  python tools/diagnoses_sections.py
import json, os, re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
DIR = os.path.join(ROOT, "docs/articles/diagnoses/ru")
OUT = os.path.join(ROOT, "docs/data/diagnoses.json")
# id, название, подпись, теги
SECTIONS = [
    ("cardio", "Кардиология", "Сердце и сосуды", ['Сердце', 'Сосуды']),
    ("pulmo", "Пульмонология", "Лёгкие и дыхание", ['Лёгкие']),
    ("gastro", "Гастроэнтерология", "Желудок, кишечник, печень", ['ЖКТ', 'Кишечник', 'Печень', 'Пищевод', 'Желчный_пузырь_и_желчные_пути']),
    ("endo", "Эндокринология", "Гормоны, диабет, обмен веществ", ['Гормональная_система', 'Диабет', 'Щитовидная_железа', 'Надпочечники', 'Метаболизм', 'Витамины_и_минералы', 'Водно-электролитный_баланс']),
    ("neuro", "Неврология", "Нервная система и мозг", ['Нервная_система', 'Мозг', 'Сон', 'Речь_и_коммуникация', 'Боль']),
    ("psych", "Психиатрия и психотерапия", "Психика и зависимости", ['Психическое_здоровье', 'Зависимости']),
    ("nephro", "Нефрология и урология", "Почки и мочевые пути", ['Почки', 'Мочевыделительная_система', 'Мочевой_пузырь']),
    ("gyn", "Гинекология и акушерство", "Женское здоровье, беременность", ['Матка', 'Яичники', 'Беременность_и_роды', 'Молочные_железы']),
    ("andro", "Андрология", "Мужское и сексуальное здоровье", ['Сексуальное_здоровье', 'Предстательная_железа']),
    ("hemat", "Гематология", "Кровь и лимфа", ['Кровь', 'Костный_мозг', 'Лимфатическая_система']),
    ("rheum", "Ревматология", "Суставы и соединительная ткань", ['Суставы', 'Соединительная_ткань']),
    ("ortho", "Травматология и ортопедия", "Кости, мышцы, травмы", ['Травмы', 'Кости', 'Опорно-двигательная_система', 'Мышцы']),
    ("derma", "Дерматология", "Кожа, волосы, ногти", ['Кожа']),
    ("ophth", "Офтальмология", "Глаза и зрение", ['Глаза_и_зрение']),
    ("ent", "Оториноларингология", "Ухо, горло, нос", ['Уши_и_слух', 'Горло_и_гортань', 'Нос_и_пазухи', 'ЛОР-органы']),
    ("dent", "Стоматология", "Зубы и полость рта", ['Рот']),
    ("infect", "Инфекционные болезни", "Инфекции и прививки", ['Инфекции', 'Вакцинация']),
    ("immuno", "Аллергология и иммунология", "Иммунитет и аллергия", ['Иммунная_система']),
    ("onco", "Онкология", "Опухоли", ['Онкология', 'Рак']),
    ("genetic", "Генетика", "Врождённые и наследственные", ['Врожденные_нарушения', 'ДНК']),
]
# id, название, теги
FLAGS = [
    ("child", "Дети", ['Детское_здоровье']),
    ("elderly", "Пожилые", ['Здоровье_пожилых']),
    ("urgent", "Неотложно", ['Неотложная_помощь', 'Отравления']),
]
# Ручные разделы для статей, которым теги не помогают (имя файла без .md → разделы)
OVERRIDES = {
    "bacterial-vaginosis": ["gyn", "infect"],
    "vulvodynia": ["gyn"],
    "endometriosis": ["gyn"],
    "hydrocele": ["andro", "nephro"],
    "testicular-torsion": ["andro", "nephro"],
}
OTHER = ("other", "Другое", "Без специальности")
SECTION_IDS = {s[0] for s in SECTIONS} | {OTHER[0]}

ETIOLOGY_TAGS = {"Инфекции", "Вакцинация"}
# Эвристика: “причина” (PR) — чаще всего этиологический агент/фактор.
# “следствие” (SL) — чаще клиническое состояние/проявление, которое обычно возникает дальше по цепочке.
ETIOLOGY_KEYWORDS = [
    "вирус",
    "бактер",
    "хеликоб",
    "helikob",
    "микобактер",
    "паразит",
    "гриб",
    "аллерген",
    "токсин",
    "токсико",
    "мутац",
    "генет",
    "аутоиммун",
]


def guess_role(title: str, tags: list[str]) -> str:
    lt = (title or "").lower()
    tagset = set(tags or [])
    if tagset & ETIOLOGY_TAGS:
        return "PR"
    for kw in ETIOLOGY_KEYWORDS:
        if kw.lower() in lt:
            return "PR"
    return "SL"


def strip_html(s: str) -> str:
    return re.sub(r"<[^>]*>", "", s).replace("&nbsp;", " ").replace("&amp;", "&").strip()


def extract_causes_for_tooltip(text: str, limit: int = 6) -> list[str]:
    # Ищем “Причины и факторы риска” — в статьях почти всегда есть именно такой заголовок.
    # Дальше вырезаем небольшой кусок и пытаемся извлечь список факторов:
    # - из первой HTML-таблицы (берём левую колонку)
    # - иначе из bullet-листов
    if not text:
        return []
    m = re.search(r"^##\s*(?:\d+\.\s*)?Причины[^\n]*$", text, flags=re.M)
    if not m:
        m = re.search(r"^##\s*(?:\d+\.\s*)?Причины и факторы риска[^\n]*$", text, flags=re.M)
    if not m:
        return []
    start = m.end()
    tail = text[start:]
    m2 = re.search(r"\n##\s+", tail)
    chunk = tail[:m2.start()] if m2 else tail[:2500]

    # 1) HTML tables: берём td контент первой колонки.
    tds = re.findall(r"<td[^>]*>(.*?)</td>", chunk, flags=re.S)
    if tds and len(tds) >= 6:
        first_col = [strip_html(x) for x in tds[0::3]]
        # убираем мусорные заголовки и пустые
        first_col = [x for x in first_col if x and x.lower() not in {"фактор", "влияние на риск", "влияние", "доказательность"}]
        # уникальные в порядке появления
        out, seen = [], set()
        for x in first_col:
            if x in seen:
                continue
            seen.add(x)
            out.append(x)
            if len(out) >= limit:
                break
        if out:
            return out

    # 2) Bullet points
    bullets = re.findall(r"^\s*-\s+(.+?)\s*$", chunk, flags=re.M)
    out, seen = [], set()
    for b in bullets:
        b2 = strip_html(b)
        if not b2 or b2 in seen:
            continue
        # часто в списках встречаются “— …”; подрежем излишнее
        b2 = re.sub(r"\s+\(.*?\)\s*$", "", b2).strip()
        if not b2:
            continue
        seen.add(b2)
        out.append(b2)
        if len(out) >= limit:
            break
    return out


def front(text):
    m = re.match(r"---\r?\n(.*?)\r?\n---", text, re.S)
    if not m:
        return "", [], []
    fm = m.group(1)
    title = (re.search(r"^Title:\s*(.+)$", fm, re.M) or re.search(r"^title:\s*(.+)$", fm, re.M))
    tg = re.search(r"^tags:\s*\r?\n((?:[ \t]+- .*\r?\n?)+)", fm, re.M)
    tags = [t.strip() for t in re.findall(r"- (.*)", tg.group(1))] if tg else []
    secs = []
    sm = re.search(r"^sections:\s*\r?\n((?:[ \t]+- .*\r?\n?)+)", fm, re.M)
    if sm:
        secs = [t.strip() for t in re.findall(r"- (\S+)", sm.group(1)) if t.strip() in SECTION_IDS]
    else:
        inline = re.search(r"^sections:\s*\[([^\]]*)\]", fm, re.M)
        if inline:
            secs = [x.strip().strip("\"'") for x in inline.group(1).split(",") if x.strip().strip("\"'") in SECTION_IDS]
    # YAML допускает Title: "…" — кавычки с краёв снимаем, иначе они попадают в кабинет
    raw = title.group(1).strip() if title else ""
    if len(raw) >= 2 and raw[0] == raw[-1] and raw[0] in "\"'":
        raw = raw[1:-1].strip()
    return raw, tags, secs


def article_id(filename: str) -> str:
    """Имя файла → slug (без .md и без .ru/.en)."""
    stem = filename[:-3] if filename.endswith(".md") else filename
    if stem.endswith(".ru") or stem.endswith(".en"):
        stem = stem[:-3]
    return stem


def main():
    items, counts = {}, {}
    for f in sorted(os.listdir(DIR)):
        if not f.endswith(".md") or f == "index.md" or f.startswith("soon."):
            continue
        path = os.path.join(DIR, f)
        raw = open(path, encoding="utf-8").read()
        if re.search(r"^redirect_to:", raw[:600], re.M):
            continue
        name = article_id(f)
        title, tags, fm_secs = front(raw)
        secs = fm_secs or OVERRIDES.get(name) or [s[0] for s in SECTIONS if set(s[3]) & set(tags)] or [OTHER[0]]
        flags = [fl[0] for fl in FLAGS if set(fl[2]) & set(tags)]
        role = guess_role(title or name, tags)
        roleCauses = extract_causes_for_tooltip(raw) if role == "SL" else []
        items[name] = {
            "title": title or name,
            "sections": secs,
            # PR/SL — смысловая роль диагноза в типичной цепочке (эвристика).
            "role": role,
            # Для SL: типичные причины/триггеры (для tooltip).
            "roleCauses": roleCauses,
        }
        if flags:
            items[name]["flags"] = flags
        for s in secs:
            counts[s] = counts.get(s, 0) + 1
    sections = [{"id": i, "title": t, "desc": d, "tags": tg} for i, t, d, tg in SECTIONS]
    if counts.get(OTHER[0]):
        sections.append({"id": OTHER[0], "title": OTHER[1], "desc": OTHER[2], "tags": []})
    data = {
        "format": "electrodoctor-diagnoses", "version": 1,
        "about": "Разделы диагнозов по специальностям врачей. items: slug статьи → sections и пометки. Собирается tools/diagnoses_sections.py (приоритет: YAML sections → OVERRIDES → tags).",
        "sections": sections,
        "flags": [{"id": i, "title": t, "tags": tg} for i, t, tg in FLAGS],
        "items": items,
    }
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    print(f"{len(items)} диагнозов; " + ", ".join(f"{s['title']} {counts.get(s['id'], 0)}" for s in sections))


if __name__ == "__main__":
    main()
