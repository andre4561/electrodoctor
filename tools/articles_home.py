# Главная страница статей (docs/articles/index.md): карточки разделов.
# Подписи разделов — keys articles.sec.* в locale.js / locales/*.ts (data-i18n).
# Запуск: python tools/articles_home.py docs/articles
import os, sys

base = sys.argv[1]  # docs/articles

S = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"'
ICONS = {
    # stethoscope
    'diagnoses': '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/><path d="M5 3h2M13 3h2"/>',
    # test tube
    'lab-tests': '<path d="M9 3h6M10 3v13a2 2 0 0 0 4 0V3"/><path d="M10 10h4"/><path d="M5 21h14"/>',
    # capsule
    'supplements': '<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M9.5 9.5l5 5"/>',
    # peptide chain
    'peptides': '<circle cx="5" cy="7" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M6.6 8.3l3.8 2.6M13.6 10.9l3.8-2.6M10.8 13.6l-2.6 2.8M13.2 13.6l2.6 2.8"/>',
    # bacterium
    'probiotics': '<rect x="5" y="8" width="14" height="8" rx="4"/><circle cx="10" cy="12" r="1"/><circle cx="14" cy="11" r=".8"/><path d="M5 12H2M19 12h3M8 8L6.5 5M16 8l1.5-3M8 16l-1.5 3M16 16l1.5 3"/>',
    # pill
    'drugs': '<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>',
    # book
    'general': '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="M8 7h7M8 10h5"/>',
    # waves / rays
    'therapy': '<circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    # lotus
    'practices': '<path d="M12 18c-3-2-4-5-4-8 2 1 4 3 4 8z"/><path d="M12 18c3-2 4-5 4-8-2 1-4 3-4 8z"/><path d="M12 18c0-4 0-8 0-12-1.5 2-2 5-2 7"/><path d="M12 6c1.5 2 2 5 2 7"/><path d="M12 18c-4 0-7-2-9-5 3 0 6 1 9 5zM12 18c4 0 7-2 9-5-3 0-6 1-9 5z"/>',
    # graduation cap
    'education': '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
    # hand / exam
    'exams': '<path d="M8 14v-2a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2"/><path d="M12 14v-3a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v3"/><path d="M16 14v-2a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-3a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1"/><path d="M8 11V8a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2"/>',
    # clipboard / protocol
    'protocols': '<path d="M8 4h8"/><path d="M9 2h6v4H9z"/><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 12h6M9 16h6"/>',
}

# (folder, русский fallback названия, русский fallback описания) — канон в locale
SECTIONS = [
    ('diagnoses', 'Диагнозы', 'Болезни: причины, диагностика, лечение'),
    ('lab-tests', 'Анализы', 'Показатели крови и других тестов'),
    ('exams', 'Осмотры', 'Как провести и оценить признак осмотра'),
    ('supplements', 'БАДы', 'Витамины, минералы, растения'),
    ('peptides', 'Пептиды', 'Регуляторные и исследуемые пептиды'),
    ('probiotics', 'Пробиотики', 'Штаммы бактерий и дрожжей'),
    ('drugs', 'Лекарства', 'Препараты и их действие'),
    ('general', 'Общие', 'Клетка, метаболизм, долголетие'),
    ('therapy', 'Терапия', 'Физические и клеточные методы'),
    ('practices', 'Философия', 'Дыхание, питание, энергия'),
    ('education', 'Образование', 'Обзоры групп заболеваний'),
    ('protocols', 'Протоколы', 'Протоколы лечения по причинам и диагнозам'),
]

def count(folder):
    d = os.path.join(base, folder)
    src = os.path.join(d, 'ru') if os.path.isdir(os.path.join(d, 'ru')) else d
    if not os.path.isdir(src):
        return 0
    n = 0
    for f in os.listdir(src):
        if not f.endswith('.md') or f == 'index.md':
            continue
        if folder == 'diagnoses' and (f.endswith('.en.md') or f.endswith('.ru.md')):
            continue
        path = os.path.join(src, f)
        if 'redirect_to:' in open(path, encoding='utf-8').read(600):
            continue
        n += 1
    return n

def plural(n):
    if n % 10 == 1 and n % 100 != 11: return 'статья'
    if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14: return 'статьи'
    return 'статей'

cards, total = [], 0
for folder, name, desc in SECTIONS:
    if not os.path.isdir(os.path.join(base, folder)):
        continue
    n = count(folder); total += n
    key = f'articles.sec.{folder}'
    cards.append(
        f'<a class="ed-card" href="{folder}/">'
        f'<span class="ed-row">'
        f'<svg class="ed-ico" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {S}>{ICONS[folder]}</svg>'
        f'<span class="ed-name" data-i18n="{key}">{name}</span>'
        f'</span>'
        f'<span class="ed-count" data-i18n-count="{n}">{n} {plural(n)}</span></a>'
    )

page = f'''---
title: Статьи — Электродоктор Генетер
---

<div class="ed-head">
  <h1 data-i18n="articles.title">Статьи</h1>
  <p class="ed-lead" data-i18n="articles.lead" data-n="{total}">{total} {plural(total)}</p>
</div>

<style>
.ed-head {{ display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin: 0 0 20px; }}
.ed-head h1 {{ margin: 0; border-bottom: 0; padding-bottom: 0; }}
.ed-lead {{ margin: 0; opacity: .75; font-size: .95em; font-variant-numeric: tabular-nums; white-space: nowrap; }}
.ed-grid {{ display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin: 0 0 32px; }}
@media (max-width: 860px) {{ .ed-grid {{ grid-template-columns: repeat(3, minmax(0, 1fr)); }} }}
@media (max-width: 640px) {{ .ed-grid {{ grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }} }}
.ed-card {{ display: flex; flex-direction: column; gap: 8px; padding: 14px 14px 12px;
  border: 1px solid rgba(127,127,127,.28); border-radius: 12px; background: rgba(127,127,127,.05);
  color: inherit !important; text-decoration: none !important; transition: border-color .15s, background .15s, transform .15s; }}
.ed-card:hover, .ed-card:focus-visible {{ border-color: #2f6fd6; background: rgba(47,111,214,.08); transform: translateY(-2px); }}
.ed-row {{ display: flex; align-items: center; gap: 8px; min-width: 0; }}
.ed-ico {{ flex: none; color: #2f6fd6; width: 1.25em; height: 1.25em; }}
.ed-name {{ font-weight: 600; font-size: 1.05em; line-height: 1.25; min-width: 0; }}
.ed-count {{ font-size: .85em; font-variant-numeric: tabular-nums; opacity: .85; }}
@media (prefers-color-scheme: dark) {{ .ed-ico {{ color: #6aa0ff; }} }}
</style>

<div class="ed-grid">
{chr(10).join(cards)}
</div>

<script>
document.documentElement.setAttribute("data-i18n-title", "articles.title");
if (window.EDLocale) EDLocale.refreshI18n();
</script>
'''
open(os.path.join(base, 'index.md'), 'w', encoding='utf-8').write(page)
print(total, len(cards))
