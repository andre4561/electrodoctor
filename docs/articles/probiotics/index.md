---
title: Пробиотики — Электродоктор Генетер
---

<div class="ed-head">
  <h1>Пробиотики</h1>
  <p class="ed-lead">165 статей</p>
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
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="A">A</button><button type="button" class="ed-abc-btn" data-letter="B">B</button><button type="button" class="ed-abc-btn" data-letter="C">C</button><span>D</span><button type="button" class="ed-abc-btn" data-letter="E">E</button><button type="button" class="ed-abc-btn" data-letter="F">F</button><span>G</span><span>H</span><span>I</span><span>J</span><span>K</span><button type="button" class="ed-abc-btn" data-letter="L">L</button><span>M</span><span>N</span><button type="button" class="ed-abc-btn" data-letter="O">O</button><button type="button" class="ed-abc-btn" data-letter="P">P</button><span>Q</span><button type="button" class="ed-abc-btn" data-letter="R">R</button><button type="button" class="ed-abc-btn" data-letter="S">S</button><span>T</span><span>U</span><span>V</span><button type="button" class="ed-abc-btn" data-letter="W">W</button><span>X</span><span>Y</span><span>Z</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="A"><h3 id="l-A">A</h3>
<ul>
<li data-k="Agathobacter rectalis" data-letter="A"><a href="ru/Agathobacter%20rectalis.html">Agathobacter rectalis</a></li>
<li data-k="Akkermansia muciniphila ATCC BAA-835 Akkermansia – пробиотик" data-letter="A"><a href="ru/Akkermansia%20muciniphila%20ATCC%20BAA-835.html">Akkermansia muciniphila ATCC BAA-835</a></li>
<li data-k="Akkermansia muciniphila CIP 107961 Akkermansia – пробиотик" data-letter="A"><a href="ru/Akkermansia%20muciniphila%20CIP%20107961.html">Akkermansia muciniphila CIP 107961</a></li>
<li data-k="Alistipes putredinis" data-letter="A"><a href="ru/Alistipes%20putredinis.html">Alistipes putredinis</a></li>
<li data-k="Anaerobutyricum soehngenii" data-letter="A"><a href="ru/Anaerobutyricum%20soehngenii.html">Anaerobutyricum soehngenii</a></li>
<li data-k="Apilactobacillus kunkeei" data-letter="A"><a href="ru/Apilactobacillus%20kunkeei.html">Apilactobacillus kunkeei</a></li>
<li data-k="Aspergillus oryzae (пробиотический гриб, используемый в ферментации) Aspergillus oryzae" data-letter="A"><a href="ru/Aspergillus%20oryzae%20%28%D0%BF%D1%80%D0%BE%D0%B1%D0%B8%D0%BE%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D0%B3%D1%80%D0%B8%D0%B1%2C%20%D0%B8%D1%81%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D1%83%D0%B5%D0%BC%D1%8B%D0%B9%20%D0%B2%20%D1%84%D0%B5%D1%80%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D0%B8%29.html">Aspergillus oryzae (пробиотический гриб, используемый в ферментации)</a></li>
</ul></div>
<div class="ed-group" data-letter="B"><h3 id="l-B">B</h3>
<ul>
<li data-k="Bacillus clausii Бациллус клозии" data-letter="B"><a href="ru/Bacillus%20clausii.html">Bacillus clausii</a></li>
<li data-k="Bacillus coagulans GBI-30, 6086 Bacillus coagulans" data-letter="B"><a href="ru/Bacillus%20coagulans%20GBI-30%2C%206086.html">Bacillus coagulans GBI-30, 6086</a></li>
<li data-k="Bacillus coagulans Unique IS-2 Bacillus coagulans" data-letter="B"><a href="ru/Bacillus%20coagulans%20Unique%20IS-2.html">Bacillus coagulans Unique IS-2</a></li>
<li data-k="Bacillus licheniformis" data-letter="B"><a href="ru/Bacillus%20licheniformis.html">Bacillus licheniformis</a></li>
<li data-k="Bacillus subtilis CU1 Бациллус субтилис" data-letter="B"><a href="ru/Bacillus%20subtilis%20CU1.html">Bacillus subtilis CU1</a></li>
<li data-k="Bacillus subtilis DE111 Бациллус субтилис" data-letter="B"><a href="ru/Bacillus%20subtilis%20DE111.html">Bacillus subtilis DE111</a></li>
<li data-k="Bacillus subtilis natto Бациллус субтилис" data-letter="B"><a href="ru/Bacillus%20subtilis%20natto.html">Bacillus subtilis natto</a></li>
<li data-k="Bifidobacterium adolescentis SBT2020 Bifidobacterium adolescentis" data-letter="B"><a href="ru/Bifidobacterium%20adolescentis%20SBT2020.html">Bifidobacterium adolescentis SBT2020</a></li>
<li data-k="Bifidobacterium angulatum Бифидобактерия" data-letter="B"><a href="ru/Bifidobacterium%20angulatum.html">Bifidobacterium angulatum</a></li>
<li data-k="Bifidobacterium animalis subsp. lactis CECT 4543 Bifidobacterium" data-letter="B"><a href="ru/Bifidobacterium%20animalis%20subsp.%20lactis%20CECT%204543.html">Bifidobacterium animalis subsp. lactis CECT 4543</a></li>
<li data-k="Bifidobacterium animalis subsp. lactis CECT 8145 Bifidobacterium – пробиотик" data-letter="B"><a href="ru/Bifidobacterium%20animalis%20subsp.%20lactis%20CECT%208145.html">Bifidobacterium animalis subsp. lactis CECT 8145</a></li>
<li data-k="Bifidobacterium asteroides" data-letter="B"><a href="ru/Bifidobacterium%20asteroides.html">Bifidobacterium asteroides</a></li>
<li data-k="Bifidobacterium bifidum Bb-02 Bifidobacterium" data-letter="B"><a href="ru/Bifidobacterium%20bifidum%20Bb-02.html">Bifidobacterium bifidum Bb-02</a></li>
<li data-k="Bifidobacterium bifidum Bb-02® Bifidobacterium Bb-02" data-letter="B"><a href="ru/Bifidobacterium%20bifidum%20Bb-02%C2%AE.html">Bifidobacterium bifidum Bb-02®</a></li>
<li data-k="Bifidobacterium bombi" data-letter="B"><a href="ru/Bifidobacterium%20bombi.html">Bifidobacterium bombi</a></li>
<li data-k="Bifidobacterium boum" data-letter="B"><a href="ru/Bifidobacterium%20boum.html">Bifidobacterium boum</a></li>
<li data-k="Bifidobacterium breve Bb-03 Bifidobacterium breve" data-letter="B"><a href="ru/Bifidobacterium%20breve%20Bb-03.html">Bifidobacterium breve Bb-03</a></li>
<li data-k="Bifidobacterium breve M-16V Bifidobacterium breve" data-letter="B"><a href="ru/Bifidobacterium%20breve%20M-16V.html">Bifidobacterium breve M-16V</a></li>
<li data-k="Bifidobacterium breve Yakult Bifidobacterium breve" data-letter="B"><a href="ru/Bifidobacterium%20breve%20Yakult.html">Bifidobacterium breve Yakult</a></li>
<li data-k="Bifidobacterium catenulatum YIT 1032 Bifidobacterium – пробиотик" data-letter="B"><a href="ru/Bifidobacterium%20catenulatum%20YIT%201032.html">Bifidobacterium catenulatum YIT 1032</a></li>
<li data-k="Bifidobacterium cuniculi Bifidobacterium cuniculi – бактерия" data-letter="B"><a href="ru/Bifidobacterium%20cuniculi.html">Bifidobacterium cuniculi</a></li>
<li data-k="Bifidobacterium dentium" data-letter="B"><a href="ru/Bifidobacterium%20dentium.html">Bifidobacterium dentium</a></li>
<li data-k="Bifidobacterium gallicum Бифидобактерия" data-letter="B"><a href="ru/Bifidobacterium%20gallicum.html">Bifidobacterium gallicum</a></li>
<li data-k="Bifidobacterium indicum Bifidobacterium indicum – Bifidobacterium" data-letter="B"><a href="ru/Bifidobacterium%20indicum.html">Bifidobacterium indicum</a></li>
<li data-k="Bifidobacterium lactis Bb-12 Bifidobacterium Bb-12" data-letter="B"><a href="ru/Bifidobacterium%20lactis%20Bb-12.html">Bifidobacterium lactis Bb-12</a></li>
<li data-k="Bifidobacterium lactis BI-04® Bifidobacterium lactis" data-letter="B"><a href="ru/Bifidobacterium%20lactis%20BI-04%C2%AE.html">Bifidobacterium lactis BI-04®</a></li>
<li data-k="Bifidobacterium lactis Bi-07 Bifidobacterium lactis" data-letter="B"><a href="ru/Bifidobacterium%20lactis%20Bi-07.html">Bifidobacterium lactis Bi-07</a></li>
<li data-k="Bifidobacterium lactis Bl-04 Bifidobacterium lactis" data-letter="B"><a href="ru/Bifidobacterium%20lactis%20Bl-04.html">Bifidobacterium lactis Bl-04</a></li>
<li data-k="Bifidobacterium lactis HN019 Bifidobacterium lactis" data-letter="B"><a href="ru/Bifidobacterium%20lactis%20HN019.html">Bifidobacterium lactis HN019</a></li>
<li data-k="Bifidobacterium lactis HN019™ Bifidobacterium lactis" data-letter="B"><a href="ru/Bifidobacterium%20lactis%20HN019%E2%84%A2.html">Bifidobacterium lactis HN019™</a></li>
<li data-k="Bifidobacterium longum 35624 (ранее B. infantis 35624) Bifidobacterium longum" data-letter="B"><a href="ru/Bifidobacterium%20longum%2035624%20%28%D1%80%D0%B0%D0%BD%D0%B5%D0%B5%20B.%20infantis%2035624%29.html">Bifidobacterium longum 35624 (ранее B. infantis 35624)</a></li>
<li data-k="Bifidobacterium longum APC1472 (штамм с доказанным влиянием на ось «кишечник-мозг») Bifidobacterium longum" data-letter="B"><a href="ru/Bifidobacterium%20longum%20APC1472%20%28%D1%88%D1%82%D0%B0%D0%BC%D0%BC%20%D1%81%20%D0%B4%D0%BE%D0%BA%D0%B0%D0%B7%D0%B0%D0%BD%D0%BD%D1%8B%D0%BC%20%D0%B2%D0%BB%D0%B8%D1%8F%D0%BD%D0%B8%D0%B5%D0%BC%20%D0%BD%D0%B0%20%D0%BE%D1%81%D1%8C%20%C2%AB%D0%BA%D0%B8%D1%88%D0%B5%D1%87%D0%BD%D0%B8%D0%BA-%D0%BC%D0%BE%D0%B7%D0%B3%C2%BB%29.html">Bifidobacterium longum APC1472 (штамм с доказанным влиянием на ось «кишечник-мозг»)</a></li>
<li data-k="Bifidobacterium longum BB536 Bifidobacterium longum" data-letter="B"><a href="ru/Bifidobacterium%20longum%20BB536.html">Bifidobacterium longum BB536</a></li>
<li data-k="Bifidobacterium longum BL03 Bifidobacterium longum" data-letter="B"><a href="ru/Bifidobacterium%20longum%20BL03.html">Bifidobacterium longum BL03</a></li>
<li data-k="Bifidobacterium longum subsp. infantis EVC001 Bifidobacterium – штамм" data-letter="B"><a href="ru/Bifidobacterium%20longum%20subsp.%20infantis%20EVC001.html">Bifidobacterium longum subsp. infantis EVC001</a></li>
<li data-k="Bifidobacterium pseudocatenulatum CECT 7765 Bifidobacterium" data-letter="B"><a href="ru/Bifidobacterium%20pseudocatenulatum%20CECT%207765.html">Bifidobacterium pseudocatenulatum CECT 7765</a></li>
<li data-k="Bifidobacterium pseudolongum (перспективный штамм для метаболических нарушений) Bifidobacterium pseudolongum" data-letter="B"><a href="ru/Bifidobacterium%20pseudolongum%20%28%D0%BF%D0%B5%D1%80%D1%81%D0%BF%D0%B5%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D1%8B%D0%B9%20%D1%88%D1%82%D0%B0%D0%BC%D0%BC%20%D0%B4%D0%BB%D1%8F%20%D0%BC%D0%B5%D1%82%D0%B0%D0%B1%D0%BE%D0%BB%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D1%85%20%D0%BD%D0%B0%D1%80%D1%83%D1%88%D0%B5%D0%BD%D0%B8%D0%B9%29.html">Bifidobacterium pseudolongum (перспективный штамм для метаболических нарушений)</a></li>
<li data-k="Bifidobacterium pullorum Bifidobacterium" data-letter="B"><a href="ru/Bifidobacterium%20pullorum.html">Bifidobacterium pullorum</a></li>
<li data-k="Blautia obeum" data-letter="B"><a href="ru/Blautia%20obeum.html">Blautia obeum</a></li>
<li data-k="Butyricicoccus pullicaecorum Butyricicoccus" data-letter="B"><a href="ru/Butyricicoccus%20pullicaecorum.html">Butyricicoccus pullicaecorum</a></li>
</ul></div>
<div class="ed-group" data-letter="C"><h3 id="l-C">C</h3>
<ul>
<li data-k="Christensenella minuta ATCC 29799 Christensenella minuta" data-letter="C"><a href="ru/Christensenella%20minuta%20ATCC%2029799.html">Christensenella minuta ATCC 29799</a></li>
<li data-k="Clostridium butyricum MIYAIRI 588 Clostridium butyricum" data-letter="C"><a href="ru/Clostridium%20butyricum%20MIYAIRI%20588.html">Clostridium butyricum MIYAIRI 588</a></li>
<li data-k="Clostridium butyricum TO-A Clostridium butyricum" data-letter="C"><a href="ru/Clostridium%20butyricum%20TO-A.html">Clostridium butyricum TO-A</a></li>
<li data-k="Clostridium tyrobutyricum" data-letter="C"><a href="ru/Clostridium%20tyrobutyricum.html">Clostridium tyrobutyricum</a></li>
<li data-k="Collinsella aerofaciens Collinsella" data-letter="C"><a href="ru/Collinsella%20aerofaciens.html">Collinsella aerofaciens</a></li>
</ul></div>
<div class="ed-group" data-letter="E"><h3 id="l-E">E</h3>
<ul>
<li data-k="Enterococcus faecium CECT 410 Enterococcus faecium" data-letter="E"><a href="ru/Enterococcus%20faecium%20CECT%20410.html">Enterococcus faecium CECT 410</a></li>
<li data-k="Enterococcus faecium SF68 Enterococcus faecium" data-letter="E"><a href="ru/Enterococcus%20faecium%20SF68.html">Enterococcus faecium SF68</a></li>
<li data-k="Escherichia coli Nissle 1917 (Mutaflor) Escherichia coli" data-letter="E"><a href="ru/Escherichia%20coli%20Nissle%201917%20%28Mutaflor%29.html">Escherichia coli Nissle 1917 (Mutaflor)</a></li>
<li data-k="Escherichia coli O83:K24:H31 (экспериментальный иммуномодулирующий штамм) E. coli O83" data-letter="E"><a href="ru/Escherichia%20coli%20O83K24H31%20%28%D1%8D%D0%BA%D1%81%D0%BF%D0%B5%D1%80%D0%B8%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%B8%D0%BC%D0%BC%D1%83%D0%BD%D0%BE%D0%BC%D0%BE%D0%B4%D1%83%D0%BB%D0%B8%D1%80%D1%83%D1%8E%D1%89%D0%B8%D0%B9%20%D1%88%D1%82%D0%B0%D0%BC%D0%BC%29.html">Escherichia coli O83:K24:H31 (экспериментальный иммуномодулирующий штамм)</a></li>
<li data-k="Eubacterium hallii" data-letter="E"><a href="ru/Eubacterium%20hallii.html">Eubacterium hallii</a></li>
<li data-k="Eubacterium limosum" data-letter="E"><a href="ru/Eubacterium%20limosum.html">Eubacterium limosum</a></li>
<li data-k="Eubacterium rectale" data-letter="E"><a href="ru/Eubacterium%20rectale.html">Eubacterium rectale</a></li>
</ul></div>
<div class="ed-group" data-letter="F"><h3 id="l-F">F</h3>
<ul>
<li data-k="Faecalibacterium prausnitzii A2-165 Faecalibacterium" data-letter="F"><a href="ru/Faecalibacterium%20prausnitzii%20A2-165.html">Faecalibacterium prausnitzii A2-165</a></li>
<li data-k="Faecalibacterium prausnitzii HTF-F Faecalibacterium – пробиотик" data-letter="F"><a href="ru/Faecalibacterium%20prausnitzii%20HTF-F.html">Faecalibacterium prausnitzii HTF-F</a></li>
<li data-k="Fructobacillus fructosus Fructobacillus fructosus – бактерия" data-letter="F"><a href="ru/Fructobacillus%20fructosus.html">Fructobacillus fructosus</a></li>
</ul></div>
<div class="ed-group" data-letter="L"><h3 id="l-L">L</h3>
<ul>
<li data-k="Lactobacillus acidophilus LA-14 Lactobacillus acidophilus" data-letter="L"><a href="ru/Lactobacillus%20acidophilus%20LA-14.html">Lactobacillus acidophilus LA-14</a></li>
<li data-k="Lactobacillus acidophilus La-14® Lactobacillus acidophilus" data-letter="L"><a href="ru/Lactobacillus%20acidophilus%20La-14%C2%AE.html">Lactobacillus acidophilus La-14®</a></li>
<li data-k="Lactobacillus acidophilus NCFM Lactobacillus acidophilus" data-letter="L"><a href="ru/Lactobacillus%20acidophilus%20NCFM.html">Lactobacillus acidophilus NCFM</a></li>
<li data-k="Lactobacillus acidophilus NCFM® Lactobacillus acidophilus" data-letter="L"><a href="ru/Lactobacillus%20acidophilus%20NCFM%C2%AE.html">Lactobacillus acidophilus NCFM®</a></li>
<li data-k="Lactobacillus amylovorus DSM 16698 Lactobacillus amylovorus" data-letter="L"><a href="ru/Lactobacillus%20amylovorus%20DSM%2016698.html">Lactobacillus amylovorus DSM 16698</a></li>
<li data-k="Lactobacillus antris" data-letter="L"><a href="ru/Lactobacillus%20antris.html">Lactobacillus antris</a></li>
<li data-k="Lactobacillus apinorum" data-letter="L"><a href="ru/Lactobacillus%20apinorum.html">Lactobacillus apinorum</a></li>
<li data-k="Lactobacillus apis" data-letter="L"><a href="ru/Lactobacillus%20apis.html">Lactobacillus apis</a></li>
<li data-k="Lactobacillus avium" data-letter="L"><a href="ru/Lactobacillus%20avium.html">Lactobacillus avium</a></li>
<li data-k="Lactobacillus bombicola" data-letter="L"><a href="ru/Lactobacillus%20bombicola.html">Lactobacillus bombicola</a></li>
<li data-k="Lactobacillus brevis CD2 Lactobacillus brevis" data-letter="L"><a href="ru/Lactobacillus%20brevis%20CD2.html">Lactobacillus brevis CD2</a></li>
<li data-k="Lactobacillus casei LC-11 Lactobacillus casei" data-letter="L"><a href="ru/Lactobacillus%20casei%20LC-11.html">Lactobacillus casei LC-11</a></li>
<li data-k="Lactobacillus casei Shirota Lactobacillus casei Shirota – пробиотик" data-letter="L"><a href="ru/Lactobacillus%20casei%20Shirota.html">Lactobacillus casei Shirota</a></li>
<li data-k="Lactobacillus casei subsp. alactosus Lactobacillus casei" data-letter="L"><a href="ru/Lactobacillus%20casei%20subsp.%20alactosus.html">Lactobacillus casei subsp. alactosus</a></li>
<li data-k="Lactobacillus casei subsp. casei Lactobacillus casei" data-letter="L"><a href="ru/Lactobacillus%20casei%20subsp.%20casei.html">Lactobacillus casei subsp. casei</a></li>
<li data-k="Lactobacillus casei subsp. pseudoplantarum Lactobacillus casei" data-letter="L"><a href="ru/Lactobacillus%20casei%20subsp.%20pseudoplantarum.html">Lactobacillus casei subsp. pseudoplantarum</a></li>
<li data-k="Lactobacillus casei subsp. rhamnosus Lactobacillus rhamnosus" data-letter="L"><a href="ru/Lactobacillus%20casei%20subsp.%20rhamnosus.html">Lactobacillus casei subsp. rhamnosus</a></li>
<li data-k="Lactobacillus casei subsp. shirota Lactobacillus casei" data-letter="L"><a href="ru/Lactobacillus%20casei%20subsp.%20shirota.html">Lactobacillus casei subsp. shirota</a></li>
<li data-k="Lactobacillus casei subsp. tolerans Lactobacillus casei" data-letter="L"><a href="ru/Lactobacillus%20casei%20subsp.%20tolerans.html">Lactobacillus casei subsp. tolerans</a></li>
<li data-k="Lactobacillus crispatus CTV-05 Lactobacillus crispatus" data-letter="L"><a href="ru/Lactobacillus%20crispatus%20CTV-05.html">Lactobacillus crispatus CTV-05</a></li>
<li data-k="Lactobacillus crispatus CTV-05 (вагинальный пробиотик нового поколения) Lactobacillus crispatus" data-letter="L"><a href="ru/Lactobacillus%20crispatus%20CTV-05%20%28%D0%B2%D0%B0%D0%B3%D0%B8%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BF%D1%80%D0%BE%D0%B1%D0%B8%D0%BE%D1%82%D0%B8%D0%BA%20%D0%BD%D0%BE%D0%B2%D0%BE%D0%B3%D0%BE%20%D0%BF%D0%BE%D0%BA%D0%BE%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F%29.html">Lactobacillus crispatus CTV-05 (вагинальный пробиотик нового поколения)</a></li>
<li data-k="Lactobacillus delbrueckii subsp. indicus Lactobacillus indicus" data-letter="L"><a href="ru/Lactobacillus%20delbrueckii%20subsp.%20indicus.html">Lactobacillus delbrueckii subsp. indicus</a></li>
<li data-k="Lactobacillus equi" data-letter="L"><a href="ru/Lactobacillus%20equi.html">Lactobacillus equi</a></li>
<li data-k="Lactobacillus equigenerosi Lactobacillus" data-letter="L"><a href="ru/Lactobacillus%20equigenerosi.html">Lactobacillus equigenerosi</a></li>
<li data-k="Lactobacillus fermentum LF16 Lactobacillus fermentum" data-letter="L"><a href="ru/Lactobacillus%20fermentum%20LF16.html">Lactobacillus fermentum LF16</a></li>
<li data-k="Lactobacillus fermentum ME-3 Lactobacillus fermentum" data-letter="L"><a href="ru/Lactobacillus%20fermentum%20ME-3.html">Lactobacillus fermentum ME-3</a></li>
<li data-k="Lactobacillus gasseri BNR17 Lactobacillus gasseri" data-letter="L"><a href="ru/Lactobacillus%20gasseri%20BNR17.html">Lactobacillus gasseri BNR17</a></li>
<li data-k="Lactobacillus gasseri Lg-36 Lactobacillus gasseri" data-letter="L"><a href="ru/Lactobacillus%20gasseri%20Lg-36.html">Lactobacillus gasseri Lg-36</a></li>
<li data-k="Lactobacillus gasseri SBT2055 Lactobacillus gasseri" data-letter="L"><a href="ru/Lactobacillus%20gasseri%20SBT2055.html">Lactobacillus gasseri SBT2055</a></li>
<li data-k="Lactobacillus hayakitensis Lactobacillus – бактерия" data-letter="L"><a href="ru/Lactobacillus%20hayakitensis.html">Lactobacillus hayakitensis</a></li>
<li data-k="Lactobacillus helsingborgensis Lactobacillus – бактерия" data-letter="L"><a href="ru/Lactobacillus%20helsingborgensis.html">Lactobacillus helsingborgensis</a></li>
<li data-k="Lactobacillus helveticus R0052 Lactobacillus helveticus" data-letter="L"><a href="ru/Lactobacillus%20helveticus%20R0052.html">Lactobacillus helveticus R0052</a></li>
<li data-k="Lactobacillus iners (штаммы с усиленной адгезией) Lactobacillus iners" data-letter="L"><a href="ru/Lactobacillus%20iners%20%28%D1%88%D1%82%D0%B0%D0%BC%D0%BC%D1%8B%20%D1%81%20%D1%83%D1%81%D0%B8%D0%BB%D0%B5%D0%BD%D0%BD%D0%BE%D0%B9%20%D0%B0%D0%B4%D0%B3%D0%B5%D0%B7%D0%B8%D0%B5%D0%B9%29.html">Lactobacillus iners (штаммы с усиленной адгезией)</a></li>
<li data-k="Lactobacillus ingluviei" data-letter="L"><a href="ru/Lactobacillus%20ingluviei.html">Lactobacillus ingluviei</a></li>
<li data-k="Lactobacillus jensenii CTV-05 Lactobacillus jensenii" data-letter="L"><a href="ru/Lactobacillus%20jensenii%20CTV-05.html">Lactobacillus jensenii CTV-05</a></li>
<li data-k="Lactobacillus johnsonii La1 Lactobacillus johnsonii" data-letter="L"><a href="ru/Lactobacillus%20johnsonii%20La1.html">Lactobacillus johnsonii La1</a></li>
<li data-k="Lactobacillus kefiranofaciens M1 Lactobacillus kefiranofaciens" data-letter="L"><a href="ru/Lactobacillus%20kefiranofaciens%20M1.html">Lactobacillus kefiranofaciens M1</a></li>
<li data-k="Lactobacillus kimchiensis" data-letter="L"><a href="ru/Lactobacillus%20kimchiensis.html">Lactobacillus kimchiensis</a></li>
<li data-k="Lactobacillus kimchii" data-letter="L"><a href="ru/Lactobacillus%20kimchii.html">Lactobacillus kimchii</a></li>
<li data-k="Lactobacillus kunkeei" data-letter="L"><a href="ru/Lactobacillus%20kunkeei.html">Lactobacillus kunkeei</a></li>
<li data-k="Lactobacillus mali" data-letter="L"><a href="ru/Lactobacillus%20mali.html">Lactobacillus mali</a></li>
<li data-k="Lactobacillus mellifer Лактобациллы – меллифер" data-letter="L"><a href="ru/Lactobacillus%20mellifer.html">Lactobacillus mellifer</a></li>
<li data-k="Lactobacillus mellis Лактобациллы – Lactobacillus" data-letter="L"><a href="ru/Lactobacillus%20mellis.html">Lactobacillus mellis</a></li>
<li data-k="Lactobacillus nantensis" data-letter="L"><a href="ru/Lactobacillus%20nantensis.html">Lactobacillus nantensis</a></li>
<li data-k="Lactobacillus oris" data-letter="L"><a href="ru/Lactobacillus%20oris.html">Lactobacillus oris</a></li>
<li data-k="Lactobacillus otakiensis Lactobacillus otakiensis – Lactobacillus" data-letter="L"><a href="ru/Lactobacillus%20otakiensis.html">Lactobacillus otakiensis</a></li>
<li data-k="Lactobacillus parabrevis" data-letter="L"><a href="ru/Lactobacillus%20parabrevis.html">Lactobacillus parabrevis</a></li>
<li data-k="Lactobacillus parabuchneri Lactobacillus parabuchneri – Lactobacillus" data-letter="L"><a href="ru/Lactobacillus%20parabuchneri.html">Lactobacillus parabuchneri</a></li>
<li data-k="Lactobacillus paracasei 8700:2 Lactobacillus paracasei" data-letter="L"><a href="ru/Lactobacillus%20paracasei%2087002.html">Lactobacillus paracasei 8700:2</a></li>
<li data-k="Lactobacillus paracasei DG (CNCM I-1572) Lactobacillus paracasei DG" data-letter="L"><a href="ru/Lactobacillus%20paracasei%20DG%20%28CNCM%20I-1572%29.html">Lactobacillus paracasei DG (CNCM I-1572)</a></li>
<li data-k="Lactobacillus paracasei LPC-37 Lactobacillus paracasei" data-letter="L"><a href="ru/Lactobacillus%20paracasei%20LPC-37.html">Lactobacillus paracasei LPC-37</a></li>
<li data-k="Lactobacillus paracasei Lpc-37™ Lactobacillus paracasei" data-letter="L"><a href="ru/Lactobacillus%20paracasei%20Lpc-37%E2%84%A2.html">Lactobacillus paracasei Lpc-37™</a></li>
<li data-k="Lactobacillus paracasei subsp. paracasei Lactobacillus paracasei" data-letter="L"><a href="ru/Lactobacillus%20paracasei%20subsp.%20paracasei.html">Lactobacillus paracasei subsp. paracasei</a></li>
<li data-k="Lactobacillus paracasei subsp. tolerans Lactobacillus paracasei" data-letter="L"><a href="ru/Lactobacillus%20paracasei%20subsp.%20tolerans.html">Lactobacillus paracasei subsp. tolerans</a></li>
<li data-k="Lactobacillus paracollinoides" data-letter="L"><a href="ru/Lactobacillus%20paracollinoides.html">Lactobacillus paracollinoides</a></li>
<li data-k="Lactobacillus parafarraginis" data-letter="L"><a href="ru/Lactobacillus%20parafarraginis.html">Lactobacillus parafarraginis</a></li>
<li data-k="Lactobacillus paragasseri OLL2809 Lactobacillus paragasseri" data-letter="L"><a href="ru/Lactobacillus%20paragasseri%20OLL2809.html">Lactobacillus paragasseri OLL2809</a></li>
<li data-k="Lactobacillus parakefiri" data-letter="L"><a href="ru/Lactobacillus%20parakefiri.html">Lactobacillus parakefiri</a></li>
<li data-k="Lactobacillus paralimentarius" data-letter="L"><a href="ru/Lactobacillus%20paralimentarius.html">Lactobacillus paralimentarius</a></li>
<li data-k="Lactobacillus paraplantarum" data-letter="L"><a href="ru/Lactobacillus%20paraplantarum.html">Lactobacillus paraplantarum</a></li>
<li data-k="Lactobacillus paucivorans Lactobacillus paucivorans – Lactobacillus" data-letter="L"><a href="ru/Lactobacillus%20paucivorans.html">Lactobacillus paucivorans</a></li>
<li data-k="Lactobacillus plantarum 299v Lactobacillus plantarum" data-letter="L"><a href="ru/Lactobacillus%20plantarum%20299v.html">Lactobacillus plantarum 299v</a></li>
<li data-k="Lactobacillus plantarum HEAL9 Lactobacillus plantarum" data-letter="L"><a href="ru/Lactobacillus%20plantarum%20HEAL9.html">Lactobacillus plantarum HEAL9</a></li>
<li data-k="Lactobacillus plantarum Lp-115 Lactobacillus plantarum" data-letter="L"><a href="ru/Lactobacillus%20plantarum%20Lp-115.html">Lactobacillus plantarum Lp-115</a></li>
<li data-k="Lactobacillus plantarum WCFS1 Lactobacillus plantarum" data-letter="L"><a href="ru/Lactobacillus%20plantarum%20WCFS1.html">Lactobacillus plantarum WCFS1</a></li>
<li data-k="Lactobacillus poonae Lactobacillus poonae – бактерия" data-letter="L"><a href="ru/Lactobacillus%20poonae.html">Lactobacillus poonae</a></li>
<li data-k="Lactobacillus reuteri ATCC PTA 6475 Lactobacillus reuteri" data-letter="L"><a href="ru/Lactobacillus%20reuteri%20ATCC%20PTA%206475.html">Lactobacillus reuteri ATCC PTA 6475</a></li>
<li data-k="Lactobacillus reuteri DSM 17938 Lactobacillus reuteri" data-letter="L"><a href="ru/Lactobacillus%20reuteri%20DSM%2017938.html">Lactobacillus reuteri DSM 17938</a></li>
<li data-k="Lactobacillus reuteri ProTerra Lactobacillus reuteri" data-letter="L"><a href="ru/Lactobacillus%20reuteri%20ProTerra.html">Lactobacillus reuteri ProTerra</a></li>
<li data-k="Lactobacillus reuteri RC-14 Lactobacillus reuteri" data-letter="L"><a href="ru/Lactobacillus%20reuteri%20RC-14.html">Lactobacillus reuteri RC-14</a></li>
<li data-k="Lactobacillus rhamnosus GR-1 Lactobacillus rhamnosus" data-letter="L"><a href="ru/Lactobacillus%20rhamnosus%20GR-1.html">Lactobacillus rhamnosus GR-1</a></li>
<li data-k="Lactobacillus rhamnosus HN001 Lactobacillus rhamnosus" data-letter="L"><a href="ru/Lactobacillus%20rhamnosus%20HN001.html">Lactobacillus rhamnosus HN001</a></li>
<li data-k="Lactobacillus rhamnosus LR-22 Lactobacillus rhamnosus" data-letter="L"><a href="ru/Lactobacillus%20rhamnosus%20LR-22.html">Lactobacillus rhamnosus LR-22</a></li>
<li data-k="Lactobacillus rhamnosus PB01 (DSM 14870) Lactobacillus rhamnosus" data-letter="L"><a href="ru/Lactobacillus%20rhamnosus%20PB01%20%28DSM%2014870%29.html">Lactobacillus rhamnosus PB01 (DSM 14870)</a></li>
<li data-k="Lactobacillus rodentium Lactobacillus rodentium – бактерия" data-letter="L"><a href="ru/Lactobacillus%20rodentium.html">Lactobacillus rodentium</a></li>
<li data-k="Lactobacillus salivarius Ls-33 Lactobacillus salivarius" data-letter="L"><a href="ru/Lactobacillus%20salivarius%20Ls-33.html">Lactobacillus salivarius Ls-33</a></li>
<li data-k="Lactobacillus salivarius UCC118 Lactobacillus salivarius" data-letter="L"><a href="ru/Lactobacillus%20salivarius%20UCC118.html">Lactobacillus salivarius UCC118</a></li>
<li data-k="Lactobacillus satsumensis" data-letter="L"><a href="ru/Lactobacillus%20satsumensis.html">Lactobacillus satsumensis</a></li>
<li data-k="Lactobacillus vaginalis" data-letter="L"><a href="ru/Lactobacillus%20vaginalis.html">Lactobacillus vaginalis</a></li>
<li data-k="Lactobacillus zymae" data-letter="L"><a href="ru/Lactobacillus%20zymae.html">Lactobacillus zymae</a></li>
<li data-k="Lactococcus lactis LL-23 Lactococcus lactis" data-letter="L"><a href="ru/Lactococcus%20lactis%20LL-23.html">Lactococcus lactis LL-23</a></li>
<li data-k="Lactococcus lactis Ll-23™ Lactococcus lactis" data-letter="L"><a href="ru/Lactococcus%20lactis%20Ll-23%E2%84%A2.html">Lactococcus lactis Ll-23™</a></li>
<li data-k="Lactococcus lactis NZ3900 (инженерный штамм для доставки терапевтических белков) Lactococcus lactis" data-letter="L"><a href="ru/Lactococcus%20lactis%20NZ3900%20%28%D0%B8%D0%BD%D0%B6%D0%B5%D0%BD%D0%B5%D1%80%D0%BD%D1%8B%D0%B9%20%D1%88%D1%82%D0%B0%D0%BC%D0%BC%20%D0%B4%D0%BB%D1%8F%20%D0%B4%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%BA%D0%B8%20%D1%82%D0%B5%D1%80%D0%B0%D0%BF%D0%B5%D0%B2%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D1%85%20%D0%B1%D0%B5%D0%BB%D0%BA%D0%BE%D0%B2%29.html">Lactococcus lactis NZ3900 (инженерный штамм для доставки терапевтических белков)</a></li>
<li data-k="Leuconostoc citreum KM20 Leuconostoc citreum" data-letter="L"><a href="ru/Leuconostoc%20citreum%20KM20.html">Leuconostoc citreum KM20</a></li>
<li data-k="Leuconostoc mesenteroides subsp. cremoris Leuconostoc – бактерия" data-letter="L"><a href="ru/Leuconostoc%20mesenteroides%20subsp.%20cremoris.html">Leuconostoc mesenteroides subsp. cremoris</a></li>
</ul></div>
<div class="ed-group" data-letter="O"><h3 id="l-O">O</h3>
<ul>
<li data-k="Odoribacter splanchnicus Odoribacter splanchnicus – бактерия" data-letter="O"><a href="ru/Odoribacter%20splanchnicus.html">Odoribacter splanchnicus</a></li>
</ul></div>
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="Parabacteroides goldsteinii Parabacteroides goldsteinii – бактерия" data-letter="P"><a href="ru/Parabacteroides%20goldsteinii.html">Parabacteroides goldsteinii</a></li>
<li data-k="Pediococcus acidilactici DSM 16243 Pediococcus – пробиотик" data-letter="P"><a href="ru/Pediococcus%20acidilactici%20DSM%2016243.html">Pediococcus acidilactici DSM 16243</a></li>
<li data-k="Pediococcus pentosaceus" data-letter="P"><a href="ru/Pediococcus%20pentosaceus.html">Pediococcus pentosaceus</a></li>
<li data-k="Pediococcus pentosaceus LP28 Pediococcus pentosaceus" data-letter="P"><a href="ru/Pediococcus%20pentosaceus%20LP28.html">Pediococcus pentosaceus LP28</a></li>
<li data-k="Propionibacterium freudenreichii subsp. shermanii Propionibacterium – штамм" data-letter="P"><a href="ru/Propionibacterium%20freudenreichii%20subsp.%20shermanii.html">Propionibacterium freudenreichii subsp. shermanii</a></li>
<li data-k="Propionibacterium freudenreichii subsp. shermanii JS Propionibacterium" data-letter="P"><a href="ru/Propionibacterium%20freudenreichii%20subsp.%20shermanii%20JS.html">Propionibacterium freudenreichii subsp. shermanii JS</a></li>
</ul></div>
<div class="ed-group" data-letter="R"><h3 id="l-R">R</h3>
<ul>
<li data-k="Roseburia hominis" data-letter="R"><a href="ru/Roseburia%20hominis.html">Roseburia hominis</a></li>
<li data-k="Roseburia intestinalis L1-82 Roseburia intestinalis" data-letter="R"><a href="ru/Roseburia%20intestinalis%20L1-82.html">Roseburia intestinalis L1-82</a></li>
<li data-k="Ruminococcus bromii" data-letter="R"><a href="ru/Ruminococcus%20bromii.html">Ruminococcus bromii</a></li>
</ul></div>
<div class="ed-group" data-letter="S"><h3 id="l-S">S</h3>
<ul>
<li data-k="Saccharomyces boulardii CNCM I-745 (пробиотические дрожжи) Saccharomyces boulardii" data-letter="S"><a href="ru/Saccharomyces%20boulardii%20CNCM%20I-745%20%28%D0%BF%D1%80%D0%BE%D0%B1%D0%B8%D0%BE%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5%20%D0%B4%D1%80%D0%BE%D0%B6%D0%B6%D0%B8%29.html">Saccharomyces boulardii CNCM I-745 (пробиотические дрожжи)</a></li>
<li data-k="Saccharomyces cerevisiae CNCM I-3856 Saccharomyces cerevisiae" data-letter="S"><a href="ru/Saccharomyces%20cerevisiae%20CNCM%20I-3856.html">Saccharomyces cerevisiae CNCM I-3856</a></li>
<li data-k="Streptococcus salivarius K12 Streptococcus K12" data-letter="S"><a href="ru/Streptococcus%20salivarius%20K12.html">Streptococcus salivarius K12</a></li>
<li data-k="Streptococcus salivarius M18 Streptococcus salivarius" data-letter="S"><a href="ru/Streptococcus%20salivarius%20M18.html">Streptococcus salivarius M18</a></li>
<li data-k="Streptococcus thermophilus St-21 Streptococcus thermophilus" data-letter="S"><a href="ru/Streptococcus%20thermophilus%20St-21.html">Streptococcus thermophilus St-21</a></li>
<li data-k="Streptococcus thermophilus St-21™ Streptococcus thermophilus" data-letter="S"><a href="ru/Streptococcus%20thermophilus%20St-21%E2%84%A2.html">Streptococcus thermophilus St-21™</a></li>
</ul></div>
<div class="ed-group" data-letter="W"><h3 id="l-W">W</h3>
<ul>
<li data-k="Weissella cibaria CMU Weissella cibaria" data-letter="W"><a href="ru/Weissella%20cibaria%20CMU.html">Weissella cibaria CMU</a></li>
<li data-k="Weissella confusa" data-letter="W"><a href="ru/Weissella%20confusa.html">Weissella confusa</a></li>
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
