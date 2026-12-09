"""Страницы разделов статей: поиск, фильтр по букве, списки.

Категории на корне + провал в подпапку языка:
  diagnoses — специальности из diagnoses.json → diagnoses/<lang>/<id>/
    (например diagnoses/ru/cardio; старый diagnoses/cardio/ — редирект);
  lab-tests — материал из labs.json / SECS → lab-tests/<lang>/<id>/
    (например lab-tests/ru/blood).
Буква на корне показывает статьи между кнопкой и карточками.
Остальные разделы статей — плоский алфавитный список.

Запуск: python tools/section_pages.py docs/articles
"""
import html, json, os, re, sys
from collections import defaultdict
from urllib.parse import quote

base = sys.argv[1]
ROOT = os.path.dirname(os.path.abspath(base))  # docs/
DX_JSON = os.path.join(ROOT, "data", "diagnoses.json")
LABS_JSON = os.path.join(ROOT, "data", "labs.json")

# Как src/app/setlabs.ts SECS — разделы каталога по материалу
LAB_SECS = [
    {"id": "blood", "title": "Кровь", "desc": "Общий анализ, биохимия, гормоны, инфекции и другие показатели крови", "prefix": "Кровь"},
    {"id": "urine", "title": "Моча", "desc": "Общий анализ мочи, Нечипоренко, суточная и другие", "prefix": "Моча"},
    {"id": "stool", "title": "Кал", "desc": "Копрограмма, скрытая кровь, эластаза, патогены и другие", "prefix": "Кал"},
    {"id": "swab", "title": "Мазки", "desc": "Слюна, мазки, мокрота, отделяемое слизистых и ран", "prefix": "Мазки"},
    {"id": "csf", "title": "Ликвор", "desc": "Спинномозговая жидкость: белок, клетки, инфекции ЦНС", "prefix": "Ликвор"},
    {"id": "fluid", "title": "Другие жидкости", "desc": "Плевральная, синовиальная, асцит, амниотическая и выпоты", "prefix": "Другие жидкости"},
    {"id": "tissue", "title": "Ткань", "desc": "Биоптат, гистология, цитология, FISH и исследования ткани", "prefix": "Ткань"},
    {"id": "other", "title": "Прочее", "desc": "Пот, ногти, волосы, кожный соскоб, FeNO и редкие материалы", "prefix": "Прочее"},
]

NAMES = {
    "diagnoses": "Диагнозы",
    "lab-tests": "Анализы",
    "exams": "Осмотры",
    "supplements": "БАДы",
    "peptides": "Пептиды",
    "probiotics": "Пробиотики",
    "drugs": "Лекарства",
    "general": "Общие",
    "therapy": "Терапия",
    "practices": "Философия",
    "education": "Образование",
    "protocols": "Протоколы",
}
LAT = [chr(c) for c in range(ord("A"), ord("Z") + 1)]
CYR = list("АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЭЮЯ")


def meta(path):
    t = open(path, encoding="utf-8").read()
    m = re.match(r"---\r?\n(.*?)\r?\n---", t, re.S)
    fm = m.group(1) if m else ""
    tm = re.search(r"^Title:\s*(.+)$", fm, re.M)
    title = tm.group(1).strip().strip('"') if tm else os.path.basename(path)[:-3]
    aliases, cur = [], None
    for line in fm.splitlines():
        if re.match(r"^\S", line):
            cur = line.split(":", 1)[0].strip()
        elif cur == "aliases" and line.strip().startswith("- "):
            aliases.append(line.strip()[2:].strip().strip('"'))
    return title.replace('\\"', '"'), [a.replace('\\"', '"') for a in aliases]


def letter(title):
    c = title[:1].upper()
    if c == "Ё":
        c = "Е"
    if c in LAT or c in CYR:
        return c
    return "#"


def key(t):
    return t.lower().replace("ё", "е")


def plural(n):
    if n % 10 == 1 and n % 100 != 11:
        return "статья"
    if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14:
        return "статьи"
    return "статей"


def gid(c):
    return "l-" + ("num" if c == "#" else quote(c))


