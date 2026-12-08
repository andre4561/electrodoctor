---
title: Ликвор — Электродоктор Генетер
---

<p class="ed-back"><a href="../">← Анализы</a></p>
<div class="ed-head">
  <h1>Ликвор</h1>
  <p class="ed-lead">35 статей</p>
</div>
<p class="muted" style="margin:-8px 0 14px">Спинномозговая жидкость: белок, клетки, инфекции ЦНС</p>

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
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="A">A</button><span>B</span><button type="button" class="ed-abc-btn" data-letter="C">C</button><span>D</span><span>E</span><span>F</span><span>G</span><span>H</span><button type="button" class="ed-abc-btn" data-letter="I">I</button><span>J</span><span>K</span><span>L</span><button type="button" class="ed-abc-btn" data-letter="M">M</button><span>N</span><span>O</span><button type="button" class="ed-abc-btn" data-letter="P">P</button><span>Q</span><button type="button" class="ed-abc-btn" data-letter="R">R</button><span>S</span><span>T</span><span>U</span><span>V</span><span>W</span><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><span>В</span><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><button type="button" class="ed-abc-btn" data-letter="Д">Д</button><span>Е</span><span>Ж</span><span>З</span><button type="button" class="ed-abc-btn" data-letter="И">И</button><span>Й</span><span>К</span><button type="button" class="ed-abc-btn" data-letter="Л">Л</button><span>М</span><span>Н</span><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><span>Р</span><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><span>У</span><span>Ф</span><span>Х</span><span>Ц</span><span>Ч</span><span>Ш</span><span>Щ</span><span>Э</span><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="#"><h3 id="l-num">#</h3>
<ul>
<li data-k="α‑синуклеин в спинномозговой жидкости Alpha‑synuclein CSF assay α-synuclein CSF assay" data-letter="#"><a href="../ru/%CE%B1%E2%80%91%D1%81%D0%B8%D0%BD%D1%83%D0%BA%D0%BB%D0%B5%D0%B8%D0%BD%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">α‑синуклеин в спинномозговой жидкости</a></li>
<li data-k="β‑амилоид 42/40 в спинномозговой жидкости" data-letter="#"><a href="../ru/%CE%B2%E2%80%91%D0%B0%D0%BC%D0%B8%D0%BB%D0%BE%D0%B8%D0%B4%2042%2040%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">β‑амилоид 42/40 в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="A"><h3 id="l-A">A</h3>
<ul>
<li data-k="Aβ42/40 (ликвор) Amyloid beta 42/40 ratio CSF" data-letter="A"><a href="../ru/A%CE%B242%2040%20%28%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%29.html">Aβ42/40 (ликвор)</a></li>
</ul></div>
<div class="ed-group" data-letter="C"><h3 id="l-C">C</h3>
<ul>
<li data-k="CXCL13 в спинномозговой жидкости CXCL13 CSF" data-letter="C"><a href="../ru/CXCL13%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">CXCL13 в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="I"><h3 id="l-I">I</h3>
<ul>
<li data-k="IgM к вирусу Западного Нила в ликворе West Nile Virus IgM CSF" data-letter="I"><a href="../ru/IgM%20%D0%BA%20%D0%B2%D0%B8%D1%80%D1%83%D1%81%D1%83%20%D0%97%D0%B0%D0%BF%D0%B0%D0%B4%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%9D%D0%B8%D0%BB%D0%B0%20%D0%B2%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5.html">IgM к вирусу Западного Нила в ликворе</a></li>
</ul></div>
<div class="ed-group" data-letter="M"><h3 id="l-M">M</h3>
<ul>
<li data-k="mHTT в спинномозговой жидкости Mutant huntingtin CSF mHTT в ликворе" data-letter="M"><a href="../ru/mHTT%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">mHTT в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="p‑tau в спинномозговой жидкости CSF p‑tau" data-letter="P"><a href="../ru/p%E2%80%91tau%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">p‑tau в спинномозговой жидкости</a></li>
<li data-k="p‑tau181 в спинномозговой жидкости CSF p-tau181 phospho‑tau181 CSF" data-letter="P"><a href="../ru/p%E2%80%91tau181%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">p‑tau181 в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="R"><h3 id="l-R">R</h3>
<ul>
<li data-k="RT‑QuIC в спинномозговой жидкости RT-QuIC (ликвор) Real‑time quaking‑induced conversion" data-letter="R"><a href="../ru/RT%E2%80%91QuIC%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">RT‑QuIC в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Альфа-синуклеин в ликворе (RT-QuIC) Alpha-synuclein RT-QuIC (CSF) Alpha-synuclein RT-QuIC RT-QuIC alpha-synuclein" data-letter="А"><a href="../ru/%D0%90%D0%BB%D1%8C%D1%84%D0%B0-%D1%81%D0%B8%D0%BD%D1%83%D0%BA%D0%BB%D0%B5%D0%B8%D0%BD%20%D0%B2%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5%20%28RT-QuIC%29.html">Альфа-синуклеин в ликворе (RT-QuIC)</a></li>
<li data-k="Антитела в сыворотке и ликворе" data-letter="А"><a href="../ru/%D0%90%D0%BD%D1%82%D0%B8%D1%82%D0%B5%D0%BB%D0%B0%20%D0%B2%20%D1%81%D1%8B%D0%B2%D0%BE%D1%80%D0%BE%D1%82%D0%BA%D0%B5%20%D0%B8%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5.html">Антитела в сыворотке и ликворе</a></li>
<li data-k="Антитела к NMDA‑рецептору в крови/CSF NMDA receptor antibodies" data-letter="А"><a href="../ru/%D0%90%D0%BD%D1%82%D0%B8%D1%82%D0%B5%D0%BB%D0%B0%20%D0%BA%20NMDA%E2%80%91%D1%80%D0%B5%D1%86%D0%B5%D0%BF%D1%82%D0%BE%D1%80%D1%83%20%D0%B2%20%D0%BA%D1%80%D0%BE%D0%B2%D0%B8%20CSF.html">Антитела к NMDA‑рецептору в крови/CSF</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Белок 14‑3‑3 в спинномозговой жидкости 14‑3‑3 protein CSF Белок 14-3-3 (ликвор)" data-letter="Б"><a href="../ru/%D0%91%D0%B5%D0%BB%D0%BE%D0%BA%2014%E2%80%913%E2%80%913%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Белок 14‑3‑3 в спинномозговой жидкости</a></li>
<li data-k="Белок в спинномозговой жидкости Протеин в спинномозговой жидкости CSF protein CSF белок CSF протеин Cerebrospinal fluid protein Протеин ССЖ" data-letter="Б"><a href="../ru/%D0%91%D0%B5%D0%BB%D0%BE%D0%BA%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Белок в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Глюкоза в спинномозговой жидкости CSF glucose CSF глюкоза" data-letter="Г"><a href="../ru/%D0%93%D0%BB%D1%8E%D0%BA%D0%BE%D0%B7%D0%B0%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Глюкоза в спинномозговой жидкости</a></li>
<li data-k="Грам-окраска ликвора" data-letter="Г"><a href="../ru/%D0%93%D1%80%D0%B0%D0%BC-%D0%BE%D0%BA%D1%80%D0%B0%D1%81%D0%BA%D0%B0%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B0.html">Грам-окраска ликвора</a></li>
</ul></div>
<div class="ed-group" data-letter="Д"><h3 id="l-%D0%94">Д</h3>
<ul>
<li data-k="Давление ликвора при люмбальной пункции CSF открытое давление Cerebrospinal fluid opening pressure" data-letter="Д"><a href="../ru/%D0%94%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B0%20%D0%BF%D1%80%D0%B8%20%D0%BB%D1%8E%D0%BC%D0%B1%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B9%20%D0%BF%D1%83%D0%BD%D0%BA%D1%86%D0%B8%D0%B8.html">Давление ликвора при люмбальной пункции</a></li>
</ul></div>
<div class="ed-group" data-letter="И"><h3 id="l-%D0%98">И</h3>
<ul>
<li data-k="Индекс антител CSF/сыворотка Antibody index CSF/serum Индекс антител CSF/сыворотка &gt;1.5" data-letter="И"><a href="../ru/%D0%98%D0%BD%D0%B4%D0%B5%D0%BA%D1%81%20%D0%B0%D0%BD%D1%82%D0%B8%D1%82%D0%B5%D0%BB%20CSF%20%D1%81%D1%8B%D0%B2%D0%BE%D1%80%D0%BE%D1%82%D0%BA%D0%B0.html">Индекс антител CSF/сыворотка</a></li>
</ul></div>
<div class="ed-group" data-letter="Л"><h3 id="l-%D0%9B">Л</h3>
<ul>
<li data-k="Лейкоциты в спинномозговой жидкости CSF WBC CSF white blood cells" data-letter="Л"><a href="../ru/%D0%9B%D0%B5%D0%B9%D0%BA%D0%BE%D1%86%D0%B8%D1%82%D1%8B%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Лейкоциты в спинномозговой жидкости</a></li>
<li data-k="Лимфоцитарный плеоцитоз в спинномозговой жидкости Lymphocytic pleocytosis CSF" data-letter="Л"><a href="../ru/%D0%9B%D0%B8%D0%BC%D1%84%D0%BE%D1%86%D0%B8%D1%82%D0%B0%D1%80%D0%BD%D1%8B%D0%B9%20%D0%BF%D0%BB%D0%B5%D0%BE%D1%86%D0%B8%D1%82%D0%BE%D0%B7%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Лимфоцитарный плеоцитоз в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Олигоклональные полосы IgG в спинномозговой жидкости IgG oligoclonal bands CSF" data-letter="О"><a href="../ru/%D0%9E%D0%BB%D0%B8%D0%B3%D0%BE%D0%BA%D0%BB%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5%20%D0%BF%D0%BE%D0%BB%D0%BE%D1%81%D1%8B%20IgG%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Олигоклональные полосы IgG в спинномозговой жидкости</a></li>
<li data-k="Орексин (гипокретин-1) в спинномозговой жидкости Орекин в спинномозговой жидкости Orexin Orexin CSF Ореxин в спинномозговой жидкости" data-letter="О"><a href="../ru/%D0%9E%D1%80%D0%B5%D0%BA%D1%81%D0%B8%D0%BD%20%28%D0%B3%D0%B8%D0%BF%D0%BE%D0%BA%D1%80%D0%B5%D1%82%D0%B8%D0%BD-1%29%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Орексин (гипокретин-1) в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Посев ликвора CSF culture Посев спинномозговой жидкости" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B0.html">Посев ликвора</a></li>
<li data-k="Посев новорожденного (кровь/ликвор)" data-letter="П"><a href="../ru/%D0%9F%D0%BE%D1%81%D0%B5%D0%B2%20%D0%BD%D0%BE%D0%B2%D0%BE%D1%80%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE%20%28%D0%BA%D1%80%D0%BE%D0%B2%D1%8C%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%29.html">Посев новорожденного (кровь/ликвор)</a></li>
<li data-k="ПЦР HSV в ликворе PCR HSV в ликворе PCR HSV в ликворе (при подозрении на энцефалит)" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20HSV%20%D0%B2%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5.html">ПЦР HSV в ликворе</a></li>
<li data-k="ПЦР HSV в спинномозговой жидкости HSV PCR CSF PCR HSV в CSF" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20HSV%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">ПЦР HSV в спинномозговой жидкости</a></li>
<li data-k="ПЦР S. pneumoniae в крови/ликворе Streptococcus pneumoniae PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20S.%20pneumoniae%20%D0%B2%20%D0%BA%D1%80%D0%BE%D0%B2%D0%B8%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5.html">ПЦР S. pneumoniae в крови/ликворе</a></li>
<li data-k="ПЦР в ликворе CSF PCR ПЦР ликвора" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%B2%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5.html">ПЦР в ликворе</a></li>
<li data-k="ПЦР крови или ликвора Полимеразная цепная реакция крови или ликвора PCR крови PCR крови/ликвора ПЦР крови или ликвора" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D1%80%D0%BE%D0%B2%D0%B8%20%D0%B8%D0%BB%D0%B8%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B0.html">ПЦР крови или ликвора</a></li>
<li data-k="ПЦР ликвора (бактерии, вирусы) Полимеразная цепная реакция ликвора (бактерии/вирусы) PCR CSF PCR ликвора ПЦР ликвора (бактерии/вирусы)" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B0%20%28%D0%B1%D0%B0%D0%BA%D1%82%D0%B5%D1%80%D0%B8%D0%B8%2C%20%D0%B2%D0%B8%D1%80%D1%83%D1%81%D1%8B%29.html">ПЦР ликвора (бактерии, вирусы)</a></li>
<li data-k="ПЦР на ДНК Toxoplasma (кровь/спинномозговая жидкость) ПЦР на DNA Toxoplasma (кровь/спинномозговая жидкость) PCR Toxoplasma DNA Toxoplasma PCR ПЦР на Toxoplasma DNA (кровь/спинномозговая жидкость)" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%94%D0%9D%D0%9A%20Toxoplasma%20%28%D0%BA%D1%80%D0%BE%D0%B2%D1%8C-%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%B0%D1%8F%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D1%8C%29.html">ПЦР на ДНК Toxoplasma (кровь/спинномозговая жидкость)</a></li>
<li data-k="ПЦР на энтеровирусы в ликворе Enterovirus PCR (CSF) Enterovirus CSF PCR Enterovirus PCR CSF" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D1%8D%D0%BD%D1%82%D0%B5%D1%80%D0%BE%D0%B2%D0%B8%D1%80%D1%83%D1%81%D1%8B%20%D0%B2%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5.html">ПЦР на энтеровирусы в ликворе</a></li>
<li data-k="ПЦР РНК вируса в крови/ликворе/мочи Viral RNA PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%A0%D0%9D%D0%9A%20%D0%B2%D0%B8%D1%80%D1%83%D1%81%D0%B0%20%D0%B2%20%D0%BA%D1%80%D0%BE%D0%B2%D0%B8%20%D0%BB%D0%B8%D0%BA%D0%B2%D0%BE%D1%80%D0%B5%20%D0%BC%D0%BE%D1%87%D0%B8.html">ПЦР РНК вируса в крови/ликворе/мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Соотношение Aβ42/Aβ40 в спинномозговой жидкости Aβ42/Aβ40 ratio (CSF) Aβ42/Aβ40 ratio CSF CSF Aβ42/40 ratio" data-letter="С"><a href="../ru/%D0%A1%D0%BE%D0%BE%D1%82%D0%BD%D0%BE%D1%88%D0%B5%D0%BD%D0%B8%D0%B5%20A%CE%B242%20A%CE%B240%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8.html">Соотношение Aβ42/Aβ40 в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Тау-белок в спинномозговой жидкости (CSF total tau) CSF tau CSF total tau" data-letter="Т"><a href="../ru/%D0%A2%D0%B0%D1%83-%D0%B1%D0%B5%D0%BB%D0%BE%D0%BA%20%D0%B2%20%D1%81%D0%BF%D0%B8%D0%BD%D0%BD%D0%BE%D0%BC%D0%BE%D0%B7%D0%B3%D0%BE%D0%B2%D0%BE%D0%B9%20%D0%B6%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%B8%20%28CSF%20total%20tau%29.html">Тау-белок в спинномозговой жидкости (CSF total tau)</a></li>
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
