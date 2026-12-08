---
title: Ткань — Электродоктор Генетер
---

<p class="ed-back"><a href="../">← Анализы</a></p>
<div class="ed-head">
  <h1>Ткань</h1>
  <p class="ed-lead">27 статей</p>
</div>
<p class="muted" style="margin:-8px 0 14px">Биоптат, гистология, цитология, FISH и исследования ткани</p>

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
<div class="ed-abc"><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span><button type="button" class="ed-abc-btn" data-letter="F">F</button><span>G</span><button type="button" class="ed-abc-btn" data-letter="H">H</button><span>I</span><span>J</span><span>K</span><span>L</span><span>M</span><span>N</span><span>O</span><button type="button" class="ed-abc-btn" data-letter="P">P</button><span>Q</span><span>R</span><span>S</span><span>T</span><span>U</span><span>V</span><button type="button" class="ed-abc-btn" data-letter="W">W</button><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><span>В</span><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><span>Д</span><span>Е</span><button type="button" class="ed-abc-btn" data-letter="Ж">Ж</button><span>З</span><button type="button" class="ed-abc-btn" data-letter="И">И</button><span>Й</span><span>К</span><span>Л</span><button type="button" class="ed-abc-btn" data-letter="М">М</button><span>Н</span><span>О</span><button type="button" class="ed-abc-btn" data-letter="П">П</button><span>Р</span><button type="button" class="ed-abc-btn" data-letter="С">С</button><span>Т</span><span>У</span><button type="button" class="ed-abc-btn" data-letter="Ф">Ф</button><span>Х</span><span>Ц</span><span>Ч</span><span>Ш</span><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="F"><h3 id="l-F">F</h3>
<ul>
<li data-k="FISH del(17p) и другие исследования FISH FISH del(17p) и другие флюоресцентные гибридизации FISH 17p deletion FISH del(17p) и др" data-letter="F"><a href="../ru/FISH%20del%2817p%29%20%D0%B8%20%D0%B4%D1%80%D1%83%D0%B3%D0%B8%D0%B5%20%D0%B8%D1%81%D1%81%D0%BB%D0%B5%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F%20FISH.html">FISH del(17p) и другие исследования FISH</a></li>
<li data-k="FISH на филадельфийскую хромосому (BCR::ABL1) FISH/цитогенетика филадельфийской хромосомы (Philadelphia chromosome) FISH Philadelphia FISH/цитогенетика (филадельфийская хромосома)" data-letter="F"><a href="../ru/FISH%20%D0%BD%D0%B0%20%D1%84%D0%B8%D0%BB%D0%B0%D0%B4%D0%B5%D0%BB%D1%8C%D1%84%D0%B8%D0%B9%D1%81%D0%BA%D1%83%D1%8E%20%D1%85%D1%80%D0%BE%D0%BC%D0%BE%D1%81%D0%BE%D0%BC%D1%83%20%28BCR--ABL1%29.html">FISH на филадельфийскую хромосому (BCR::ABL1)</a></li>
<li data-k="FISH участка 15q11-q13 Микроматричный анализ (FISH) участка 15q11‑q13 FISH 15q11‑q13" data-letter="F"><a href="../ru/FISH%20%D1%83%D1%87%D0%B0%D1%81%D1%82%D0%BA%D0%B0%2015q11-q13.html">FISH участка 15q11-q13</a></li>
</ul></div>
<div class="ed-group" data-letter="H"><h3 id="l-H">H</h3>
<ul>
<li data-k="HER2, FISH FISH HER2" data-letter="H"><a href="../ru/HER2%2C%20FISH.html">HER2, FISH</a></li>
<li data-k="HER2, иммуногистохимия HER2 IHC" data-letter="H"><a href="../ru/HER2%2C%20%D0%B8%D0%BC%D0%BC%D1%83%D0%BD%D0%BE%D0%B3%D0%B8%D1%81%D1%82%D0%BE%D1%85%D0%B8%D0%BC%D0%B8%D1%8F.html">HER2, иммуногистохимия</a></li>
</ul></div>
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="p16, иммуногистохимия p16 иммуностофинг Иммунохимия p16" data-letter="P"><a href="../ru/p16%2C%20%D0%B8%D0%BC%D0%BC%D1%83%D0%BD%D0%BE%D0%B3%D0%B8%D1%81%D1%82%D0%BE%D1%85%D0%B8%D0%BC%D0%B8%D1%8F.html">p16, иммуногистохимия</a></li>
<li data-k="p53, иммуногистохимия p53 immunohistochemistry p53 IHC" data-letter="P"><a href="../ru/p53%2C%20%D0%B8%D0%BC%D0%BC%D1%83%D0%BD%D0%BE%D0%B3%D0%B8%D1%81%D1%82%D0%BE%D1%85%D0%B8%D0%BC%D0%B8%D1%8F.html">p53, иммуногистохимия</a></li>
</ul></div>
<div class="ed-group" data-letter="W"><h3 id="l-W">W</h3>
<ul>
<li data-k="WATS3D (щёточная биопсия пищевода с компьютерным 3D-анализом) WATS3D" data-letter="W"><a href="../ru/WATS3D%20%28%D1%89%D1%91%D1%82%D0%BE%D1%87%D0%BD%D0%B0%D1%8F%20%D0%B1%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D1%8F%20%D0%BF%D0%B8%D1%89%D0%B5%D0%B2%D0%BE%D0%B4%D0%B0%20%D1%81%20%D0%BA%D0%BE%D0%BC%D0%BF%D1%8C%D1%8E%D1%82%D0%B5%D1%80%D0%BD%D1%8B%D0%BC%203D-%D0%B0%D0%BD%D0%B0%D0%BB%D0%B8%D0%B7%D0%BE%D0%BC%29.html">WATS3D (щёточная биопсия пищевода с компьютерным 3D-анализом)</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Антитела к тканевой трансглутаминазе (anti-tTG) anti-tTG" data-letter="А"><a href="../ru/%D0%90%D0%BD%D1%82%D0%B8%D1%82%D0%B5%D0%BB%D0%B0%20%D0%BA%20%D1%82%D0%BA%D0%B0%D0%BD%D0%B5%D0%B2%D0%BE%D0%B9%20%D1%82%D1%80%D0%B0%D0%BD%D1%81%D0%B3%D0%BB%D1%83%D1%82%D0%B0%D0%BC%D0%B8%D0%BD%D0%B0%D0%B7%D0%B5%20%28anti-tTG%29.html">Антитела к тканевой трансглутаминазе (anti-tTG)</a></li>
<li data-k="Антитела к тканевой трансглутаминазе IgA Anti‑tTG IgA anti‑tTG IgA tTG IgA Антитела к тканевой трансглутаминазе (IgA) Антитела к тканевой трансглутаминазе IgA (tTG IgA) Скрининг целиакии (tTG IgA) ТТГ‑IgA (tTG‑IgA) Тканевая трансглутаминаза IgA" data-letter="А"><a href="../ru/%D0%90%D0%BD%D1%82%D0%B8%D1%82%D0%B5%D0%BB%D0%B0%20%D0%BA%20%D1%82%D0%BA%D0%B0%D0%BD%D0%B5%D0%B2%D0%BE%D0%B9%20%D1%82%D1%80%D0%B0%D0%BD%D1%81%D0%B3%D0%BB%D1%83%D1%82%D0%B0%D0%BC%D0%B8%D0%BD%D0%B0%D0%B7%D0%B5%20IgA.html">Антитела к тканевой трансглутаминазе IgA</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Биопсия кости с посевом" data-letter="Б"><a href="../ru/%D0%91%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D1%8F%20%D0%BA%D0%BE%D1%81%D1%82%D0%B8%20%D1%81%20%D0%BF%D0%BE%D1%81%D0%B5%D0%B2%D0%BE%D0%BC.html">Биопсия кости с посевом</a></li>
<li data-k="Биопсия/гистология удалённой железы Gland biopsy histology" data-letter="Б"><a href="../ru/%D0%91%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D1%8F%20%D0%B3%D0%B8%D1%81%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F%20%D1%83%D0%B4%D0%B0%D0%BB%D1%91%D0%BD%D0%BD%D0%BE%D0%B9%20%D0%B6%D0%B5%D0%BB%D0%B5%D0%B7%D1%8B.html">Биопсия/гистология удалённой железы</a></li>
<li data-k="Быстрый уреазный тест (биоптат) Биопсия с быстрым уреазным тестом Rapid urease test" data-letter="Б"><a href="../ru/%D0%91%D1%8B%D1%81%D1%82%D1%80%D1%8B%D0%B9%20%D1%83%D1%80%D0%B5%D0%B0%D0%B7%D0%BD%D1%8B%D0%B9%20%D1%82%D0%B5%D1%81%D1%82%20%28%D0%B1%D0%B8%D0%BE%D0%BF%D1%82%D0%B0%D1%82%29.html">Быстрый уреазный тест (биоптат)</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Гистологическое исследование удалённого полипа Polyp histology" data-letter="Г"><a href="../ru/%D0%93%D0%B8%D1%81%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B5%20%D0%B8%D1%81%D1%81%D0%BB%D0%B5%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D1%83%D0%B4%D0%B0%D0%BB%D1%91%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE%20%D0%BF%D0%BE%D0%BB%D0%B8%D0%BF%D0%B0.html">Гистологическое исследование удалённого полипа</a></li>
<li data-k="Гистология ногтя с PAS‑окраской" data-letter="Г"><a href="../ru/%D0%93%D0%B8%D1%81%D1%82%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F%20%D0%BD%D0%BE%D0%B3%D1%82%D1%8F%20%D1%81%20PAS%E2%80%91%D0%BE%D0%BA%D1%80%D0%B0%D1%81%D0%BA%D0%BE%D0%B9.html">Гистология ногтя с PAS‑окраской</a></li>
</ul></div>
<div class="ed-group" data-letter="Ж"><h3 id="l-%D0%96">Ж</h3>
<ul>
<li data-k="Жидкостная биопсия (ctDNA) ctDNA (жидкостная биопсия) ctDNA ctDNA (жидкая биопсия) жидкая биопсия" data-letter="Ж"><a href="../ru/%D0%96%D0%B8%D0%B4%D0%BA%D0%BE%D1%81%D1%82%D0%BD%D0%B0%D1%8F%20%D0%B1%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D1%8F%20%28ctDNA%29.html">Жидкостная биопсия (ctDNA)</a></li>
</ul></div>
<div class="ed-group" data-letter="И"><h3 id="l-%D0%98">И</h3>
<ul>
<li data-k="Иммунохимия p16 (биопсия) p16 IHC" data-letter="И"><a href="../ru/%D0%98%D0%BC%D0%BC%D1%83%D0%BD%D0%BE%D1%85%D0%B8%D0%BC%D0%B8%D1%8F%20p16%20%28%D0%B1%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D1%8F%29.html">Иммунохимия p16 (биопсия)</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Масс-спектрометрия белков биоптата Массовая спектрометрия белка из биоптата Mass spec of biopsy protein Protein MS Масс-спектрометрия белка из биоптата" data-letter="М"><a href="../ru/%D0%9C%D0%B0%D1%81%D1%81-%D1%81%D0%BF%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BC%D0%B5%D1%82%D1%80%D0%B8%D1%8F%20%D0%B1%D0%B5%D0%BB%D0%BA%D0%BE%D0%B2%20%D0%B1%D0%B8%D0%BE%D0%BF%D1%82%D0%B0%D1%82%D0%B0.html">Масс-спектрометрия белков биоптата</a></li>
<li data-k="Медь в печени (биопсия) Copper liver biopsy" data-letter="М"><a href="../ru/%D0%9C%D0%B5%D0%B4%D1%8C%20%D0%B2%20%D0%BF%D0%B5%D1%87%D0%B5%D0%BD%D0%B8%20%28%D0%B1%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D1%8F%29.html">Медь в печени (биопсия)</a></li>
<li data-k="Молекулярный тест (FISH/NGS) на MDM2, SS18, EWSR1, FUS" data-letter="М"><a href="../ru/%D0%9C%D0%BE%D0%BB%D0%B5%D0%BA%D1%83%D0%BB%D1%8F%D1%80%D0%BD%D1%8B%D0%B9%20%D1%82%D0%B5%D1%81%D1%82%20%28FISH%20NGS%29%20%D0%BD%D0%B0%20MDM2%2C%20SS18%2C%20EWSR1%2C%20FUS.html">Молекулярный тест (FISH/NGS) на MDM2, SS18, EWSR1, FUS</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Перестройка EWSR1‑FLI1 (FISH/RT‑PCR) FISH/RT‑PCR на перестройку EWSR1‑FLI1 (саркома Юинга)" data-letter="П"><a href="../ru/%D0%9F%D0%B5%D1%80%D0%B5%D1%81%D1%82%D1%80%D0%BE%D0%B9%D0%BA%D0%B0%20EWSR1%E2%80%91FLI1%20%28FISH%20RT%E2%80%91PCR%29.html">Перестройка EWSR1‑FLI1 (FISH/RT‑PCR)</a></li>
<li data-k="ПЦР кожи (биопсия) Skin biopsy PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BA%D0%BE%D0%B6%D0%B8%20%28%D0%B1%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D1%8F%29.html">ПЦР кожи (биопсия)</a></li>
<li data-k="ПЦР на ДНК Histoplasma (ткань, БАЛ) PCR for Histoplasma DNA (tissue, BAL) Histoplasma PCR" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%94%D0%9D%D0%9A%20Histoplasma%20%28%D1%82%D0%BA%D0%B0%D0%BD%D1%8C%2C%20%D0%91%D0%90%D0%9B%29.html">ПЦР на ДНК Histoplasma (ткань, БАЛ)</a></li>
<li data-k="ПЦР на ДНК Leishmania Leishmania PCR ПЦР крови/тканевого материала на ДНК Leishmania" data-letter="П"><a href="../ru/%D0%9F%D0%A6%D0%A0%20%D0%BD%D0%B0%20%D0%94%D0%9D%D0%9A%20Leishmania.html">ПЦР на ДНК Leishmania</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Статус HER2 (иммунохимия/FISH) HER2 статус (иммунохимия/FISH)" data-letter="С"><a href="../ru/%D0%A1%D1%82%D0%B0%D1%82%D1%83%D1%81%20HER2%20%28%D0%B8%D0%BC%D0%BC%D1%83%D0%BD%D0%BE%D1%85%D0%B8%D0%BC%D0%B8%D1%8F%20FISH%29.html">Статус HER2 (иммунохимия/FISH)</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Флуоресцентная гибридизация in situ (FISH) FISH Chromosome analysis Fluorescence in situ hybridization Karyotype Karyotype from blood NGS cytogenetics chromosome microarray karyotype Кариотип Кариотип (кровь) Кариотип (хромосомный анализ) Кариотип (цитогенетика, FISH) Кариотипный анализ (хромосомный микроматричный)" data-letter="Ф"><a href="../ru/%D0%A4%D0%BB%D1%83%D0%BE%D1%80%D0%B5%D1%81%D1%86%D0%B5%D0%BD%D1%82%D0%BD%D0%B0%D1%8F%20%D0%B3%D0%B8%D0%B1%D1%80%D0%B8%D0%B4%D0%B8%D0%B7%D0%B0%D1%86%D0%B8%D1%8F%20in%20situ%20%28FISH%29.html">Флуоресцентная гибридизация in situ (FISH)</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Эозинофилы в биопсии пищевода" data-letter="Э"><a href="../ru/%D0%AD%D0%BE%D0%B7%D0%B8%D0%BD%D0%BE%D1%84%D0%B8%D0%BB%D1%8B%20%D0%B2%20%D0%B1%D0%B8%D0%BE%D0%BF%D1%81%D0%B8%D0%B8%20%D0%BF%D0%B8%D1%89%D0%B5%D0%B2%D0%BE%D0%B4%D0%B0.html">Эозинофилы в биопсии пищевода</a></li>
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