STYLE_COMMON = """<style>
.ed-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin: 0 0 16px; }
.ed-head h1 { margin: 0; border-bottom: 0; padding-bottom: 0; }
.ed-lead { margin: 0; opacity: .75; font-size: .95em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ed-back { display: inline-block; margin: 0 0 10px; font-size: 14px; text-decoration: none; }
.ed-back:hover { text-decoration: underline; }
.ed-search { position: relative; margin: 0 0 10px; }
.ed-search input { width: 100%; box-sizing: border-box; font: inherit; font-size: 16px; padding: 10px 14px; border: 1px solid rgba(127,127,127,.4); border-radius: 10px; background: transparent; color: inherit; }
.ed-search input:focus { outline: 2px solid rgba(47,111,214,.35); border-color: #2f6fd6; }
.ed-found { margin: 6px 2px 0; font-size: 14px; opacity: .7; min-height: 1.2em; }
.ed-letter-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 4px; }
.ed-letter-bar .btn.on { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); font-weight: 600; }
.ed-letter-bar .btn[hidden] { display: none !important; }
.ed-letter-dlg { width: min(440px, 100%); }
.ed-letter-dlg .ed-abc { margin: 10px 0 0; }
.ed-abc { display: flex; flex-wrap: wrap; gap: 4px; margin: 6px 0; }
.ed-abc button.ed-abc-btn, .ed-abc span {
  min-width: 28px; padding: 5px 0; text-align: center; border-radius: 6px;
  font: inherit; font-size: 14px; font-weight: 600; line-height: 1.2;
}
.ed-abc button.ed-abc-btn {
  border: 1px solid rgba(127,127,127,.3); background: var(--card, transparent); color: inherit; cursor: pointer;
}
.ed-abc button.ed-abc-btn:hover { border-color: var(--accent, #2f6fd6); background: var(--accent-soft, rgba(47,111,214,.1)); }
.ed-abc button.ed-abc-btn.on {
  border-color: var(--accent, #2f6fd6); background: var(--accent-soft, rgba(47,111,214,.18)); color: var(--accent, #2f6fd6);
}
.ed-abc span { opacity: .3; border: 1px solid transparent; box-sizing: border-box; }
#ed-abc[hidden], #ed-letter-hits[hidden] { display: none !important; }
.ed-letter-hits { margin: 10px 0 18px; padding: 12px 14px; border: 1px solid var(--line, rgba(127,127,127,.3)); border-radius: 12px; background: var(--card, transparent); }
.ed-letter-hits > .ed-hits-label { margin: 0 0 8px; font-size: 13px; color: var(--muted, #5d6673); }
.ed-secs-label { margin: 18px 0 10px; font-size: 13px; text-transform: uppercase; letter-spacing: .04em; color: var(--muted, #5d6673); }
.ed-list { display: flex; flex-direction: column; gap: 10px; margin-top: 14px; }
.ed-group { display: flex; align-items: baseline; gap: 10px 14px; }
.ed-group h3 {
  flex: none; margin: 0; min-width: 1.15em; scroll-margin-top: 72px;
  border: 0; padding: 0; font-size: 1.15em; line-height: 1.35;
}
.ed-group ul {
  display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 0;
  margin: 0; padding: 0; list-style: none; min-width: 0; flex: 1;
}
.ed-group li { margin: 0; line-height: 1.45; }
.ed-group li:not(:last-child)::after { content: ",\\00a0"; opacity: .45; }
/* Через один — чуть другой тон, чтобы имена не сливались в одну ленту */
.ed-group li:nth-child(odd) > a { color: var(--ink); }
.ed-group li:nth-child(even) > a { color: var(--muted); }
.ed-group li > a:hover { color: var(--accent, #2f6fd6); }
.ed-hide { display: none !important; }
.ed-dx-grid { margin-top: 8px; }
.ed-dx-grid a.dx-card { color: inherit; }
.ed-dx-grid .dx-card-link { pointer-events: none; }
</style>"""


def abc_rows_html(groups):
    def row(letters):
        cells = []
        for c in letters:
            if c in groups:
                cells.append(
                    f'<button type="button" class="ed-abc-btn" data-letter="{html.escape(c)}">{html.escape(c)}</button>'
                )
            else:
                cells.append(f"<span>{html.escape(c)}</span>")
        return '<div class="ed-abc">' + "".join(cells) + "</div>"

    rows = []
    if any(c in groups for c in LAT):
        rows.append(row(LAT))
    if any(c in groups for c in CYR):
        rows.append(row(CYR))
    if "#" in groups:
        rows.insert(0, row(["#"]))
    return rows


