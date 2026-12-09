---
title: Моча — Электродоктор Генетер
---

<p class="ed-back"><a href="../">← Анализы</a></p>
<div class="ed-head">
  <h1>Моча</h1>
  <p class="ed-lead">75 статей</p>
</div>
<p class="muted" style="margin:-8px 0 14px">Общий анализ мочи, Нечипоренко, суточная и другие</p>

<style>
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
.ed-group li:not(:last-child)::after { content: ",\00a0"; opacity: .45; }
/* Через один — чуть другой тон, чтобы имена не сливались в одну ленту */
.ed-group li:nth-child(odd) > a { color: var(--ink); }
.ed-group li:nth-child(even) > a { color: var(--muted); }
.ed-group li > a:hover { color: var(--accent, #2f6fd6); }
.ed-hide { display: none !important; }
.ed-dx-grid { margin-top: 8px; }
.ed-dx-grid a.dx-card { color: inherit; }
.ed-dx-grid .dx-card-link { pointer-events: none; }
</style>

<div class="ed-search"><input id="ed-q" type="search" placeholder="Поиск по названию или синониму" aria-label="Поиск статьи" autocomplete="off"><div class="ed-found" id="ed-found"></div></div>

<div class="ed-letter-bar">
  <button type="button" class="btn" id="ed-letter-open" aria-haspopup="dialog" aria-pressed="false">Буква</button>
  <button type="button" class="btn" id="ed-letter-clear" hidden>Сбросить</button>
</div>
<div id="ed-abc" hidden>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="#">#</button></div>
<div class="ed-abc"><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span><span>F</span><span>G</span><span>H</span><span>I</span><span>J</span><span>K</span><span>L</span><span>M</span><button type="button" class="ed-abc-btn" data-letter="N">N</button><span>O</span><button type="button" class="ed-abc-btn" data-letter="P">P</button><span>Q</span><span>R</span><span>S</span><span>T</span><span>U</span><span>V</span><span>W</span><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><span>В</span><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><span>Д</span><span>Е</span><span>Ж</span><span>З</span><span>И</span><button type="button" class="ed-abc-btn" data-letter="Й">Й</button><button type="button" class="ed-abc-btn" data-letter="К">К</button><button type="button" class="ed-abc-btn" data-letter="Л">Л</button><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><span>Р</span><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><button type="button" class="ed-abc-btn" data-letter="У">У</button><span>Ф</span><button type="button" class="ed-abc-btn" data-letter="Х">Х</button><button type="button" class="ed-abc-btn" data-letter="Ц">Ц</button><span>Ч</span><span>Ш</span><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="#"><h3 id="l-num">#</h3>
<ul>
<li data-k="5‑Гидроксииндолуксусная кислота в суточной моче 5-HIAA 24h urine" data-letter="#"><a href="../ru/urine-5hiaa-24h.ru.html">5‑Гидроксииндолуксусная кислота в суточной моче</a></li>
</ul></div>
<div class="ed-group" data-letter="N"><h3 id="l-N">N</h3>
<ul>
<li data-k="N‑ацетиласпартат в моче N‑acetylaspartate urine" data-letter="N"><a href="../ru/urine-naa.ru.html">N‑ацетиласпартат в моче</a></li>
</ul></div>
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="pH мочи" data-letter="P"><a href="../ru/u-ph.ru.html">pH мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Альбумин в моче (микроальбуминурия) Microalbuminuria Альбумин в моче (микроальбуминурия, отдельный тест)" data-letter="А"><a href="../ru/urine-albumin.ru.html">Альбумин в моче (микроальбуминурия)</a></li>
<li data-k="Альбумин/креатинин в моче" data-letter="А"><a href="../ru/u-alb-crea.ru.html">Альбумин/креатинин в моче</a></li>
<li data-k="Антиген Histoplasma в моче Histoplasma antigen in urine Histoplasma antigen urine Histoplasma urine antigen" data-letter="А"><a href="../ru/histo-antigen-urine.ru.html">Антиген Histoplasma в моче</a></li>
<li data-k="Антиген LAM в моче (туберкулёз) LAM‑тест в моче (туберкулёз) LAM‑тест мочи (туберкулёз) Lipoarabinomannan urine test" data-letter="А"><a href="../ru/lam-urine.ru.html">Антиген LAM в моче (туберкулёз)</a></li>
<li data-k="Антиген Legionella в моче Legionella urinary antigen" data-letter="А"><a href="../ru/legionella-antigen-urine.ru.html">Антиген Legionella в моче</a></li>
<li data-k="Антиген пневмококка в моче Urine pneumococcal antigen" data-letter="А"><a href="../ru/pneumo-antigen-urine.ru.html">Антиген пневмококка в моче</a></li>
<li data-k="Антигенный тест в моче/сыворотке" data-letter="А"><a href="../ru/urine-serum-antigen.ru.html">Антигенный тест в моче/сыворотке</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Бактерии в моче (общий анализ)" data-letter="Б"><a href="../ru/u-bact.ru.html">Бактерии в моче (общий анализ)</a></li>
<li data-k="Бактериологический посев из влагалища/мочи" data-letter="Б"><a href="../ru/vaginal-urine-culture.ru.html">Бактериологический посев из влагалища/мочи</a></li>
<li data-k="Белок в моче U_PROTEIN U_PROTEIN (протеинурия)" data-letter="Б"><a href="../ru/u-protein.ru.html">Белок в моче</a></li>
<li data-k="Белок в суточной моче" data-letter="Б"><a href="../ru/u24-protein.ru.html">Белок в суточной моче</a></li>
<li data-k="Бензодиазепины в моче Urine benzodiazepines Анализ мочи на бензодиазепины" data-letter="Б"><a href="../ru/benzodiazepines-urine.ru.html">Бензодиазепины в моче</a></li>
<li data-k="Бензоилэкгонин в моче Benzoylecgonine urine" data-letter="Б"><a href="../ru/benzoylec-guine-urine.ru.html">Бензоилэкгонин в моче</a></li>
<li data-k="Билирубин непрямой, общий, прямой Билирубин" data-letter="Б"><a href="../ru/dbil.ru.html">Билирубин непрямой, общий, прямой</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Газ в моче (пневматурия) Тест на наличие газа в моче (пневмурия)" data-letter="Г"><a href="../ru/urine-gas.ru.html">Газ в моче (пневматурия)</a></li>
<li data-k="Гемоглобин в моче Гемоглобинурия (анализ мочи)" data-letter="Г"><a href="../ru/urine-hgb.ru.html">Гемоглобин в моче</a></li>
<li data-k="Гидроксипролин в моче Уретический гидроксипролин в моче Hydroxyproline urine Urinary hydroxyproline" data-letter="Г"><a href="../ru/urine-hydroxyproline.ru.html">Гидроксипролин в моче</a></li>
<li data-k="Глюкоза в моче" data-letter="Г"><a href="../ru/u-glu.ru.html">Глюкоза в моче</a></li>
</ul></div>
<div class="ed-group" data-letter="Й"><h3 id="l-%D0%99">Й</h3>
<ul>
<li data-k="Йод в моче Iodine urine test URINE_IODINE Urine iodine" data-letter="Й"><a href="../ru/urine-iodine.ru.html">Йод в моче</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Кальций в суточной моче 24‑hour urine calcium 24‑часовой сбор мочи – кальций Urine calcium 24h" data-letter="К"><a href="../ru/urine-calcium-24h.ru.html">Кальций в суточной моче</a></li>
<li data-k="Кетоновые тела в моче" data-letter="К"><a href="../ru/u-ket.ru.html">Кетоновые тела в моче</a></li>
<li data-k="Кетоны в моче Urine ketones Кетоны мочи кетоны мочи" data-letter="К"><a href="../ru/u-ketones.ru.html">Кетоны в моче</a></li>
<li data-k="Кетоны крови Blood ketones Кетоны в крови кетоны крови" data-letter="К"><a href="../ru/blood-ketones.ru.html">Кетоны крови</a></li>
<li data-k="Кортизол в суточной моче (2 измерения) 24‑hour urinary cortisol кортизол в суточной моче (2 измерения)" data-letter="К"><a href="../ru/cortisol-urine-24h.ru.html">Кортизол в суточной моче (2 измерения)</a></li>
<li data-k="Котинин в моче Urine cotinine" data-letter="К"><a href="../ru/cotinine-urine.ru.html">Котинин в моче</a></li>
<li data-k="Креатинин в суточной моче" data-letter="К"><a href="../ru/u24-crea.ru.html">Креатинин в суточной моче</a></li>
</ul></div>
<div class="ed-group" data-letter="Л"><h3 id="l-%D0%9B">Л</h3>
<ul>
<li data-k="Лейкоцитарная эстераза в моче Leukocyte esterase urine Эстераза лейкоцитов" data-letter="Л"><a href="../ru/leucoesterase-urine.ru.html">Лейкоцитарная эстераза в моче</a></li>
<li data-k="Лейкоциты в моче U_WBC Лейкоциты в моче Лейкоциты в моче (U_WBC)" data-letter="Л"><a href="../ru/u-wbc.ru.html">Лейкоциты в моче</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Медь в моче Copper in urine" data-letter="М"><a href="../ru/urine-copper.ru.html">Медь в моче</a></li>
<li data-k="Медь в суточной моче Copper 24‑h urine" data-letter="М"><a href="../ru/cu-urine-24h.ru.html">Медь в суточной моче</a></li>
<li data-k="Метаболиты катехоламинов в моче (VMA, HVA) HVA VMA гомованилин метанефрин" data-letter="М"><a href="../ru/vma-hva.ru.html">Метаболиты катехоламинов в моче (VMA, HVA)</a></li>
<li data-k="Метанефрины в моче за 24 ч Метанефрины мочи (24 ч)" data-letter="М"><a href="../ru/metanephrines-24h.ru.html">Метанефрины в моче за 24 ч</a></li>
<li data-k="Метанефрины в моче/крови Metanephrines Метанефрин" data-letter="М"><a href="../ru/metanefrin.ru.html">Метанефрины в моче/крови</a></li>
<li data-k="Метанефрины в суточной моче (фракционированные) Urinary metanephrines" data-letter="М"><a href="../ru/urine-metanephrines.ru.html">Метанефрины в суточной моче (фракционированные)</a></li>
<li data-k="Миоглобин в моче urine myoglobin миоглобин в моче" data-letter="М"><a href="../ru/myoglobin-urine.ru.html">Миоглобин в моче</a></li>
<li data-k="Мочевая кислота Uric acid" data-letter="М"><a href="../ru/ua.ru.html">Мочевая кислота</a></li>
<li data-k="Мочевина Urea" data-letter="М"><a href="../ru/urea.ru.html">Мочевина</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Нитриты в моче Nitrite urine test Нитритовый тест" data-letter="Н"><a href="../ru/nitrite-urine.ru.html">Нитриты в моче</a></li>
<li data-k="Норметанефрин в суточной моче Норметанеприн (метаболит норадреналина) Normetanephrine норметанефрин" data-letter="Н"><a href="../ru/normetanephrine.ru.html">Норметанефрин в суточной моче</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Общий анализ мочи Urinalysis" data-letter="О"><a href="../ru/urinalysis.ru.html">Общий анализ мочи</a></li>
<li data-k="Оксалаты в суточной моче Оксалат мочи 24‑hour urine oxalate 24‑часовой сбор мочи – оксалат Urine oxalate" data-letter="О"><a href="../ru/urine-oxalate.ru.html">Оксалаты в суточной моче</a></li>
<li data-k="Опиоиды в моче (включая фентанил) Тест мочи на опиоиды (включая фентанил) Urine opioid test" data-letter="О"><a href="../ru/urine-opioid.ru.html">Опиоиды в моче (включая фентанил)</a></li>
<li data-k="Осмоляльность мочи Uosm" data-letter="О"><a href="../ru/urine-osm.ru.html">Осмоляльность мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Первая порция мочи (лейкоциты, лейкоцитарная эстераза) Анализ первой порции мочи (лейкоциты, лейкоцитарная эстераза) first urine sample analysis анализ первой порции мочи (лейкоциты, лейкоцитарная эстераза)" data-letter="П"><a href="../ru/urine-first-part.ru.html">Первая порция мочи (лейкоциты, лейкоцитарная эстераза)</a></li>
<li data-k="Плоский эпителий в моче" data-letter="П"><a href="../ru/u-epi.ru.html">Плоский эпителий в моче</a></li>
<li data-k="По Нечипоренко: лейкоциты" data-letter="П"><a href="../ru/un-wbc.ru.html">По Нечипоренко: лейкоциты</a></li>
<li data-k="По Нечипоренко: цилиндры" data-letter="П"><a href="../ru/un-casts.ru.html">По Нечипоренко: цилиндры</a></li>
<li data-k="По Нечипоренко: эритроциты" data-letter="П"><a href="../ru/un-rbc.ru.html">По Нечипоренко: эритроциты</a></li>
<li data-k="Посев мочи Urine culture urine culture посев мочи" data-letter="П"><a href="../ru/urine-culture.ru.html">Посев мочи</a></li>
<li data-k="Прозрачность мочи" data-letter="П"><a href="../ru/u-clarity.ru.html">Прозрачность мочи</a></li>
<li data-k="Протеинурия (белок/креатинин в моче) Protein/creatinine ratio" data-letter="П"><a href="../ru/protein-cre-ratio.ru.html">Протеинурия (белок/креатинин в моче)</a></li>
<li data-k="Птерины в моче Urine pterins птерины в моче" data-letter="П"><a href="../ru/urine-pterins.ru.html">Птерины в моче</a></li>
<li data-k="ПЦР к краснухе PCR Rubella Rubella PCR Rubella PCR (мазок из носоглотки/урины)" data-letter="П"><a href="../ru/rubella-pcr.ru.html">ПЦР к краснухе</a></li>
<li data-k="ПЦР на хламидии Chlamydia PCR Chlamydia trachomatis PCR PCR C. trachomatis PCR Chlamydia PCR Chlamydia trachomatis ПЦР на Chlamydia trachomatis ПЦР на Chlamydia trachomatis (влагалищный/уретральный/прямокишечный/глоточный мазок) Тест ПЦР хламидий Тест на хламидии (PCR)" data-letter="П"><a href="../ru/chlam-pcr.ru.html">ПЦР на хламидии</a></li>
<li data-k="ПЦР РНК вируса Зика в моче Zika virus RNA PCR urine" data-letter="П"><a href="../ru/zika-rna-pcr-urine.ru.html">ПЦР РНК вируса Зика в моче</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Слизь в моче" data-letter="С"><a href="../ru/u-mucus.ru.html">Слизь в моче</a></li>
<li data-k="Суточный объём мочи" data-letter="С"><a href="../ru/u24-vol.ru.html">Суточный объём мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="ТГК-COOH в моче THC-COOH urine ТГК-COOH в моче (анализ на каннабиноиды)" data-letter="Т"><a href="../ru/thc-cooh-urine.ru.html">ТГК-COOH в моче</a></li>
<li data-k="Тест на амфетамины в моче Urine amphetamines" data-letter="Т"><a href="../ru/amphetamines-urine.ru.html">Тест на амфетамины в моче</a></li>
<li data-k="Тест на беременность в моче urine pregnancy test Тест на беременность (уринальный)" data-letter="Т"><a href="../ru/pregnancy-urine.ru.html">Тест на беременность в моче</a></li>
<li data-k="Тест‑полоска мочи (лейкоцитарная эстераза, нитриты) Urine dipstick" data-letter="Т"><a href="../ru/urine-dipstick-leu-nit.ru.html">Тест‑полоска мочи (лейкоцитарная эстераза, нитриты)</a></li>
<li data-k="Токсикологический анализ мочи" data-letter="Т"><a href="../ru/toxicology-urine.ru.html">Токсикологический анализ мочи</a></li>
<li data-k="Токсикологический скрининг мочи Urine toxicology screen" data-letter="Т"><a href="../ru/tox-screen-urine.ru.html">Токсикологический скрининг мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="У"><h3 id="l-%D0%A3">У</h3>
<ul>
<li data-k="Удельный вес мочи" data-letter="У"><a href="../ru/u-sg.ru.html">Удельный вес мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="Х"><h3 id="l-%D0%A5">Х</h3>
<ul>
<li data-k="ХГЧ HCG Pregnancy test Quantitative β‑hCG beta‑hCG hCG urine test β-hCG количественный β‑hCG β‑hCG test β‑hCG urine test β‑ХГЧ Тест на беременность Тест на беременность (HCG)" data-letter="Х"><a href="../ru/hcg.ru.html">ХГЧ</a></li>
</ul></div>
<div class="ed-group" data-letter="Ц"><h3 id="l-%D0%A6">Ц</h3>
<ul>
<li data-k="Цвет мочи" data-letter="Ц"><a href="../ru/u-color.ru.html">Цвет мочи</a></li>
<li data-k="Цилиндры в моче" data-letter="Ц"><a href="../ru/u-casts.ru.html">Цилиндры в моче</a></li>
<li data-k="Цитрат мочи Urine citrate" data-letter="Ц"><a href="../ru/urine-citrate.ru.html">Цитрат мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Электрофорез мочи (Bence Jones) UPEP Urine protein electrophoresis" data-letter="Э"><a href="../ru/urine-electrophoresis-bence-jones.ru.html">Электрофорез мочи (Bence Jones)</a></li>
<li data-k="Эритроцитарные цилиндры в моче RBC casts urine" data-letter="Э"><a href="../ru/rbc-casts.ru.html">Эритроцитарные цилиндры в моче</a></li>
<li data-k="Эритроциты (RBC) Erythrocytes" data-letter="Э"><a href="../ru/rbc.ru.html">Эритроциты (RBC)</a></li>
<li data-k="Этилглюкуронид в моче EtG Ethyl glucuronide" data-letter="Э"><a href="../ru/ethylglucuronide.ru.html">Этилглюкуронид в моче</a></li>
</ul></div>
</div>

<script>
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
</script>
