# Связка диагнозов с осмотром и жалобами

Как проставлять `examId` у строк «Осмотр и жалобы» в `docs/data/signs.json`, чтобы в Настройки → Диагнозы название стало ссылкой на слайдер (Настройки → Осмотр).

Сделано (все диагнозы в `signs.json`):

- prior **> 10%** — `tools/out/exam_complaint_link_progress.json`
- prior **5–10%** — `tools/out/exam_complaint_link_progress_5_10.json`
- prior **&lt; 5%** и **без `prior`** — `tools/out/exam_complaint_link_progress_lt5.json`

Дальше по этому пайплайну — только если появятся **новые** диагнозы/строки `exam[]` без `examId`.

## Эталон `lineId` (ready): Подагра

Следующий шаг после `examId` — привязка к строке бланка (`lineId`), чтобы признак вошёл в `evaluateExam`.

Эталон: `docs/data/signs/Подагра.json` (аудит: у диагноза **0** `slider` / `todo` / `orphan`, все `exam[]` — **ready**).

Критерий «как Подагра» при довязке пакетами:

1. У каждой строки `exam[]` либо валидные `examId` + `lineId` (строка есть в `src/app/exams.ts`), либо явный `bind: "todo"` / `"orphan"` с короткой `note` — без висящего `slider`.
2. Название признака соответствует полю бланка (не «боль» → `heat`).
3. **Орган / зона в названии.** Если признак про сустав — в `name` есть «сустав…»; про сердце — «сердц…»; про живот / кожу / голову — то же. Не оставлять голое «Внезапная / острая боль» или «Боль при нагрузке» без объекта: боль *чего*? Подпись в бланке осмотра может быть короче; в диагнозе объект обязателен.
4. Смешанные «A / B» на разные поля — разнести на отдельные строки.
5. Нет строки в бланке, а признак нужен в расчёте — дописать поле в слайдер + статью в `docs/articles/exams/` + `python tools/exam_descs_from_md.py`.
6. Проверка: `python tools/signs_build.py`, затем `python tools/audit_exam_bind.py` (сводка `docs/articles/exam-bind.md`).
7. Пример визита: `docs/examples/client-gout-eczema-3visits.csv`.

`instr[]` и шкалы/числа осмотра в этот эталон не входят (вторая очередь).

## Правила

1. **Физикальный осмотр / приём** → слайдер в каталоге осмотра (`src/app/exams.ts`). Нет признака — дописать в существующий; нет места — новый слайдер (при необходимости новая группа) + статья в `docs/articles/exams/` (`exam-sliders.md`).
2. **Жалобы / анамнез** → группа **`complaints` («Жалобы»)** с тематическими слайдерами (`comp_*`), в т.ч. **`comp_lifestyle` («Образ жизни»)**.
3. **Орган в `name`.** Признак про сустав / сердце / живот / кожу / голову — слово зоны в названии («боль сустава», не голое «острая боль»). Бланк осмотра может быть короче; в карточке диагноза объект обязателен.
4. **Не уверен** → без `examId`, в orphans журнала; список вывести в чат.
5. Старые id (`cardio_murmur` → `cardio_exam` и т.п.) править при проходе.
6. После правок `src/`: `npm run build`. Новые статьи: `python tools/section_pages.py docs/articles`. Английский не трогать без просьбы.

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