def list_groups_html(groups, order, url_prefix=""):
    parts = []
    for c in order:
        lis = []
        for title, aliases, url in groups[c]:
            href = url_prefix + url
            k = " ".join([title] + aliases)
            lis.append(f'<li data-k="{html.escape(k)}" data-letter="{html.escape(c)}"><a href="{href}">{html.escape(title)}</a></li>')
        parts.append(
            f'<div class="ed-group" data-letter="{html.escape(c)}"><h3 id="{gid(c)}">{c}</h3>\n<ul>\n'
            + "\n".join(lis)
            + "\n</ul></div>"
        )
    return parts


def content_dir(folder_path, lang="ru"):
    """Статьи лежат в <раздел>/ru|en/; если папки нет — плоский каталог (старый вид)."""
    d = os.path.join(folder_path, lang)
    return d if os.path.isdir(d) else folder_path


def article_stem(filename: str) -> str:
    """Имя файла → id/slug без .md и без языкового суффикса .ru/.en."""
    stem = filename[:-3] if filename.endswith(".md") else filename
    if stem.endswith(".en") or stem.endswith(".ru"):
        stem = stem[:-3]
    return stem


def collect_articles(folder_path, skip_lang_suffix=False, lang="ru"):
    """[(title, aliases, url_filename.html, stem), ...] sorted.
    Файлы: <slug>.ru.md / <slug>.en.md (legacy: <stem>.md ещё читаем).
    skip_lang_suffix — устарело (игнорируется): языковой суффикс снимается в stem.
    url — ru/<slug>.ru.html или en/<slug>.en.html"""
    del skip_lang_suffix  # совместимость вызовов
    src = content_dir(folder_path, lang)
    prefix = (lang + "/") if os.path.isdir(os.path.join(folder_path, lang)) else ""
    items = []
    if not os.path.isdir(src):
        return items
    for f in os.listdir(src):
        if not f.endswith(".md") or f == "index.md":
            continue
        if f.startswith("soon."):
            continue
        # для lang=ru берём *.ru.md и legacy *.md без .en; для en — *.en.md
        if lang == "en":
            if not f.endswith(".en.md"):
                continue
        else:
            if f.endswith(".en.md"):
                continue
            if re.search(r"\.(zh|de|fr)\.md$", f, re.I):
                continue
        path = os.path.join(src, f)
        if not os.path.isfile(path):
            continue
        if re.search(r"^redirect_to:", open(path, encoding="utf-8").read(600), re.M):
            continue
        title, aliases = meta(path)
        stem = article_stem(f)
        if stem == "soon":
            continue
        # URL сохраняет языковой суффикс в имени файла, если он есть
        url_name = f[:-3] + ".html"  # foo.ru.md → foo.ru.html
        items.append((title, aliases, quote(prefix + url_name, safe="/"), stem))
    items.sort(key=lambda x: key(x[0]))
    return items


def group_by_letter(items):
    """items: (title, aliases, url, ...) → {letter: [(title, aliases, url), ...]}"""
    groups = {}
    for it in items:
        title, aliases, url = it[0], it[1], it[2]
        groups.setdefault(letter(title), []).append((title, aliases, url))
    order = [c for c in ["#"] + LAT + CYR if c in groups]
    return groups, order


