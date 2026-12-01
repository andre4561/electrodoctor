# Связка диагнозов с осмотром и жалобами

Как проставлять `examId` у строк «Осмотр и жалобы» в `docs/data/signs.json`, чтобы в Настройки → Диагнозы название стало ссылкой на слайдер (Настройки → Осмотр).

Сделано (все диагнозы в `signs.json`):

- prior **> 10%** — `tools/out/exam_complaint_link_progress.json`
- prior **5–10%** — `tools/out/exam_complaint_link_progress_5_10.json`
- prior **&lt; 5%** и **без `prior`** — `tools/out/exam_complaint_link_progress_lt5.json`

Дальше по этому пайплайну — только если появятся **новые** диагнозы/строки `exam[]` без `examId`.

## Правила

1. **Физикальный осмотр / приём** → слайдер в каталоге осмотра (`src/app/exams.ts`). Нет признака — дописать в существующий; нет места — новый слайдер (при необходимости новая группа) + статья в `docs/articles/exams/` (`exam-sliders.md`).
2. **Жалобы / анамнез** → группа **`complaints` («Жалобы»)** с тематическими слайдерами (`comp_*`), в т.ч. **`comp_lifestyle` («Образ жизни»)**.
3. **Не уверен** → без `examId`, в orphans журнала; список вывести в чат.
4. Старые id (`cardio_murmur` → `cardio_exam` и т.п.) править при проходе.
5. После правок `src/`: `npm run build`. Новые статьи: `python tools/section_pages.py docs/articles`. Английский не трогать без просьбы.

## Журнал и хелпер

```bash
# статус / применение / проверка / orphans
python tools/exam_complaint_link_batch.py status --progress tools/out/exam_complaint_link_progress_5_10.json
python tools/exam_complaint_link_batch.py apply --progress PATH.json
python tools/exam_complaint_link_batch.py validate --progress PATH.json
python tools/exam_complaint_link_batch.py orphans --progress PATH.json
python tools/exam_complaint_link_batch.py dump-batch N --progress PATH.json
```

В журнале: список диагнозов порции, `name_to_examId`, `orphans`, по каждому диагнозу `status` / `decisions`.

Новый диапазон prior: скопировать структуру журнала (как для 5–10), заполнить `diagnoses` из `signs.json`, нарастить `name_to_examId` (можно засеять из уже готовых журналов), прогнать классификацию → `apply` → `validate`.

Критерий «готово» по диагнозу: у каждой строки `exam[]` либо валидный `examId` (есть в `E("…")` каталога), либо явная запись в `orphans`.

## Каталог (ориентиры)

| Группа / id | Назначение |
|-------------|------------|
| `params_*`, `gen_*`, `skin_exam`, `lymph_exam`, `head_exam`, `gen_rr`, `cardio_exam`, `abd_exam`, `urine_exam`, `neuro_exam`, `msk_exam` | базовый осмотр |
| `gyn_exam`, `breast_exam`, `androl_exam`, `oral_exam`, `eye_exam`, `neuro_foot` | узкие осмотры |
| `comp_general`, `comp_resp`, `comp_cardio`, `comp_abd`, `comp_urine`, `comp_skin`, `comp_neuro`, `comp_gyn`, `comp_psych`, `comp_eye` | жалобы |
| `comp_lifestyle` | образ жизни (курение, активность, сон, сладкие напитки…) |
| `other_exam` | локальный статус / не вошло в системы |

Ссылка в UI: поле `examId` у `TextSign` → `examNameHtml` в `src/app/diagnoses.ts`.

## Повторная сверка ссылок

Уверенные промахи (жалоба на слайдере осмотра / осмотр на жалобе / неверная система):

```bash
python tools/audit_exam_links.py           # отчёт → tools/out/exam_link_audit.json
python tools/audit_exam_links.py --apply   # правка docs/data/signs/ + сборка
```

Скрипт **консервативный**: смешанные строки («желтуха + асцит»), отрицания («отсутствие…»), лихорадку на `params_bp` не трогает. Остальное — глазами или допиской правил.

Смешанные названия (куски ведут на **разные** слайдеры) — разнести на отдельные строки:

```bash
python tools/split_mixed_exam.py           # отчёт → tools/out/exam_split_mixed.json
python tools/split_mixed_exam.py --apply   # правка docs/data/signs/ + сборка
```

Исходники признаков — `docs/data/signs/<диагноз>.json`; после ручных правок файлов:
`python tools/signs_build.py`.

Куски на один и тот же слайдер («тошнота и рвота» → оба `comp_abd`) не трогает.

## Orphans (типичное)

Оставлять без слайдера: чистый анамнез («семейный анамнез…»), возраст/пол как «признак», обучение/логопедия без осмотра, психометрика/опросники, лабораторные формулировки, отрицания «отсутствие X» без бланка — пока не решите отдельно.
