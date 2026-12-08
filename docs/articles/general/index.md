---
title: Общие — Электродоктор Генетер
---

<div class="ed-head">
  <h1>Общие</h1>
  <p class="ed-lead">31 статья</p>
</div>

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
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><span>В</span><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><button type="button" class="ed-abc-btn" data-letter="Д">Д</button><span>Е</span><button type="button" class="ed-abc-btn" data-letter="Ж">Ж</button><span>З</span><button type="button" class="ed-abc-btn" data-letter="И">И</button><span>Й</span><button type="button" class="ed-abc-btn" data-letter="К">К</button><span>Л</span><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><button type="button" class="ed-abc-btn" data-letter="Р">Р</button><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><span>У</span><button type="button" class="ed-abc-btn" data-letter="Ф">Ф</button><span>Х</span><button type="button" class="ed-abc-btn" data-letter="Ц">Ц</button><span>Ч</span><span>Ш</span><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="#"><h3 id="l-num">#</h3>
<ul>
<li data-k="μ- (мю) и δ- (дельта) рецепторы Opioid Receptors" data-letter="#"><a href="ru/%CE%BC-%20%28%D0%BC%D1%8E%29%20%D0%B8%20%CE%B4-%20%28%D0%B4%D0%B5%D0%BB%D1%8C%D1%82%D0%B0%29%20%D1%80%D0%B5%D1%86%D0%B5%D0%BF%D1%82%D0%BE%D1%80%D1%8B.html">μ- (мю) и δ- (дельта) рецепторы</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Активация гена SIRT6 SIRT6" data-letter="А"><a href="ru/%D0%90%D0%BA%D1%82%D0%B8%D0%B2%D0%B0%D1%86%D0%B8%D1%8F%20%D0%B3%D0%B5%D0%BD%D0%B0%20SIRT6.html">Активация гена SIRT6</a></li>
<li data-k="Аминокислоты - из чего состоят, классификация, роль amino-acids" data-letter="А"><a href="ru/%D0%90%D0%BC%D0%B8%D0%BD%D0%BE%D0%BA%D0%B8%D1%81%D0%BB%D0%BE%D1%82%D1%8B%20-%20%D0%B8%D0%B7%20%D1%87%D0%B5%D0%B3%D0%BE%20%D1%81%D0%BE%D1%81%D1%82%D0%BE%D1%8F%D1%82%2C%20%D0%BA%D0%BB%D0%B0%D1%81%D1%81%D0%B8%D1%84%D0%B8%D0%BA%D0%B0%D1%86%D0%B8%D1%8F%2C%20%D1%80%D0%BE%D0%BB%D1%8C.html">Аминокислоты - из чего состоят, классификация, роль</a></li>
<li data-k="Атом - клетка - жизнь" data-letter="А"><a href="ru/%D0%90%D1%82%D0%BE%D0%BC%20-%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BA%D0%B0%20-%20%D0%B6%D0%B8%D0%B7%D0%BD%D1%8C.html">Атом - клетка - жизнь</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Белки Сиртуины - восстановлении ДНК, защита от стресса и продлении жизни клеток Sirtuins" data-letter="Б"><a href="ru/%D0%91%D0%B5%D0%BB%D0%BA%D0%B8%20%D0%A1%D0%B8%D1%80%D1%82%D1%83%D0%B8%D0%BD%D1%8B%20-%20%D0%B2%D0%BE%D1%81%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%94%D0%9D%D0%9A%2C%20%D0%B7%D0%B0%D1%89%D0%B8%D1%82%D0%B0%20%D0%BE%D1%82%20%D1%81%D1%82%D1%80%D0%B5%D1%81%D1%81%D0%B0%20%D0%B8%20%D0%BF%D1%80%D0%BE%D0%B4%D0%BB%D0%B5%D0%BD%D0%B8%D0%B8%20%D0%B6%D0%B8%D0%B7%D0%BD%D0%B8%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BE%D0%BA.html">Белки Сиртуины - восстановлении ДНК, защита от стресса и продлении жизни клеток</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Гликирование - зло с которым нужно бороться Glycation" data-letter="Г"><a href="ru/%D0%93%D0%BB%D0%B8%D0%BA%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20-%20%D0%B7%D0%BB%D0%BE%20%D1%81%20%D0%BA%D0%BE%D1%82%D0%BE%D1%80%D1%8B%D0%BC%20%D0%BD%D1%83%D0%B6%D0%BD%D0%BE%20%D0%B1%D0%BE%D1%80%D0%BE%D1%82%D1%8C%D1%81%D1%8F.html">Гликирование - зло с которым нужно бороться</a></li>
<li data-k="Глютен и щитовидная железа - ожирение Gluten" data-letter="Г"><a href="ru/%D0%93%D0%BB%D1%8E%D1%82%D0%B5%D0%BD%20%D0%B8%20%D1%89%D0%B8%D1%82%D0%BE%D0%B2%D0%B8%D0%B4%D0%BD%D0%B0%D1%8F%20%D0%B6%D0%B5%D0%BB%D0%B5%D0%B7%D0%B0%20-%20%D0%BE%D0%B6%D0%B8%D1%80%D0%B5%D0%BD%D0%B8%D0%B5.html">Глютен и щитовидная железа - ожирение</a></li>
</ul></div>
<div class="ed-group" data-letter="Д"><h3 id="l-%D0%94">Д</h3>
<ul>
<li data-k="Две сестры жизни: как ДНК хранит тайны, а РНК превращает их в реальность" data-letter="Д"><a href="ru/%D0%94%D0%B2%D0%B5%20%D1%81%D0%B5%D1%81%D1%82%D1%80%D1%8B%20%D0%B6%D0%B8%D0%B7%D0%BD%D0%B8%20%D0%BA%D0%B0%D0%BA%20%D0%94%D0%9D%D0%9A%20%D1%85%D1%80%D0%B0%D0%BD%D0%B8%D1%82%20%D1%82%D0%B0%D0%B9%D0%BD%D1%8B%2C%20%D0%B0%20%D0%A0%D0%9D%D0%9A%20%D0%BF%D1%80%D0%B5%D0%B2%D1%80%D0%B0%D1%89%D0%B0%D0%B5%D1%82%20%D0%B8%D1%85%20%D0%B2%20%D1%80%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D1%81%D1%82%D1%8C.html">Две сестры жизни: как ДНК хранит тайны, а РНК превращает их в реальность</a></li>
<li data-k="Дофаминовая зависимость Dopamine" data-letter="Д"><a href="ru/%D0%94%D0%BE%D1%84%D0%B0%D0%BC%D0%B8%D0%BD%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%B7%D0%B0%D0%B2%D0%B8%D1%81%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D1%8C.html">Дофаминовая зависимость</a></li>
</ul></div>
<div class="ed-group" data-letter="Ж"><h3 id="l-%D0%96">Ж</h3>
<ul>
<li data-k="Железистый эпителий Epithelium" data-letter="Ж"><a href="ru/%D0%96%D0%B5%D0%BB%D0%B5%D0%B7%D0%B8%D1%81%D1%82%D1%8B%D0%B9%20%D1%8D%D0%BF%D0%B8%D1%82%D0%B5%D0%BB%D0%B8%D0%B9.html">Железистый эпителий</a></li>
<li data-k="Железо в организме и Гемосидерин Iron" data-letter="Ж"><a href="ru/%D0%96%D0%B5%D0%BB%D0%B5%D0%B7%D0%BE%20%D0%B2%20%D0%BE%D1%80%D0%B3%D0%B0%D0%BD%D0%B8%D0%B7%D0%BC%D0%B5%20%D0%B8%20%D0%93%D0%B5%D0%BC%D0%BE%D1%81%D0%B8%D0%B4%D0%B5%D1%80%D0%B8%D0%BD.html">Железо в организме и Гемосидерин</a></li>
</ul></div>
<div class="ed-group" data-letter="И"><h3 id="l-%D0%98">И</h3>
<ul>
<li data-k="Игроки на рынке долголетия" data-letter="И"><a href="ru/%D0%98%D0%B3%D1%80%D0%BE%D0%BA%D0%B8%20%D0%BD%D0%B0%20%D1%80%D1%8B%D0%BD%D0%BA%D0%B5%20%D0%B4%D0%BE%D0%BB%D0%B3%D0%BE%D0%BB%D0%B5%D1%82%D0%B8%D1%8F.html">Игроки на рынке долголетия</a></li>
<li data-k="Идеальный дубликат: как клетка копирует свою главную инструкцию перед делением" data-letter="И"><a href="ru/%D0%98%D0%B4%D0%B5%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%B4%D1%83%D0%B1%D0%BB%D0%B8%D0%BA%D0%B0%D1%82%20%D0%BA%D0%B0%D0%BA%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BA%D0%B0%20%D0%BA%D0%BE%D0%BF%D0%B8%D1%80%D1%83%D0%B5%D1%82%20%D1%81%D0%B2%D0%BE%D1%8E%20%D0%B3%D0%BB%D0%B0%D0%B2%D0%BD%D1%83%D1%8E%20%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8E%20%D0%BF%D0%B5%D1%80%D0%B5%D0%B4%20%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%D0%BC.html">Идеальный дубликат: как клетка копирует свою главную инструкцию перед делением</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Как лейкоциты прорываются к очагу воспаления" data-letter="К"><a href="ru/%D0%9A%D0%B0%D0%BA%20%D0%BB%D0%B5%D0%B9%D0%BA%D0%BE%D1%86%D0%B8%D1%82%D1%8B%20%D0%BF%D1%80%D0%BE%D1%80%D1%8B%D0%B2%D0%B0%D1%8E%D1%82%D1%81%D1%8F%20%D0%BA%20%D0%BE%D1%87%D0%B0%D0%B3%D1%83%20%D0%B2%D0%BE%D1%81%D0%BF%D0%B0%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F.html">Как лейкоциты прорываются к очагу воспаления</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Метаболические циклы - мочевины, пентозофосфатный, β-окисления, Кори, фолатов Metabolic Cycles" data-letter="М"><a href="ru/%D0%9C%D0%B5%D1%82%D0%B0%D0%B1%D0%BE%D0%BB%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5%20%D1%86%D0%B8%D0%BA%D0%BB%D1%8B%20-%20%D0%BC%D0%BE%D1%87%D0%B5%D0%B2%D0%B8%D0%BD%D1%8B%2C%20%D0%BF%D0%B5%D0%BD%D1%82%D0%BE%D0%B7%D0%BE%D1%84%D0%BE%D1%81%D1%84%D0%B0%D1%82%D0%BD%D1%8B%D0%B9%2C%20%CE%B2-%D0%BE%D0%BA%D0%B8%D1%81%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F%2C%20%D0%9A%D0%BE%D1%80%D0%B8%2C%20%D1%84%D0%BE%D0%BB%D0%B0%D1%82%D0%BE%D0%B2.html">Метаболические циклы - мочевины, пентозофосфатный, β-окисления, Кори, фолатов</a></li>
<li data-k="Молекулярная фабрика внутри нас - митохондрии Mitochondria" data-letter="М"><a href="ru/%D0%9C%D0%BE%D0%BB%D0%B5%D0%BA%D1%83%D0%BB%D1%8F%D1%80%D0%BD%D0%B0%D1%8F%20%D1%84%D0%B0%D0%B1%D1%80%D0%B8%D0%BA%D0%B0%20%D0%B2%D0%BD%D1%83%D1%82%D1%80%D0%B8%20%D0%BD%D0%B0%D1%81%20-%20%D0%BC%D0%B8%D1%82%D0%BE%D1%85%D0%BE%D0%BD%D0%B4%D1%80%D0%B8%D0%B8.html">Молекулярная фабрика внутри нас - митохондрии</a></li>
<li data-k="Молекулярный курьер: как клетка переписывает генетические инструкции для сборки белков" data-letter="М"><a href="ru/%D0%9C%D0%BE%D0%BB%D0%B5%D0%BA%D1%83%D0%BB%D1%8F%D1%80%D0%BD%D1%8B%D0%B9%20%D0%BA%D1%83%D1%80%D1%8C%D0%B5%D1%80%20%D0%BA%D0%B0%D0%BA%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BA%D0%B0%20%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D1%8B%D0%B2%D0%B0%D0%B5%D1%82%20%D0%B3%D0%B5%D0%BD%D0%B5%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5%20%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D0%B8%20%D0%B4%D0%BB%D1%8F%20%D1%81%D0%B1%D0%BE%D1%80%D0%BA%D0%B8%20%D0%B1%D0%B5%D0%BB%D0%BA%D0%BE%D0%B2.html">Молекулярный курьер: как клетка переписывает генетические инструкции для сборки белков</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Направленная эволюция Направленная эволюция – эволюция" data-letter="Н"><a href="ru/%D0%9D%D0%B0%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%BD%D0%B0%D1%8F%20%D1%8D%D0%B2%D0%BE%D0%BB%D1%8E%D1%86%D0%B8%D1%8F.html">Направленная эволюция</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Общие стеки" data-letter="О"><a href="ru/%D0%9E%D0%B1%D1%89%D0%B8%D0%B5%20%D1%81%D1%82%D0%B5%D0%BA%D0%B8.html">Общие стеки</a></li>
<li data-k="Омоложение клеток - все варианты и способы Cellular Rejuvenation" data-letter="О"><a href="ru/%D0%9E%D0%BC%D0%BE%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BE%D0%BA%20-%20%D0%B2%D1%81%D0%B5%20%D0%B2%D0%B0%D1%80%D0%B8%D0%B0%D0%BD%D1%82%D1%8B%20%D0%B8%20%D1%81%D0%BF%D0%BE%D1%81%D0%BE%D0%B1%D1%8B.html">Омоложение клеток - все варианты и способы</a></li>
<li data-k="Опасность применения гормона роста hGH" data-letter="О"><a href="ru/%D0%9E%D0%BF%D0%B0%D1%81%D0%BD%D0%BE%D1%81%D1%82%D1%8C%20%D0%BF%D1%80%D0%B8%D0%BC%D0%B5%D0%BD%D0%B5%D0%BD%D0%B8%D1%8F%20%D0%B3%D0%BE%D1%80%D0%BC%D0%BE%D0%BD%D0%B0%20%D1%80%D0%BE%D1%81%D1%82%D0%B0.html">Опасность применения гормона роста</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Процесс переваривания пищи в ЖКТ Digestion" data-letter="П"><a href="ru/%D0%9F%D1%80%D0%BE%D1%86%D0%B5%D1%81%D1%81%20%D0%BF%D0%B5%D1%80%D0%B5%D0%B2%D0%B0%D1%80%D0%B8%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F%20%D0%BF%D0%B8%D1%89%D0%B8%20%D0%B2%20%D0%96%D0%9A%D0%A2.html">Процесс переваривания пищи в ЖКТ</a></li>
</ul></div>
<div class="ed-group" data-letter="Р"><h3 id="l-%D0%A0">Р</h3>
<ul>
<li data-k="Размеры пептида, аминокислоты, белка... Пептиды – размеры и структура" data-letter="Р"><a href="ru/%D0%A0%D0%B0%D0%B7%D0%BC%D0%B5%D1%80%D1%8B%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%B0%2C%20%D0%B0%D0%BC%D0%B8%D0%BD%D0%BE%D0%BA%D0%B8%D1%81%D0%BB%D0%BE%D1%82%D1%8B%2C%20%D0%B1%D0%B5%D0%BB%D0%BA%D0%B0.html">Размеры пептида, аминокислоты, белка...</a></li>
<li data-k="Рецепторы конечных продуктов гликирования - RAGE RAGE" data-letter="Р"><a href="ru/%D0%A0%D0%B5%D1%86%D0%B5%D0%BF%D1%82%D0%BE%D1%80%D1%8B%20%D0%BA%D0%BE%D0%BD%D0%B5%D1%87%D0%BD%D1%8B%D1%85%20%D0%BF%D1%80%D0%BE%D0%B4%D1%83%D0%BA%D1%82%D0%BE%D0%B2%20%D0%B3%D0%BB%D0%B8%D0%BA%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F%20-%20RAGE.html">Рецепторы конечных продуктов гликирования - RAGE</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Сосудистый эндотелий Endothelium" data-letter="С"><a href="ru/%D0%A1%D0%BE%D1%81%D1%83%D0%B4%D0%B8%D1%81%D1%82%D1%8B%D0%B9%20%D1%8D%D0%BD%D0%B4%D0%BE%D1%82%D0%B5%D0%BB%D0%B8%D0%B9.html">Сосудистый эндотелий</a></li>
<li data-k="Стимуляция аутофагии autophagy" data-letter="С"><a href="ru/%D0%A1%D1%82%D0%B8%D0%BC%D1%83%D0%BB%D1%8F%D1%86%D0%B8%D1%8F%20%D0%B0%D1%83%D1%82%D0%BE%D1%84%D0%B0%D0%B3%D0%B8%D0%B8.html">Стимуляция аутофагии</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Твердофазный синтез пептидов Твердофазный синтез" data-letter="Т"><a href="ru/%D0%A2%D0%B2%D0%B5%D1%80%D0%B4%D0%BE%D1%84%D0%B0%D0%B7%D0%BD%D1%8B%D0%B9%20%D1%81%D0%B8%D0%BD%D1%82%D0%B5%D0%B7%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BE%D0%B2.html">Твердофазный синтез пептидов</a></li>
<li data-k="Технологии производства пептидов Пептиды – производство" data-letter="Т"><a href="ru/%D0%A2%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B8%20%D0%BF%D1%80%D0%BE%D0%B8%D0%B7%D0%B2%D0%BE%D0%B4%D1%81%D1%82%D0%B2%D0%B0%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BE%D0%B2.html">Технологии производства пептидов</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Фруктозамин-3-киназа Fructosamine-3-Kinase" data-letter="Ф"><a href="ru/%D0%A4%D1%80%D1%83%D0%BA%D1%82%D0%BE%D0%B7%D0%B0%D0%BC%D0%B8%D0%BD-3-%D0%BA%D0%B8%D0%BD%D0%B0%D0%B7%D0%B0.html">Фруктозамин-3-киназа</a></li>
</ul></div>
<div class="ed-group" data-letter="Ц"><h3 id="l-%D0%A6">Ц</h3>
<ul>
<li data-k="Цикл Кребса - Основная функция, этапы, значение Krebs Cycle" data-letter="Ц"><a href="ru/%D0%A6%D0%B8%D0%BA%D0%BB%20%D0%9A%D1%80%D0%B5%D0%B1%D1%81%D0%B0%20-%20%D0%9E%D1%81%D0%BD%D0%BE%D0%B2%D0%BD%D0%B0%D1%8F%20%D1%84%D1%83%D0%BD%D0%BA%D1%86%D0%B8%D1%8F%2C%20%D1%8D%D1%82%D0%B0%D0%BF%D1%8B%2C%20%D0%B7%D0%BD%D0%B0%D1%87%D0%B5%D0%BD%D0%B8%D0%B5.html">Цикл Кребса - Основная функция, этапы, значение</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Эндоплазматический ретикулум: главный логистический центр живой клетки" data-letter="Э"><a href="ru/%D0%AD%D0%BD%D0%B4%D0%BE%D0%BF%D0%BB%D0%B0%D0%B7%D0%BC%D0%B0%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D1%80%D0%B5%D1%82%D0%B8%D0%BA%D1%83%D0%BB%D1%83%D0%BC%20%D0%B3%D0%BB%D0%B0%D0%B2%D0%BD%D1%8B%D0%B9%20%D0%BB%D0%BE%D0%B3%D0%B8%D1%81%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D1%86%D0%B5%D0%BD%D1%82%D1%80%20%D0%B6%D0%B8%D0%B2%D0%BE%D0%B9%20%D0%BA%D0%BB%D0%B5%D1%82%D0%BA%D0%B8.html">Эндоплазматический ретикулум: главный логистический центр живой клетки</a></li>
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