SCRIPT_FLAT = """<script>
(function () {
  var input = document.getElementById('ed-q'), found = document.getElementById('ed-found');
  var list = document.getElementById('ed-list'), abcSrc = document.getElementById('ed-abc');
  var openBtn = document.getElementById('ed-letter-open');
  var clearBtn = document.getElementById('ed-letter-clear');
  var items = Array.prototype.slice.call(list.querySelectorAll('li'));
  var groups = Array.prototype.slice.call(list.querySelectorAll('.ed-group'));
  var letter = '';
  var norm = function (s) { return s.toLowerCase().replace(/ё/g, 'е'); };
  items.forEach(function (li) { li._k = norm(li.getAttribute('data-k') || li.textContent); });
  groups.forEach(function (g) {
    var h = g.querySelector('h3');
    g._letter = h ? h.textContent.trim() : '';
  });
  function syncLetterUi() {
    if (!openBtn) return;
    openBtn.textContent = letter ? ('Буква: ' + letter) : 'Буква';
    openBtn.classList.toggle('on', !!letter);
    openBtn.setAttribute('aria-pressed', letter ? 'true' : 'false');
    if (clearBtn) clearBtn.hidden = !letter;
  }
  function run() {
    var q = norm(input.value.trim());
    var n = 0;
    items.forEach(function (li) {
      var ok = !q || li._k.indexOf(q) !== -1;
      li.classList.toggle('ed-hide', !ok);
      if (ok) n++;
    });
    groups.forEach(function (g) {
      var byLetter = !letter || g._letter === letter;
      var hasItems = !!g.querySelector('li:not(.ed-hide)');
      g.classList.toggle('ed-hide', !byLetter || !hasItems);
    });
    if (q) found.textContent = n ? ('Найдено: ' + n) : 'Ничего не найдено';
    else if (letter) {
      var shown = list.querySelectorAll('.ed-group:not(.ed-hide) li:not(.ed-hide)').length;
      found.textContent = shown ? ('Буква «' + letter + '»: ' + shown) : ('На «' + letter + '» ничего нет');
    } else found.textContent = '';
  }
  function setLetter(next) {
    letter = next || '';
    syncLetterUi();
    run();
  }
  function closeDlg(ov, onEsc) {
    if (onEsc) document.removeEventListener('keydown', onEsc);
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
    document.body.classList.remove('cv-lock');
  }
  function openDlg() {
    if (!abcSrc || !openBtn) return;
    var ov = document.createElement('div');
    ov.className = 'cv-overlay';
    ov.innerHTML = '<div class="cv-dialog ed-letter-dlg" role="dialog" aria-modal="true" aria-label="Выберите букву">' +
      '<div class="cv-head"><b>Выберите букву</b>' +
      '<button type="button" class="btn cv-x" aria-label="Закрыть">×</button></div>' +
      '<div class="ed-abc-wrap">' + abcSrc.innerHTML + '</div></div>';
    document.body.appendChild(ov);
    document.body.classList.add('cv-lock');
    var dlg = ov.querySelector('.cv-dialog');
    ov.querySelectorAll('button.ed-abc-btn').forEach(function (b) {
      var L = b.getAttribute('data-letter') || '';
      b.classList.toggle('on', L === letter);
      b.addEventListener('click', function () {
        setLetter(L);
        closeDlg(ov, onEsc);
        if (list.scrollIntoView) list.scrollIntoView({ block: 'start' });
      });
    });
    function onEsc(e) { if (e.key === 'Escape') closeDlg(ov, onEsc); }
    ov.querySelector('.cv-x').addEventListener('click', function () { closeDlg(ov, onEsc); });
    ov.addEventListener('click', function (e) { if (e.target === ov) closeDlg(ov, onEsc); });
    document.addEventListener('keydown', onEsc);
    var focusBtn = dlg.querySelector('button.ed-abc-btn.on') || dlg.querySelector('button.ed-abc-btn') || dlg.querySelector('.cv-x');
    if (focusBtn) focusBtn.focus();
  }
  if (openBtn) openBtn.addEventListener('click', openDlg);
  if (clearBtn) clearBtn.addEventListener('click', function () { setLetter(''); });
  input.addEventListener('input', run);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (letter && !input.value) { setLetter(''); return; }
      input.value = ''; run();
    }
    if (e.key === 'Enter') {
      var first = list.querySelector('.ed-group:not(.ed-hide) li:not(.ed-hide) a');
      if (first && input.value.trim()) first.click();
    }
  });
  syncLetterUi();
  if (input.value) run();
})();
</script>"""

