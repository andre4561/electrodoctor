---
title: Мазки — Электродоктор Генетер
---

<p class="ed-back"><a href="../">← Анализы</a></p>
<div class="ed-head">
  <h1>Мазки</h1>
  <p class="ed-lead">69 статей</p>
</div>
<p class="muted" style="margin:-8px 0 14px">Слюна, мазки, мокрота, отделяемое слизистых и ран</p>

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
<div class="ed-abc"><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span><span>F</span><span>G</span><span>H</span><span>I</span><span>J</span><span>K</span><span>L</span><span>M</span><span>N</span><span>O</span><button type="button" class="ed-abc-btn" data-letter="P">P</button><span>Q</span><span>R</span><span>S</span><span>T</span><span>U</span><span>V</span><span>W</span><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><span>В</span><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><span>Д</span><span>Е</span><span>Ж</span><span>З</span><button type="button" class="ed-abc-btn" data-letter="И">И</button><span>Й</span><button type="button" class="ed-abc-btn" data-letter="К">К</button><span>Л</span><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><span>Р</span><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><button type="button" class="ed-abc-btn" data-letter="У">У</button><button type="button" class="ed-abc-btn" data-letter="Ф">Ф</button><span>Х</span><button type="button" class="ed-abc-btn" data-letter="Ц">Ц</button><span>Ч</span><span>Ш</span><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="pH влагалищного содержимого Vaginal pH Vaginal pH strip test pH влагалища pH влагалищного отделяемого (&gt;4.5) pH влагалищного отделяемого (тест‑полоска) pH влагалищных выделений vaginal pH" data-letter="P"><a href="../ru/pH%20%D0%B2%D0%BB%D0%B0%D0%B3%D0%B0%D0%BB%D0%B8%D1%89%D0%BD%D0%BE%D0%B3%D0%BE%20%D1%81%D0%BE%D0%B4%D0%B5%D1%80%D0%B6%D0%B8%D0%BC%D0%BE%D0%B3%D0%BE.html">pH влагалищного содержимого</a></li>
<li data-k="pH слюны Saliva pH Слюна: pH" data-letter="P"><a href="../ru/pH%20%D1%81%D0%BB%D1%8E%D0%BD%D1%8B.html">pH слюны</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Аминный тест на бактериальный вагиноз Тест на бактериальный вагиноз (аминовый тест) Amines test for BV BV amine test" data-letter="А"><a href="../ru/%D0%90%D0%BC%D0%B8%D0%BD%D0%BD%D1%8B%D0%B9%20%D1%82%D0%B5%D1%81%D1%82%20%D0%BD%D0%B0%20%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%B2%D0%B0%D0%B3%D0%B8%D0%BD%D0%BE%D0%B7.html">Аминный тест на бактериальный вагиноз</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Бласты в мазке крови" data-letter="Б"><a href="../ru/%D0%91%D0%BB%D0%B0%D1%81%D1%82%D1%8B%20%D0%B2%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B5%20%D0%BA%D1%80%D0%BE%D0%B2%D0%B8.html">Бласты в мазке крови</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Грам-окраска уретрального мазка Gram stain urethral swab urethral gram stain мазок из уретры (окраска по Граму) мазок уретры грам" data-letter="Г"><a href="../ru/%D0%93%D1%80%D0%B0%D0%BC-%D0%BE%D0%BA%D1%80%D0%B0%D1%81%D0%BA%D0%B0%20%D1%83%D1%80%D0%B5%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0.html">Грам-окраска уретрального мазка</a></li>
<li data-k="Грам‑окраска мазка (микроскопия) с диплококками Gram stain Gram stain diplococci" data-letter="Г"><a href="../ru/%D0%93%D1%80%D0%B0%D0%BC%E2%80%91%D0%BE%D0%BA%D1%80%D0%B0%D1%81%D0%BA%D0%B0%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0%20%28%D0%BC%D0%B8%D0%BA%D1%80%D0%BE%D1%81%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F%29%20%D1%81%20%D0%B4%D0%B8%D0%BF%D0%BB%D0%BE%D0%BA%D0%BE%D0%BA%D0%BA%D0%B0%D0%BC%D0%B8.html">Грам‑окраска мазка (микроскопия) с диплококками</a></li>
</ul></div>
<div class="ed-group" data-letter="И"><h3 id="l-%D0%98">И</h3>
<ul>
<li data-k="Индекс фрагментации ДНК сперматозоидов" data-letter="И"><a href="../ru/%D0%98%D0%BD%D0%B4%D0%B5%D0%BA%D1%81%20%D1%84%D1%80%D0%B0%D0%B3%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D0%B8%20%D0%94%D0%9D%D0%9A%20%D1%81%D0%BF%D0%B5%D1%80%D0%BC%D0%B0%D1%82%D0%BE%D0%B7%D0%BE%D0%B8%D0%B4%D0%BE%D0%B2.html">Индекс фрагментации ДНК сперматозоидов</a></li>
<li data-k="Исследование мокроты на клетки (цитология) Sputum cytology исследование мокроты на клетки (цитология)" data-letter="И"><a href="../ru/%D0%98%D1%81%D1%81%D0%BB%D0%B5%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B%20%D0%BD%D0%B0%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BA%D0%B8%20%28%D1%86%D0%B8%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F%29.html">Исследование мокроты на клетки (цитология)</a></li>
<li data-k="Исследование мокроты на микобактерию туберкулеза (микроскопия) Sputum TB microscopy исследование мокроты на микобактерию туберкулеза" data-letter="И"><a href="../ru/%D0%98%D1%81%D1%81%D0%BB%D0%B5%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B%20%D0%BD%D0%B0%20%D0%BC%D0%B8%D0%BA%D0%BE%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D1%8E%20%D1%82%D1%83%D0%B1%D0%B5%D1%80%D0%BA%D1%83%D0%BB%D0%B5%D0%B7%D0%B0%20%28%D0%BC%D0%B8%D0%BA%D1%80%D0%BE%D1%81%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F%29.html">Исследование мокроты на микобактерию туберкулеза (микроскопия)</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Кандидозный мазок Candida smear Кандидозный посев" data-letter="К"><a href="../ru/%D0%9A%D0%B0%D0%BD%D0%B4%D0%B8%D0%B4%D0%BE%D0%B7%D0%BD%D1%8B%D0%B9%20%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA.html">Кандидозный мазок</a></li>
<li data-k="Количество Streptococcus mutans в слюне Колония Streptococcus mutans в слюне Streptococcus mutans count in saliva" data-letter="К"><a href="../ru/%D0%9A%D0%BE%D0%BB%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE%20Streptococcus%20mutans%20%D0%B2%20%D1%81%D0%BB%D1%8E%D0%BD%D0%B5.html">Количество Streptococcus mutans в слюне</a></li>
<li data-k="Кортизол (ночной, слюна) Night salivary cortisol кортизол (ночной, слюна)" data-letter="К"><a href="../ru/%D0%9A%D0%BE%D1%80%D1%82%D0%B8%D0%B7%D0%BE%D0%BB%20%28%D0%BD%D0%BE%D1%87%D0%BD%D0%BE%D0%B9%2C%20%D1%81%D0%BB%D1%8E%D0%BD%D0%B0%29.html">Кортизол (ночной, слюна)</a></li>
<li data-k="Кортизол в слюне (вечерний) Evening salivary cortisol кортизол в слюне (вечерний)" data-letter="К"><a href="../ru/%D0%9A%D0%BE%D1%80%D1%82%D0%B8%D0%B7%D0%BE%D0%BB%20%D0%B2%20%D1%81%D0%BB%D1%8E%D0%BD%D0%B5%20%28%D0%B2%D0%B5%D1%87%D0%B5%D1%80%D0%BD%D0%B8%D0%B9%29.html">Кортизол в слюне (вечерний)</a></li>
<li data-k="Креатинин в слюне Saliva creatinine Котинин в слюне" data-letter="К"><a href="../ru/%D0%9A%D1%80%D0%B5%D0%B0%D1%82%D0%B8%D0%BD%D0%B8%D0%BD%20%D0%B2%20%D1%81%D0%BB%D1%8E%D0%BD%D0%B5.html">Креатинин в слюне</a></li>
<li data-k="Культура мокроты на Coccidioides" data-letter="К"><a href="../ru/%D0%9A%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B%20%D0%BD%D0%B0%20Coccidioides.html">Культура мокроты на Coccidioides</a></li>
<li data-k="Культура мокроты/слюны Saliva culture Sputum culture" data-letter="К"><a href="../ru/%D0%9A%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B%20%D1%81%D0%BB%D1%8E%D0%BD%D1%8B.html">Культура мокроты/слюны</a></li>
<li data-k="Культура на бактериальный вагиноз Bacterial vaginosis culture" data-letter="К"><a href="../ru/%D0%9A%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%20%D0%BD%D0%B0%20%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%B2%D0%B0%D0%B3%D0%B8%D0%BD%D0%BE%D0%B7.html">Культура на бактериальный вагиноз</a></li>
<li data-k="Культура назофарингеального мазка Nasopharyngeal culture" data-letter="К"><a href="../ru/%D0%9A%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%20%D0%BD%D0%B0%D0%B7%D0%BE%D1%84%D0%B0%D1%80%D0%B8%D0%BD%D0%B3%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0.html">Культура назофарингеального мазка</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Мазок и посев на кандиды с микроскопией и определением pH Candida culture Грибковая культура Культура на грибы (Кандида) мазок и посев на кандиды, микроскопия, pH" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%B8%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BD%D0%B0%20%D0%BA%D0%B0%D0%BD%D0%B4%D0%B8%D0%B4%D1%8B%20%D1%81%20%D0%BC%D0%B8%D0%BA%D1%80%D0%BE%D1%81%D0%BA%D0%BE%D0%BF%D0%B8%D0%B5%D0%B9%20%D0%B8%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%D0%BC%20pH.html">Мазок и посев на кандиды с микроскопией и определением pH</a></li>
<li data-k="Мазок из зева на стрептококк Streptococcus throat swab Throat swab for streptococcus" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%B8%D0%B7%20%D0%B7%D0%B5%D0%B2%D0%B0%20%D0%BD%D0%B0%20%D1%81%D1%82%D1%80%D0%B5%D0%BF%D1%82%D0%BE%D0%BA%D0%BE%D0%BA%D0%BA.html">Мазок из зева на стрептококк</a></li>
<li data-k="Мазок из носа на стафилококк" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%B8%D0%B7%20%D0%BD%D0%BE%D1%81%D0%B0%20%D0%BD%D0%B0%20%D1%81%D1%82%D0%B0%D1%84%D0%B8%D0%BB%D0%BE%D0%BA%D0%BE%D0%BA%D0%BA.html">Мазок из носа на стафилококк</a></li>
<li data-k="Мазок на Candida мазок на Candida" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BD%D0%B0%20Candida.html">Мазок на Candida</a></li>
<li data-k="Мазок на бактерии мазок на бактерии" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BD%D0%B0%20%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B8.html">Мазок на бактерии</a></li>
<li data-k="Мазок на дифтерию Diphtheria swab Swab for diphtheria" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BD%D0%B0%20%D0%B4%D0%B8%D1%84%D1%82%D0%B5%D1%80%D0%B8%D1%8E.html">Мазок на дифтерию</a></li>
<li data-k="Мазок на СГВ" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BD%D0%B0%20%D0%A1%D0%93%D0%92.html">Мазок на СГВ</a></li>
<li data-k="Мазок на стрептококк группы A Rapid strep A test (smear) Streptococcus A smear" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BD%D0%B0%20%D1%81%D1%82%D1%80%D0%B5%D0%BF%D1%82%D0%BE%D0%BA%D0%BE%D0%BA%D0%BA%20%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D1%8B%20A.html">Мазок на стрептококк группы A</a></li>
<li data-k="Мазок с окраской по Граму и посев из гнойничка" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D1%81%20%D0%BE%D0%BA%D1%80%D0%B0%D1%81%D0%BA%D0%BE%D0%B9%20%D0%BF%D0%BE%20%D0%93%D1%80%D0%B0%D0%BC%D1%83%20%D0%B8%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2%20%D0%B8%D0%B7%20%D0%B3%D0%BD%D0%BE%D0%B9%D0%BD%D0%B8%D1%87%D0%BA%D0%B0.html">Мазок с окраской по Граму и посев из гнойничка</a></li>
<li data-k="Мазок, посев Swab culture Посев мазка" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%2C%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2.html">Мазок, посев</a></li>
<li data-k="Мазок/посев с конъюнктивы Conjunctival swab culture" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2%20%D1%81%20%D0%BA%D0%BE%D0%BD%D1%8A%D1%8E%D0%BD%D0%BA%D1%82%D0%B8%D0%B2%D1%8B.html">Мазок/посев с конъюнктивы</a></li>
<li data-k="МАНК (ПЦР) мазка из цервикального канала" data-letter="М"><a href="../ru/%D0%9C%D0%90%D0%9D%D0%9A%20%28%D0%9F%D0%A6%D0%A0%29%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0%20%D0%B8%D0%B7%20%D1%86%D0%B5%D1%80%D0%B2%D0%B8%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BA%D0%B0%D0%BD%D0%B0%D0%BB%D0%B0.html">МАНК (ПЦР) мазка из цервикального канала</a></li>
<li data-k="Микроскопия мазка (ключевые клетки ≥20%) микроскопия мазка (ключевые клетки ≥20%)" data-letter="М"><a href="../ru/%D0%9C%D0%B8%D0%BA%D1%80%D0%BE%D1%81%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0%20%28%D0%BA%D0%BB%D1%8E%D1%87%D0%B5%D0%B2%D1%8B%D0%B5%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BA%D0%B8%20%E2%89%A520%25%29.html">Микроскопия мазка (ключевые клетки ≥20%)</a></li>
<li data-k="Микроскопия мокроты на кислотоустойчивые бактерии AFB smear Acid‑fast bacilli smear" data-letter="М"><a href="../ru/%D0%9C%D0%B8%D0%BA%D1%80%D0%BE%D1%81%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B%20%D0%BD%D0%B0%20%D0%BA%D0%B8%D1%81%D0%BB%D0%BE%D1%82%D0%BE%D1%83%D1%81%D1%82%D0%BE%D0%B9%D1%87%D0%B8%D0%B2%D1%8B%D0%B5%20%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B8.html">Микроскопия мокроты на кислотоустойчивые бактерии</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Нативный мазок крови на малярию Мокрый мазок крови на малярию Malaria wet mount Малярия мокрый мазок мокрый мазок крови на малярию" data-letter="Н"><a href="../ru/%D0%9D%D0%B0%D1%82%D0%B8%D0%B2%D0%BD%D1%8B%D0%B9%20%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BA%D1%80%D0%BE%D0%B2%D0%B8%20%D0%BD%D0%B0%20%D0%BC%D0%B0%D0%BB%D1%8F%D1%80%D0%B8%D1%8E.html">Нативный мазок крови на малярию</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="ОТ-ПЦР мазка из горла/носоглотки RT-PCR мазка из горла/носоглотки Respiratory RT-PCR" data-letter="О"><a href="../ru/%D0%9E%D0%A2-%D0%9F%D0%A6%D0%A0%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0%20%D0%B8%D0%B7%20%D0%B3%D0%BE%D1%80%D0%BB%D0%B0-%D0%BD%D0%BE%D1%81%D0%BE%D0%B3%D0%BB%D0%BE%D1%82%D0%BA%D0%B8.html">ОТ-ПЦР мазка из горла/носоглотки</a></li>
<li data-k="ОТ‑ПЦР слюны (повторно)" data-letter="О"><a href="../ru/%D0%9E%D0%A2%E2%80%91%D0%9F%D0%A6%D0%A0%20%D1%81%D0%BB%D1%8E%D0%BD%D1%8B%20%28%D0%BF%D0%BE%D0%B2%D1%82%D0%BE%D1%80%D0%BD%D0%BE%29.html">ОТ‑ПЦР слюны (повторно)</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Перианальный мазок на посев стрептококка группы A Perianal swab culture for Strep A" data-letter="П"><a href="../ru/%D0%9F%D0%B5%D1%80%D0%B8%D0%B0%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%BD%D0%B0%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2%20%D1%81%D1%82%D1%80%D0%B5%D0%BF%D1%82%D0%BE%D0%BA%D0%BE%D0%BA%D0%BA%D0%B0%20%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D1%8B%20A.html">Перианальный мазок на посев стрептококка группы A</a></li>
<li data-k="Посев гнойного содержимого Culture of purulent material Purulent material culture Pus culture Посев гноя/материала из очага" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%B3%D0%BD%D0%BE%D0%B9%D0%BD%D0%BE%D0%B3%D0%BE%20%D1%81%D0%BE%D0%B4%D0%B5%D1%80%D0%B6%D0%B8%D0%BC%D0%BE%D0%B3%D0%BE.html">Посев гнойного содержимого</a></li>
<li data-k="Посев гноя или раневого отделения Wound culture Wound exudate culture wound culture Посев гноя из раны Посев гноя/раневого отделения Посев из раневой жидкости/пузыря Посев из раны/абсцесса Посев отделяемого раны/гноя Посев раны" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%B3%D0%BD%D0%BE%D1%8F%20%D0%B8%D0%BB%D0%B8%20%D1%80%D0%B0%D0%BD%D0%B5%D0%B2%D0%BE%D0%B3%D0%BE%20%D0%BE%D1%82%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F.html">Посев гноя или раневого отделения</a></li>
<li data-k="Посев гноя с чувствительностью к антибиотикам Pus culture with sensitivity Посев гноя с чувствительностью" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%B3%D0%BD%D0%BE%D1%8F%20%D1%81%20%D1%87%D1%83%D0%B2%D1%81%D1%82%D0%B2%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D1%81%D1%82%D1%8C%D1%8E%20%D0%BA%20%D0%B0%D0%BD%D1%82%D0%B8%D0%B1%D0%B8%D0%BE%D1%82%D0%B8%D0%BA%D0%B0%D0%BC.html">Посев гноя с чувствительностью к антибиотикам</a></li>
<li data-k="Посев из горла (культура) Throat culture Культура из горла" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%B8%D0%B7%20%D0%B3%D0%BE%D1%80%D0%BB%D0%B0%20%28%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%29.html">Посев из горла (культура)</a></li>
<li data-k="Посев мазка из носа Nasal swab culture" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0%20%D0%B8%D0%B7%20%D0%BD%D0%BE%D1%81%D0%B0.html">Посев мазка из носа</a></li>
<li data-k="Посев мокроты Sputum culture sputum culture Бактериологический посев мокроты" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B.html">Посев мокроты</a></li>
<li data-k="Посев мокроты на микобактерии (культура) TB culture mycobacterial culture" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B%20%D0%BD%D0%B0%20%D0%BC%D0%B8%D0%BA%D0%BE%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B8%20%28%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%29.html">Посев мокроты на микобактерии (культура)</a></li>
<li data-k="Посев мокроты с определением чувствительности к препаратам Sputum TB culture and susceptibility посев мокроты с определением чувствительности" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D1%8B%20%D1%81%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%D0%BC%20%D1%87%D1%83%D0%B2%D1%81%D1%82%D0%B2%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D1%81%D1%82%D0%B8%20%D0%BA%20%D0%BF%D1%80%D0%B5%D0%BF%D0%B0%D1%80%D0%B0%D1%82%D0%B0%D0%BC.html">Посев мокроты с определением чувствительности к препаратам</a></li>
<li data-k="Посев отделяемого Secretion culture" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BE%D1%82%D0%B4%D0%B5%D0%BB%D1%8F%D0%B5%D0%BC%D0%BE%D0%B3%D0%BE.html">Посев отделяемого</a></li>
<li data-k="Посев отделяемого из уха Ear discharge culture" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BE%D1%82%D0%B4%D0%B5%D0%BB%D1%8F%D0%B5%D0%BC%D0%BE%D0%B3%D0%BE%20%D0%B8%D0%B7%20%D1%83%D1%85%D0%B0.html">Посев отделяемого из уха</a></li>
<li data-k="Посев/мазок из носа и рук на Staphylococcus aureus Nasal swab for S. aureus Screening S. aureus Мазки из носа/рук персонала на S. aureus" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%B8%D0%B7%20%D0%BD%D0%BE%D1%81%D0%B0%20%D0%B8%20%D1%80%D1%83%D0%BA%20%D0%BD%D0%B0%20Staphylococcus%20aureus.html">Посев/мазок из носа и рук на Staphylococcus aureus</a></li>
<li data-k="ПЦР Legionella в мокроте/БАЛ Legionella PCR sputum" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20Legionella%20%D0%B2%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D0%B5%20%D0%91%D0%90%D0%9B.html">ПЦР Legionella в мокроте/БАЛ</a></li>
<li data-k="ПЦР Pneumocystis jirovecii в мокроте/БАЛ P. jirovecii PCR PCR Pneumocystis jirovecii в мокроте/бронхоальвеолярном лаваже" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20Pneumocystis%20jirovecii%20%D0%B2%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D0%B5%20%D0%91%D0%90%D0%9B.html">ПЦР Pneumocystis jirovecii в мокроте/БАЛ</a></li>
<li data-k="ПЦР мазка из носоглотки на Bordetella pertussis PCR назофарингеального мазка на Bordetella pertussis PCR коклюш Pertussis PCR ПЦР на коклюш" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0%20%D0%B8%D0%B7%20%D0%BD%D0%BE%D1%81%D0%BE%D0%B3%D0%BB%D0%BE%D1%82%D0%BA%D0%B8%20%D0%BD%D0%B0%20Bordetella%20pertussis.html">ПЦР мазка из носоглотки на Bordetella pertussis</a></li>
<li data-k="ПЦР на mpox (мазок с сыпи) Monkeypox PCR PCR mpox (мазок с сыпи)" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20mpox%20%28%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA%20%D1%81%20%D1%81%D1%8B%D0%BF%D0%B8%29.html">ПЦР на mpox (мазок с сыпи)</a></li>
<li data-k="ПЦР на Mycobacterium tuberculosis в мокроте MTB PCR PCR TB PCR на M. tuberculosis в мокроте" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20Mycobacterium%20tuberculosis%20%D0%B2%20%D0%BC%D0%BE%D0%BA%D1%80%D0%BE%D1%82%D0%B5.html">ПЦР на Mycobacterium tuberculosis в мокроте</a></li>
<li data-k="ПЦР на Mycoplasma genitalium Mycoplasma genitalium PCR PCR M. genitalium" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20Mycoplasma%20genitalium.html">ПЦР на Mycoplasma genitalium</a></li>
<li data-k="ПЦР на гонококк и хламидии GC/Chlamydia NAAT GC/Chlamydia PCR Gonorrhea and chlamydia PCR ПЦР на гонорею и хламидиоз ПЦР/NAAT на хламидии и гонококк" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%B3%D0%BE%D0%BD%D0%BE%D0%BA%D0%BE%D0%BA%D0%BA%20%D0%B8%20%D1%85%D0%BB%D0%B0%D0%BC%D0%B8%D0%B4%D0%B8%D0%B8.html">ПЦР на гонококк и хламидии</a></li>
<li data-k="ПЦР на грипп A (H1N1) в мазке из носоглотки PCR на грипп A (H1N1) в мазке из носоглотки Flu A H1N1 PCR Influenza A H1N1 PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%B3%D1%80%D0%B8%D0%BF%D0%BF%20A%20%28H1N1%29%20%D0%B2%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B5%20%D0%B8%D0%B7%20%D0%BD%D0%BE%D1%81%D0%BE%D0%B3%D0%BB%D0%BE%D1%82%D0%BA%D0%B8.html">ПЦР на грипп A (H1N1) в мазке из носоглотки</a></li>
<li data-k="ПЦР на грипп A (мазок из носоглотки) PCR influenza A (назофарингеальный) PCR influenza A (nasopharyngeal)" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%B3%D1%80%D0%B8%D0%BF%D0%BF%20A%20%28%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%B8%D0%B7%20%D0%BD%D0%BE%D1%81%D0%BE%D0%B3%D0%BB%D0%BE%D1%82%D0%BA%D0%B8%29.html">ПЦР на грипп A (мазок из носоглотки)</a></li>
<li data-k="ПЦР на ДНК Coccidioides Coccidioides PCR ПЦР на ДНК Coccidioides в мокроте/тканях" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%94%D0%9D%D0%9A%20Coccidioides.html">ПЦР на ДНК Coccidioides</a></li>
<li data-k="ПЦР на РСВ (респираторно-синцитиальный вирус) ПЦР на RSV (мазок из носа) PCR на RSV (мазок из носа) RSV PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%A0%D0%A1%D0%92%20%28%D1%80%D0%B5%D1%81%D0%BF%D0%B8%D1%80%D0%B0%D1%82%D0%BE%D1%80%D0%BD%D0%BE-%D1%81%D0%B8%D0%BD%D1%86%D0%B8%D1%82%D0%B8%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%B2%D0%B8%D1%80%D1%83%D1%81%29.html">ПЦР на РСВ (респираторно-синцитиальный вирус)</a></li>
<li data-k="ПЦР на энтеровирусы (мазок из носоглотки) Enterovirus PCR (nasopharyngeal swab) Enterovirus NP PCR Enterovirus PCR nasopharyngeal" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D1%8D%D0%BD%D1%82%D0%B5%D1%80%D0%BE%D0%B2%D0%B8%D1%80%D1%83%D1%81%D1%8B%20%28%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA%20%D0%B8%D0%B7%20%D0%BD%D0%BE%D1%81%D0%BE%D0%B3%D0%BB%D0%BE%D1%82%D0%BA%D0%B8%29.html">ПЦР на энтеровирусы (мазок из носоглотки)</a></li>
<li data-k="ПЦР на эпидемический паротит PCR на эпидемический паротит Mumps PCR PCR паротит mumps PCR saliva ПЦР вируса паротита в слюне" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D1%8D%D0%BF%D0%B8%D0%B4%D0%B5%D0%BC%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BF%D0%B0%D1%80%D0%BE%D1%82%D0%B8%D1%82.html">ПЦР на эпидемический паротит</a></li>
<li data-k="ПЦР ректального мазка Ректальный мазок на ПЦР (при анальном контакте) Rectal swab PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D1%80%D0%B5%D0%BA%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BC%D0%B0%D0%B7%D0%BA%D0%B0.html">ПЦР ректального мазка</a></li>
<li data-k="ПЦР спермы на Ebola Ebola sperm PCR PCR спермы на Ebola" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D1%81%D0%BF%D0%B5%D1%80%D0%BC%D1%8B%20%D0%BD%D0%B0%20Ebola.html">ПЦР спермы на Ebola</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Слюноотделение (объём, состав) Saliva composition Saliva secretion volume" data-letter="С"><a href="../ru/%D0%A1%D0%BB%D1%8E%D0%BD%D0%BE%D0%BE%D1%82%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%20%28%D0%BE%D0%B1%D1%8A%D1%91%D0%BC%2C%20%D1%81%D0%BE%D1%81%D1%82%D0%B0%D0%B2%29.html">Слюноотделение (объём, состав)</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Тест на малярию (быстрый/толстый мазок) Malaria rapid test / thick smear malaria rapid test malaria thick smear" data-letter="Т"><a href="../ru/%D0%A2%D0%B5%D1%81%D1%82%20%D0%BD%D0%B0%20%D0%BC%D0%B0%D0%BB%D1%8F%D1%80%D0%B8%D1%8E%20%28%D0%B1%D1%8B%D1%81%D1%82%D1%80%D1%8B%D0%B9%20%D1%82%D0%BE%D0%BB%D1%81%D1%82%D1%8B%D0%B9%20%D0%BC%D0%B0%D0%B7%D0%BE%D0%BA%29.html">Тест на малярию (быстрый/толстый мазок)</a></li>
</ul></div>
<div class="ed-group" data-letter="У"><h3 id="l-%D0%A3">У</h3>
<ul>
<li data-k="Уретральный цитологический тест" data-letter="У"><a href="../ru/%D0%A3%D1%80%D0%B5%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D1%86%D0%B8%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D1%82%D0%B5%D1%81%D1%82.html">Уретральный цитологический тест</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Фетальный фибронектин во влагалищном секрете Фибронектин плода (ПАМГ‑1, ПСИФР‑1) во влагалищном секрете Fetal fibronectin PAMG-1 PSIFR-1 фибронектин плода / ПАМГ‑1 / ПСИФР‑1 во влагалищном секрете" data-letter="Ф"><a href="../ru/%D0%A4%D0%B5%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D1%84%D0%B8%D0%B1%D1%80%D0%BE%D0%BD%D0%B5%D0%BA%D1%82%D0%B8%D0%BD%20%D0%B2%D0%BE%20%D0%B2%D0%BB%D0%B0%D0%B3%D0%B0%D0%BB%D0%B8%D1%89%D0%BD%D0%BE%D0%BC%20%D1%81%D0%B5%D0%BA%D1%80%D0%B5%D1%82%D0%B5.html">Фетальный фибронектин во влагалищном секрете</a></li>
<li data-k="Фрагментация ДНК сперматозоидов Анализ фрагментации ДНК спермы sperm DNA fragmentation" data-letter="Ф"><a href="../ru/%D0%A4%D1%80%D0%B0%D0%B3%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F%20%D0%94%D0%9D%D0%9A%20%D1%81%D0%BF%D0%B5%D1%80%D0%BC%D0%B0%D1%82%D0%BE%D0%B7%D0%BE%D0%B8%D0%B4%D0%BE%D0%B2.html">Фрагментация ДНК сперматозоидов</a></li>
</ul></div>
<div class="ed-group" data-letter="Ц"><h3 id="l-%D0%A6">Ц</h3>
<ul>
<li data-k="Цитология шейки матки Pap smear" data-letter="Ц"><a href="../ru/%D0%A6%D0%B8%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F%20%D1%88%D0%B5%D0%B9%D0%BA%D0%B8%20%D0%BC%D0%B0%D1%82%D0%BA%D0%B8.html">Цитология шейки матки</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Экспресс‑тест на антиген БГСА Rapid antigen test for Strep A Rapid antigen test for group A streptococcus Strep A rapid test БГСА экспресс‑тест Экспресс‑тест на антиген Streptococcus A (мазок из миндалин)" data-letter="Э"><a href="../ru/%D0%AD%D0%BA%D1%81%D0%BF%D1%80%D0%B5%D1%81%D1%81%E2%80%91%D1%82%D0%B5%D1%81%D1%82%20%D0%BD%D0%B0%20%D0%B0%D0%BD%D1%82%D0%B8%D0%B3%D0%B5%D0%BD%20%D0%91%D0%93%D0%A1%D0%90.html">Экспресс‑тест на антиген БГСА</a></li>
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
