---
title: Кал — Электродоктор Генетер
---

<p class="ed-back"><a href="../">← Анализы</a></p>
<div class="ed-head">
  <h1>Кал</h1>
  <p class="ed-lead">55 статей</p>
</div>
<p class="muted" style="margin:-8px 0 14px">Копрограмма, скрытая кровь, эластаза, патогены и другие</p>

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
<div class="ed-abc"><span>A</span><span>B</span><button type="button" class="ed-abc-btn" data-letter="C">C</button><span>D</span><span>E</span><span>F</span><span>G</span><span>H</span><span>I</span><span>J</span><span>K</span><span>L</span><span>M</span><span>N</span><span>O</span><span>P</span><span>Q</span><span>R</span><span>S</span><span>T</span><span>U</span><span>V</span><span>W</span><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><span>Б</span><span>В</span><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><button type="button" class="ed-abc-btn" data-letter="Д">Д</button><span>Е</span><button type="button" class="ed-abc-btn" data-letter="Ж">Ж</button><span>З</span><span>И</span><span>Й</span><button type="button" class="ed-abc-btn" data-letter="К">К</button><button type="button" class="ed-abc-btn" data-letter="Л">Л</button><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><span>Р</span><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><span>У</span><span>Ф</span><span>Х</span><button type="button" class="ed-abc-btn" data-letter="Ц">Ц</button><span>Ч</span><span>Ш</span><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><button type="button" class="ed-abc-btn" data-letter="Я">Я</button></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="C"><h3 id="l-C">C</h3>
<ul>
<li data-k="Clostridioides difficile в кале Clostridioides difficile (поиск в кале) C. difficile Clostridium difficile stool cdiff Кал на инфекции (Clostridioides difficile)" data-letter="C"><a href="../ru/Clostridioides%20difficile%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Clostridioides difficile в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Антиген Giardia в кале (ИФА) Giardia stool antigen" data-letter="А"><a href="../ru/%D0%90%D0%BD%D1%82%D0%B8%D0%B3%D0%B5%D0%BD%20Giardia%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5%20%28%D0%98%D0%A4%D0%90%29.html">Антиген Giardia в кале (ИФА)</a></li>
<li data-k="Антиген H. pylori в кале H. pylori stool antigen" data-letter="А"><a href="../ru/%D0%90%D0%BD%D1%82%D0%B8%D0%B3%D0%B5%D0%BD%20H.%20pylori%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Антиген H. pylori в кале</a></li>
<li data-k="Антиген ротавируса в кале (экспресс-тест) Экспресс‑тест кала на ротавирус Rotavirus rapid antigen test" data-letter="А"><a href="../ru/%D0%90%D0%BD%D1%82%D0%B8%D0%B3%D0%B5%D0%BD%20%D1%80%D0%BE%D1%82%D0%B0%D0%B2%D0%B8%D1%80%D1%83%D1%81%D0%B0%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5%20%28%D1%8D%D0%BA%D1%81%D0%BF%D1%80%D0%B5%D1%81%D1%81-%D1%82%D0%B5%D1%81%D1%82%29.html">Антиген ротавируса в кале (экспресс-тест)</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Глутаматдегидрогеназа (GDH) в кале GDH тест кала Glutamate dehydrogenase stool test" data-letter="Г"><a href="../ru/%D0%93%D0%BB%D1%83%D1%82%D0%B0%D0%BC%D0%B0%D1%82%D0%B4%D0%B5%D0%B3%D0%B8%D0%B4%D1%80%D0%BE%D0%B3%D0%B5%D0%BD%D0%B0%D0%B7%D0%B0%20%28GDH%29%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Глутаматдегидрогеназа (GDH) в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="Д"><h3 id="l-%D0%94">Д</h3>
<ul>
<li data-k="ДНК-тест кала DNA‑тест кала Stool DNA test" data-letter="Д"><a href="../ru/%D0%94%D0%9D%D0%9A-%D1%82%D0%B5%D1%81%D1%82%20%D0%BA%D0%B0%D0%BB%D0%B0.html">ДНК-тест кала</a></li>
</ul></div>
<div class="ed-group" data-letter="Ж"><h3 id="l-%D0%96">Ж</h3>
<ul>
<li data-k="Желчные кислоты в кале (48 ч) Stool bile acids" data-letter="Ж"><a href="../ru/%D0%96%D0%B5%D0%BB%D1%87%D0%BD%D1%8B%D0%B5%20%D0%BA%D0%B8%D1%81%D0%BB%D0%BE%D1%82%D1%8B%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5%20%2848%20%D1%87%29.html">Желчные кислоты в кале (48 ч)</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Кал на Campylobacter (культура или ПЦР) Campylobacter stool PCR Campylobacter stool culture" data-letter="К"><a href="../ru/%D0%9A%D0%B0%D0%BB%20%D0%BD%D0%B0%20Campylobacter%20%28%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%20%D0%B8%D0%BB%D0%B8%20%D0%9F%D0%A6%D0%A0%29.html">Кал на Campylobacter (культура или ПЦР)</a></li>
<li data-k="Кал на лямблии (антиген/ПЦР)" data-letter="К"><a href="../ru/%D0%9A%D0%B0%D0%BB%20%D0%BD%D0%B0%20%D0%BB%D1%8F%D0%BC%D0%B1%D0%BB%D0%B8%D0%B8%20%28%D0%B0%D0%BD%D1%82%D0%B8%D0%B3%D0%B5%D0%BD%20%D0%9F%D0%A6%D0%A0%29.html">Кал на лямблии (антиген/ПЦР)</a></li>
<li data-k="Кал на патогенные бактерии (шигеллы, кампилобактер) Кал на патогенные бактерии (шифеллы, кампилобактер) Кал на патогенные бактерии (шигеллы, кампилобактер)" data-letter="К"><a href="../ru/%D0%9A%D0%B0%D0%BB%20%D0%BD%D0%B0%20%D0%BF%D0%B0%D1%82%D0%BE%D0%B3%D0%B5%D0%BD%D0%BD%D1%8B%D0%B5%20%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B8%20%28%D1%88%D0%B8%D0%B3%D0%B5%D0%BB%D0%BB%D1%8B%2C%20%D0%BA%D0%B0%D0%BC%D0%BF%D0%B8%D0%BB%D0%BE%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%29.html">Кал на патогенные бактерии (шигеллы, кампилобактер)</a></li>
<li data-k="Кал на токсины C. difficile C. difficile toxin test Токсины Clostridioides difficile в кале Токсины Clostridioides difficile в стуле" data-letter="К"><a href="../ru/%D0%9A%D0%B0%D0%BB%20%D0%BD%D0%B0%20%D1%82%D0%BE%D0%BA%D1%81%D0%B8%D0%BD%D1%8B%20C.%20difficile.html">Кал на токсины C. difficile</a></li>
<li data-k="Кал на эластазу-1 Fecal elastase-1" data-letter="К"><a href="../ru/%D0%9A%D0%B0%D0%BB%20%D0%BD%D0%B0%20%D1%8D%D0%BB%D0%B0%D1%81%D1%82%D0%B0%D0%B7%D1%83-1.html">Кал на эластазу-1</a></li>
<li data-k="Кальпротектин Calprotectin" data-letter="К"><a href="../ru/%D0%9A%D0%B0%D0%BB%D1%8C%D0%BF%D1%80%D0%BE%D1%82%D0%B5%D0%BA%D1%82%D0%B8%D0%BD.html">Кальпротектин</a></li>
<li data-k="Количественный посев стула на C. perfringens (споры/г) Clostridium perfringens stool count" data-letter="К"><a href="../ru/%D0%9A%D0%BE%D0%BB%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2%20%D1%81%D1%82%D1%83%D0%BB%D0%B0%20%D0%BD%D0%B0%20C.%20perfringens%20%28%D1%81%D0%BF%D0%BE%D1%80%D1%8B%20%D0%B3%29.html">Количественный посев стула на C. perfringens (споры/г)</a></li>
<li data-k="Консистенция кала" data-letter="К"><a href="../ru/%D0%9A%D0%BE%D0%BD%D1%81%D0%B8%D1%81%D1%82%D0%B5%D0%BD%D1%86%D0%B8%D1%8F%20%D0%BA%D0%B0%D0%BB%D0%B0.html">Консистенция кала</a></li>
<li data-k="Копрограмма (лейкоциты, эритроциты в кале) coprogram Копрограмма" data-letter="К"><a href="../ru/%D0%9A%D0%BE%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%D0%B0%20%28%D0%BB%D0%B5%D0%B9%D0%BA%D0%BE%D1%86%D0%B8%D1%82%D1%8B%2C%20%D1%8D%D1%80%D0%B8%D1%82%D1%80%D0%BE%D1%86%D0%B8%D1%82%D1%8B%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5%29.html">Копрограмма (лейкоциты, эритроциты в кале)</a></li>
<li data-k="Крахмал в кале" data-letter="К"><a href="../ru/%D0%9A%D1%80%D0%B0%D1%85%D0%BC%D0%B0%D0%BB%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Крахмал в кале</a></li>
<li data-k="Криптоспоридий в кале Cryptosporidium PCR Cryptosporidium antigen Cryptosporidium oocysts Cryptosporidium stool test Анализ кала на Cryptosporidium (оцисты/антиген/ПЦР)" data-letter="К"><a href="../ru/%D0%9A%D1%80%D0%B8%D0%BF%D1%82%D0%BE%D1%81%D0%BF%D0%BE%D1%80%D0%B8%D0%B4%D0%B8%D0%B9%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Криптоспоридий в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="Л"><h3 id="l-%D0%9B">Л</h3>
<ul>
<li data-k="Лейкоциты в кале" data-letter="Л"><a href="../ru/%D0%9B%D0%B5%D0%B9%D0%BA%D0%BE%D1%86%D0%B8%D1%82%D1%8B%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Лейкоциты в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Микроскопия кала на цисты Giardia Giardia stool microscopy" data-letter="М"><a href="../ru/%D0%9C%D0%B8%D0%BA%D1%80%D0%BE%D1%81%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D1%86%D0%B8%D1%81%D1%82%D1%8B%20Giardia.html">Микроскопия кала на цисты Giardia</a></li>
<li data-k="Мультиплексная ПЦР кала (панель) Stool multiplex PCR panel" data-letter="М"><a href="../ru/%D0%9C%D1%83%D0%BB%D1%8C%D1%82%D0%B8%D0%BF%D0%BB%D0%B5%D0%BA%D1%81%D0%BD%D0%B0%D1%8F%20%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%B0%D0%BB%D0%B0%20%28%D0%BF%D0%B0%D0%BD%D0%B5%D0%BB%D1%8C%29.html">Мультиплексная ПЦР кала (панель)</a></li>
<li data-k="Мышечные волокна в кале" data-letter="М"><a href="../ru/%D0%9C%D1%8B%D1%88%D0%B5%D1%87%D0%BD%D1%8B%D0%B5%20%D0%B2%D0%BE%D0%BB%D0%BE%D0%BA%D0%BD%D0%B0%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Мышечные волокна в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Нейтральный жир в кале" data-letter="Н"><a href="../ru/%D0%9D%D0%B5%D0%B9%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%B6%D0%B8%D1%80%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Нейтральный жир в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Описторхозный антиген в кале Opisthorchis antigen stool test" data-letter="О"><a href="../ru/%D0%9E%D0%BF%D0%B8%D1%81%D1%82%D0%BE%D1%80%D1%85%D0%BE%D0%B7%D0%BD%D1%8B%D0%B9%20%D0%B0%D0%BD%D1%82%D0%B8%D0%B3%D0%B5%D0%BD%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Описторхозный антиген в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Полиовирус в кале (ПЦР) Poliovirus stool PCR" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D0%BB%D0%B8%D0%BE%D0%B2%D0%B8%D1%80%D1%83%D1%81%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5%20%28%D0%9F%D0%A6%D0%A0%29.html">Полиовирус в кале (ПЦР)</a></li>
<li data-k="Посев из пустулы" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%B8%D0%B7%20%D0%BF%D1%83%D1%81%D1%82%D1%83%D0%BB%D1%8B.html">Посев из пустулы</a></li>
<li data-k="Посев кала + шига‑токсин (ИФА/ПЦР) Stool culture with Shiga toxin detection" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B0%20%2B%20%D1%88%D0%B8%D0%B3%D0%B0%E2%80%91%D1%82%D0%BE%D0%BA%D1%81%D0%B8%D0%BD%20%28%D0%98%D0%A4%D0%90%20%D0%9F%D0%A6%D0%A0%29.html">Посев кала + шига‑токсин (ИФА/ПЦР)</a></li>
<li data-k="Посев кала на Salmonella (культура)" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20Salmonella%20%28%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0%29.html">Посев кала на Salmonella (культура)</a></li>
<li data-k="Посев кала на Shigella shigella culture" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20Shigella.html">Посев кала на Shigella</a></li>
<li data-k="Посев кала на патогенные бактерии Stool culture Культура кала" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D0%BF%D0%B0%D1%82%D0%BE%D0%B3%D0%B5%D0%BD%D0%BD%D1%8B%D0%B5%20%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B8.html">Посев кала на патогенные бактерии</a></li>
<li data-k="Посев кала с определением чувствительности Stool culture with sensitivity Посев кала с чувствительностью" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D1%81%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%D0%BC%20%D1%87%D1%83%D0%B2%D1%81%D1%82%D0%B2%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D1%81%D1%82%D0%B8.html">Посев кала с определением чувствительности</a></li>
<li data-k="Посев стула на Bacillus cereus Stool Bacillus cereus culture" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D1%81%D1%82%D1%83%D0%BB%D0%B0%20%D0%BD%D0%B0%20Bacillus%20cereus.html">Посев стула на Bacillus cereus</a></li>
<li data-k="Посев стула на Vibrio cholerae с определением серогруппы Cholera stool culture Посев стула на V. cholerae с определением серогруппы" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D1%81%D1%82%D1%83%D0%BB%D0%B0%20%D0%BD%D0%B0%20Vibrio%20cholerae%20%D1%81%20%D0%BE%D0%BF%D1%80%D0%B5%D0%B4%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%D0%BC%20%D1%81%D0%B5%D1%80%D0%BE%D0%B3%D1%80%D1%83%D0%BF%D0%BF%D1%8B.html">Посев стула на Vibrio cholerae с определением серогруппы</a></li>
<li data-k="Посев стула на сальмонеллы, шигеллы, кампилобактер Stool culture for Salmonella, Shigella, Campylobacter" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D1%81%D1%82%D1%83%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D1%81%D0%B0%D0%BB%D1%8C%D0%BC%D0%BE%D0%BD%D0%B5%D0%BB%D0%BB%D1%8B%2C%20%D1%88%D0%B8%D0%B3%D0%B5%D0%BB%D0%BB%D1%8B%2C%20%D0%BA%D0%B0%D0%BC%D0%BF%D0%B8%D0%BB%D0%BE%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80.html">Посев стула на сальмонеллы, шигеллы, кампилобактер</a></li>
<li data-k="ПЦР H. pylori в кале/биоптате H. pylori PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20H.%20pylori%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5%20%D0%B1%D0%B8%D0%BE%D0%BF%D1%82%D0%B0%D1%82%D0%B5.html">ПЦР H. pylori в кале/биоптате</a></li>
<li data-k="ПЦР кала на Salmonella PCR Salmonella stool PCR кала Salmonella Salmonella PCR stool" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20Salmonella.html">ПЦР кала на Salmonella</a></li>
<li data-k="ПЦР кала на ДНК Shigella (ген ipaH) ПЦР кала на DNA Shigella (ген ipaH) Shigella ipaH PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D0%94%D0%9D%D0%9A%20Shigella%20%28%D0%B3%D0%B5%D0%BD%20ipaH%29.html">ПЦР кала на ДНК Shigella (ген ipaH)</a></li>
<li data-k="ПЦР кала на норовирус Norovirus PCR PCR кала на норовирус" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D0%BD%D0%BE%D1%80%D0%BE%D0%B2%D0%B8%D1%80%D1%83%D1%81.html">ПЦР кала на норовирус</a></li>
<li data-k="ПЦР кала на патогены Кал на патогены PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D0%BF%D0%B0%D1%82%D0%BE%D0%B3%D0%B5%D0%BD%D1%8B.html">ПЦР кала на патогены</a></li>
<li data-k="ПЦР кала на ротавирус Rotavirus PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D1%80%D0%BE%D1%82%D0%B0%D0%B2%D0%B8%D1%80%D1%83%D1%81.html">ПЦР кала на ротавирус</a></li>
<li data-k="ПЦР кала на энтеровирусы Stool enterovirus PCR Enterovirus PCR stool Enterovirus stool PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20%D1%8D%D0%BD%D1%82%D0%B5%D1%80%D0%BE%D0%B2%D0%B8%D1%80%D1%83%D1%81%D1%8B.html">ПЦР кала на энтеровирусы</a></li>
<li data-k="ПЦР на Vibrio cholerae в стуле Cholera PCR ПЦР на V. cholerae в стуле" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20Vibrio%20cholerae%20%D0%B2%20%D1%81%D1%82%D1%83%D0%BB%D0%B5.html">ПЦР на Vibrio cholerae в стуле</a></li>
<li data-k="ПЦР на гены токсинов Clostridioides difficile в кале ПЦР на гены токсина кала C. difficile toxin gene PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%B3%D0%B5%D0%BD%D1%8B%20%D1%82%D0%BE%D0%BA%D1%81%D0%B8%D0%BD%D0%BE%D0%B2%20Clostridioides%20difficile%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">ПЦР на гены токсинов Clostridioides difficile в кале</a></li>
<li data-k="ПЦР на ДНК остриц в кале Enterobius PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%94%D0%9D%D0%9A%20%D0%BE%D1%81%D1%82%D1%80%D0%B8%D1%86%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">ПЦР на ДНК остриц в кале</a></li>
<li data-k="ПЦР/посев кала на Salmonella, Shigella, Yersinia, Campylobacter PCR/посев кала (Salmonella, Shigella, Yersinia, Campylobacter) Stool bacterial panel" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B0%20%D0%BD%D0%B0%20Salmonella%2C%20Shigella%2C%20Yersinia%2C%20Campylobacter.html">ПЦР/посев кала на Salmonella, Shigella, Yersinia, Campylobacter</a></li>
<li data-k="ПЦР‑панель кала (Giardia)" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%E2%80%91%D0%BF%D0%B0%D0%BD%D0%B5%D0%BB%D1%8C%20%D0%BA%D0%B0%D0%BB%D0%B0%20%28Giardia%29.html">ПЦР‑панель кала (Giardia)</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Скрытая кровь в кале FIT FIT (иммунохимический тест кала) FIT (тест кала на скрытую кровь) FOBT FOBT (тест на скрытую кровь в кале) Fecal immunochemical test Fecal occult blood test Анализ кала на скрытую кровь Иммунохимический тест на скрытую кровь (FIT) Кал на скрытую кровь Кал на скрытую кровь (occult blood) Тест на скрытую кровь в кале" data-letter="С"><a href="../ru/%D0%A1%D0%BA%D1%80%D1%8B%D1%82%D0%B0%D1%8F%20%D0%BA%D1%80%D0%BE%D0%B2%D1%8C%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Скрытая кровь в кале</a></li>
<li data-k="Соскоб на энтеробиоз Enterobius vermicularis stool exam" data-letter="С"><a href="../ru/%D0%A1%D0%BE%D1%81%D0%BA%D0%BE%D0%B1%20%D0%BD%D0%B0%20%D1%8D%D0%BD%D1%82%D0%B5%D1%80%D0%BE%D0%B1%D0%B8%D0%BE%D0%B7.html">Соскоб на энтеробиоз</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Тест на Helicobacter pylori H. pylori antigen in stool H. pylori breath test H. pylori stool antigen H. pylori test Тест на *H. pylori* (дыхательный уреазный или антиген в кале) Тест на Helicobacter pylori (дыхательный тест, антиген в кале) Тест на Helicobacter pylori (дыхательный уреазный или антиген в кале)" data-letter="Т"><a href="../ru/%D0%A2%D0%B5%D1%81%D1%82%20%D0%BD%D0%B0%20Helicobacter%20pylori.html">Тест на Helicobacter pylori</a></li>
<li data-k="Токсин ботулизма в сыворотке/кал/пищевых образцах Botulinum toxin test Токсин ботулизма в сыворотке/кал/пищевых образцах (биопроба, ИФА)" data-letter="Т"><a href="../ru/%D0%A2%D0%BE%D0%BA%D1%81%D0%B8%D0%BD%20%D0%B1%D0%BE%D1%82%D1%83%D0%BB%D0%B8%D0%B7%D0%BC%D0%B0%20%D0%B2%20%D1%81%D1%8B%D0%B2%D0%BE%D1%80%D0%BE%D1%82%D0%BA%D0%B5%20%D0%BA%D0%B0%D0%BB%20%D0%BF%D0%B8%D1%89%D0%B5%D0%B2%D1%8B%D1%85%20%D0%BE%D0%B1%D1%80%D0%B0%D0%B7%D1%86%D0%B0%D1%85.html">Токсин ботулизма в сыворотке/кал/пищевых образцах</a></li>
<li data-k="Токсины A/B Clostridioides difficile в кале Тест на токсины A/B кала Clostridioides difficile toxin A/B" data-letter="Т"><a href="../ru/%D0%A2%D0%BE%D0%BA%D1%81%D0%B8%D0%BD%D1%8B%20A-B%20Clostridioides%20difficile%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Токсины A/B Clostridioides difficile в кале</a></li>
</ul></div>
<div class="ed-group" data-letter="Ц"><h3 id="l-%D0%A6">Ц</h3>
<ul>
<li data-k="Цвет кала" data-letter="Ц"><a href="../ru/%D0%A6%D0%B2%D0%B5%D1%82%20%D0%BA%D0%B0%D0%BB%D0%B0.html">Цвет кала</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Экспресс‑тест на антиген Vibrio cholerae в стуле Cholera rapid antigen test Экспресс‑тест на антиген V. cholerae в стуле" data-letter="Э"><a href="../ru/%D0%AD%D0%BA%D1%81%D0%BF%D1%80%D0%B5%D1%81%D1%81%E2%80%91%D1%82%D0%B5%D1%81%D1%82%20%D0%BD%D0%B0%20%D0%B0%D0%BD%D1%82%D0%B8%D0%B3%D0%B5%D0%BD%20Vibrio%20cholerae%20%D0%B2%20%D1%81%D1%82%D1%83%D0%BB%D0%B5.html">Экспресс‑тест на антиген Vibrio cholerae в стуле</a></li>
<li data-k="Энтеротоксин CPE в стуле (ИФА, ПЦР) CPE stool test" data-letter="Э"><a href="../ru/%D0%AD%D0%BD%D1%82%D0%B5%D1%80%D0%BE%D1%82%D0%BE%D0%BA%D1%81%D0%B8%D0%BD%20CPE%20%D0%B2%20%D1%81%D1%82%D1%83%D0%BB%D0%B5%20%28%D0%98%D0%A4%D0%90%2C%20%D0%9F%D0%A6%D0%A0%29.html">Энтеротоксин CPE в стуле (ИФА, ПЦР)</a></li>
</ul></div>
<div class="ed-group" data-letter="Я"><h3 id="l-%D0%AF">Я</h3>
<ul>
<li data-k="Яйца гельминтов и простейшие в кале" data-letter="Я"><a href="../ru/%D0%AF%D0%B9%D1%86%D0%B0%20%D0%B3%D0%B5%D0%BB%D1%8C%D0%BC%D0%B8%D0%BD%D1%82%D0%BE%D0%B2%20%D0%B8%20%D0%BF%D1%80%D0%BE%D1%81%D1%82%D0%B5%D0%B9%D1%88%D0%B8%D0%B5%20%D0%B2%20%D0%BA%D0%B0%D0%BB%D0%B5.html">Яйца гельминтов и простейшие в кале</a></li>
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