# Корень диагнозов: буква показывает hits между кнопкой и карточками; категории всегда видны.
SCRIPT_DX_HOME = """<script>
(function () {
  var input = document.getElementById('ed-q'), found = document.getElementById('ed-found');
  var hits = document.getElementById('ed-letter-hits');
  var list = document.getElementById('ed-list');
  var abcSrc = document.getElementById('ed-abc');
  var openBtn = document.getElementById('ed-letter-open');
  var clearBtn = document.getElementById('ed-letter-clear');
  var items = Array.prototype.slice.call(list.querySelectorAll('li'));
  var groups = Array.prototype.slice.call(list.querySelectorAll('.ed-group'));
  var letter = '';
  var norm = function (s) { return s.toLowerCase().replace(/ё/g, 'е'); };
  items.forEach(function (li) { li._k = norm(li.getAttribute('data-k') || li.textContent); });
  groups.forEach(function (g) { g._letter = g.getAttribute('data-letter') || ''; });
  function syncLetterUi() {
    openBtn.textContent = letter ? ('Буква: ' + letter) : 'Буква';
    openBtn.classList.toggle('on', !!letter);
    openBtn.setAttribute('aria-pressed', letter ? 'true' : 'false');
    clearBtn.hidden = !letter;
  }
  function run() {
    var q = norm(input.value.trim());
    var showHits = !!letter || !!q;
    hits.hidden = !showHits;
    var n = 0;
    items.forEach(function (li) {
      var L = li.getAttribute('data-letter') || '';
      var byLetter = !letter || L === letter;
      var byQ = !q || li._k.indexOf(q) !== -1;
      var ok = byLetter && byQ;
      li.classList.toggle('ed-hide', !ok);
      if (ok) n++;
    });
    groups.forEach(function (g) {
      var byLetter = !letter || g._letter === letter;
      var hasItems = !!g.querySelector('li:not(.ed-hide)');
      g.classList.toggle('ed-hide', !byLetter || !hasItems);
    });
    if (!showHits) { found.textContent = ''; return; }
    if (q && letter) found.textContent = n ? ('«' + letter + '» + поиск: ' + n) : 'Ничего не найдено';
    else if (q) found.textContent = n ? ('Найдено: ' + n) : 'Ничего не найдено';
    else found.textContent = n ? ('Буква «' + letter + '»: ' + n) : ('На «' + letter + '» ничего нет');
  }
  function setLetter(next) {
    letter = next || '';
    syncLetterUi();
    run();
  }
  function closeDlg(ov, onEsc) {
    if (onEsc) document.removeEventListener('keydown', onEsc);
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
    document.body.classList.remove('cv-lock');
  }
  function openDlg() {
    var ov = document.createElement('div');
    ov.className = 'cv-overlay';
    ov.innerHTML = '<div class="cv-dialog ed-letter-dlg" role="dialog" aria-modal="true" aria-label="Выберите букву">' +
      '<div class="cv-head"><b>Выберите букву</b>' +
      '<button type="button" class="btn cv-x" aria-label="Закрыть">×</button></div>' +
      '<div class="ed-abc-wrap">' + abcSrc.innerHTML + '</div></div>';
    document.body.appendChild(ov);
    document.body.classList.add('cv-lock');
    var dlg = ov.querySelector('.cv-dialog');
    ov.querySelectorAll('button.ed-abc-btn').forEach(function (b) {
      var L = b.getAttribute('data-letter') || '';
      b.classList.toggle('on', L === letter);
      b.addEventListener('click', function () {
        setLetter(L);
        closeDlg(ov, onEsc);
        if (hits.scrollIntoView) hits.scrollIntoView({ block: 'nearest' });
      });
    });
    function onEsc(e) { if (e.key === 'Escape') closeDlg(ov, onEsc); }
    ov.querySelector('.cv-x').addEventListener('click', function () { closeDlg(ov, onEsc); });
    ov.addEventListener('click', function (e) { if (e.target === ov) closeDlg(ov, onEsc); });
    document.addEventListener('keydown', onEsc);
    var focusBtn = dlg.querySelector('button.ed-abc-btn.on') || dlg.querySelector('button.ed-abc-btn') || dlg.querySelector('.cv-x');
    if (focusBtn) focusBtn.focus();
  }
  openBtn.addEventListener('click', openDlg);
  clearBtn.addEventListener('click', function () { setLetter(''); });
  input.addEventListener('input', run);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (letter && !input.value) { setLetter(''); return; }
      input.value = ''; run();
    }
    if (e.key === 'Enter') {
      var first = list.querySelector('.ed-group:not(.ed-hide) li:not(.ed-hide) a');
      if (first && (input.value.trim() || letter)) first.click();
    }
  });
  syncLetterUi();
  run();
})();
</script>"""

SCRIPT_SEARCH_ONLY = """<script>
(function () {
  var input = document.getElementById('ed-q'), found = document.getElementById('ed-found');
  var list = document.getElementById('ed-list');
  var items = Array.prototype.slice.call(list.querySelectorAll('li'));
  var groups = Array.prototype.slice.call(list.querySelectorAll('.ed-group'));
  var norm = function (s) { return s.toLowerCase().replace(/ё/g, 'е'); };
  items.forEach(function (li) { li._k = norm(li.getAttribute('data-k') || li.textContent); });
  function run() {
    var q = norm(input.value.trim());
    var n = 0;
    items.forEach(function (li) {
      var ok = !q || li._k.indexOf(q) !== -1;
      li.classList.toggle('ed-hide', !ok);
      if (ok) n++;
    });
    groups.forEach(function (g) {
      g.classList.toggle('ed-hide', !g.querySelector('li:not(.ed-hide)'));
    });
    found.textContent = q ? (n ? 'Найдено: ' + n : 'Ничего не найдено') : '';
  }
  input.addEventListener('input', run);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; run(); }
    if (e.key === 'Enter') {
      var first = list.querySelector('.ed-group:not(.ed-hide) li:not(.ed-hide) a');
      if (first && input.value.trim()) first.click();
    }
  });
  if (input.value) run();
})();
</script>"""


def write_flat_index(folder, name, folder_path, items):
    """Плоский алфавитный index с поиском и буквой (не diagnoses)."""
    groups, order = group_by_letter(items)
    parts = list_groups_html(groups, order)
    abc_rows = abc_rows_html(groups)
    n = len(items)
    page = f"""---
title: {name} — Электродоктор Генетер
---

<div class="ed-head">
  <h1>{html.escape(name)}</h1>
  <p class="ed-lead">{n} {plural(n)}</p>
</div>

{STYLE_COMMON}

<div class="ed-search"><input id="ed-q" type="search" placeholder="Поиск по названию или синониму" aria-label="Поиск статьи" autocomplete="off"><div class="ed-found" id="ed-found"></div></div>

<div class="ed-letter-bar">
  <button type="button" class="btn" id="ed-letter-open" aria-haspopup="dialog" aria-pressed="false">Буква</button>
  <button type="button" class="btn" id="ed-letter-clear" hidden>Сбросить</button>
</div>
<div id="ed-abc" hidden>
{chr(10).join(abc_rows)}
</div>

<div class="ed-list" id="ed-list">
{chr(10).join(parts)}
</div>

{SCRIPT_FLAT}
"""
    open(os.path.join(folder_path, "index.md"), "w", encoding="utf-8").write(page)
    print(folder, n, "".join(order))


def _dedupe_sec_lists(sec_articles):
    for sid in sec_articles:
        sec_articles[sid].sort(key=lambda x: key(x[0]))
        seen, uniq = set(), []
        for t in sec_articles[sid]:
            if t[3] in seen:
                continue
            seen.add(t[3])
            uniq.append(t)
        sec_articles[sid] = uniq


def article_href_from_lang_sec(url: str, lang: str) -> str:
    """Ссылка на статью со страницы <раздел>/<lang>/<sec>/ → ../<file>.html."""
    prefix = lang + "/"
    if url.startswith(prefix):
        return "../" + url[len(prefix):]
    return "../" + url.lstrip("/")


def rewrite_group_urls(groups, lang: str):
    """groups: letter → [(title, aliases, url)] с url вида ru/slug.ru.html."""
    out = {}
    for letter, rows in groups.items():
        out[letter] = [
            (title, aliases, article_href_from_lang_sec(url, lang))
            for title, aliases, url in rows
        ]
    return out


def langs_present(folder_path):
    """Какие языковые папки есть (ru/en). en — только если в ней есть статьи."""
    found = []
    for lang in ("ru", "en"):
        d = os.path.join(folder_path, lang)
        if not os.path.isdir(d):
            continue
        if lang == "ru" or collect_articles(folder_path, lang=lang):
            found.append(lang)
    return found or ["ru"]


def cleanup_legacy_section_dirs(folder_path, section_ids, lang: str, folder_key: str):
    """Старые …/diagnoses/cardio/ → редирект на …/diagnoses/ru/cardio/."""
    for name in list(os.listdir(folder_path)):
        if name in ("ru", "en") or name.startswith("."):
            continue
        path = os.path.join(folder_path, name)
        if not os.path.isdir(path):
            continue
        if name not in section_ids:
            continue
        # убрать старое содержимое, оставить заглушку-редирект
        for root, dirs, files in os.walk(path, topdown=False):
            for f in files:
                os.remove(os.path.join(root, f))
            for d in dirs:
                try:
                    os.rmdir(os.path.join(root, d))
                except OSError:
                    pass
        target = f"/articles/{folder_key}/{lang}/{name}/"
        open(os.path.join(path, "index.md"), "w", encoding="utf-8").write(
            f"---\nredirect_to: {target}\nTitle: Redirect\n---\n\n"
            f"# Redirect\n\n→ [{name}]({target})\n"
        )
        print(f"  redirect {folder_key}/{name}/ → {lang}/{name}/")


def write_categorized(folder_path, folder_key, root_name, sections, stem_to_secs,
                      secs_heading=None, subpages_letter=False, skip_lang_suffix=False,
                      lang="ru", write_root=True):
    """Подразделы — внутри <lang>/<sec>/. Корень с карточками — один раз (write_root)."""
    del skip_lang_suffix
    articles = collect_articles(folder_path, lang=lang)
    if not articles and not write_root:
        return
    by_stem = {stem: (title, aliases, url, stem) for title, aliases, url, stem in articles}
    sec_articles = {s["id"]: [] for s in sections}
    unknown = 0
    for stem, tup in by_stem.items():
        secs = stem_to_secs.get(stem) or []
        if not secs:
            unknown += 1
            if "other" in sec_articles:
                sec_articles["other"].append(tup)
            continue
        placed = False
        for sid in secs:
            if sid in sec_articles:
                sec_articles[sid].append(tup)
                placed = True
        if not placed and "other" in sec_articles:
            sec_articles["other"].append(tup)
    _dedupe_sec_lists(sec_articles)

    lang_dir = os.path.join(folder_path, lang)
    os.makedirs(lang_dir, exist_ok=True)
    section_ids = {s["id"] for s in sections}

    for s in sections:
        sid, stitle, sdesc = s["id"], s["title"], s.get("desc") or ""
        sub = os.path.join(lang_dir, sid)
        os.makedirs(sub, exist_ok=True)
        arts = sec_articles.get(sid) or []
        groups, order = group_by_letter(arts)
        groups = rewrite_group_urls(groups, lang)
        parts = list_groups_html(groups, order, url_prefix="")
        abc_rows = abc_rows_html(groups)
        n = len(arts)
        if subpages_letter and parts:
            letter_block = f"""
<div class="ed-letter-bar">
  <button type="button" class="btn" id="ed-letter-open" aria-haspopup="dialog" aria-pressed="false">Буква</button>
  <button type="button" class="btn" id="ed-letter-clear" hidden>Сбросить</button>
</div>
<div id="ed-abc" hidden>
{chr(10).join(abc_rows)}
</div>
"""
            sub_script = SCRIPT_FLAT
        else:
            letter_block = ""
            sub_script = SCRIPT_SEARCH_ONLY
        page = f"""---
title: {stitle} — Электродоктор Генетер
---

<p class="ed-back"><a href="../../">← {html.escape(root_name)}</a></p>
<div class="ed-head">
  <h1>{html.escape(stitle)}</h1>
  <p class="ed-lead">{n} {plural(n)}</p>
</div>
{f'<p class="muted" style="margin:-8px 0 14px">{html.escape(sdesc)}</p>' if sdesc else ''}

{STYLE_COMMON}

<div class="ed-search"><input id="ed-q" type="search" placeholder="Поиск по названию или синониму" aria-label="Поиск статьи" autocomplete="off"><div class="ed-found" id="ed-found"></div></div>
{letter_block}
<div class="ed-list" id="ed-list">
{chr(10).join(parts) if parts else '<p class="muted">Пока нет статей в этом разделе.</p>'}
</div>

{sub_script}
"""
        open(os.path.join(sub, "index.md"), "w", encoding="utf-8").write(page)
        print(f"  {folder_key}/{lang}/{sid}", n)

    if not write_root:
        return

    cleanup_legacy_section_dirs(folder_path, section_ids, lang, folder_key)

    groups, order = group_by_letter(articles)
    hit_parts = list_groups_html(groups, order)
    abc_rows = abc_rows_html(groups)
    cards = []
    for s in sections:
        sid, stitle, sdesc = s["id"], s["title"], s.get("desc") or ""
        n = len(sec_articles.get(sid) or [])
        if n == 0:
            continue
        cards.append(
            f'<a class="dx-card" href="{html.escape(lang)}/{html.escape(sid)}/">'
            f'<span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">{html.escape(stitle)}</span></span>'
            f'<span class="dx-desc">{html.escape(sdesc)}</span>'
            f'<span class="dx-count">{n} {plural(n)}</span></span></a>'
        )
    total = len(articles)
    secs_label = (
        f'<p class="ed-secs-label">{html.escape(secs_heading)}</p>\n'
        if secs_heading else ""
    )
    page = f"""---
title: {root_name} — Электродоктор Генетер
---

<div class="ed-head">
  <h1>{html.escape(root_name)}</h1>
  <p class="ed-lead">{total} {plural(total)}</p>
</div>

{STYLE_COMMON}

<div class="ed-search"><input id="ed-q" type="search" placeholder="Поиск по названию или синониму" aria-label="Поиск статьи" autocomplete="off"><div class="ed-found" id="ed-found"></div></div>

<div class="ed-letter-bar">
  <button type="button" class="btn" id="ed-letter-open" aria-haspopup="dialog" aria-pressed="false">Буква</button>
  <button type="button" class="btn" id="ed-letter-clear" hidden>Сбросить</button>
</div>
<div id="ed-abc" hidden>
{chr(10).join(abc_rows)}
</div>

<div id="ed-letter-hits" class="ed-letter-hits" hidden>
  <p class="ed-hits-label">Статьи по фильтру</p>
  <div class="ed-list" id="ed-list">
{chr(10).join(hit_parts)}
  </div>
</div>

{secs_label}<div class="dx-grid ed-dx-grid">
{chr(10).join(cards)}
</div>

{SCRIPT_DX_HOME}
"""
    open(os.path.join(folder_path, "index.md"), "w", encoding="utf-8").write(page)
    print(folder_key, total, "sections", len(sections), "unknown_stems", unknown)


def write_diagnoses(folder_path):
    if not os.path.isfile(DX_JSON):
        raise SystemExit(f"нет {DX_JSON}")
    dx = json.load(open(DX_JSON, encoding="utf-8"))
    sections = dx.get("sections") or []
    dx_items = dx.get("items") or {}
    stem_to_secs = {
        stem: list(meta.get("sections") or [])
        for stem, meta in dx_items.items()
    }
    for i, lang in enumerate(langs_present(folder_path)):
        write_categorized(
            folder_path, "diagnoses", "Диагнозы",
            sections, stem_to_secs,
            secs_heading="По специальностям",
            lang=lang,
            write_root=(i == 0),
        )


def write_lab_tests(folder_path):
    if not os.path.isfile(LABS_JSON):
        raise SystemExit(f"нет {LABS_JSON}")
    labs = json.load(open(LABS_JSON, encoding="utf-8")).get("items") or {}
    stem_secs = defaultdict(set)
    for _code, v in labs.items():
        art = v.get("article")
        if not art:
            continue
        g = v.get("group") or ""
        sid = next((s["id"] for s in LAB_SECS if g.startswith(s["prefix"])), "other")
        stem_secs[art].add(sid)
    stem_to_secs = {stem: sorted(ids) for stem, ids in stem_secs.items()}
    sections = [{"id": s["id"], "title": s["title"], "desc": s["desc"]} for s in LAB_SECS]
    for i, lang in enumerate(langs_present(folder_path)):
        write_categorized(
            folder_path, "lab-tests", "Анализы",
            sections, stem_to_secs,
            secs_heading=None,
            subpages_letter=True,
            lang=lang,
            write_root=(i == 0),
        )


# ---- main ----
for folder, name in NAMES.items():
    d = os.path.join(base, folder)
    if not os.path.isdir(d):
        continue
    if folder == "diagnoses":
        write_diagnoses(d)
        continue
    if folder == "lab-tests":
        write_lab_tests(d)
        continue
    items = collect_articles(d)
    write_flat_index(folder, name, d, items)
