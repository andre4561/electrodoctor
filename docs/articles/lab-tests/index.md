---
title: Анализы — Электродоктор Генетер
---

<div class="ed-head">
  <h1>Анализы</h1>
  <p class="ed-lead">995 статей</p>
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
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="A">A</button><button type="button" class="ed-abc-btn" data-letter="B">B</button><button type="button" class="ed-abc-btn" data-letter="C">C</button><button type="button" class="ed-abc-btn" data-letter="D">D</button><button type="button" class="ed-abc-btn" data-letter="E">E</button><button type="button" class="ed-abc-btn" data-letter="F">F</button><button type="button" class="ed-abc-btn" data-letter="G">G</button><button type="button" class="ed-abc-btn" data-letter="H">H</button><button type="button" class="ed-abc-btn" data-letter="I">I</button><span>J</span><button type="button" class="ed-abc-btn" data-letter="K">K</button><button type="button" class="ed-abc-btn" data-letter="L">L</button><button type="button" class="ed-abc-btn" data-letter="M">M</button><button type="button" class="ed-abc-btn" data-letter="N">N</button><span>O</span><button type="button" class="ed-abc-btn" data-letter="P">P</button><span>Q</span><button type="button" class="ed-abc-btn" data-letter="R">R</button><button type="button" class="ed-abc-btn" data-letter="S">S</button><button type="button" class="ed-abc-btn" data-letter="T">T</button><button type="button" class="ed-abc-btn" data-letter="U">U</button><span>V</span><button type="button" class="ed-abc-btn" data-letter="W">W</button><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><button type="button" class="ed-abc-btn" data-letter="В">В</button><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><button type="button" class="ed-abc-btn" data-letter="Д">Д</button><span>Е</span><button type="button" class="ed-abc-btn" data-letter="Ж">Ж</button><span>З</span><button type="button" class="ed-abc-btn" data-letter="И">И</button><button type="button" class="ed-abc-btn" data-letter="Й">Й</button><button type="button" class="ed-abc-btn" data-letter="К">К</button><button type="button" class="ed-abc-btn" data-letter="Л">Л</button><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><button type="button" class="ed-abc-btn" data-letter="Р">Р</button><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><button type="button" class="ed-abc-btn" data-letter="У">У</button><button type="button" class="ed-abc-btn" data-letter="Ф">Ф</button><button type="button" class="ed-abc-btn" data-letter="Х">Х</button><button type="button" class="ed-abc-btn" data-letter="Ц">Ц</button><button type="button" class="ed-abc-btn" data-letter="Ч">Ч</button><span>Ш</span><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><button type="button" class="ed-abc-btn" data-letter="Я">Я</button></div>
</div>

<div id="ed-letter-hits" class="ed-letter-hits" hidden>
  <p class="ed-hits-label">Статьи по фильтру</p>
  <div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="#"><h3 id="l-num">#</h3>
<ul>
<li data-k="1,25‑дигидроксивитамин D (кальцитриол) 1,25(OH)2D 1,25‑OH2‑D Calcitriol" data-letter="#"><a href="ru/calcitriol.ru.html">1,25‑дигидроксивитамин D (кальцитриол)</a></li>
<li data-k="17‑ОН‑прогестерон" data-letter="#"><a href="ru/17ohp.ru.html">17‑ОН‑прогестерон</a></li>
<li data-k="5‑Гидроксииндолуксусная кислота в суточной моче 5-HIAA 24h urine" data-letter="#"><a href="ru/urine-5hiaa-24h.ru.html">5‑Гидроксииндолуксусная кислота в суточной моче</a></li>
<li data-k="α‑синуклеин в спинномозговой жидкости Alpha‑synuclein CSF assay α-synuclein CSF assay" data-letter="#"><a href="ru/alpha-synuclein-csf.ru.html">α‑синуклеин в спинномозговой жидкости</a></li>
<li data-k="β-D-глюкан в сыворотке (1→3)-β-D-глюкан Beta-D-glucan Serum (1→3)-β‑D‑glucan β-D-Glucan β-D-глюкан β‑D‑глюкан в сыворотке" data-letter="#"><a href="ru/beta-d-glucan-serum.ru.html">β-D-глюкан в сыворотке</a></li>
<li data-k="β-гидроксибутират BHB Beta-hydroxybutyrate β‑гидроксимасляная кислота Кетоны в крови (β‑гидроксимасляная кислота)" data-letter="#"><a href="ru/bhb.ru.html">β-гидроксибутират</a></li>
<li data-k="β2‑микроглобулин Beta-2 microglobulin Beta‑2‑microglobulin β2-microglobulin" data-letter="#"><a href="ru/b2m.ru.html">β2‑микроглобулин</a></li>
<li data-k="β‑амилоид 42/40 в спинномозговой жидкости" data-letter="#"><a href="ru/csf-abeta42-40.ru.html">β‑амилоид 42/40 в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="A"><h3 id="l-A">A</h3>
<ul>
<li data-k="ADA в плевральной жидкости ADA (аденозиндезаминаза) в плевральной жидкости Pleural fluid ADA" data-letter="A"><a href="ru/ada-pleural.ru.html">ADA в плевральной жидкости</a></li>
<li data-k="Aβ42/40 (ликвор) Amyloid beta 42/40 ratio CSF" data-letter="A"><a href="ru/abeta42-40-csf.ru.html">Aβ42/40 (ликвор)</a></li>
</ul></div>
<div class="ed-group" data-letter="B"><h3 id="l-B">B</h3>
<ul>
<li data-k="BNP (натрийуретический пептид)" data-letter="B"><a href="ru/bnp.ru.html">BNP (натрийуретический пептид)</a></li>
</ul></div>
<div class="ed-group" data-letter="C"><h3 id="l-C">C</h3>
<ul>
<li data-k="CA 15-3" data-letter="C"><a href="ru/ca153.ru.html">CA 15-3</a></li>
<li data-k="CA 19-9 CA-19-9 CA19-9" data-letter="C"><a href="ru/ca199.ru.html">CA 19-9</a></li>
<li data-k="CA-125" data-letter="C"><a href="ru/ca125.ru.html">CA-125</a></li>
<li data-k="CD4‑лимфоциты (количество) CD4 CD4 cells CD4 count CD4‑лимфоциты CD4‑лимфоциты (при ВИЧ) CD4‑подсчёт" data-letter="C"><a href="ru/cd4-count.ru.html">CD4‑лимфоциты (количество)</a></li>
<li data-k="Clostridioides difficile в кале Clostridioides difficile (поиск в кале) C. difficile Clostridium difficile stool cdiff Кал на инфекции (Clostridioides difficile)" data-letter="C"><a href="ru/cdiff.ru.html">Clostridioides difficile в кале</a></li>
<li data-k="CXCL13 в спинномозговой жидкости CXCL13 CSF" data-letter="C"><a href="ru/cxcl13-csf.ru.html">CXCL13 в спинномозговой жидкости</a></li>
<li data-k="Cytosponge с TFF3 (скрининг пищевода Барретта) Cytosponge TFF3 Cytosponge test TFF3 assay" data-letter="C"><a href="ru/cytospoong-tff3.ru.html">Cytosponge с TFF3 (скрининг пищевода Барретта)</a></li>
<li data-k="C‑терминальный коллагеновый фрагмент (CTX) CTX" data-letter="C"><a href="ru/ctx.ru.html">C‑терминальный коллагеновый фрагмент (CTX)</a></li>
</ul></div>
<div class="ed-group" data-letter="D"><h3 id="l-D">D</h3>
<ul>
<li data-k="D-димер (фибринолитическая активность) D-dimer" data-letter="D"><a href="ru/ddimer.ru.html">D-димер (фибринолитическая активность)</a></li>
</ul></div>
<div class="ed-group" data-letter="E"><h3 id="l-E">E</h3>
<ul>
<li data-k="EBV‑DNA в плазме EBV DNA plasma EBV DNA в плазме Epstein-Barr virus DNA" data-letter="E"><a href="ru/ebv-dna-plasma.ru.html">EBV‑DNA в плазме</a></li>
</ul></div>
<div class="ed-group" data-letter="F"><h3 id="l-F">F</h3>
<ul>
<li data-k="FeNO (окислённый азот в выдыхаемом воздухе)" data-letter="F"><a href="ru/feno.ru.html">FeNO (окислённый азот в выдыхаемом воздухе)</a></li>
<li data-k="FGF-21 (фактор роста фибробластов 21) FGF‑21 (Fibroblast Growth Factor‑21) FGF-21 FGF‑21" data-letter="F"><a href="ru/fgf21.ru.html">FGF-21 (фактор роста фибробластов 21)</a></li>
<li data-k="FGF19 в сыворотке FGF19 сыворотка Fibroblast Growth Factor 19" data-letter="F"><a href="ru/fgf19.ru.html">FGF19 в сыворотке</a></li>
<li data-k="FGF23 Fibroblast growth factor 23" data-letter="F"><a href="ru/fgf23.ru.html">FGF23</a></li>
<li data-k="FISH del(17p) и другие исследования FISH FISH del(17p) и другие флюоресцентные гибридизации FISH 17p deletion FISH del(17p) и др" data-letter="F"><a href="ru/fish-17p.ru.html">FISH del(17p) и другие исследования FISH</a></li>
<li data-k="FISH на филадельфийскую хромосому (BCR::ABL1) FISH/цитогенетика филадельфийской хромосомы (Philadelphia chromosome) FISH Philadelphia FISH/цитогенетика (филадельфийская хромосома)" data-letter="F"><a href="ru/fish-philadelphia.ru.html">FISH на филадельфийскую хромосому (BCR::ABL1)</a></li>
<li data-k="FISH участка 15q11-q13 Микроматричный анализ (FISH) участка 15q11‑q13 FISH 15q11‑q13" data-letter="F"><a href="ru/fish-15q11-13.ru.html">FISH участка 15q11-q13</a></li>
</ul></div>
<div class="ed-group" data-letter="G"><h3 id="l-G">G</h3>
<ul>
<li data-k="GDF-15 (фактор роста и дифференцировки 15) GDF‑15 (Growth/Differentiation Factor‑15) GDF-15 GDF15 GDF‑15" data-letter="G"><a href="ru/gdf15.ru.html">GDF-15 (фактор роста и дифференцировки 15)</a></li>
</ul></div>
<div class="ed-group" data-letter="H"><h3 id="l-H">H</h3>
<ul>
<li data-k="HBeAg HBe antigen" data-letter="H"><a href="ru/hbeag.ru.html">HBeAg</a></li>
<li data-k="HE4" data-letter="H"><a href="ru/he4.ru.html">HE4</a></li>
<li data-k="Helicobacter pylori (дыхательный тест/антиген/антитела) H. pylori test Helicobacter pylori Тест на Helicobacter pylori (дыхательный/антиген/антитела)" data-letter="H"><a href="ru/helico-pylori.ru.html">Helicobacter pylori (дыхательный тест/антиген/антитела)</a></li>
<li data-k="Helicobacter pylori: антитела IgG" data-letter="H"><a href="ru/hpylori.ru.html">Helicobacter pylori: антитела IgG</a></li>
<li data-k="HER2 (рецептор эпидермального фактора роста 2) HER2" data-letter="H"><a href="ru/her2.ru.html">HER2 (рецептор эпидермального фактора роста 2)</a></li>
<li data-k="HER2, FISH FISH HER2" data-letter="H"><a href="ru/her2-fish.ru.html">HER2, FISH</a></li>
<li data-k="HER2, иммуногистохимия HER2 IHC" data-letter="H"><a href="ru/her2-ihc.ru.html">HER2, иммуногистохимия</a></li>
<li data-k="HLA‑B27 HLA-B27 HLA_B27" data-letter="H"><a href="ru/hla-b27.ru.html">HLA‑B27</a></li>
<li data-k="HLA‑B51 HLA B51 HLA-B51" data-letter="H"><a href="ru/hla-b51.ru.html">HLA‑B51</a></li>
<li data-k="HLA‑типирование пациента и родственников HLA typing" data-letter="H"><a href="ru/hla-typing.ru.html">HLA‑типирование пациента и родственников</a></li>
<li data-k="HRD-статус (дефицит гомологичной рекомбинации) HRD‑score HRD‑score (доминирование репарации ДНК)" data-letter="H"><a href="ru/hrd-score.ru.html">HRD-статус (дефицит гомологичной рекомбинации)</a></li>
</ul></div>
<div class="ed-group" data-letter="I"><h3 id="l-I">I</h3>
<ul>
<li data-k="IgE специфический к Aspergillus IgE к Aspergillus" data-letter="I"><a href="ru/aspergillus-specific-ige.ru.html">IgE специфический к Aspergillus</a></li>
<li data-k="IGF-1 IGF-1 (инсулиноподобный фактор роста 1) IGF‑1 (IFR‑1) Insulin-like growth factor 1 Инсулиноподобный фактор роста 1" data-letter="I"><a href="ru/igf1.ru.html">IGF-1</a></li>
<li data-k="IgG к Borrelia burgdorferi Borrelia IgG IgG Lyme disease" data-letter="I"><a href="ru/borrelia-igg.ru.html">IgG к Borrelia burgdorferi</a></li>
<li data-k="IgG к VZV (серологический) VZV IgG" data-letter="I"><a href="ru/vzv-igg.ru.html">IgG к VZV (серологический)</a></li>
<li data-k="IgG к вирусу гепатита A (anti-HAV IgG) Anti-HAV IgG HAV IgG IgG анти-HAV" data-letter="I"><a href="ru/hav-igg.ru.html">IgG к вирусу гепатита A (anti-HAV IgG)</a></li>
<li data-k="IgG к денге (сероконверсия) Dengue IgG" data-letter="I"><a href="ru/dengue-igg.ru.html">IgG к денге (сероконверсия)</a></li>
<li data-k="IgG к краснухе IgG Rubella Rubella IgG" data-letter="I"><a href="ru/rubella-igg.ru.html">IgG к краснухе</a></li>
<li data-k="IgG к парвовирусу B19" data-letter="I"><a href="ru/b19-igg.ru.html">IgG к парвовирусу B19</a></li>
<li data-k="IgG‑авидность к Toxoplasma gondii IgG avidity тест IgG‑авидность (к токсоплазме) Toxoplasma IgG avidity" data-letter="I"><a href="ru/toxo-igg-avidity.ru.html">IgG‑авидность к Toxoplasma gondii</a></li>
<li data-k="IgG‑антитела к Chikungunya Chikungunya IgG IgG anti‑chikungunya" data-letter="I"><a href="ru/chikv-igg.ru.html">IgG‑антитела к Chikungunya</a></li>
<li data-k="IgG‑антитела к вирусу паротита IgG‑антитела к вирусу паротита (повышение титра) mumps IgG" data-letter="I"><a href="ru/mumps-igg.ru.html">IgG‑антитела к вирусу паротита</a></li>
<li data-k="IgM анти-HAV Anti-HAV IgM HAV IgM" data-letter="I"><a href="ru/hav-igm.ru.html">IgM анти-HAV</a></li>
<li data-k="IgM анти-HBc Anti-HBc IgM HBc IgM anti-HBc IgM" data-letter="I"><a href="ru/hbc-igm.ru.html">IgM анти-HBc</a></li>
<li data-k="IgM анти-HEV Anti-HEV IgM HEV IgM" data-letter="I"><a href="ru/hev-igm.ru.html">IgM анти-HEV</a></li>
<li data-k="IgM к вирусу Западного Нила в ликворе West Nile Virus IgM CSF" data-letter="I"><a href="ru/wnv-igm-csf.ru.html">IgM к вирусу Западного Нила в ликворе</a></li>
<li data-k="IgM к вирусу Западного Нила в сыворотке West Nile Virus IgM serum" data-letter="I"><a href="ru/wnv-igm.ru.html">IgM к вирусу Западного Нила в сыворотке</a></li>
<li data-k="IgM к вирусу Зика Zika IgM" data-letter="I"><a href="ru/zika-igm.ru.html">IgM к вирусу Зика</a></li>
<li data-k="IgM к вирусу клещевого энцефалита IgM TBE TBEV IgM" data-letter="I"><a href="ru/tbev-igm.ru.html">IgM к вирусу клещевого энцефалита</a></li>
<li data-k="IgM к вирусу кори Measles IgM" data-letter="I"><a href="ru/measles-igm.ru.html">IgM к вирусу кори</a></li>
<li data-k="IgM к вирусу краснухи IgM к паротитному вирусу (краснуха) IgM Rubella Rubella IgM" data-letter="I"><a href="ru/rubella-igm.ru.html">IgM к вирусу краснухи</a></li>
<li data-k="IgM к денге Dengue IgM" data-letter="I"><a href="ru/dengue-igm.ru.html">IgM к денге</a></li>
<li data-k="IgM к парвовирусу B19" data-letter="I"><a href="ru/b19-igm.ru.html">IgM к парвовирусу B19</a></li>
<li data-k="IgM к хантавирусу Hantavirus IgM IgM hantavirus" data-letter="I"><a href="ru/hantavirus-igm.ru.html">IgM к хантавирусу</a></li>
<li data-k="IgM/IgG к хантавирусу Hantavirus serology" data-letter="I"><a href="ru/hantavirus-igm-igg.ru.html">IgM/IgG к хантавирусу</a></li>
<li data-k="IgM‑антитела к Chikungunya Chikungunya IgM IgM anti‑chikungunya" data-letter="I"><a href="ru/chikv-igm.ru.html">IgM‑антитела к Chikungunya</a></li>
<li data-k="IgM‑антитела к вирусу паротита mumps IgM" data-letter="I"><a href="ru/mumps-igm.ru.html">IgM‑антитела к вирусу паротита</a></li>
<li data-k="IGRA (квантифероновый тест) IGRA Interferon‑gamma release assay QuantiFERON test Тест на IFN‑γ (активность)" data-letter="I"><a href="ru/igra.ru.html">IGRA (квантифероновый тест)</a></li>
<li data-k="IL-6 (интерлейкин-6) IL-6 (Interleukin-6)" data-letter="I"><a href="ru/il6.ru.html">IL-6 (интерлейкин-6)</a></li>
<li data-k="IL‑17 в плазме уровень IL‑17 в плазме" data-letter="I"><a href="ru/il17-plasma.ru.html">IL‑17 в плазме</a></li>
</ul></div>
<div class="ed-group" data-letter="K"><h3 id="l-K">K</h3>
<ul>
<li data-k="Ki‑67 индекс Ki‑67" data-letter="K"><a href="ru/ki67.ru.html">Ki‑67 индекс</a></li>
</ul></div>
<div class="ed-group" data-letter="L"><h3 id="l-L">L</h3>
<ul>
<li data-k="Lp-PLA2 (липопротеин-связанной фосфолипазы А2) Lp-PLA2" data-letter="L"><a href="ru/lp-pla2-lipoprotein-bound-phospholipase-a2.ru.html">Lp-PLA2 (липопротеин-связанной фосфолипазы А2)</a></li>
</ul></div>
<div class="ed-group" data-letter="M"><h3 id="l-M">M</h3>
<ul>
<li data-k="MCH – среднее содержание гемоглобина MCH" data-letter="M"><a href="ru/mch.ru.html">MCH – среднее содержание гемоглобина</a></li>
<li data-k="MCV – средний объем эритроцита MCV" data-letter="M"><a href="ru/mcv.ru.html">MCV – средний объем эритроцита</a></li>
<li data-k="mHTT в спинномозговой жидкости Mutant huntingtin CSF mHTT в ликворе" data-letter="M"><a href="ru/mhtt-csf.ru.html">mHTT в спинномозговой жидкости</a></li>
<li data-k="miR-371a-3p" data-letter="M"><a href="ru/mir-371a-3p.ru.html">miR-371a-3p</a></li>
<li data-k="MMP-9 в слёзной жидкости MMP‑9 в слезе MMP-9 tear level" data-letter="M"><a href="ru/mmp9-tears.ru.html">MMP-9 в слёзной жидкости</a></li>
<li data-k="MSI/dMMR MMR/MSI testing MSI / dMMR MSI/dMMR testing MSI/dMMR тест Microsatellite Instability Microsatellite instability deficient MMR deficient Mismatch Repair" data-letter="M"><a href="ru/msi-dmmr.ru.html">MSI/dMMR</a></li>
</ul></div>
<div class="ed-group" data-letter="N"><h3 id="l-N">N</h3>
<ul>
<li data-k="NAAT (ПЦР) на Chlamydia trachomatis, Neisseria gonorrhoeae, Mycoplasma genitalium STI multiplex NAAT" data-letter="N"><a href="ru/sti-naat.ru.html">NAAT (ПЦР) на Chlamydia trachomatis, Neisseria gonorrhoeae, Mycoplasma genitalium</a></li>
<li data-k="NAAT на Neisseria gonorrhoeae Тест на гонорею (NAAT) Gonorrhea NAAT" data-letter="N"><a href="ru/ngonorrheae-naat.ru.html">NAAT на Neisseria gonorrhoeae</a></li>
<li data-k="NGS панель опухоли NGS tumor panel" data-letter="N"><a href="ru/ngs-tumor-panel.ru.html">NGS панель опухоли</a></li>
<li data-k="NT-proBNP NT_PROBNP NT‑proBNP" data-letter="N"><a href="ru/nt-probnp.ru.html">NT-proBNP</a></li>
<li data-k="N‑ацетиласпартат в моче N‑acetylaspartate urine" data-letter="N"><a href="ru/urine-naa.ru.html">N‑ацетиласпартат в моче</a></li>
</ul></div>
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="p-tau217 (кровь) p-tau217 phosphorylated tau 217" data-letter="P"><a href="ru/p-tau217.ru.html">p-tau217 (кровь)</a></li>
<li data-k="p16, иммуногистохимия p16 иммуностофинг Иммунохимия p16" data-letter="P"><a href="ru/p16-ihc.ru.html">p16, иммуногистохимия</a></li>
<li data-k="p16/HPV‑иммуноисследование HPV DNA (p16 IHC) p16/HPV‑иммуноисследование (или PCR HPV DNA)" data-letter="P"><a href="ru/hpv-p16-combo.ru.html">p16/HPV‑иммуноисследование</a></li>
<li data-k="P1NP (N-концевой пропептид проколлагена 1 типа) Пирролизидон‑пролин‑1‑нити (P1NP) P1NP" data-letter="P"><a href="ru/p1np.ru.html">P1NP (N-концевой пропептид проколлагена 1 типа)</a></li>
<li data-k="p53, иммуногистохимия p53 immunohistochemistry p53 IHC" data-letter="P"><a href="ru/p53-ihc.ru.html">p53, иммуногистохимия</a></li>
<li data-k="PD-L1, экспрессия в опухоли PD‑L1 expression PD‑L1" data-letter="P"><a href="ru/pdl1.ru.html">PD-L1, экспрессия в опухоли</a></li>
<li data-k="PD‑L1 CPS PD‑L1 combined positive score" data-letter="P"><a href="ru/pd-l1-cps.ru.html">PD‑L1 CPS</a></li>
<li data-k="pH артериальный Arterial pH pH (артериальный) pH крови (артериальный)" data-letter="P"><a href="ru/arterial-ph.ru.html">pH артериальный</a></li>
<li data-k="pH влагалищного содержимого Vaginal pH Vaginal pH strip test pH влагалища pH влагалищного отделяемого (&gt;4.5) pH влагалищного отделяемого (тест‑полоска) pH влагалищных выделений vaginal pH" data-letter="P"><a href="ru/vaginal-ph.ru.html">pH влагалищного содержимого</a></li>
<li data-k="pH конъюнктивальной жидкости Conjunctival fluid pH" data-letter="P"><a href="ru/conjunctival-ph.ru.html">pH конъюнктивальной жидкости</a></li>
<li data-k="pH крови Blood pH" data-letter="P"><a href="ru/blood-ph.ru.html">pH крови</a></li>
<li data-k="pH мочи" data-letter="P"><a href="ru/u-ph.ru.html">pH мочи</a></li>
<li data-k="pH плевральной жидкости" data-letter="P"><a href="ru/ph-pleural.ru.html">pH плевральной жидкости</a></li>
<li data-k="pH пуповинной крови новорождённого" data-letter="P"><a href="ru/umbilical-blood-ph.ru.html">pH пуповинной крови новорождённого</a></li>
<li data-k="pH слюны Saliva pH Слюна: pH" data-letter="P"><a href="ru/saliva-ph.ru.html">pH слюны</a></li>
<li data-k="PIVKA‑II (DCP)" data-letter="P"><a href="ru/pivka-ii.ru.html">PIVKA‑II (DCP)</a></li>
<li data-k="PR3-ANCA (c-ANCA) PR3-ANCA c-ANCA" data-letter="P"><a href="ru/pr3-anca.ru.html">PR3-ANCA (c-ANCA)</a></li>
<li data-k="p‑tau в спинномозговой жидкости CSF p‑tau" data-letter="P"><a href="ru/csf-ptau.ru.html">p‑tau в спинномозговой жидкости</a></li>
<li data-k="p‑tau181 в спинномозговой жидкости CSF p-tau181 phospho‑tau181 CSF" data-letter="P"><a href="ru/ptau181-csf.ru.html">p‑tau181 в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="R"><h3 id="l-R">R</h3>
<ul>
<li data-k="RDW – показатель разнородности эритроцитов RDW" data-letter="R"><a href="ru/rdw.ru.html">RDW – показатель разнородности эритроцитов</a></li>
<li data-k="Ret‑He (гемоглобин в ретикулоцитах) Ret-He Reticulocyte Hemoglobin Equivalent Ret‑He (содержание гемоглобина в ретикулоцитах)" data-letter="R"><a href="ru/ret-he.ru.html">Ret‑He (гемоглобин в ретикулоцитах)</a></li>
<li data-k="Rh‑фактор Rh factor Rh‑фактор (резус‑отрицательность)" data-letter="R"><a href="ru/rh-factor.ru.html">Rh‑фактор</a></li>
<li data-k="RT‑QuIC в спинномозговой жидкости RT-QuIC (ликвор) Real‑time quaking‑induced conversion" data-letter="R"><a href="ru/rt-quic-csf.ru.html">RT‑QuIC в спинномозговой жидкости</a></li>
</ul></div>
<div class="ed-group" data-letter="S"><h3 id="l-S">S</h3>
<ul>
<li data-k="sTfR (растворимый трансферрин‑рецептор) sTfR soluble transferrin receptor" data-letter="S"><a href="ru/soluble-tf-receptor.ru.html">sTfR (растворимый трансферрин‑рецептор)</a></li>
</ul></div>
<div class="ed-group" data-letter="T"><h3 id="l-T">T</h3>
<ul>
<li data-k="TissueCypher (риск прогрессирования пищевода Барретта) TissueCypher" data-letter="T"><a href="ru/tissue-cypher.ru.html">TissueCypher (риск прогрессирования пищевода Барретта)</a></li>
<li data-k="TNF-α (фактор некроза опухоли-альфа) TNF-α" data-letter="T"><a href="ru/tnf-tumor-necrosis-factor-alpha.ru.html">TNF-α (фактор некроза опухоли-альфа)</a></li>
<li data-k="TREC (неонатальный скрининг) Тест на TREC (неонатальный скрининг)" data-letter="T"><a href="ru/trec-test.ru.html">TREC (неонатальный скрининг)</a></li>
</ul></div>
<div class="ed-group" data-letter="U"><h3 id="l-U">U</h3>
<ul>
<li data-k="UCH-L1 (убиквитин-C-концевая гидролаза L1) Уридин‑конъюгат гидролаза‑Л1 UCH-L1 UCHL1 UCH‑L1 (уридин‑конъюгат гидролаза‑Л1) Ubiquitin carboxy-terminal hydrolase L1 Ubiquitin carboxy‑terminal hydrolase L1" data-letter="U"><a href="ru/uchl1.ru.html">UCH-L1 (убиквитин-C-концевая гидролаза L1)</a></li>
</ul></div>
<div class="ed-group" data-letter="W"><h3 id="l-W">W</h3>
<ul>
<li data-k="WATS3D (щёточная биопсия пищевода с компьютерным 3D-анализом) WATS3D" data-letter="W"><a href="ru/wats3d.ru.html">WATS3D (щёточная биопсия пищевода с компьютерным 3D-анализом)</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Авидность IgG к ЦМВ CMV IgG avidity" data-letter="А"><a href="ru/cmv-igg-avidity.ru.html">Авидность IgG к ЦМВ</a></li>
<li data-k="Агрегация тромбоцитов (агрегометрия) Тест функции тромбоцитов (агрегометрия) Platelet aggregometry Platelet function test platelet function test (aggregometry)" data-letter="А"><a href="ru/platelet-aggregometry.ru.html">Агрегация тромбоцитов (агрегометрия)</a></li>
<li data-k="Агрегометрия тромбоцитов Platelet aggregation test Агрегометрия (функция тромбоцитов)" data-letter="А"><a href="ru/aggregometry.ru.html">Агрегометрия тромбоцитов</a></li>
<li data-k="Аденозиндезаминаза (ADA) Аденозиндеаминза (ADA) ADA Adenosine deaminase" data-letter="А"><a href="ru/ada.ru.html">Аденозиндезаминаза (ADA)</a></li>
<li data-k="Адренокортикотропный гормон АКТГ ACTH" data-letter="А"><a href="ru/acth.ru.html">Адренокортикотропный гормон АКТГ</a></li>
<li data-k="Активированное частичное тромбопластиновое время APTT" data-letter="А"><a href="ru/aptt.ru.html">Активированное частичное тромбопластиновое время</a></li>
<li data-k="Активность ADAMTS13 ADAMTS13 activity ADAMTS13 assay" data-letter="А"><a href="ru/adamts13-activity.ru.html">Активность ADAMTS13</a></li>
<li data-k="Активность VWF (VWF:RCo или GPIbM) VWF activity VWF activity (VWF:RCo или GPIbM)" data-letter="А"><a href="ru/vwf-activity.ru.html">Активность VWF (VWF:RCo или GPIbM)</a></li>
<li data-k="Активность арилсульфатазы A Arylsulfatase A activity Аryl sulfataze A activity" data-letter="А"><a href="ru/aryl-sulfatase-a.ru.html">Активность арилсульфатазы A</a></li>
<li data-k="Активность галактоцереброзидазы (GALC) GALC activity Активность GALC" data-letter="А"><a href="ru/galc-activity.ru.html">Активность галактоцереброзидазы (GALC)</a></li>
<li data-k="Активность гексозаминидазы A (лейкоциты) Hexosaminidase A activity" data-letter="А"><a href="ru/hexa-activity.ru.html">Активность гексозаминидазы A (лейкоциты)</a></li>
<li data-k="Активность глюкозо-6-фосфатдегидрогеназы (G6PD) Активность G6PD (количественный тест)" data-letter="А"><a href="ru/g6pd-activity.ru.html">Активность глюкозо-6-фосфатдегидрогеназы (G6PD)</a></li>
<li data-k="Активность глюкоцереброзидазы Glucocerebrosidase activity" data-letter="А"><a href="ru/glucocerbrosidase-activity.ru.html">Активность глюкоцереброзидазы</a></li>
<li data-k="Активность дигидроптерин редуктазы (DHPR) DHPR activity активность DHPR (дигидроптерин редуктаза)" data-letter="А"><a href="ru/dhpr-activity.ru.html">Активность дигидроптерин редуктазы (DHPR)</a></li>
<li data-k="Активность фактора IX Фактор IX активность FIX activity Factor IX activity" data-letter="А"><a href="ru/f9-activity.ru.html">Активность фактора IX</a></li>
<li data-k="Активность холинэстеразы Cholinesterase activity Активность холинэстеразы в сыворотке" data-letter="А"><a href="ru/cholinesterase-activity.ru.html">Активность холинэстеразы</a></li>
<li data-k="Аланинаминотрансфераза (АЛТ) ALT" data-letter="А"><a href="ru/alt.ru.html">Аланинаминотрансфераза (АЛТ)</a></li>
<li data-k="Альбумин" data-letter="А"><a href="ru/alb.ru.html">Альбумин</a></li>
<li data-k="Альбумин в моче (микроальбуминурия) Microalbuminuria Альбумин в моче (микроальбуминурия, отдельный тест)" data-letter="А"><a href="ru/urine-albumin.ru.html">Альбумин в моче (микроальбуминурия)</a></li>
<li data-k="Альбумин/креатинин в моче" data-letter="А"><a href="ru/u-alb-crea.ru.html">Альбумин/креатинин в моче</a></li>
<li data-k="Альдостерон ALDOSTERONE Aldosterone альдостерон" data-letter="А"><a href="ru/aldosterone.ru.html">Альдостерон</a></li>
<li data-k="Альфа-синуклеин в ликворе (RT-QuIC) Alpha-synuclein RT-QuIC (CSF) Alpha-synuclein RT-QuIC RT-QuIC alpha-synuclein" data-letter="А"><a href="ru/alpha-synuclein-rt-quic.ru.html">Альфа-синуклеин в ликворе (RT-QuIC)</a></li>
<li data-k="Альфа-фетопротеин (АФП) AFP α‑фетопротеин" data-letter="А"><a href="ru/afp.ru.html">Альфа-фетопротеин (АФП)</a></li>
<li data-k="Альфа‑дефензин в синовиальной жидкости Alpha-defensin synovial fluid" data-letter="А"><a href="ru/alpha-defensin-syn.ru.html">Альфа‑дефензин в синовиальной жидкости</a></li>
<li data-k="Альфа‑фетопротеин в крови новорождённого AFP в крови новорождённого Neonatal AFP" data-letter="А"><a href="ru/afp-neonatal.ru.html">Альфа‑фетопротеин в крови новорождённого</a></li>
<li data-k="Альфа‑фетопротеин в сыворотке матери AFP в сыворотке матери Maternal serum AFP" data-letter="А"><a href="ru/afp-maternal.ru.html">Альфа‑фетопротеин в сыворотке матери</a></li>
<li data-k="Аминный тест (KOH) KOH preparation KOH smear Микроскопия соскоба (КОН) аминный тест (KOH)" data-letter="А"><a href="ru/koh-prep.ru.html">Аминный тест (KOH)</a></li>
<li data-k="Аминный тест на бактериальный вагиноз Тест на бактериальный вагиноз (аминовый тест) Amines test for BV BV amine test" data-letter="А"><a href="ru/bv-amino-test.ru.html">Аминный тест на бактериальный вагиноз</a></li>
<li data-k="Аммиак Ammonia NH3 аммиак аммиак крови" data-letter="А"><a href="ru/ammonia.ru.html">Аммиак</a></li>
<li data-k="Амплификация MYCN MYCN amplification" data-letter="А"><a href="ru/mycn-amp.ru.html">Амплификация MYCN</a></li>
<li data-k="Анализ жидкости кисты Анализ жидкости кисты (при пункции)" data-letter="А"><a href="ru/cyst-fluid-analysis.ru.html">Анализ жидкости кисты</a></li>
<li data-k="Анализ мутации BAP1 BAP1 mutation analysis" data-letter="А"><a href="ru/bap1-mutation.ru.html">Анализ мутации BAP1</a></li>
<li data-k="Анализ мутаций JAK2, CALR, MPL JAK2 CALR MPL mutation panel JAK2, CALR, MPL mutation analysis Myeloproliferative mutation analysis" data-letter="А"><a href="ru/myeloprolif-mutation-panel.ru.html">Анализ мутаций JAK2, CALR, MPL</a></li>
<li data-k="Анализ мутаций киназного домена ABL1 ABL1 kinase domain mutation analysis" data-letter="А"><a href="ru/abl1-kinase-mutation.ru.html">Анализ мутаций киназного домена ABL1</a></li>
<li data-k="Ангиотензин‑превращающий фермент (ACE) ACE (ангиотензин‑превращающий фермент)" data-letter="А"><a href="ru/ace.ru.html">Ангиотензин‑превращающий фермент (ACE)</a></li>
<li data-k="Анти-Jo-1 (антитела к гистидил-тРНК-синтетазе) Анти‑Jo‑1 (аспарагилаза) anti‑Jo‑1 antibody анти‑Jo‑1 (аспарагилаза)" data-letter="А"><a href="ru/anti-jo1.ru.html">Анти-Jo-1 (антитела к гистидил-тРНК-синтетазе)</a></li>
<li data-k="Анти-Scl-70 антитела Anti-topoisomerase I Anti‑Scl‑70 (topoisomerase I) antibodies Anti‑Scl‑70 antibodies Topoisomerase I antibodies anti-Scl-70" data-letter="А"><a href="ru/anti-scl70.ru.html">Анти-Scl-70 антитела</a></li>
<li data-k="Анти-SSA/SSB антитела Ro/La antibodies anti-SSA/SSB" data-letter="А"><a href="ru/anti-ssa-ssb.ru.html">Анти-SSA/SSB антитела</a></li>
<li data-k="Анти-ВИЧ Anti-HIV HIV antibodies" data-letter="А"><a href="ru/hiv-antibody.ru.html">Анти-ВИЧ</a></li>
<li data-k="Анти-ДНКаза B (антитела к стрептококковой ДНКазе B) Anti‑DNA B Anti‑dsDNA B Анти‑ДНаза B (серологический тест) Анти‑ДНаза B (серология)" data-letter="А"><a href="ru/anti-dna-b.ru.html">Анти-ДНКаза B (антитела к стрептококковой ДНКазе B)</a></li>
<li data-k="Антибиотикочувствительность (MRSA) MRSA antibiotic susceptibility" data-letter="А"><a href="ru/mrsa-sensitivity.ru.html">Антибиотикочувствительность (MRSA)</a></li>
<li data-k="Антиганглиозидные антитела Anti-ganglioside antibodies GQ1b, GM1, GD1a antibodies Антиганглиозидные антитела (GQ1b, GM1, GD1a)" data-letter="А"><a href="ru/anti-ganglioid-antibodies.ru.html">Антиганглиозидные антитела</a></li>
<li data-k="Антиген / ПЦР лямблий Giardia PCR Giardia antigen" data-letter="А"><a href="ru/giardia-antigen-pcr.ru.html">Антиген / ПЦР лямблий</a></li>
<li data-k="Антиген Giardia в кале (ИФА) Giardia stool antigen" data-letter="А"><a href="ru/giardia-antigen.ru.html">Антиген Giardia в кале (ИФА)</a></li>
<li data-k="Антиген H. pylori в кале H. pylori stool antigen" data-letter="А"><a href="ru/hp-antigen-stool.ru.html">Антиген H. pylori в кале</a></li>
<li data-k="Антиген Histoplasma в моче Histoplasma antigen in urine Histoplasma antigen urine Histoplasma urine antigen" data-letter="А"><a href="ru/histo-antigen-urine.ru.html">Антиген Histoplasma в моче</a></li>
<li data-k="Антиген Histoplasma в сыворотке Histoplasma antigen in serum Histoplasma serum antigen" data-letter="А"><a href="ru/histo-antigen-serum.ru.html">Антиген Histoplasma в сыворотке</a></li>
<li data-k="Антиген LAM в моче (туберкулёз) LAM‑тест в моче (туберкулёз) LAM‑тест мочи (туберкулёз) Lipoarabinomannan urine test" data-letter="А"><a href="ru/lam-urine.ru.html">Антиген LAM в моче (туберкулёз)</a></li>
<li data-k="Антиген Legionella в моче Legionella urinary antigen" data-letter="А"><a href="ru/legionella-antigen-urine.ru.html">Антиген Legionella в моче</a></li>
<li data-k="Антиген NS1 вируса денге NS1‑антиген денге Dengue NS1 Dengue NS1 antigen Dengue NS1 antigen test NS1‑антиген тест на денге NS1" data-letter="А"><a href="ru/dengue-ns1.ru.html">Антиген NS1 вируса денге</a></li>
<li data-k="Антиген SARS-CoV-2 (экспресс-тест) Антигенный тест на SARS‑CoV‑2 SARS‑CoV‑2 antigen test" data-letter="А"><a href="ru/sars-cov2-antigen.ru.html">Антиген SARS-CoV-2 (экспресс-тест)</a></li>
<li data-k="Антиген вируса Эбола (экспресс-тест) Тест на антиген Ebola (быстрый) Ebola antigen rapid test" data-letter="А"><a href="ru/ebola-antigen.ru.html">Антиген вируса Эбола (экспресс-тест)</a></li>
<li data-k="Антиген и антитела к ВИЧ (тест 4-го поколения) Тест HIV 4‑го поколения (антиген/антитела) 4th gen HIV test HIV 4th generation antigen/antibody test HIV Ag/Ab combo" data-letter="А"><a href="ru/hiv-4th-gen.ru.html">Антиген и антитела к ВИЧ (тест 4-го поколения)</a></li>
<li data-k="Антиген плоскоклеточной карциномы (SCC) SCC‑антиген Squamous cell carcinoma antigen" data-letter="А"><a href="ru/scc-antigen.ru.html">Антиген плоскоклеточной карциномы (SCC)</a></li>
<li data-k="Антиген пневмококка в моче Urine pneumococcal antigen" data-letter="А"><a href="ru/pneumo-antigen-urine.ru.html">Антиген пневмококка в моче</a></li>
<li data-k="Антиген ротавируса в кале (экспресс-тест) Экспресс‑тест кала на ротавирус Rotavirus rapid antigen test" data-letter="А"><a href="ru/rotavirus-antigen.ru.html">Антиген ротавируса в кале (экспресс-тест)</a></li>
<li data-k="Антиген фактора Виллебранда (VWF:Ag) VWF antigen VWF:Ag (антиген фактора Виллебранда)" data-letter="А"><a href="ru/vwf-ag.ru.html">Антиген фактора Виллебранда (VWF:Ag)</a></li>
<li data-k="Антигенный тест в моче/сыворотке" data-letter="А"><a href="ru/urine-serum-antigen.ru.html">Антигенный тест в моче/сыворотке</a></li>
<li data-k="Антимюллеров гормон AMH Anti-Müllerian hormone АМГ" data-letter="А"><a href="ru/amh.ru.html">Антимюллеров гормон</a></li>
<li data-k="Антинейрональные антитела (anti‑Hu и др.) Anti-Hu Anti-neuronal antibodies Антинейрональные антитела" data-letter="А"><a href="ru/anti-neuronal-ab.ru.html">Антинейрональные антитела (anti‑Hu и др.)</a></li>
<li data-k="Антинейтрофильные цитоплазматические антитела (ANCA) ANCA ANCA (PR3, MPO) MPO-ANCA PR3-ANCA" data-letter="А"><a href="ru/anca.ru.html">Антинейтрофильные цитоплазматические антитела (ANCA)</a></li>
<li data-k="Антинуклеарный фактор (АНФ) ANA ANA (ANF) ANA (анти-нуклеарные антитела) ANA (антинуклеарные антитела) ANA (анти‑ядерные антитела) ANA test ANF Antinuclear antibodies Антинуклеарные антитела (ANA) анти-нуклеарные антитела (ANA) анти‑ядерные антитела" data-letter="А"><a href="ru/ana.ru.html">Антинуклеарный фактор (АНФ)</a></li>
<li data-k="Антистрептолизин-О Anti-streptolysin-O" data-letter="А"><a href="ru/aslo.ru.html">Антистрептолизин-О</a></li>
<li data-k="Антистрептолизин-О (АСЛ-О) ASO‑титр ASO ASO titer" data-letter="А"><a href="ru/aso-titer.ru.html">Антистрептолизин-О (АСЛ-О)</a></li>
<li data-k="Антитела IgA к десмоглеинам (IgA-пемфигус) IgA‑пемфигус (антитела к десмоглинам) Тест на IgA‑пемфигус (IgA‑антитела к десмоглинам)" data-letter="А"><a href="ru/igapemphigus-ab.ru.html">Антитела IgA к десмоглеинам (IgA-пемфигус)</a></li>
<li data-k="Антитела IgG к Aspergillus IgG к Aspergillus" data-letter="А"><a href="ru/aspergillus-igg.ru.html">Антитела IgG к Aspergillus</a></li>
<li data-k="Антитела IgG к Coccidioides IgG к Coccidioides Coccidioides IgG serology Серология IgG к Coccidioides" data-letter="А"><a href="ru/coccidioides-igg.ru.html">Антитела IgG к Coccidioides</a></li>
<li data-k="Антитела IgG к Toxoplasma gondii IgG к Toxoplasma gondii IgG к токсоплазме IgG токсоплазмоз Toxoplasma IgG Toxoplasma IgG antibodies Toxoplasma serology IgG" data-letter="А"><a href="ru/toxo-igg.ru.html">Антитела IgG к Toxoplasma gondii</a></li>
<li data-k="Антитела IgG к деамидированным пептидам глиадина Тесты DGP‑IgG (деамидированные глиадиновые пептиды IgG) DGP IgG Тесты DGP‑IgG" data-letter="А"><a href="ru/dgp-igg.ru.html">Антитела IgG к деамидированным пептидам глиадина</a></li>
<li data-k="Антитела IgM к Coccidioides IgM к Coccidioides Coccidioides IgM serology Серология IgM к Coccidioides" data-letter="А"><a href="ru/coccidioides-igm.ru.html">Антитела IgM к Coccidioides</a></li>
<li data-k="Антитела IgM к Toxoplasma gondii IgM к Toxoplasma gondii IgM к токсоплазме IgM токсоплазмоз Toxoplasma IgM" data-letter="А"><a href="ru/toxo-igm.ru.html">Антитела IgM к Toxoplasma gondii</a></li>
<li data-k="Антитела IgM к цитомегаловирусу Серологический тест на IgM к цитомегаловирусу CMV IgM CMV IgM serology CMV IgM антитела Серология CMV IgM" data-letter="А"><a href="ru/cmv-igm.ru.html">Антитела IgM к цитомегаловирусу</a></li>
<li data-k="Антитела IgM/IgG к вирусу (ИФА) IgM/IgG ELISA (антитела к вирусу) Viral IgM/IgG ELISA" data-letter="А"><a href="ru/viral-igm-igg-elisa.ru.html">Антитела IgM/IgG к вирусу (ИФА)</a></li>
<li data-k="Антитела IgM/IgG к вирусу денге Серологический тест на IgM/IgG денге Dengue IgM IgG serology тест на IgM/IgG денге" data-letter="А"><a href="ru/dengue-igm-igg.ru.html">Антитела IgM/IgG к вирусу денге</a></li>
<li data-k="Антитела в сыворотке и ликворе" data-letter="А"><a href="ru/antibodies-serum-csf.ru.html">Антитела в сыворотке и ликворе</a></li>
<li data-k="Антитела к 21‑гидроксилазе 21‑Hydroxylase antibodies Anti-21-hydroxylase antibodies антитела к 21‑гидроксилазе" data-letter="А"><a href="ru/anti-21-hydroxylase.ru.html">Антитела к 21‑гидроксилазе</a></li>
<li data-k="Антитела к B. pertussis (IgG/IgA) Серологический тест на антитела к B. pertussis (IgG/IgA) Pertussis serology IgG/IgA" data-letter="А"><a href="ru/pertussis-sero.ru.html">Антитела к B. pertussis (IgG/IgA)</a></li>
<li data-k="Антитела к GAD GAD‑антитела" data-letter="А"><a href="ru/gad-ab.ru.html">Антитела к GAD</a></li>
<li data-k="Антитела к HBcAg суммарные (anti-HBc) anti-HBc total Anti-HBc total HBc total antibodies anti-HBc" data-letter="А"><a href="ru/hbc-total.ru.html">Антитела к HBcAg суммарные (anti-HBc)</a></li>
<li data-k="Антитела к HBeAg (anti-HBe) anti-HBe Anti-HBe HBeAb" data-letter="А"><a href="ru/hbe-antibody.ru.html">Антитела к HBeAg (anti-HBe)</a></li>
<li data-k="Антитела к HBsAg (anti-HBs) anti-HBs Anti-HBs HBsAb" data-letter="А"><a href="ru/hbs-antibody.ru.html">Антитела к HBsAg (anti-HBs)</a></li>
<li data-k="Антитела к Histoplasma (иммунодиффузия, РСК) Histoplasma antibodies (immunodiffusion, complement fixation) Histoplasma antibodies Histoplasma serology" data-letter="А"><a href="ru/histo-antibodies.ru.html">Антитела к Histoplasma (иммунодиффузия, РСК)</a></li>
<li data-k="Антитела к IA-2 IA‑2 антитела" data-letter="А"><a href="ru/ia2-ab.ru.html">Антитела к IA-2</a></li>
<li data-k="Антитела к LPA, APOB, APOA1 LPA/APOB/APOA1 antibodies Антитела к LPA, APOB, APOA1 (для оценки риска сосудистых осложнений)" data-letter="А"><a href="ru/lpa-apob-apoa1-ab.ru.html">Антитела к LPA, APOB, APOA1</a></li>
<li data-k="Антитела к LRP4 LRP4 antibodies" data-letter="А"><a href="ru/lrp4-ab.ru.html">Антитела к LRP4</a></li>
<li data-k="Антитела к MOG Anti‑MOG antibodies MOG" data-letter="А"><a href="ru/mog-ab.ru.html">Антитела к MOG</a></li>
<li data-k="Антитела к MuSK anti-MuSK" data-letter="А"><a href="ru/anti-musk.ru.html">Антитела к MuSK</a></li>
<li data-k="Антитела к NMDA‑рецептору в крови/CSF NMDA receptor antibodies" data-letter="А"><a href="ru/nmda-receptor-ab.ru.html">Антитела к NMDA‑рецептору в крови/CSF</a></li>
<li data-k="Антитела к PF4 Anti‑PF4 antibodies PF4 antibodies anti‑PF4 antibodies" data-letter="А"><a href="ru/anti-pf4.ru.html">Антитела к PF4</a></li>
<li data-k="Антитела к VZV IgM/IgG VZV IgG VZV IgM VZV antibodies" data-letter="А"><a href="ru/vzv-ab.ru.html">Антитела к VZV IgM/IgG</a></li>
<li data-k="Антитела к ZnT8 ZnT8 антитела" data-letter="А"><a href="ru/znt8-ab.ru.html">Антитела к ZnT8</a></li>
<li data-k="Антитела к адено‑ассоциированному вектору AAV9 AAV9 antibodies Anti‑AAV9 Антитела к AAV9" data-letter="А"><a href="ru/aav9-ab.ru.html">Антитела к адено‑ассоциированному вектору AAV9</a></li>
<li data-k="Антитела к аквапорину‑4 AQP4 Anti‑AQP4 antibodies Антитела к аквапорину‑4 (AQP4)" data-letter="А"><a href="ru/aqp4-ab.ru.html">Антитела к аквапорину‑4</a></li>
<li data-k="Антитела к вирусу гепатита B Тест на антитела к гепатиту B Hepatitis B antibody test Тест на гепатит B" data-letter="А"><a href="ru/hepatitis-b-ab.ru.html">Антитела к вирусу гепатита B</a></li>
<li data-k="Антитела к вирусу гепатита C Hepatitis C antibodies Гепатит C антитела" data-letter="А"><a href="ru/hcv-ab.ru.html">Антитела к вирусу гепатита C</a></li>
<li data-k="Антитела к вирусу гепатита C Тест на антитела к гепатиту C Hepatitis C antibody test Тест на гепатит C" data-letter="А"><a href="ru/hepatitis-c-ab.ru.html">Антитела к вирусу гепатита C</a></li>
<li data-k="Антитела к вирусу гепатита D (anti-HDV) anti-HDV Anti-HDV HDV antibodies" data-letter="А"><a href="ru/hdv-antibody.ru.html">Антитела к вирусу гепатита D (anti-HDV)</a></li>
<li data-k="Антитела к вирусу Западного Нила Серологический тест на антитела к вирусу Западного Нила West Nile virus antibodies test тест на антитела к вирусу Западного Нила" data-letter="А"><a href="ru/west-nile-ab.ru.html">Антитела к вирусу Западного Нила</a></li>
<li data-k="Антитела к вирусу Эбола Тест на антитела Ebola Ebola antibody test" data-letter="А"><a href="ru/ebola-ig.ru.html">Антитела к вирусу Эбола</a></li>
<li data-k="Антитела к ВИЧ (ИФА, экспресс-тест) Тест на ВИЧ (ELISA/быстрый) HIV ELISA Rapid HIV test Тест на ВИЧ (ELISA/быстрый тест)" data-letter="А"><a href="ru/hiv-elisa.ru.html">Антитела к ВИЧ (ИФА, экспресс-тест)</a></li>
<li data-k="Антитела к ВЭБ: VCA IgM EBV VCA IgM EBV VCA IgM antibodies Вирус Эпштейна VCA IgM Серологический тест VCA IgM к ЭБВ" data-letter="А"><a href="ru/ebv-vca-igm.ru.html">Антитела к ВЭБ: VCA IgM</a></li>
<li data-k="Антитела к десмоглеину-1 и десмоглеину-3 (ИФА) ИФА на антитела к Дсг-1 и Дсг-3" data-letter="А"><a href="ru/dsg1-dsg3-elisa.ru.html">Антитела к десмоглеину-1 и десмоглеину-3 (ИФА)</a></li>
<li data-k="Антитела к дифтерийному анатоксину Определение антител к дифтерийному анатоксу" data-letter="А"><a href="ru/dpt-antibody.ru.html">Антитела к дифтерийному анатоксину</a></li>
<li data-k="Антитела к париетальным клеткам и внутреннему фактору Антитела к парietal cells и внутреннему фактору Anti‑intrinsic factor antibodies Anti‑parietal cell antibodies" data-letter="А"><a href="ru/parietal-cell-antibodies.ru.html">Антитела к париетальным клеткам и внутреннему фактору</a></li>
<li data-k="Антитела к плакинам (энвоплакин, периплакин)" data-letter="А"><a href="ru/plakin-ab.ru.html">Антитела к плакинам (энвоплакин, периплакин)</a></li>
<li data-k="Антитела к рецепторам ацетилхолина (AChR) AChR antibodies" data-letter="А"><a href="ru/achr-ab.ru.html">Антитела к рецепторам ацетилхолина (AChR)</a></li>
<li data-k="Антитела к рецептору ТТГ (TRAb) TRAb TRAb (антитела к рецептору ТТГ) TSH receptor antibodies Thyrotropin receptor antibodies Антитела к ТТГ рецептору" data-letter="А"><a href="ru/trab.ru.html">Антитела к рецептору ТТГ (TRAb)</a></li>
<li data-k="Антитела к ТГ Anti-TG антитела к ТГ" data-letter="А"><a href="ru/anti-tg.ru.html">Антитела к ТГ</a></li>
<li data-k="Антитела к тиреоглобулину - АТ-ТГ AT-TG" data-letter="А"><a href="ru/antibodies-to-thyroglobulin-at-tg.ru.html">Антитела к тиреоглобулину - АТ-ТГ</a></li>
<li data-k="Антитела к тиреопероксидазе (ТПО) ANTI_TPO Anti-TPO Anti‑TPO TPO antibodies Анти-ТПО Антитела к ТПО Анти‑ТПО антитела к ТПО антитела к ТПО (anti‑TPO)" data-letter="А"><a href="ru/anti-tpo.ru.html">Антитела к тиреопероксидазе (ТПО)</a></li>
<li data-k="Антитела к тканевой трансглутаминазе (anti-tTG) anti-tTG" data-letter="А"><a href="ru/anti-ttg.ru.html">Антитела к тканевой трансглутаминазе (anti-tTG)</a></li>
<li data-k="Антитела к тканевой трансглутаминазе IgA Anti‑tTG IgA anti‑tTG IgA tTG IgA Антитела к тканевой трансглутаминазе (IgA) Антитела к тканевой трансглутаминазе IgA (tTG IgA) Скрининг целиакии (tTG IgA) ТТГ‑IgA (tTG‑IgA) Тканевая трансглутаминаза IgA" data-letter="А"><a href="ru/ttg-iga.ru.html">Антитела к тканевой трансглутаминазе IgA</a></li>
<li data-k="Антитела к хламидии (IgG/IgM) Chlamydia antibodies Антитела к хламидиям в крови" data-letter="А"><a href="ru/chlamydia-ab.ru.html">Антитела к хламидии (IgG/IgM)</a></li>
<li data-k="Антитела к циклическому цитруллинированному пептиду (ACPA) Анти‑циклический цитрулированный пептид (ACPA) ACPA (анти-циклический цитрулированный пептид) Anti‑CCP" data-letter="А"><a href="ru/acpa.ru.html">Антитела к циклическому цитруллинированному пептиду (ACPA)</a></li>
<li data-k="Антитела к эндомизию (EMA) Endomysium antibodies" data-letter="А"><a href="ru/ema.ru.html">Антитела к эндомизию (EMA)</a></li>
<li data-k="Антитромбин III" data-letter="А"><a href="ru/antithrombin.ru.html">Антитромбин III</a></li>
<li data-k="Антифосфолипидные антитела (LAC, aCL, anti‑β2GP1) LAC aCL anti‑β2GP1 aβ2GP1 Антифосфолипидные антитела (LAC, aCL, anti-β2GP1) Антифосфолипидные антитела (ЛА, аКЛ, аβ2ГПИ)" data-letter="А"><a href="ru/apl.ru.html">Антифосфолипидные антитела (LAC, aCL, anti‑β2GP1)</a></li>
<li data-k="Анти‑C1q антитела Anti-C1q Anti‑C1q" data-letter="А"><a href="ru/anti-c1q.ru.html">Анти‑C1q антитела</a></li>
<li data-k="Анти‑dsDNA антитела Anti-dsDNA Anti-dsDNA antibodies Anti‑dsDNA" data-letter="А"><a href="ru/anti-dsdna.ru.html">Анти‑dsDNA антитела</a></li>
<li data-k="Анти‑GBM антитела Anti-GBM antibodies" data-letter="А"><a href="ru/anti-gbm.ru.html">Анти‑GBM антитела</a></li>
<li data-k="Анти‑HMGCR anti‑HMGCR antibody анти‑HMGCR" data-letter="А"><a href="ru/anti-hmgcr.ru.html">Анти‑HMGCR</a></li>
<li data-k="Анти‑La/SSB Anti-La Anti-La/SSB SSB SSB antibodies Антитела к La/SSB" data-letter="А"><a href="ru/anti-la-ssb.ru.html">Анти‑La/SSB</a></li>
<li data-k="Анти‑MDA5 anti‑MDA5 antibody анти‑MDA5" data-letter="А"><a href="ru/anti-mda5.ru.html">Анти‑MDA5</a></li>
<li data-k="Анти‑Mi‑2 anti‑Mi‑2 antibody анти‑Mi‑2" data-letter="А"><a href="ru/anti-mi2.ru.html">Анти‑Mi‑2</a></li>
<li data-k="Анти‑NXP2 anti‑NXP2 antibody анти‑NXP2" data-letter="А"><a href="ru/anti-nxp2.ru.html">Анти‑NXP2</a></li>
<li data-k="Анти‑PLA2R антитела Anti-PLA2R antibodies" data-letter="А"><a href="ru/anti-pla2r.ru.html">Анти‑PLA2R антитела</a></li>
<li data-k="Анти‑PM/Scl anti‑PM/Scl antibody анти‑PM/Scl" data-letter="А"><a href="ru/anti-pmscl.ru.html">Анти‑PM/Scl</a></li>
<li data-k="Анти‑RNA полимераза III антитела Anti‑RNA polymerase III antibodies" data-letter="А"><a href="ru/anti-rna-polymerase-iii.ru.html">Анти‑RNA полимераза III антитела</a></li>
<li data-k="Анти‑Ro/SSA Anti-Ro Anti-Ro/SSA SSA SSA antibodies Антитела к Ro/SSA" data-letter="А"><a href="ru/anti-ro-ssa.ru.html">Анти‑Ro/SSA</a></li>
<li data-k="Анти‑Sm антитела Anti-Sm Anti‑Sm" data-letter="А"><a href="ru/anti-sm.ru.html">Анти‑Sm антитела</a></li>
<li data-k="Анти‑SRP anti‑SRP antibody анти‑SRP" data-letter="А"><a href="ru/anti-srp.ru.html">Анти‑SRP</a></li>
<li data-k="Анти‑TIF1‑γ anti‑TIF1‑γ antibody анти‑TIF1‑γ" data-letter="А"><a href="ru/anti-tif1g.ru.html">Анти‑TIF1‑γ</a></li>
<li data-k="Анти‑Xa Anti-Xa anti-Xa anti‑Xa activity" data-letter="А"><a href="ru/anti-xa.ru.html">Анти‑Xa</a></li>
<li data-k="Анти‑центромерные антитела Anti‑centromere antibodies" data-letter="А"><a href="ru/anti-centromere.ru.html">Анти‑центромерные антитела</a></li>
<li data-k="АпоА1 / АпоB соотношение ApoA1 / ApoB ratio" data-letter="А"><a href="ru/apoa1.ru.html">АпоА1 / АпоB соотношение</a></li>
<li data-k="Аспартатаминотрансфераза (АСТ) AST" data-letter="А"><a href="ru/ast.ru.html">Аспартатаминотрансфераза (АСТ)</a></li>
<li data-k="Аутоантитела к GAD65, IA‑2, ZnT8, инсулин Diabetes autoantibodies Аутоантитела к GAD65, IA-2, ZnT8, инсулин аутоантитела (GAD65, IA‑2, ZnT8)" data-letter="А"><a href="ru/diabetes-autoab.ru.html">Аутоантитела к GAD65, IA‑2, ZnT8, инсулин</a></li>
<li data-k="Аутоиммунный скрининг (АНФ, анти-ТПО и др.) Автоиммунный скрининг (ANA, анти‑ТPO и др.) ANA panel autoimmune screen" data-letter="А"><a href="ru/autoimmune-screening.ru.html">Аутоиммунный скрининг (АНФ, анти-ТПО и др.)</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Базофилы (BASO) Basophils" data-letter="Б"><a href="ru/baso-pct.ru.html">Базофилы (BASO)</a></li>
<li data-k="Бактерии в моче (общий анализ)" data-letter="Б"><a href="ru/u-bact.ru.html">Бактерии в моче (общий анализ)</a></li>
<li data-k="Бактериологический посев Bacterial culture bacterial culture Посев бактерий Посев материала на бактериальный рост Посев на бактерии Посев на питательные среды" data-letter="Б"><a href="ru/bacterial-culture.ru.html">Бактериологический посев</a></li>
<li data-k="Бактериологический посев бубона bubo culture" data-letter="Б"><a href="ru/bubon-culture.ru.html">Бактериологический посев бубона</a></li>
<li data-k="Бактериологический посев из влагалища/мочи" data-letter="Б"><a href="ru/vaginal-urine-culture.ru.html">Бактериологический посев из влагалища/мочи</a></li>
<li data-k="Белок 14‑3‑3 в спинномозговой жидкости 14‑3‑3 protein CSF Белок 14-3-3 (ликвор)" data-letter="Б"><a href="ru/protein-14-3-3-csf.ru.html">Белок 14‑3‑3 в спинномозговой жидкости</a></li>
<li data-k="Белок MIA (melanoma inhibitory activity) Melanoma inhibitory activity (MIA) MIA MIA (melanoma inhibitory activity)" data-letter="Б"><a href="ru/mia.ru.html">Белок MIA (melanoma inhibitory activity)</a></li>
<li data-k="Белок S100 S100 протеин S100 protein" data-letter="Б"><a href="ru/s100.ru.html">Белок S100</a></li>
<li data-k="Белок Бенса-Джонса Белок Бенса Джонса Bence Jones protein" data-letter="Б"><a href="ru/bence-jones.ru.html">Белок Бенса-Джонса</a></li>
<li data-k="Белок в моче U_PROTEIN U_PROTEIN (протеинурия)" data-letter="Б"><a href="ru/u-protein.ru.html">Белок в моче</a></li>
<li data-k="Белок в плевральной жидкости Протеин в плевральной жидкости" data-letter="Б"><a href="ru/protein-pleural.ru.html">Белок в плевральной жидкости</a></li>
<li data-k="Белок в спинномозговой жидкости Протеин в спинномозговой жидкости CSF protein CSF белок CSF протеин Cerebrospinal fluid protein Протеин ССЖ" data-letter="Б"><a href="ru/csf-protein.ru.html">Белок в спинномозговой жидкости</a></li>
<li data-k="Белок в суточной моче" data-letter="Б"><a href="ru/u24-protein.ru.html">Белок в суточной моче</a></li>
<li data-k="Бензодиазепины в моче Urine benzodiazepines Анализ мочи на бензодиазепины" data-letter="Б"><a href="ru/benzodiazepines-urine.ru.html">Бензодиазепины в моче</a></li>
<li data-k="Бензоилэкгонин в моче Benzoylecgonine urine" data-letter="Б"><a href="ru/benzoylec-guine-urine.ru.html">Бензоилэкгонин в моче</a></li>
<li data-k="Бета-2-трансферрин в выделениях Анализ выделений на бета-2-трансферрин Beta-2 transferrin analysis Тест на бета‑2‑трансферрин анализ выделений на бета-2-трансферрин" data-letter="Б"><a href="ru/beta2-transferrin.ru.html">Бета-2-трансферрин в выделениях</a></li>
<li data-k="Бикарбонат Bicarbonate CO2 HCO3- bicarbonate" data-letter="Б"><a href="ru/bicarbonate.ru.html">Бикарбонат</a></li>
<li data-k="Билирубин непрямой, общий, прямой Билирубин" data-letter="Б"><a href="ru/dbil.ru.html">Билирубин непрямой, общий, прямой</a></li>
<li data-k="Биопсия кости с посевом" data-letter="Б"><a href="ru/bone-biopsy-culture.ru.html">Биопсия кости с посевом</a></li>
<li data-k="Биопсия/гистология удалённой железы Gland biopsy histology" data-letter="Б"><a href="ru/gland-biopsy-histo.ru.html">Биопсия/гистология удалённой железы</a></li>
<li data-k="Бласты в мазке крови" data-letter="Б"><a href="ru/blood-blasts.ru.html">Бласты в мазке крови</a></li>
<li data-k="Быстрый тест на антиген малярии Malaria rapid test RDT malaria тест на малярию (RDT)" data-letter="Б"><a href="ru/malaria-rdt.ru.html">Быстрый тест на антиген малярии</a></li>
<li data-k="Быстрый уреазный тест (биоптат) Биопсия с быстрым уреазным тестом Rapid urease test" data-letter="Б"><a href="ru/rapid-urease-biopsy.ru.html">Быстрый уреазный тест (биоптат)</a></li>
</ul></div>
<div class="ed-group" data-letter="В"><h3 id="l-%D0%92">В</h3>
<ul>
<li data-k="Вестерн‑блот белка ATM и киназная активность Вестерн-блот белка ATM и киназная активность" data-letter="В"><a href="ru/atm-western-blot.ru.html">Вестерн‑блот белка ATM и киназная активность</a></li>
<li data-k="Вирусная нагрузка ВИЧ (РНК) Вирусная нагрузка HIV (RNA) HIV RNA HIV RNA copies HIV RNA viral load HIV viral load Вирусная нагрузка (HIV RNA) Вирусная нагрузка HIV RNA" data-letter="В"><a href="ru/hiv-rna-vl.ru.html">Вирусная нагрузка ВИЧ (РНК)</a></li>
<li data-k="Вирусное секвенирование" data-letter="В"><a href="ru/viral-sequencing.ru.html">Вирусное секвенирование</a></li>
<li data-k="Витамин B1 - тиамин Thiamine" data-letter="В"><a href="ru/thiamine.ru.html">Витамин B1 - тиамин</a></li>
<li data-k="Витамин B12 (цианокобаламин) Витамин B12" data-letter="В"><a href="ru/b12.ru.html">Витамин B12 (цианокобаламин)</a></li>
<li data-k="Витамин B₆ (пиридоксин) Витамин B₆" data-letter="В"><a href="ru/vitamin-b6-pyridoxine.ru.html">Витамин B₆ (пиридоксин)</a></li>
<li data-k="Витамин D суммарный Витамин D" data-letter="В"><a href="ru/vitd.ru.html">Витамин D суммарный</a></li>
<li data-k="Витамин E" data-letter="В"><a href="ru/vitamin-e.ru.html">Витамин E</a></li>
<li data-k="ВИЧ, сифилис, гепатиты B и C (панель) Анализы на ВИЧ, сифилис, гепатиты B и C HIV, syphilis, HBV, HCV panel" data-letter="В"><a href="ru/hiv-syphilis-hbv-hcv-panel.ru.html">ВИЧ, сифилис, гепатиты B и C (панель)</a></li>
<li data-k="ВИЧ: антиген и антитела Anti‑HIV HIV HIV antibodies HIV antibody test HIV status HIV test HIV тест ВИЧ ВИЧ тест ВИЧ-антитела ВИЧ‑статус ВИЧ‑тест" data-letter="В"><a href="ru/hiv.ru.html">ВИЧ: антиген и антитела</a></li>
<li data-k="ВПЧ / p16 тест HPV/p16" data-letter="В"><a href="ru/hpv-p16.ru.html">ВПЧ / p16 тест</a></li>
<li data-k="ВЭБ: ПЦР и серология EBV PCR/серология EBV PCR EBV serology" data-letter="В"><a href="ru/ebv-pcr-serum.ru.html">ВЭБ: ПЦР и серология</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Газ в моче (пневматурия) Тест на наличие газа в моче (пневмурия)" data-letter="Г"><a href="ru/urine-gas.ru.html">Газ в моче (пневматурия)</a></li>
<li data-k="Газовый анализ артериальной крови ABG ABG (артериальная кровь: pH, PaO2, PaCO2) Arterial Blood Gas Arterial blood gas Артериальный газовый анализ (pO2, pCO2) Газы артериальной крови артериальная газометрия (pO2, pCO2, pH) артериальная кровь газовый анализ артериальной крови (PaO₂, PaCO₂, pH)" data-letter="Г"><a href="ru/abg.ru.html">Газовый анализ артериальной крови</a></li>
<li data-k="Галактоманнан в бронхоальвеолярном лаваже" data-letter="Г"><a href="ru/galactomannan-bal.ru.html">Галактоманнан в бронхоальвеолярном лаваже</a></li>
<li data-k="Галактоманнан в сыворотке" data-letter="Г"><a href="ru/galactomannan-serum.ru.html">Галактоманнан в сыворотке</a></li>
<li data-k="Гамма-глутамилтрансфераза Гамма-ГТ" data-letter="Г"><a href="ru/ggt.ru.html">Гамма-глутамилтрансфераза</a></li>
<li data-k="Гаптоглобин Haptoglobin" data-letter="Г"><a href="ru/hapto.ru.html">Гаптоглобин</a></li>
<li data-k="Гастрин gastrin Тест на гастрин в крови гастрин" data-letter="Г"><a href="ru/gastrin.ru.html">Гастрин</a></li>
<li data-k="Гематокрит (Hct) Hematocrit" data-letter="Г"><a href="ru/hct.ru.html">Гематокрит (Hct)</a></li>
<li data-k="Гемоглобин Hemoglobin" data-letter="Г"><a href="ru/hgb.ru.html">Гемоглобин</a></li>
<li data-k="Гемоглобин в моче Гемоглобинурия (анализ мочи)" data-letter="Г"><a href="ru/urine-hgb.ru.html">Гемоглобин в моче</a></li>
<li data-k="Гемоглобин крови плода (кордоцентез) Гемоглобин плода (кордоцентез) Кордоцентез: гемоглобин плода Fetal blood hemoglobin" data-letter="Г"><a href="ru/fetal-hgb.ru.html">Гемоглобин крови плода (кордоцентез)</a></li>
<li data-k="Генетическая панель (цистинурия, гипероксалурия) Cystinuria and hyperoxaluria genetic panel" data-letter="Г"><a href="ru/cystinuria-hyperoxaluria-panel.ru.html">Генетическая панель (цистинурия, гипероксалурия)</a></li>
<li data-k="Генетическая панель недостаточности костного мозга" data-letter="Г"><a href="ru/bmf-panel.ru.html">Генетическая панель недостаточности костного мозга</a></li>
<li data-k="Генетический анализ (ENG, ACVRL1, SMAD4, RASA1)" data-letter="Г"><a href="ru/genetic-panel-hht.ru.html">Генетический анализ (ENG, ACVRL1, SMAD4, RASA1)</a></li>
<li data-k="Генетический анализ G6PD" data-letter="Г"><a href="ru/g6pd-genotype.ru.html">Генетический анализ G6PD</a></li>
<li data-k="Генетический анализ MC4R, LEP, POMC Генетическое тестирование MC4R, лептин, POMC MC4R, leptin, POMC panel генетическое тестирование (MC4R, лептин, POMC)" data-letter="Г"><a href="ru/mc4r-leptin-pomc-panel.ru.html">Генетический анализ MC4R, LEP, POMC</a></li>
<li data-k="Генетический маркер HLA‑C*06:02 генетический маркер HLA‑C*06:02" data-letter="Г"><a href="ru/hla-c0602.ru.html">Генетический маркер HLA‑C*06:02</a></li>
<li data-k="Генетический микроматричный анализ" data-letter="Г"><a href="ru/microarray-analysis.ru.html">Генетический микроматричный анализ</a></li>
<li data-k="Генетический скрининг (панель каналопатий и кардиомиопатий) Channelopathy and cardiomyopathy panel" data-letter="Г"><a href="ru/channelopathy-cardiomyopathy-panel.ru.html">Генетический скрининг (панель каналопатий и кардиомиопатий)</a></li>
<li data-k="Генетический тест (расширенная панель) Генетический тест (массивный панель) GENETIC_PANEL Genetic panel Генетическое обследование (микроматрица, тесты на синдромы)" data-letter="Г"><a href="ru/genetic-panel.ru.html">Генетический тест (расширенная панель)</a></li>
<li data-k="Генетический тест ATP7B ATP7B genetic test" data-letter="Г"><a href="ru/atp7b-genetic.ru.html">Генетический тест ATP7B</a></li>
<li data-k="Генетический тест BRCA1/BRCA2 BRCA1/2 BRCA1/2 genetic test BRCA1/2 testing BRCA1/2 генетический тест BRCA1/BRCA2 генетический тест Генетическое тестирование BRCA1/2" data-letter="Г"><a href="ru/brca1-brca2.ru.html">Генетический тест BRCA1/BRCA2</a></li>
<li data-k="Генетический тест BRCA2 и других генов репарации ДНК генетический тест BRCA2 и других генов репарации ДНК" data-letter="Г"><a href="ru/brca2-dna-repair-genes.ru.html">Генетический тест BRCA2 и других генов репарации ДНК</a></li>
<li data-k="Генетический тест CDKN2A" data-letter="Г"><a href="ru/cdkn2a-mut.ru.html">Генетический тест CDKN2A</a></li>
<li data-k="Генетический тест CFTR CFTR DNA test CFTR analysis CFTR genetic test CFTR mutation analysis CFTR генетический тест cystic fibrosis genetic test Генетический анализ CFTR Тест на муковисцидоз (генетика)" data-letter="Г"><a href="ru/cftr-genetic.ru.html">Генетический тест CFTR</a></li>
<li data-k="Генетический тест COL1A1/COL1A2 и др. COL1A1/ COL1A2 panel Генетический тест COL1A1/COL1A2 и др" data-letter="Г"><a href="ru/col1a1-col1a2-panel.ru.html">Генетический тест COL1A1/COL1A2 и др.</a></li>
<li data-k="Генетический тест DMD (MLPA/секвенирование) DMD genetic test" data-letter="Г"><a href="ru/dmd-genetic.ru.html">Генетический тест DMD (MLPA/секвенирование)</a></li>
<li data-k="Генетический тест FXN (повторы GAA)" data-letter="Г"><a href="ru/fxn-gaa-repeats.ru.html">Генетический тест FXN (повторы GAA)</a></li>
<li data-k="Генетический тест GJB2 GJB2 genetic test" data-letter="Г"><a href="ru/gjb2-genetic.ru.html">Генетический тест GJB2</a></li>
<li data-k="Генетический тест HLA‑B*57:01 HLA B*5701 typing HLA-B*5701" data-letter="Г"><a href="ru/hla-b5701.ru.html">Генетический тест HLA‑B*57:01</a></li>
<li data-k="Генетический тест LCT‑13910 (C/C) C/C LCT‑13910" data-letter="Г"><a href="ru/lct-13910.ru.html">Генетический тест LCT‑13910 (C/C)</a></li>
<li data-k="Генетический тест RET" data-letter="Г"><a href="ru/ret-genetic.ru.html">Генетический тест RET</a></li>
<li data-k="Генетический тест на GNPTAB, GNPTG, NAGPA, AP4E1" data-letter="Г"><a href="ru/gnptab-gnptg-nagpa-ap4e1-panel.ru.html">Генетический тест на GNPTAB, GNPTG, NAGPA, AP4E1</a></li>
<li data-k="Генетический тест на NF1" data-letter="Г"><a href="ru/nf1-mut.ru.html">Генетический тест на NF1</a></li>
<li data-k="Генетический тест на аллель HLA‑B*15:02 HLA-B*15:02 HLA‑B*15:02 HLA‑B1502" data-letter="Г"><a href="ru/hla-b1502.ru.html">Генетический тест на аллель HLA‑B*15:02</a></li>
<li data-k="Генетический тест на гены HBB, HBA1, HBA2 Hemoglobin gene panel Генетический тест HBB, HBA1, HBA2 Тест HBB HBA1 HBA2" data-letter="Г"><a href="ru/hemoglobin-gene-panel.ru.html">Генетический тест на гены HBB, HBA1, HBA2</a></li>
<li data-k="Генетический тест на метаболизм фолатов Folate" data-letter="Г"><a href="ru/genetic-test-for-folate-metabolism.ru.html">Генетический тест на метаболизм фолатов</a></li>
<li data-k="Генетический тест на мутации филаггрина filaggrin mutation test генетический тест на мутации филаггрина" data-letter="Г"><a href="ru/filaggrin-mutation.ru.html">Генетический тест на мутации филаггрина</a></li>
<li data-k="Генетический тест на мутацию GNAQ" data-letter="Г"><a href="ru/gnaq-mut.ru.html">Генетический тест на мутацию GNAQ</a></li>
<li data-k="Генетический тест на мутацию NRAS" data-letter="Г"><a href="ru/nras-mut.ru.html">Генетический тест на мутацию NRAS</a></li>
<li data-k="Генетический тест на наследственные тромбофилии (фактор V Leiden, протромбин G20210A) Thrombophilia genetic panel V Leiden and prothrombin G20210A test" data-letter="Г"><a href="ru/thrombophilia-genetic-panel.ru.html">Генетический тест на наследственные тромбофилии (фактор V Leiden, протромбин G20210A)</a></li>
<li data-k="Генетическое исследование ANKH ANKH gene test" data-letter="Г"><a href="ru/ankh-gene-test.ru.html">Генетическое исследование ANKH</a></li>
<li data-k="Генетическое исследование TSC1/TSC2 TSC1 TSC2 panel Tuberous sclerosis genetic test" data-letter="Г"><a href="ru/tsc-genetic-panel.ru.html">Генетическое исследование TSC1/TSC2</a></li>
<li data-k="Генетическое исследование гена ATM (секвенирование, делеции)" data-letter="Г"><a href="ru/atm-gene-test.ru.html">Генетическое исследование гена ATM (секвенирование, делеции)</a></li>
<li data-k="Генетическое исследование гена PAH PAH gene analysis генетическое исследование гена PAH" data-letter="Г"><a href="ru/pah-gene.ru.html">Генетическое исследование гена PAH</a></li>
<li data-k="Генетическое тестирование DNA test Genetic test генетический тест генетическое тестирование" data-letter="Г"><a href="ru/genetic-test.ru.html">Генетическое тестирование</a></li>
<li data-k="Генетическое тестирование (C9orf72, GRN, MAPT) Neurodegeneration genetic panel" data-letter="Г"><a href="ru/genetic-nd-panel.ru.html">Генетическое тестирование (C9orf72, GRN, MAPT)</a></li>
<li data-k="Генетическое тестирование (C9orf72, SOD1, TARDBP, FUS) ALS gene panel" data-letter="Г"><a href="ru/genetic-als-panel.ru.html">Генетическое тестирование (C9orf72, SOD1, TARDBP, FUS)</a></li>
<li data-k="Генетическое тестирование (CFH, ARMS2/HTRA1) CFH ARMS2 HTRA1 genetic test" data-letter="Г"><a href="ru/cfh-arms2-htra1-genetic-test.ru.html">Генетическое тестирование (CFH, ARMS2/HTRA1)</a></li>
<li data-k="Генетическое тестирование (GBA1, LRRK2, PRKN) Parkinson disease gene panel" data-letter="Г"><a href="ru/genetic-parkinson-panel.ru.html">Генетическое тестирование (GBA1, LRRK2, PRKN)</a></li>
<li data-k="Генетическое тестирование (LDLR, APOB, PCSK9) Familial hypercholesterolemia genetic panel" data-letter="Г"><a href="ru/genetic-fh-panel.ru.html">Генетическое тестирование (LDLR, APOB, PCSK9)</a></li>
<li data-k="Генетическое тестирование (PRSS1, SPINK1, CFTR, CTRC) Genetic panel PRSS1 SPINK1 CFTR CTRC" data-letter="Г"><a href="ru/genetic-panel-prss1-spink1-cftr-ctrc.ru.html">Генетическое тестирование (PRSS1, SPINK1, CFTR, CTRC)</a></li>
<li data-k="Генетическое тестирование (панель GJB2) Генетическое тестирование (GJB2 панель)" data-letter="Г"><a href="ru/gjb2-panel.ru.html">Генетическое тестирование (панель GJB2)</a></li>
<li data-k="Генетическое тестирование (секвенирование панелей генов) Genetic sequencing panel" data-letter="Г"><a href="ru/genetic-sequencing-panel.ru.html">Генетическое тестирование (секвенирование панелей генов)</a></li>
<li data-k="Генетическое тестирование CACNA1A, ATP1A2, SCN1A migraine gene panel Генетическое тестирование (CACNA1A, ATP1A2, SCN1A)" data-letter="Г"><a href="ru/cacna1a-atp1a2-scn1a-panel.ru.html">Генетическое тестирование CACNA1A, ATP1A2, SCN1A</a></li>
<li data-k="Генетическое тестирование F8/F9 F8/F9 genetic test Hemophilia gene panel" data-letter="Г"><a href="ru/genetic-f8-f9.ru.html">Генетическое тестирование F8/F9</a></li>
<li data-k="Генетическое тестирование FBN1 FBN1 gene test" data-letter="Г"><a href="ru/fbn1-genetic.ru.html">Генетическое тестирование FBN1</a></li>
<li data-k="Генетическое тестирование FGFR3 FGFR3 генетический тест FGFR3 genetic test" data-letter="Г"><a href="ru/fgfr3-genetic-test.ru.html">Генетическое тестирование FGFR3</a></li>
<li data-k="Генетическое тестирование MECP2 MECP2 deletion/duplication analysis MECP2 genetic testing (sequencing, deletion/duplication) MECP2 sequencing" data-letter="Г"><a href="ru/mecp2-genetic.ru.html">Генетическое тестирование MECP2</a></li>
<li data-k="Генетическое тестирование MODY" data-letter="Г"><a href="ru/mody-genetic-test.ru.html">Генетическое тестирование MODY</a></li>
<li data-k="Генетическое тестирование NF1, NF2 и SPRED1 NF1/NF2/SPRED1 panel Генетическое тестирование NF1/NF2/SPRED1" data-letter="Г"><a href="ru/nf1-nf2-spred1-panel.ru.html">Генетическое тестирование NF1, NF2 и SPRED1</a></li>
<li data-k="Генетическое тестирование PALB2 и других генов PALB2 Генетическое тестирование PALB2 и др" data-letter="Г"><a href="ru/palb2-genetic.ru.html">Генетическое тестирование PALB2 и других генов</a></li>
<li data-k="Генетическое тестирование PKD1/PKD2 PKD1 PKD2 genetic test" data-letter="Г"><a href="ru/pkd1-pkd2-genetic-test.ru.html">Генетическое тестирование PKD1/PKD2</a></li>
<li data-k="Генетическое тестирование RB1 RB1 genetic testing" data-letter="Г"><a href="ru/rb1-genetic.ru.html">Генетическое тестирование RB1</a></li>
<li data-k="Генетическое тестирование VHL (секвенирование + делеций) VHL genetic test" data-letter="Г"><a href="ru/vhl-genetic-test.ru.html">Генетическое тестирование VHL (секвенирование + делеций)</a></li>
<li data-k="Генетическое тестирование VWF VWF genetic test" data-letter="Г"><a href="ru/genetic-vwf.ru.html">Генетическое тестирование VWF</a></li>
<li data-k="Генетическое тестирование гена TTR TTR mutation analysis TTR sequencing Генетическое тестирование TTR" data-letter="Г"><a href="ru/ttr-gene-test.ru.html">Генетическое тестирование гена TTR</a></li>
<li data-k="Генотип APOE APOE генотип APOE genotype" data-letter="Г"><a href="ru/apoe-genotype.ru.html">Генотип APOE</a></li>
<li data-k="Генотип C9orf72 Генетический тест на C9orf72" data-letter="Г"><a href="ru/c9orf72-genotype.ru.html">Генотип C9orf72</a></li>
<li data-k="Генотип HLA‑DQB1*06:02 HLA DQB1 06:02 HLA DQB1*06:02 HLA‑DQB1*06:02 генотип" data-letter="Г"><a href="ru/hla-dqb1-0602.ru.html">Генотип HLA‑DQB1*06:02</a></li>
<li data-k="Генотип SERPINA1 SERPINA1 genotyping" data-letter="Г"><a href="ru/serpina1-genotype.ru.html">Генотип SERPINA1</a></li>
<li data-k="Генотип TPMT, NUDT15 NUDT15 genotyping TPMT genotyping" data-letter="Г"><a href="ru/tpmt-nudt15-genotype.ru.html">Генотип TPMT, NUDT15</a></li>
<li data-k="Генотипирование GBA1 GBA1 genotyping" data-letter="Г"><a href="ru/gba1-genotype.ru.html">Генотипирование GBA1</a></li>
<li data-k="Генотипирование HFE (C282Y/C282Y) C282Y homozygous test HFE genotyping" data-letter="Г"><a href="ru/hfe-genotype.ru.html">Генотипирование HFE (C282Y/C282Y)</a></li>
<li data-k="Генотипирование HLA-B*57:01 HLA-B*57:01 typing" data-letter="Г"><a href="ru/hla-b57-01.ru.html">Генотипирование HLA-B*57:01</a></li>
<li data-k="Генотипирование резистентности ВИЧ к антиретровирусным препаратам Генотипический тест резистентности к антиретровирусным препаратам Genotype resistance test HIV drug resistance genotype" data-letter="Г"><a href="ru/hiv-resistance-genotype.ru.html">Генотипирование резистентности ВИЧ к антиретровирусным препаратам</a></li>
<li data-k="Гепатит B: HBsAg HBsAg Hepatitis B surface antigen Гепатит B" data-letter="Г"><a href="ru/hbsag.ru.html">Гепатит B: HBsAg</a></li>
<li data-k="Гепатит C: антитела (anti-HCV) Anti-HCV Anti‑HCV HCV antibodies anti-HCV Анти-ВГС Гепатит C" data-letter="Г"><a href="ru/anti-hcv.ru.html">Гепатит C: антитела (anti-HCV)</a></li>
<li data-k="Гепсидин HEPC Hepcidin Гепцидин сыворотки" data-letter="Г"><a href="ru/hepcidin.ru.html">Гепсидин</a></li>
<li data-k="Гетерофильные антитела к вирусу Эпштейна-Барр (Моноплюс) Тест Моноплюс на гетерофильные антитела к Epstein‑Barr virus Monoplus EBV Моноплюс (тест на гетерофильные антитела к Эпштейна‑Барру) Моноплюс EBV" data-letter="Г"><a href="ru/monoplus-eb.ru.html">Гетерофильные антитела к вирусу Эпштейна-Барр (Моноплюс)</a></li>
<li data-k="Гидроксипролин в моче Уретический гидроксипролин в моче Hydroxyproline urine Urinary hydroxyproline" data-letter="Г"><a href="ru/urine-hydroxyproline.ru.html">Гидроксипролин в моче</a></li>
<li data-k="Гистологическое исследование удалённого полипа Polyp histology" data-letter="Г"><a href="ru/polyp-histology.ru.html">Гистологическое исследование удалённого полипа</a></li>
<li data-k="Гистология ногтя с PAS‑окраской" data-letter="Г"><a href="ru/nail-histo-pas.ru.html">Гистология ногтя с PAS‑окраской</a></li>
<li data-k="Глиальный фибриллярный кислый белок GFAP GFAP (глиальный фибриллярный кислый белок) Glial fibrillary acidic protein глиальный фибриллярный кислый белок" data-letter="Г"><a href="ru/gfap.ru.html">Глиальный фибриллярный кислый белок</a></li>
<li data-k="Гликированный гемоглобин Glycated hemoglobin – HbA1c" data-letter="Г"><a href="ru/hba1c.ru.html">Гликированный гемоглобин</a></li>
<li data-k="Глобулин Globulin" data-letter="Г"><a href="ru/globulin.ru.html">Глобулин</a></li>
<li data-k="Глутаматдегидрогеназа (GDH) в кале GDH тест кала Glutamate dehydrogenase stool test" data-letter="Г"><a href="ru/gdh-stool.ru.html">Глутаматдегидрогеназа (GDH) в кале</a></li>
<li data-k="Глюкоза" data-letter="Г"><a href="ru/glu.ru.html">Глюкоза</a></li>
<li data-k="Глюкоза в моче" data-letter="Г"><a href="ru/u-glu.ru.html">Глюкоза в моче</a></li>
<li data-k="Глюкоза в плевральной жидкости" data-letter="Г"><a href="ru/glu-pleural.ru.html">Глюкоза в плевральной жидкости</a></li>
<li data-k="Глюкоза в спинномозговой жидкости CSF glucose CSF глюкоза" data-letter="Г"><a href="ru/csf-gluc.ru.html">Глюкоза в спинномозговой жидкости</a></li>
<li data-k="Глюкоза в суставной жидкости GLU in synovial fluid Глюкоза в жидкости бурсы" data-letter="Г"><a href="ru/glu-joint.ru.html">Глюкоза в суставной жидкости</a></li>
<li data-k="Глюкоза через 2 ч после 75 г глюкозы OGTT 2h Глюкоза через 2 ч после 75 г глюкозы (ПГТТ) ПГТТ 2ч" data-letter="Г"><a href="ru/ogtt-2h.ru.html">Глюкоза через 2 ч после 75 г глюкозы</a></li>
<li data-k="Голотранскобаламин (активный витамин B12) Holotranscobalamin holoTC Голотранскобаламин" data-letter="Г"><a href="ru/holotranscobalamin.ru.html">Голотранскобаламин (активный витамин B12)</a></li>
<li data-k="Гомоцистеин Homocysteine" data-letter="Г"><a href="ru/hcy.ru.html">Гомоцистеин</a></li>
<li data-k="Гормон роста (GH) GH (гормон роста) Growth hormone" data-letter="Г"><a href="ru/gh.ru.html">Гормон роста (GH)</a></li>
<li data-k="Грам-окраска ликвора" data-letter="Г"><a href="ru/csf-gram-stain.ru.html">Грам-окраска ликвора</a></li>
<li data-k="Грам-окраска уретрального мазка Gram stain urethral swab urethral gram stain мазок из уретры (окраска по Граму) мазок уретры грам" data-letter="Г"><a href="ru/gram-stain-urethral.ru.html">Грам-окраска уретрального мазка</a></li>
<li data-k="Грам‑окраска мазка (микроскопия) с диплококками Gram stain Gram stain diplococci" data-letter="Г"><a href="ru/gram-stain-diplococci.ru.html">Грам‑окраска мазка (микроскопия) с диплококками</a></li>
<li data-k="Грам‑окраска синовиальной жидкости Gram stain synovial fluid Synovial Gram stain" data-letter="Г"><a href="ru/synovial-gram-stain.ru.html">Грам‑окраска синовиальной жидкости</a></li>
<li data-k="ГСПГ (SHBG)" data-letter="Г"><a href="ru/shbg.ru.html">ГСПГ (SHBG)</a></li>
</ul></div>
<div class="ed-group" data-letter="Д"><h3 id="l-%D0%94">Д</h3>
<ul>
<li data-k="Давление ликвора при люмбальной пункции CSF открытое давление Cerebrospinal fluid opening pressure" data-letter="Д"><a href="ru/csf-pressure.ru.html">Давление ликвора при люмбальной пункции</a></li>
<li data-k="ДГА-S DHEA-sulfate" data-letter="Д"><a href="ru/dheas.ru.html">ДГА-S</a></li>
<li data-k="Дегидротестостерон (ДГТ) Dihydrotestosterone (DHT)" data-letter="Д"><a href="ru/dehydrotestosterone-dht.ru.html">Дегидротестостерон (ДГТ)</a></li>
<li data-k="Делеция 22q11.2 Генетический тест 22q11.2 (делеция)" data-letter="Д"><a href="ru/22q11-deletion.ru.html">Делеция 22q11.2</a></li>
<li data-k="Дефицит антитромбина, протеинов C и S Тест на дефицит антитромбина, протеинов C и S Antithrombin, Protein C, Protein S deficiency test" data-letter="Д"><a href="ru/antithrombin-protein-c-s-deficit.ru.html">Дефицит антитромбина, протеинов C и S</a></li>
<li data-k="Длина теломер Тест на длину теломер" data-letter="Д"><a href="ru/telomere-length.ru.html">Длина теломер</a></li>
<li data-k="ДНК вируса гепатита B (количественная ПЦР) HBV DNA (количественная ПЦР) HBV DNA Hepatitis B virus DNA" data-letter="Д"><a href="ru/hbv-dna.ru.html">ДНК вируса гепатита B (количественная ПЦР)</a></li>
<li data-k="ДНК ВПЧ (ПЦР) Тест на HPV HPV DNA test HPV test HPV тест ВПЧ‑тест" data-letter="Д"><a href="ru/hpv-dna.ru.html">ДНК ВПЧ (ПЦР)</a></li>
<li data-k="ДНК ВПЧ в полости рта HPV DNA (оральный) Oral HPV DNA test" data-letter="Д"><a href="ru/hpv-dna-oral.ru.html">ДНК ВПЧ в полости рта</a></li>
<li data-k="ДНК-тест кала DNA‑тест кала Stool DNA test" data-letter="Д"><a href="ru/stool-dna-test.ru.html">ДНК-тест кала</a></li>
<li data-k="Дупликация PMP22 (MLPA) PMP22 duplication" data-letter="Д"><a href="ru/pmp22-duplication-mlpa.ru.html">Дупликация PMP22 (MLPA)</a></li>
</ul></div>
<div class="ed-group" data-letter="Ж"><h3 id="l-%D0%96">Ж</h3>
<ul>
<li data-k="Железо Iron" data-letter="Ж"><a href="ru/fe.ru.html">Железо</a></li>
<li data-k="Желчные кислоты в кале (48 ч) Stool bile acids" data-letter="Ж"><a href="ru/bile-acids-stool.ru.html">Желчные кислоты в кале (48 ч)</a></li>
<li data-k="Желчные кислоты в сыворотке Serum bile acids serum bile acids Тест на желчные кислоты желчные кислоты в сыворотке" data-letter="Ж"><a href="ru/bile-acids.ru.html">Желчные кислоты в сыворотке</a></li>
<li data-k="Жидкостная биопсия (ctDNA) ctDNA (жидкостная биопсия) ctDNA ctDNA (жидкая биопсия) жидкая биопсия" data-letter="Ж"><a href="ru/ctdna.ru.html">Жидкостная биопсия (ctDNA)</a></li>
<li data-k="Жизнеспособность клеток периодонтальной связки Тест на живучесть периодонтальных клеток" data-letter="Ж"><a href="ru/periodontal-cell-viability.ru.html">Жизнеспособность клеток периодонтальной связки</a></li>
</ul></div>
<div class="ed-group" data-letter="И"><h3 id="l-%D0%98">И</h3>
<ul>
<li data-k="Иммуноблот к боррелиям (Western blot) Иммуноблот (Western blot) к боррелиям Borrelia Western blot" data-letter="И"><a href="ru/western-blot-borrelia.ru.html">Иммуноблот к боррелиям (Western blot)</a></li>
<li data-k="Иммуноглобулин G (IgG) IgG" data-letter="И"><a href="ru/igg.ru.html">Иммуноглобулин G (IgG)</a></li>
<li data-k="Иммуноглобулин G4 (IgG4) IgG4" data-letter="И"><a href="ru/igg4.ru.html">Иммуноглобулин G4 (IgG4)</a></li>
<li data-k="Иммуноглобулин IgA IgA" data-letter="И"><a href="ru/iga.ru.html">Иммуноглобулин IgA</a></li>
<li data-k="Иммуноглобулин IgE IgE" data-letter="И"><a href="ru/ige.ru.html">Иммуноглобулин IgE</a></li>
<li data-k="Иммуноглобулин М (IgM) IgM" data-letter="И"><a href="ru/igm.ru.html">Иммуноглобулин М (IgM)</a></li>
<li data-k="Иммуноглобулины (IgA, IgG, IgM) для оценки иммунодефицита" data-letter="И"><a href="ru/immunoglobulins-panel.ru.html">Иммуноглобулины (IgA, IgG, IgM) для оценки иммунодефицита</a></li>
<li data-k="Иммунофенотип лимфоцитов (CD4, CD8, CD19)" data-letter="И"><a href="ru/lymph-immunophenotype.ru.html">Иммунофенотип лимфоцитов (CD4, CD8, CD19)</a></li>
<li data-k="Иммунофенотипирование лимфоцитов (CD3, CD4, CD8, NK и др.) CD4|CD8" data-letter="И"><a href="ru/immunophenotyping-of-lymphocytes-cd3-cd4-cd8-nk-etc.ru.html">Иммунофенотипирование лимфоцитов (CD3, CD4, CD8, NK и др.)</a></li>
<li data-k="Иммунофиксация амилоида A Amyloid A immunofixation" data-letter="И"><a href="ru/immunofix-amyloid-a.ru.html">Иммунофиксация амилоида A</a></li>
<li data-k="Иммунохимия p16 (биопсия) p16 IHC" data-letter="И"><a href="ru/ihc-p16.ru.html">Иммунохимия p16 (биопсия)</a></li>
<li data-k="Иммуноцитохимия p16/Ki-67 (двойное окрашивание) p16/Ki-67 immunocytochemistry" data-letter="И"><a href="ru/p16-ki67-ic.ru.html">Иммуноцитохимия p16/Ki-67 (двойное окрашивание)</a></li>
<li data-k="Ингибин B Inhibin B" data-letter="И"><a href="ru/inhibin-b.ru.html">Ингибин B</a></li>
<li data-k="Ингибиторы факторов свёртывания (метод Бетесда) Ингибиторы (тест Бетезда) Bethesda assay Inhibitor assay" data-letter="И"><a href="ru/inhibitor-bethesda.ru.html">Ингибиторы факторов свёртывания (метод Бетесда)</a></li>
<li data-k="Индекс антител CSF/сыворотка Antibody index CSF/serum Индекс антител CSF/сыворотка &gt;1.5" data-letter="И"><a href="ru/csf-serum-ab-index.ru.html">Индекс антител CSF/сыворотка</a></li>
<li data-k="Индекс инсулинорезистентности HOMA-IR HOMA-IR" data-letter="И"><a href="ru/homa.ru.html">Индекс инсулинорезистентности HOMA-IR</a></li>
<li data-k="Индекс фрагментации ДНК сперматозоидов" data-letter="И"><a href="ru/dfi-sperm.ru.html">Индекс фрагментации ДНК сперматозоидов</a></li>
<li data-k="Инсулин" data-letter="И"><a href="ru/insulin.ru.html">Инсулин</a></li>
<li data-k="Интерферометрия липидного слоя Lipid layer interferometry" data-letter="И"><a href="ru/lipid-layer-interferometry.ru.html">Интерферометрия липидного слоя</a></li>
<li data-k="Исследование мокроты на клетки (цитология) Sputum cytology исследование мокроты на клетки (цитология)" data-letter="И"><a href="ru/sputum-cytology.ru.html">Исследование мокроты на клетки (цитология)</a></li>
<li data-k="Исследование мокроты на микобактерию туберкулеза (микроскопия) Sputum TB microscopy исследование мокроты на микобактерию туберкулеза" data-letter="И"><a href="ru/tb-sputum-micro.ru.html">Исследование мокроты на микобактерию туберкулеза (микроскопия)</a></li>
<li data-k="Исследование на Capnocytophaga canimorsus Capnocytophaga canimorsus test" data-letter="И"><a href="ru/capnocyc-test.ru.html">Исследование на Capnocytophaga canimorsus</a></li>
<li data-k="ИФА IgG к боррелиям Borrelia IgG ELISA" data-letter="И"><a href="ru/ifa-borrelia-igg.ru.html">ИФА IgG к боррелиям</a></li>
<li data-k="ИФА IgM к боррелиям Borrelia IgM ELISA" data-letter="И"><a href="ru/ifa-borrelia-igm.ru.html">ИФА IgM к боррелиям</a></li>
</ul></div>
<div class="ed-group" data-letter="Й"><h3 id="l-%D0%99">Й</h3>
<ul>
<li data-k="Йод" data-letter="Й"><a href="ru/iodine.ru.html">Йод</a></li>
<li data-k="Йод в моче Iodine urine test URINE_IODINE Urine iodine" data-letter="Й"><a href="ru/urine-iodine.ru.html">Йод в моче</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Кал на Campylobacter (культура или ПЦР) Campylobacter stool PCR Campylobacter stool culture" data-letter="К"><a href="ru/campylobacter-stool.ru.html">Кал на Campylobacter (культура или ПЦР)</a></li>
<li data-k="Кал на лямблии (антиген/ПЦР)" data-letter="К"><a href="ru/stool-amoeba-test.ru.html">Кал на лямблии (антиген/ПЦР)</a></li>
<li data-k="Кал на патогенные бактерии (шигеллы, кампилобактер) Кал на патогенные бактерии (шифеллы, кампилобактер) Кал на патогенные бактерии (шигеллы, кампилобактер)" data-letter="К"><a href="ru/stool-pathogenic-bact.ru.html">Кал на патогенные бактерии (шигеллы, кампилобактер)</a></li>
<li data-k="Кал на токсины C. difficile C. difficile toxin test Токсины Clostridioides difficile в кале Токсины Clostridioides difficile в стуле" data-letter="К"><a href="ru/cdi-toxin.ru.html">Кал на токсины C. difficile</a></li>
<li data-k="Кал на эластазу-1 Fecal elastase-1" data-letter="К"><a href="ru/elastase1.ru.html">Кал на эластазу-1</a></li>
<li data-k="Калий" data-letter="К"><a href="ru/k.ru.html">Калий</a></li>
<li data-k="Кальпротектин Calprotectin" data-letter="К"><a href="ru/calprotectin.ru.html">Кальпротектин</a></li>
<li data-k="Кальций в суточной моче 24‑hour urine calcium 24‑часовой сбор мочи – кальций Urine calcium 24h" data-letter="К"><a href="ru/urine-calcium-24h.ru.html">Кальций в суточной моче</a></li>
<li data-k="Кальций ионизированный (Ca++) Ionized calcium" data-letter="К"><a href="ru/ca-ion.ru.html">Кальций ионизированный (Ca++)</a></li>
<li data-k="Кальций общий CA Calcium" data-letter="К"><a href="ru/ca.ru.html">Кальций общий</a></li>
<li data-k="Кальцитонин CALCITONIN Calcitonin" data-letter="К"><a href="ru/calcitonin.ru.html">Кальцитонин</a></li>
<li data-k="Кандидозный мазок Candida smear Кандидозный посев" data-letter="К"><a href="ru/candida-smear.ru.html">Кандидозный мазок</a></li>
<li data-k="Капиллярный газ крови ABG Arterial blood gas Капиллярный газ" data-letter="К"><a href="ru/blood-gas-capillary.ru.html">Капиллярный газ крови</a></li>
<li data-k="Карбоксигемоглобин (HbCO) Carboxyhemoglobin HbCO" data-letter="К"><a href="ru/carboxyhemoglobin.ru.html">Карбоксигемоглобин (HbCO)</a></li>
<li data-k="Кариотип партнёров Partner karyotype" data-letter="К"><a href="ru/partner-karyotype.ru.html">Кариотип партнёров</a></li>
<li data-k="Кариотип с микроделецией Y‑хромосомы Y chromosome microdeletion karyotype Кариотип Y-микроделеции" data-letter="К"><a href="ru/y-microdeletion-karyotype.ru.html">Кариотип с микроделецией Y‑хромосомы</a></li>
<li data-k="Карнитин общий и свободный L-Carnitine" data-letter="К"><a href="ru/total-and-free-carnitine.ru.html">Карнитин общий и свободный</a></li>
<li data-k="Кетоновые тела в моче" data-letter="К"><a href="ru/u-ket.ru.html">Кетоновые тела в моче</a></li>
<li data-k="Кетоны в моче Urine ketones Кетоны мочи кетоны мочи" data-letter="К"><a href="ru/u-ketones.ru.html">Кетоны в моче</a></li>
<li data-k="Кетоны крови Blood ketones Кетоны в крови кетоны крови" data-letter="К"><a href="ru/blood-ketones.ru.html">Кетоны крови</a></li>
<li data-k="Количественная ПЦР ДНК ЦМВ Количественный ПЦР ДНК ЦМВ CMV DNA PCR CMV DNA PCR (количественная) CMV viral load" data-letter="К"><a href="ru/cmv-dna-pcr.ru.html">Количественная ПЦР ДНК ЦМВ</a></li>
<li data-k="Количественный анализ копий генов SMN1 и SMN2 SMN1 copy number SMN1/SMN2 dosage SMN2 copy number Генетический анализ SMN1 (количественный) и определение копий SMN2" data-letter="К"><a href="ru/smn-copy-number.ru.html">Количественный анализ копий генов SMN1 и SMN2</a></li>
<li data-k="Количественный посев стула на C. perfringens (споры/г) Clostridium perfringens stool count" data-letter="К"><a href="ru/c-perfringens-stool-count.ru.html">Количественный посев стула на C. perfringens (споры/г)</a></li>
<li data-k="Количество Streptococcus mutans в слюне Колония Streptococcus mutans в слюне Streptococcus mutans count in saliva" data-letter="К"><a href="ru/smutans-saliva-count.ru.html">Количество Streptococcus mutans в слюне</a></li>
<li data-k="Комплемент C3" data-letter="К"><a href="ru/c3.ru.html">Комплемент C3</a></li>
<li data-k="Комплемент C4 C4 complement C4 сыворотка" data-letter="К"><a href="ru/c4.ru.html">Комплемент C4</a></li>
<li data-k="Комплемент‑связывающие антитела к Coccidioides Coccidioides complement-fixing antibodies Комплемент‑связывающие антитела (CF) к Coccidioides" data-letter="К"><a href="ru/coccidioides-cf.ru.html">Комплемент‑связывающие антитела к Coccidioides</a></li>
<li data-k="Консистенция кала" data-letter="К"><a href="ru/stool-consist.ru.html">Консистенция кала</a></li>
<li data-k="Контролируемый параметр ослабления (CAP) для оценки стеатоза CAP CAP (Controlled Attenuation Parameter) – измерение стеатоза Controlled Attenuation Parameter" data-letter="К"><a href="ru/cap-measurement.ru.html">Контролируемый параметр ослабления (CAP) для оценки стеатоза</a></li>
<li data-k="Контрольная ПЦР через 3–5 недель после лечения Follow‑up PCR" data-letter="К"><a href="ru/followup-pcr.ru.html">Контрольная ПЦР через 3–5 недель после лечения</a></li>
<li data-k="Концентрация парацетамола Paracetamol concentration Уровень парацетамола" data-letter="К"><a href="ru/paracetamol-level.ru.html">Концентрация парацетамола</a></li>
<li data-k="Концентрация парацетамола в крови Paracetamol plasma concentration" data-letter="К"><a href="ru/paracetamol-plasma.ru.html">Концентрация парацетамола в крови</a></li>
<li data-k="Копептин Коептин Copeptin Копептин" data-letter="К"><a href="ru/copeptin.ru.html">Копептин</a></li>
<li data-k="Копрограмма (лейкоциты, эритроциты в кале) coprogram Копрограмма" data-letter="К"><a href="ru/coprogram.ru.html">Копрограмма (лейкоциты, эритроциты в кале)</a></li>
<li data-k="Кортизол Cortisol" data-letter="К"><a href="ru/cortisol.ru.html">Кортизол</a></li>
<li data-k="Кортизол (ночной, слюна) Night salivary cortisol кортизол (ночной, слюна)" data-letter="К"><a href="ru/cortisol-saliva-night.ru.html">Кортизол (ночной, слюна)</a></li>
<li data-k="Кортизол в плазме (утренний) Morning plasma cortisol кортизол в плазме (утренний)" data-letter="К"><a href="ru/cortisol-plasma-morning.ru.html">Кортизол в плазме (утренний)</a></li>
<li data-k="Кортизол в слюне (вечерний) Evening salivary cortisol кортизол в слюне (вечерний)" data-letter="К"><a href="ru/cortisol-saliva-evening.ru.html">Кортизол в слюне (вечерний)</a></li>
<li data-k="Кортизол в суточной моче (2 измерения) 24‑hour urinary cortisol кортизол в суточной моче (2 измерения)" data-letter="К"><a href="ru/cortisol-urine-24h.ru.html">Кортизол в суточной моче (2 измерения)</a></li>
<li data-k="Кортизол плазма (ночной)" data-letter="К"><a href="ru/cortisol-plasma-night.ru.html">Кортизол плазма (ночной)</a></li>
<li data-k="Костно-специфическая щелочная фосфатаза Bone-specific alkaline phosphatase" data-letter="К"><a href="ru/bone-alp.ru.html">Костно-специфическая щелочная фосфатаза</a></li>
<li data-k="Котинин в моче Urine cotinine" data-letter="К"><a href="ru/cotinine-urine.ru.html">Котинин в моче</a></li>
<li data-k="Коэнзим Q10 (CoQ10) CoQ10" data-letter="К"><a href="ru/coenzyme-q10-coq10.ru.html">Коэнзим Q10 (CoQ10)</a></li>
<li data-k="Коэффициент насыщения трансферрина железом (НТЖ) НТЖ" data-letter="К"><a href="ru/iron-transferrin-saturation-coefficient-htf.ru.html">Коэффициент насыщения трансферрина железом (НТЖ)</a></li>
<li data-k="Крахмал в кале" data-letter="К"><a href="ru/stool-starch.ru.html">Крахмал в кале</a></li>
<li data-k="Креатинин Creatinine" data-letter="К"><a href="ru/crea.ru.html">Креатинин</a></li>
<li data-k="Креатинин в слюне Saliva creatinine Котинин в слюне" data-letter="К"><a href="ru/creatinine-saliva.ru.html">Креатинин в слюне</a></li>
<li data-k="Креатинин в суточной моче" data-letter="К"><a href="ru/u24-crea.ru.html">Креатинин в суточной моче</a></li>
<li data-k="Креатинкиназа (креатинфосфокиназа) CK" data-letter="К"><a href="ru/ck.ru.html">Креатинкиназа (креатинфосфокиназа)</a></li>
<li data-k="Криоглобулины Cryoglobulins" data-letter="К"><a href="ru/cryoglobulins.ru.html">Криоглобулины</a></li>
<li data-k="Криптококковый антиген CrAg CrAg serum Cryptococcal antigen Cryptococcal antigen test Serum cryptococcal antigen Криптококковый антиген в крови" data-letter="К"><a href="ru/cryptoc-occ-antigen.ru.html">Криптококковый антиген</a></li>
<li data-k="Криптоспоридий в кале Cryptosporidium PCR Cryptosporidium antigen Cryptosporidium oocysts Cryptosporidium stool test Анализ кала на Cryptosporidium (оцисты/антиген/ПЦР)" data-letter="К"><a href="ru/cryptosporidium-stool.ru.html">Криптоспоридий в кале</a></li>
<li data-k="Кристаллы моноурата в синовиальной жидкости (микроскопия) Synovial fluid monosodium urate crystals" data-letter="К"><a href="ru/synovial-monourate-crystals.ru.html">Кристаллы моноурата в синовиальной жидкости (микроскопия)</a></li>
<li data-k="Кристаллы ПФК в синовиальной жидкости Synovial fluid calcium pyrophosphate crystals Синовиальная жидкость: кристаллы ПФК" data-letter="К"><a href="ru/synovial-crystals-pfc.ru.html">Кристаллы ПФК в синовиальной жидкости</a></li>
<li data-k="Культура из глубины раны" data-letter="К"><a href="ru/deep-wound-culture.ru.html">Культура из глубины раны</a></li>
<li data-k="Культура мокроты на Coccidioides" data-letter="К"><a href="ru/coccidioides-culture.ru.html">Культура мокроты на Coccidioides</a></li>
<li data-k="Культура мокроты/слюны Saliva culture Sputum culture" data-letter="К"><a href="ru/sputum-saliva-culture.ru.html">Культура мокроты/слюны</a></li>
<li data-k="Культура на MRSA" data-letter="К"><a href="ru/mrsa-culture.ru.html">Культура на MRSA</a></li>
<li data-k="Культура на N. gonorrhoeae с определением чувствительности Neisseria gonorrhoeae culture with susceptibility" data-letter="К"><a href="ru/ngonorrheae-culture.ru.html">Культура на N. gonorrhoeae с определением чувствительности</a></li>
<li data-k="Культура на бактериальный вагиноз Bacterial vaginosis culture" data-letter="К"><a href="ru/bv-culture.ru.html">Культура на бактериальный вагиноз</a></li>
<li data-k="Культура назофарингеального мазка Nasopharyngeal culture" data-letter="К"><a href="ru/nasopharyngeal-culture.ru.html">Культура назофарингеального мазка</a></li>
<li data-k="КФК-МВ CK MB CK-MB CK_MB" data-letter="К"><a href="ru/ck-mb.ru.html">КФК-МВ</a></li>
</ul></div>
<div class="ed-group" data-letter="Л"><h3 id="l-%D0%9B">Л</h3>
<ul>
<li data-k="Лактат" data-letter="Л"><a href="ru/lactate.ru.html">Лактат</a></li>
<li data-k="Лактатдегидрогеназа Lactate dehydrogenase" data-letter="Л"><a href="ru/ldh.ru.html">Лактатдегидрогеназа</a></li>
<li data-k="ЛГ" data-letter="Л"><a href="ru/lh.ru.html">ЛГ</a></li>
<li data-k="Лёгкие цепи нейрофиламентов (NfL) Neurofilament light chain (NfL)" data-letter="Л"><a href="ru/nfl.ru.html">Лёгкие цепи нейрофиламентов (NfL)</a></li>
<li data-k="Лейкоцидин Пантона-Валентайна (PVL) Тест на Panton‑Valentine leukocidin (PVL) PVL detection Тест на PVL" data-letter="Л"><a href="ru/pvl-test.ru.html">Лейкоцидин Пантона-Валентайна (PVL)</a></li>
<li data-k="Лейкоцитарная эстераза в моче Leukocyte esterase urine Эстераза лейкоцитов" data-letter="Л"><a href="ru/leucoesterase-urine.ru.html">Лейкоцитарная эстераза в моче</a></li>
<li data-k="Лейкоциты (WBC) Leukocytes" data-letter="Л"><a href="ru/wbc.ru.html">Лейкоциты (WBC)</a></li>
<li data-k="Лейкоциты в диализате Dialysate white blood cells лейкоциты в диализате" data-letter="Л"><a href="ru/dialysate-wbc.ru.html">Лейкоциты в диализате</a></li>
<li data-k="Лейкоциты в кале" data-letter="Л"><a href="ru/stool-wbc.ru.html">Лейкоциты в кале</a></li>
<li data-k="Лейкоциты в моче U_WBC Лейкоциты в моче Лейкоциты в моче (U_WBC)" data-letter="Л"><a href="ru/u-wbc.ru.html">Лейкоциты в моче</a></li>
<li data-k="Лейкоциты в секрете простаты после массажа Prostatic secretion leukocytes Лейкоциты в секрете простаты после массажа (двухстаканная проба)" data-letter="Л"><a href="ru/prostate-secretion-wbc.ru.html">Лейкоциты в секрете простаты после массажа</a></li>
<li data-k="Лейкоциты в синовиальной жидкости Лейкоциты в синовиальной жидкости (пунктирный подсчёт) Leukocytes in synovial fluid Synovial fluid WBC count" data-letter="Л"><a href="ru/synovial-wbc.ru.html">Лейкоциты в синовиальной жидкости</a></li>
<li data-k="Лейкоциты в спинномозговой жидкости CSF WBC CSF white blood cells" data-letter="Л"><a href="ru/csf-wbc.ru.html">Лейкоциты в спинномозговой жидкости</a></li>
<li data-k="Лизоцим Lysozyme" data-letter="Л"><a href="ru/lysozyme.ru.html">Лизоцим</a></li>
<li data-k="Лизо‑Gb1 (глюкозилсфингозин, маркер болезни Гоше) Lyso‑Gb1 Лизо‑Gb1 (глюкозилсфингозин)" data-letter="Л"><a href="ru/lizo-gb1.ru.html">Лизо‑Gb1 (глюкозилсфингозин, маркер болезни Гоше)</a></li>
<li data-k="Лимфоцитарный плеоцитоз в спинномозговой жидкости Lymphocytic pleocytosis CSF" data-letter="Л"><a href="ru/lym-pleocytosis-csf.ru.html">Лимфоцитарный плеоцитоз в спинномозговой жидкости</a></li>
<li data-k="Лимфоцитоз в BAL &gt;30% BAL lymphocytosis BAL lymphocytosis &gt;30%" data-letter="Л"><a href="ru/bal-lymphocytosis.ru.html">Лимфоцитоз в BAL &gt;30%</a></li>
<li data-k="Лимфоциты (LYMPH) Lymphocytes" data-letter="Л"><a href="ru/lymph-pct.ru.html">Лимфоциты (LYMPH)</a></li>
<li data-k="Липаза Lipase" data-letter="Л"><a href="ru/lipase.ru.html">Липаза</a></li>
<li data-k="Липопротеин Lipoproteins" data-letter="Л"><a href="ru/lipoprotein.ru.html">Липопротеин</a></li>
<li data-k="Липопротеин(a)" data-letter="Л"><a href="ru/lpa.ru.html">Липопротеин(a)</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Магний Magnesium" data-letter="М"><a href="ru/mg.ru.html">Магний</a></li>
<li data-k="Мазок и посев на кандиды с микроскопией и определением pH Candida culture Грибковая культура Культура на грибы (Кандида) мазок и посев на кандиды, микроскопия, pH" data-letter="М"><a href="ru/candida-culture.ru.html">Мазок и посев на кандиды с микроскопией и определением pH</a></li>
<li data-k="Мазок из зева на стрептококк Streptococcus throat swab Throat swab for streptococcus" data-letter="М"><a href="ru/strep-throat-swab.ru.html">Мазок из зева на стрептококк</a></li>
<li data-k="Мазок из носа на стафилококк" data-letter="М"><a href="ru/nasal-swab-staph.ru.html">Мазок из носа на стафилококк</a></li>
<li data-k="Мазок на Candida мазок на Candida" data-letter="М"><a href="ru/swab-candida.ru.html">Мазок на Candida</a></li>
<li data-k="Мазок на бактерии мазок на бактерии" data-letter="М"><a href="ru/swab-bacteria.ru.html">Мазок на бактерии</a></li>
<li data-k="Мазок на дифтерию Diphtheria swab Swab for diphtheria" data-letter="М"><a href="ru/diphtheria-swab.ru.html">Мазок на дифтерию</a></li>
<li data-k="Мазок на СГВ" data-letter="М"><a href="ru/smear-sgv.ru.html">Мазок на СГВ</a></li>
<li data-k="Мазок на стрептококк группы A Rapid strep A test (smear) Streptococcus A smear" data-letter="М"><a href="ru/strep-a-smear.ru.html">Мазок на стрептококк группы A</a></li>
<li data-k="Мазок с окраской по Граму и посев из гнойничка" data-letter="М"><a href="ru/gram-stain-abscess-culture.ru.html">Мазок с окраской по Граму и посев из гнойничка</a></li>
<li data-k="Мазок, посев Swab culture Посев мазка" data-letter="М"><a href="ru/swab-culture.ru.html">Мазок, посев</a></li>
<li data-k="Мазок/посев с конъюнктивы Conjunctival swab culture" data-letter="М"><a href="ru/conjunctival-culture.ru.html">Мазок/посев с конъюнктивы</a></li>
<li data-k="МАНК (ПЦР) мазка из цервикального канала" data-letter="М"><a href="ru/manc-pcr.ru.html">МАНК (ПЦР) мазка из цервикального канала</a></li>
<li data-k="Марганец Manganese" data-letter="М"><a href="ru/manganese.ru.html">Марганец</a></li>
<li data-k="Масс-спектрометрия белков биоптата Массовая спектрометрия белка из биоптата Mass spec of biopsy protein Protein MS Масс-спектрометрия белка из биоптата" data-letter="М"><a href="ru/mass-spec-protein-biopsy.ru.html">Масс-спектрометрия белков биоптата</a></li>
<li data-k="Медь в моче Copper in urine" data-letter="М"><a href="ru/urine-copper.ru.html">Медь в моче</a></li>
<li data-k="Медь в печени (биопсия) Copper liver biopsy" data-letter="М"><a href="ru/cu-liver-biopsy.ru.html">Медь в печени (биопсия)</a></li>
<li data-k="Медь в суточной моче Copper 24‑h urine" data-letter="М"><a href="ru/cu-urine-24h.ru.html">Медь в суточной моче</a></li>
<li data-k="Медь и церулоплазмин Copper and Ceruloplasmin" data-letter="М"><a href="ru/cu.ru.html">Медь и церулоплазмин</a></li>
<li data-k="Международное нормализованное отношение (МНО) INR" data-letter="М"><a href="ru/inr.ru.html">Международное нормализованное отношение (МНО)</a></li>
<li data-k="Мезотелин Mesothelin" data-letter="М"><a href="ru/mesothelin.ru.html">Мезотелин</a></li>
<li data-k="Мелатонин" data-letter="М"><a href="ru/melatonin.ru.html">Мелатонин</a></li>
<li data-k="Метаболиты катехоламинов в моче (VMA, HVA) HVA VMA гомованилин метанефрин" data-letter="М"><a href="ru/vma-hva.ru.html">Метаболиты катехоламинов в моче (VMA, HVA)</a></li>
<li data-k="Метаболический скрининг" data-letter="М"><a href="ru/metabolic-screening.ru.html">Метаболический скрининг</a></li>
<li data-k="Метаболический скрининг (ацил‑картиниты, MCAD) Acylcarnitine profile MCAD screening Метаболический скрининг (ацилкарнитины, MCAD)" data-letter="М"><a href="ru/metabolic-screening-acylcoa-mcad.ru.html">Метаболический скрининг (ацил‑картиниты, MCAD)</a></li>
<li data-k="Метанефрины в моче за 24 ч Метанефрины мочи (24 ч)" data-letter="М"><a href="ru/metanephrines-24h.ru.html">Метанефрины в моче за 24 ч</a></li>
<li data-k="Метанефрины в моче/крови Metanephrines Метанефрин" data-letter="М"><a href="ru/metanefrin.ru.html">Метанефрины в моче/крови</a></li>
<li data-k="Метанефрины в суточной моче (фракционированные) Urinary metanephrines" data-letter="М"><a href="ru/urine-metanephrines.ru.html">Метанефрины в суточной моче (фракционированные)</a></li>
<li data-k="Метанол Methanol level Уровень метанола" data-letter="М"><a href="ru/methanol-level.ru.html">Метанол</a></li>
<li data-k="Метилирование MGMT MGMT methylation MGMT метилирование" data-letter="М"><a href="ru/mgmt-methyl.ru.html">Метилирование MGMT</a></li>
<li data-k="Метилирование ДНК 15q11‑q13 DNA methylation analysis 15q11‑q13" data-letter="М"><a href="ru/dna-methylation-15q11-13.ru.html">Метилирование ДНК 15q11‑q13</a></li>
<li data-k="Метилмалоновая кислота MMA Methylmalonic acid метилмалоновая кислота" data-letter="М"><a href="ru/mma.ru.html">Метилмалоновая кислота</a></li>
<li data-k="Миелограмма Bone marrow aspirate analysis Миелограмма (аспирация костного мозга)" data-letter="М"><a href="ru/myelogram.ru.html">Миелограмма</a></li>
<li data-k="Микробиота кала (16S рРНК или shotgun-метагеномика) Fecal microbiota" data-letter="М"><a href="ru/fecal-microbiota-16s-rrna-or-shotgun-metagenomics.ru.html">Микробиота кала (16S рРНК или shotgun-метагеномика)</a></li>
<li data-k="Микроскопия влажного препарата Wet mount microscopy Влажный препарат" data-letter="М"><a href="ru/wet-prep-microscopy.ru.html">Микроскопия влажного препарата</a></li>
<li data-k="Микроскопия и посев на грибы Fungal microscopy and culture" data-letter="М"><a href="ru/fungal-microscopy-culture.ru.html">Микроскопия и посев на грибы</a></li>
<li data-k="Микроскопия и посев с кожи" data-letter="М"><a href="ru/skin-microscopy-culture.ru.html">Микроскопия и посев с кожи</a></li>
<li data-k="Микроскопия кала на цисты Giardia Giardia stool microscopy" data-letter="М"><a href="ru/giardia-micro.ru.html">Микроскопия кала на цисты Giardia</a></li>
<li data-k="Микроскопия кожного соскоба Микроскопия соскоба (кожный, стопный)" data-letter="М"><a href="ru/scraping-microscopy.ru.html">Микроскопия кожного соскоба</a></li>
<li data-k="Микроскопия крови (концентрация, микрогематокрит) Blood microscopy Микроскопия крови (толстая и тонкая капля)" data-letter="М"><a href="ru/blood-microscopy.ru.html">Микроскопия крови (концентрация, микрогематокрит)</a></li>
<li data-k="Микроскопия мазка (ключевые клетки ≥20%) микроскопия мазка (ключевые клетки ≥20%)" data-letter="М"><a href="ru/smear-microscopy.ru.html">Микроскопия мазка (ключевые клетки ≥20%)</a></li>
<li data-k="Микроскопия мокроты на кислотоустойчивые бактерии AFB smear Acid‑fast bacilli smear" data-letter="М"><a href="ru/afb-smear.ru.html">Микроскопия мокроты на кислотоустойчивые бактерии</a></li>
<li data-k="Микроскопия соскоба кожи на грибы Skin scraping microscopy for fungi Fungal microscopy of skin scraping" data-letter="М"><a href="ru/skin-scraping-fungal-micro.ru.html">Микроскопия соскоба кожи на грибы</a></li>
<li data-k="Микроскопия соскоба с КОН Микроскопия KOH" data-letter="М"><a href="ru/koh-microscopy.ru.html">Микроскопия соскоба с КОН</a></li>
<li data-k="Миоглобин" data-letter="М"><a href="ru/myoglobin.ru.html">Миоглобин</a></li>
<li data-k="Миоглобин в моче urine myoglobin миоглобин в моче" data-letter="М"><a href="ru/myoglobin-urine.ru.html">Миоглобин в моче</a></li>
<li data-k="Молекулярная аллергодиагностика Component-resolved diagnostics Molecular allergology молекулярная аллергодиагностика" data-letter="М"><a href="ru/molecular-allergo-diag.ru.html">Молекулярная аллергодиагностика</a></li>
<li data-k="Молекулярная панель Molecular panel" data-letter="М"><a href="ru/molecular-panel.ru.html">Молекулярная панель</a></li>
<li data-k="Молекулярная панель NGS NGS panel" data-letter="М"><a href="ru/ngs-panel.ru.html">Молекулярная панель NGS</a></li>
<li data-k="Молекулярный тест (FISH/NGS) на MDM2, SS18, EWSR1, FUS" data-letter="М"><a href="ru/fish-ngs-panel.ru.html">Молекулярный тест (FISH/NGS) на MDM2, SS18, EWSR1, FUS</a></li>
<li data-k="Молекулярный тест на Clostridioides difficile C. difficile PCR Тест на C. difficile (молекулярный)" data-letter="М"><a href="ru/cdi-pcr.ru.html">Молекулярный тест на Clostridioides difficile</a></li>
<li data-k="Моноциты (MONO) Monocytes" data-letter="М"><a href="ru/mono-pct.ru.html">Моноциты (MONO)</a></li>
<li data-k="Мочевая кислота Uric acid" data-letter="М"><a href="ru/ua.ru.html">Мочевая кислота</a></li>
<li data-k="Мочевина Urea" data-letter="М"><a href="ru/urea.ru.html">Мочевина</a></li>
<li data-k="мРНК тирозиназы (ПЦР) Tyrosinase mRNA" data-letter="М"><a href="ru/tyrosinase-mrna.ru.html">мРНК тирозиназы (ПЦР)</a></li>
<li data-k="Мультигенная генетическая панель Мультигенный генетический панель genetic panel Генетическое исследование (мультигенный панель, микромассив) мультигенный микромассив" data-letter="М"><a href="ru/multigen-panel.ru.html">Мультигенная генетическая панель</a></li>
<li data-k="Мультимерный анализ VWF VWF multimer analysis" data-letter="М"><a href="ru/vwf-multimer.ru.html">Мультимерный анализ VWF</a></li>
<li data-k="Мультиплексная ПЦР кала (панель) Stool multiplex PCR panel" data-letter="М"><a href="ru/stool-multiplex-pcr.ru.html">Мультиплексная ПЦР кала (панель)</a></li>
<li data-k="Мультиплексная ПЦР панель ортопоксвирусов orthopoxvirus multiplex PCR" data-letter="М"><a href="ru/orthopox-pcr-panel.ru.html">Мультиплексная ПЦР панель ортопоксвирусов</a></li>
<li data-k="Мультиплексный ПЦР‑панель дыхательных патогенов Multiplex respiratory PCR panel" data-letter="М"><a href="ru/respiratory-pathogen-panel.ru.html">Мультиплексный ПЦР‑панель дыхательных патогенов</a></li>
<li data-k="Мультиплексный ПЦР‑панель респираторных вирусов Multiplex PCR respiratory panel Respiratory virus PCR panel" data-letter="М"><a href="ru/multiplex-pcr-respiratory-viruses.ru.html">Мультиплексный ПЦР‑панель респираторных вирусов</a></li>
<li data-k="Мутации гена SQLE Тест на мутации SQLE Тест на чувствительность/мутации SQLE" data-letter="М"><a href="ru/sqle-mutation.ru.html">Мутации гена SQLE</a></li>
<li data-k="Мутации гена β-глобина (HBB) Генетический тест на мутацию β‑глобина HBB gene mutation analysis β‑globin mutation test" data-letter="М"><a href="ru/hbb-mutation.ru.html">Мутации гена β-глобина (HBB)</a></li>
<li data-k="Мутация BRAF V600 Тест на мутацию BRAF V600 BRAF V600 mutation test" data-letter="М"><a href="ru/braf-v600.ru.html">Мутация BRAF V600</a></li>
<li data-k="Мутация EGFR EGFR mutation" data-letter="М"><a href="ru/egfr-mut.ru.html">Мутация EGFR</a></li>
<li data-k="Мутация FGFR3 Тест на мутацию FGFR3" data-letter="М"><a href="ru/fgfr3-mut.ru.html">Мутация FGFR3</a></li>
<li data-k="Мутация IDH1/2 IDH1 mutation IDH1/2 мутация IDH2 mutation" data-letter="М"><a href="ru/idh1-2-mut.ru.html">Мутация IDH1/2</a></li>
<li data-k="Мутация KRAS KRAS mutation test" data-letter="М"><a href="ru/kras-mut.ru.html">Мутация KRAS</a></li>
<li data-k="Мутация KRAS G12C KRAS G12C mutation" data-letter="М"><a href="ru/kras-g12c.ru.html">Мутация KRAS G12C</a></li>
<li data-k="Мутация PHOX2B PHOX2B mutation" data-letter="М"><a href="ru/phox2b-mut.ru.html">Мутация PHOX2B</a></li>
<li data-k="Мутация фактора V Лейден Тест на фактор V Leiden Factor V Leiden mutation test" data-letter="М"><a href="ru/factor-v-leiden.ru.html">Мутация фактора V Лейден</a></li>
<li data-k="Мышечные волокна в кале" data-letter="М"><a href="ru/stool-fibers.ru.html">Мышечные волокна в кале</a></li>
<li data-k="М‑белок (моноклональный белок) M‑protein monoclonal protein М-белок (моноклональный белок)" data-letter="М"><a href="ru/m-protein.ru.html">М‑белок (моноклональный белок)</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Наследственный вариант BAP1 Тестирование на наследственный вариант BAP1 BAP1 germline testing" data-letter="Н"><a href="ru/bap1-germline.ru.html">Наследственный вариант BAP1</a></li>
<li data-k="Насыщение трансферрина железом" data-letter="Н"><a href="ru/transferrin-saturation.ru.html">Насыщение трансферрина железом</a></li>
<li data-k="Нативный мазок крови на малярию Мокрый мазок крови на малярию Malaria wet mount Малярия мокрый мазок мокрый мазок крови на малярию" data-letter="Н"><a href="ru/malaria-wet-prep.ru.html">Нативный мазок крови на малярию</a></li>
<li data-k="Натрий" data-letter="Н"><a href="ru/na.ru.html">Натрий</a></li>
<li data-k="Неинвазивный ДНК‑тест резуса плода NIPT Rh" data-letter="Н"><a href="ru/nipt-rh.ru.html">Неинвазивный ДНК‑тест резуса плода</a></li>
<li data-k="Нейрофиламент лёгкий (NfL) в плазме Neurofilament light chain NfL NfL (нейрофиламентные легкие цепи) в плазме NfL (нейрофиламенты лёгкой цепи) в плазме" data-letter="Н"><a href="ru/nfl-plasma.ru.html">Нейрофиламент лёгкий (NfL) в плазме</a></li>
<li data-k="Нейрофиламент лёгкой цепи Neurofilament" data-letter="Н"><a href="ru/light-chain-neurofilament.ru.html">Нейрофиламент лёгкой цепи</a></li>
<li data-k="Нейтральный жир в кале" data-letter="Н"><a href="ru/stool-fat.ru.html">Нейтральный жир в кале</a></li>
<li data-k="Нейтрофилы (NEUT) Neutrophils" data-letter="Н"><a href="ru/neut-pct.ru.html">Нейтрофилы (NEUT)</a></li>
<li data-k="Нейтрофилы в асцитической жидкости Ascitic fluid neutrophils нейтрофилы в асцитической жидкости" data-letter="Н"><a href="ru/ascites-neutrophils.ru.html">Нейтрофилы в асцитической жидкости</a></li>
<li data-k="Непрямая проба Кумбса Неинвазивный тест антител (непрямой Кумбс) Indirect Coombs test" data-letter="Н"><a href="ru/cobalt-indirect.ru.html">Непрямая проба Кумбса</a></li>
<li data-k="Нетрепонемный тест (RPR/VDRL, количественный) Non‑treponemal test RPR VDRL" data-letter="Н"><a href="ru/non-treponemal-test.ru.html">Нетрепонемный тест (RPR/VDRL, количественный)</a></li>
<li data-k="Никель в крови Тест на никель в крови" data-letter="Н"><a href="ru/nickel-blood.ru.html">Никель в крови</a></li>
<li data-k="Нитразиновый тест (подтекание околоплодных вод) Тест на pH (нитразиновый)" data-letter="Н"><a href="ru/nitrite-ph-test.ru.html">Нитразиновый тест (подтекание околоплодных вод)</a></li>
<li data-k="Нитриты в моче Nitrite urine test Нитритовый тест" data-letter="Н"><a href="ru/nitrite-urine.ru.html">Нитриты в моче</a></li>
<li data-k="Норадреналин в плазме NE Norepinephrine Norepinephrine plasma" data-letter="Н"><a href="ru/norepinephrine.ru.html">Норадреналин в плазме</a></li>
<li data-k="Норметанефрин в суточной моче Норметанеприн (метаболит норадреналина) Normetanephrine норметанефрин" data-letter="Н"><a href="ru/normetanephrine.ru.html">Норметанефрин в суточной моче</a></li>
<li data-k="Носительство мутации SMN1 у родителей Тест на носительство мутации SMN1 у родителей SMN1 carrier testing Тест на носительство SMN1 у родителей Тест носительства SMN1" data-letter="Н"><a href="ru/smn1-carrier.ru.html">Носительство мутации SMN1 у родителей</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Общий анализ мочи Urinalysis" data-letter="О"><a href="ru/urinalysis.ru.html">Общий анализ мочи</a></li>
<li data-k="Общий белок Protein" data-letter="О"><a href="ru/tp.ru.html">Общий белок</a></li>
<li data-k="Общий холестерин Cholesterol" data-letter="О"><a href="ru/chol.ru.html">Общий холестерин</a></li>
<li data-k="ОГТТ с 75 г глюкозы ОГТТ с 75 г глюкозы (75‑граммовый оральный глюкозотолерантный тест)" data-letter="О"><a href="ru/ogtt-75g.ru.html">ОГТТ с 75 г глюкозы</a></li>
<li data-k="ОЖСС (общая железосвязывающая способность) TIBC" data-letter="О"><a href="ru/tibc.ru.html">ОЖСС (общая железосвязывающая способность)</a></li>
<li data-k="Оксалаты в суточной моче Оксалат мочи 24‑hour urine oxalate 24‑часовой сбор мочи – оксалат Urine oxalate" data-letter="О"><a href="ru/urine-oxalate.ru.html">Оксалаты в суточной моче</a></li>
<li data-k="Окситоцин в плазме Oxytocin Уровень окситоцина в плазме" data-letter="О"><a href="ru/oxytocin.ru.html">Окситоцин в плазме</a></li>
<li data-k="Олигоклональные полосы IgG в спинномозговой жидкости IgG oligoclonal bands CSF" data-letter="О"><a href="ru/og-poly-igg-csf.ru.html">Олигоклональные полосы IgG в спинномозговой жидкости</a></li>
<li data-k="Омега-3 индекс Омега-3" data-letter="О"><a href="ru/omega-3-index.ru.html">Омега-3 индекс</a></li>
<li data-k="Онкомаркеры (CEA, CA‑125, CA‑19‑9) Oncomarker panel" data-letter="О"><a href="ru/oncomarker-panel.ru.html">Онкомаркеры (CEA, CA‑125, CA‑19‑9)</a></li>
<li data-k="Опиоиды в моче (включая фентанил) Тест мочи на опиоиды (включая фентанил) Urine opioid test" data-letter="О"><a href="ru/urine-opioid.ru.html">Опиоиды в моче (включая фентанил)</a></li>
<li data-k="Описторхозный антиген в кале Opisthorchis antigen stool test" data-letter="О"><a href="ru/opistorchis-antigen.ru.html">Описторхозный антиген в кале</a></li>
<li data-k="Определение серогруппы и геномное типирование genome typing серогруппа" data-letter="О"><a href="ru/serogroup-typing.ru.html">Определение серогруппы и геномное типирование</a></li>
<li data-k="Органические кислоты в моче (OAT-тест) OAT Test" data-letter="О"><a href="ru/organic-acids-in-urine-oat-test.ru.html">Органические кислоты в моче (OAT-тест)</a></li>
<li data-k="Орексин (гипокретин-1) в спинномозговой жидкости Орекин в спинномозговой жидкости Orexin Orexin CSF Ореxин в спинномозговой жидкости" data-letter="О"><a href="ru/orexin.ru.html">Орексин (гипокретин-1) в спинномозговой жидкости</a></li>
<li data-k="Осмоляльность мочи Uosm" data-letter="О"><a href="ru/urine-osm.ru.html">Осмоляльность мочи</a></li>
<li data-k="Осмоляльность плазмы Plasma osmolality Осм плазмы осмоляльность плазмы" data-letter="О"><a href="ru/plasma-osm.ru.html">Осмоляльность плазмы</a></li>
<li data-k="Осмоляльность сыворотки Serum osmolarity" data-letter="О"><a href="ru/serum-osm.ru.html">Осмоляльность сыворотки</a></li>
<li data-k="Осмолярность слёзной жидкости Осмолярность слез Tear osmolarity" data-letter="О"><a href="ru/tear-osmolality.ru.html">Осмолярность слёзной жидкости</a></li>
<li data-k="Остеокальцин Osteocalcin" data-letter="О"><a href="ru/osteocalcin.ru.html">Остеокальцин</a></li>
<li data-k="ОТ-ПЦР вируса в крови PCR вируса в крови (RT‑PCR) Viral RT‑PCR" data-letter="О"><a href="ru/virus-rna-rtpcr.ru.html">ОТ-ПЦР вируса в крови</a></li>
<li data-k="ОТ-ПЦР мазка из горла/носоглотки RT-PCR мазка из горла/носоглотки Respiratory RT-PCR" data-letter="О"><a href="ru/respiratory-rt-pcr.ru.html">ОТ-ПЦР мазка из горла/носоглотки</a></li>
<li data-k="Ответ на вакцинацию (пневмококк, столбняк)" data-letter="О"><a href="ru/vaccine-response.ru.html">Ответ на вакцинацию (пневмококк, столбняк)</a></li>
<li data-k="Отношение CD4/CD8 в BAL (&gt;3,5) BAL CD4/CD8 ratio &gt; 3.5" data-letter="О"><a href="ru/bal-cd4-cd8-ratio.ru.html">Отношение CD4/CD8 в BAL (&gt;3,5)</a></li>
<li data-k="ОТ‑ПЦР слюны (повторно)" data-letter="О"><a href="ru/saliva-pcr-repeat.ru.html">ОТ‑ПЦР слюны (повторно)</a></li>
<li data-k="Очень длинноцепочечные жирные кислоты (C26:0) ВЛЦЖ (C26:0) VLCFA (C26:0) VLCFA C26:0" data-letter="О"><a href="ru/vlcfa-c26-0.ru.html">Очень длинноцепочечные жирные кислоты (C26:0)</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Панель NRAS/KIT NRAS/KIT panel" data-letter="П"><a href="ru/nras-kit-panel.ru.html">Панель NRAS/KIT</a></li>
<li data-k="Панель генов CMT (NGS) Charcot‑Marie‑Tooth gene panel" data-letter="П"><a href="ru/cmt-gene-panel.ru.html">Панель генов CMT (NGS)</a></li>
<li data-k="Панкреатическая амилаза Pancreatic amylase - amylase" data-letter="П"><a href="ru/amylase-p.ru.html">Панкреатическая амилаза</a></li>
<li data-k="Паратгормон Parathyroid hormone" data-letter="П"><a href="ru/pth.ru.html">Паратгормон</a></li>
<li data-k="Парциальное давление CO₂ в крови (pCO₂) Парциальное давление углекислого газа (pCO2) Partial pressure of CO2 pCO2" data-letter="П"><a href="ru/pco2.ru.html">Парциальное давление CO₂ в крови (pCO₂)</a></li>
<li data-k="Парциальное давление кислорода (pO2) Partial pressure of O2 pO2" data-letter="П"><a href="ru/po2.ru.html">Парциальное давление кислорода (pO2)</a></li>
<li data-k="Парциальное давление кислорода в артериальной крови (PaO2) PaO2 PaO2 (артериальный газ)" data-letter="П"><a href="ru/pao2.ru.html">Парциальное давление кислорода в артериальной крови (PaO2)</a></li>
<li data-k="Пепсиноген I/II (соотношение) Pepsinogen I/II ratio Пепсиноген I/II (низкий I/II)" data-letter="П"><a href="ru/pep-i-ii.ru.html">Пепсиноген I/II (соотношение)</a></li>
<li data-k="Пепсиноген I/II, гастрин‑17 Gastrin‑17 Pepsinogen I Pepsinogen II" data-letter="П"><a href="ru/pepsinogen-gastrin.ru.html">Пепсиноген I/II, гастрин‑17</a></li>
<li data-k="Пептид, связанный с геном кальцитонина (CGRP) Кальцитонин‑ген‑связанное пептидное (CGRP) CGRP calcitonin gene‑related peptide" data-letter="П"><a href="ru/cgrp.ru.html">Пептид, связанный с геном кальцитонина (CGRP)</a></li>
<li data-k="Первая порция мочи (лейкоциты, лейкоцитарная эстераза) Анализ первой порции мочи (лейкоциты, лейкоцитарная эстераза) first urine sample analysis анализ первой порции мочи (лейкоциты, лейкоцитарная эстераза)" data-letter="П"><a href="ru/urine-first-part.ru.html">Первая порция мочи (лейкоциты, лейкоцитарная эстераза)</a></li>
<li data-k="Перестройка ALK ALK rearrangement" data-letter="П"><a href="ru/alk-rearr.ru.html">Перестройка ALK</a></li>
<li data-k="Перестройка EWSR1‑FLI1 (FISH/RT‑PCR) FISH/RT‑PCR на перестройку EWSR1‑FLI1 (саркома Юинга)" data-letter="П"><a href="ru/ewsr1-fli1-fusion.ru.html">Перестройка EWSR1‑FLI1 (FISH/RT‑PCR)</a></li>
<li data-k="Перианальный мазок на посев стрептококка группы A Perianal swab culture for Strep A" data-letter="П"><a href="ru/strep-a-culture.ru.html">Перианальный мазок на посев стрептококка группы A</a></li>
<li data-k="Пируват в сыворотке serum pyruvate Пируват" data-letter="П"><a href="ru/pyruvate.ru.html">Пируват в сыворотке</a></li>
<li data-k="Плазменные свободные метанефрины Plasma free metanephrines" data-letter="П"><a href="ru/plasma-free-metanephrines.ru.html">Плазменные свободные метанефрины</a></li>
<li data-k="Плоский эпителий в моче" data-letter="П"><a href="ru/u-epi.ru.html">Плоский эпителий в моче</a></li>
<li data-k="ПНГ-клон (FLAER, проточная цитометрия) Тест на ПНГ‑клон (FLAER/флоу‑цитометрия) FLAER test PNH clone detection Тест на ПНГ-клон (FLAER/флоу‑цитометрия)" data-letter="П"><a href="ru/pnh-clone-flaer.ru.html">ПНГ-клон (FLAER, проточная цитометрия)</a></li>
<li data-k="По Нечипоренко: лейкоциты" data-letter="П"><a href="ru/un-wbc.ru.html">По Нечипоренко: лейкоциты</a></li>
<li data-k="По Нечипоренко: цилиндры" data-letter="П"><a href="ru/un-casts.ru.html">По Нечипоренко: цилиндры</a></li>
<li data-k="По Нечипоренко: эритроциты" data-letter="П"><a href="ru/un-rbc.ru.html">По Нечипоренко: эритроциты</a></li>
<li data-k="Полиовирус в кале (ПЦР) Poliovirus stool PCR" data-letter="П"><a href="ru/polio-pcr-stool.ru.html">Полиовирус в кале (ПЦР)</a></li>
<li data-k="Положительный посев крови Positive blood culture положительный посев крови" data-letter="П"><a href="ru/blood-culture-positive.ru.html">Положительный посев крови</a></li>
<li data-k="Порфирины плазмы Plasma porphyrins" data-letter="П"><a href="ru/plasma-porphyrins.ru.html">Порфирины плазмы</a></li>
<li data-k="Посев гнойного содержимого Culture of purulent material Purulent material culture Pus culture Посев гноя/материала из очага" data-letter="П"><a href="ru/purulent-culture.ru.html">Посев гнойного содержимого</a></li>
<li data-k="Посев гноя или раневого отделения Wound culture Wound exudate culture wound culture Посев гноя из раны Посев гноя/раневого отделения Посев из раневой жидкости/пузыря Посев из раны/абсцесса Посев отделяемого раны/гноя Посев раны" data-letter="П"><a href="ru/wound-culture.ru.html">Посев гноя или раневого отделения</a></li>
<li data-k="Посев гноя с чувствительностью к антибиотикам Pus culture with sensitivity Посев гноя с чувствительностью" data-letter="П"><a href="ru/pus-culture-sensitivity.ru.html">Посев гноя с чувствительностью к антибиотикам</a></li>
<li data-k="Посев желчи Bile culture" data-letter="П"><a href="ru/bile-culture.ru.html">Посев желчи</a></li>
<li data-k="Посев из глубоких тканей" data-letter="П"><a href="ru/deep-tissue-culture.ru.html">Посев из глубоких тканей</a></li>
<li data-k="Посев из горла (культура) Throat culture Культура из горла" data-letter="П"><a href="ru/throat-culture.ru.html">Посев из горла (культура)</a></li>
<li data-k="Посев из зева и носа" data-letter="П"><a href="ru/oral-nasal-culture.ru.html">Посев из зева и носа</a></li>
<li data-k="Посев из носа" data-letter="П"><a href="ru/nasal-culture.ru.html">Посев из носа</a></li>
<li data-k="Посев из очага с чувствительностью" data-letter="П"><a href="ru/culture-sensitivity.ru.html">Посев из очага с чувствительностью</a></li>
<li data-k="Посев из пустулы" data-letter="П"><a href="ru/pustule-culture.ru.html">Посев из пустулы</a></li>
<li data-k="Посев из раны с определением чувствительности Wound culture with susceptibility Посев раны с чувствительностью" data-letter="П"><a href="ru/wound-culture-sensitivity.ru.html">Посев из раны с определением чувствительности</a></li>
<li data-k="Посев кала + шига‑токсин (ИФА/ПЦР) Stool culture with Shiga toxin detection" data-letter="П"><a href="ru/stool-shiga.ru.html">Посев кала + шига‑токсин (ИФА/ПЦР)</a></li>
<li data-k="Посев кала на Salmonella (культура)" data-letter="П"><a href="ru/salmonella-culture.ru.html">Посев кала на Salmonella (культура)</a></li>
<li data-k="Посев кала на Shigella shigella culture" data-letter="П"><a href="ru/shigella-culture.ru.html">Посев кала на Shigella</a></li>
<li data-k="Посев кала на патогенные бактерии Stool culture Культура кала" data-letter="П"><a href="ru/stool-culture.ru.html">Посев кала на патогенные бактерии</a></li>
<li data-k="Посев кала с определением чувствительности Stool culture with sensitivity Посев кала с чувствительностью" data-letter="П"><a href="ru/stool-culture-sens.ru.html">Посев кала с определением чувствительности</a></li>
<li data-k="Посев костного мозга Bone marrow culture Культура костного мозга" data-letter="П"><a href="ru/bone-marrow-culture.ru.html">Посев костного мозга</a></li>
<li data-k="Посев крови Blood culture blood culture blood cultures Бактериологический посев крови Культура крови Посев крови (2 пары) посевы крови" data-letter="П"><a href="ru/blood-culture.ru.html">Посев крови</a></li>
<li data-k="Посев крови на грибы Blood culture for fungi Fungal blood culture" data-letter="П"><a href="ru/fungal-blood-culture.ru.html">Посев крови на грибы</a></li>
<li data-k="Посев ликвора CSF culture Посев спинномозговой жидкости" data-letter="П"><a href="ru/csf-culture.ru.html">Посев ликвора</a></li>
<li data-k="Посев мазка из носа Nasal swab culture" data-letter="П"><a href="ru/nasal-swab-culture.ru.html">Посев мазка из носа</a></li>
<li data-k="Посев мокроты Sputum culture sputum culture Бактериологический посев мокроты" data-letter="П"><a href="ru/sputum-culture.ru.html">Посев мокроты</a></li>
<li data-k="Посев мокроты на микобактерии (культура) TB culture mycobacterial culture" data-letter="П"><a href="ru/tb-culture.ru.html">Посев мокроты на микобактерии (культура)</a></li>
<li data-k="Посев мокроты с определением чувствительности к препаратам Sputum TB culture and susceptibility посев мокроты с определением чувствительности" data-letter="П"><a href="ru/tb-sputum-culture.ru.html">Посев мокроты с определением чувствительности к препаратам</a></li>
<li data-k="Посев молока" data-letter="П"><a href="ru/milk-culture.ru.html">Посев молока</a></li>
<li data-k="Посев мочи Urine culture urine culture посев мочи" data-letter="П"><a href="ru/urine-culture.ru.html">Посев мочи</a></li>
<li data-k="Посев на BCYE BCYE culture" data-letter="П"><a href="ru/culture-bcye.ru.html">Посев на BCYE</a></li>
<li data-k="Посев на Candida и стафилококк Candida and Staphylococcus culture" data-letter="П"><a href="ru/culture-candida-staph.ru.html">Посев на Candida и стафилококк</a></li>
<li data-k="Посев на грибы Fungal culture fungal culture Соскоб на грибы (посев)" data-letter="П"><a href="ru/fungal-culture.ru.html">Посев на грибы</a></li>
<li data-k="Посев на грибы и ПЦР fungal PCR fungal culture Посев на грибы / ПЦР" data-letter="П"><a href="ru/fungal-culture-pcr.ru.html">Посев на грибы и ПЦР</a></li>
<li data-k="Посев на стрептококк группы B Group B Streptococcus culture посев на стрептококк группы B" data-letter="П"><a href="ru/gbs-culture.ru.html">Посев на стрептококк группы B</a></li>
<li data-k="Посев новорожденного (кровь/ликвор)" data-letter="П"><a href="ru/neonate-culture.ru.html">Посев новорожденного (кровь/ликвор)</a></li>
<li data-k="Посев отделяемого Secretion culture" data-letter="П"><a href="ru/secretion-culture.ru.html">Посев отделяемого</a></li>
<li data-k="Посев отделяемого из уха Ear discharge culture" data-letter="П"><a href="ru/ear-discharge-culture.ru.html">Посев отделяемого из уха</a></li>
<li data-k="Посев пищи на Bacillus cereus Food Bacillus cereus culture" data-letter="П"><a href="ru/food-bacillus-cereus-culture.ru.html">Посев пищи на Bacillus cereus</a></li>
<li data-k="Посев плаценты/амниотической жидкости" data-letter="П"><a href="ru/placenta-amniotic-culture.ru.html">Посев плаценты/амниотической жидкости</a></li>
<li data-k="Посев с кожи Skin culture" data-letter="П"><a href="ru/skin-culture.ru.html">Посев с кожи</a></li>
<li data-k="Посев с края века Culture of eyelid margin Eyelid margin culture" data-letter="П"><a href="ru/eyelid-margin-culture.ru.html">Посев с края века</a></li>
<li data-k="Посев синовиальной жидкости Synovial fluid culture" data-letter="П"><a href="ru/synovial-culture.ru.html">Посев синовиальной жидкости</a></li>
<li data-k="Посев содержимого абсцесса Abscess content culture" data-letter="П"><a href="ru/abscess-culture.ru.html">Посев содержимого абсцесса</a></li>
<li data-k="Посев соскоба роговицы Corneal scrape culture" data-letter="П"><a href="ru/corneal-scrape-culture.ru.html">Посев соскоба роговицы</a></li>
<li data-k="Посев стула на Bacillus cereus Stool Bacillus cereus culture" data-letter="П"><a href="ru/stool-bacillus-cereus-culture.ru.html">Посев стула на Bacillus cereus</a></li>
<li data-k="Посев стула на Vibrio cholerae с определением серогруппы Cholera stool culture Посев стула на V. cholerae с определением серогруппы" data-letter="П"><a href="ru/cholera-culture.ru.html">Посев стула на Vibrio cholerae с определением серогруппы</a></li>
<li data-k="Посев стула на сальмонеллы, шигеллы, кампилобактер Stool culture for Salmonella, Shigella, Campylobacter" data-letter="П"><a href="ru/stool-pathogen-culture.ru.html">Посев стула на сальмонеллы, шигеллы, кампилобактер</a></li>
<li data-k="Посев/мазок из носа и рук на Staphylococcus aureus Nasal swab for S. aureus Screening S. aureus Мазки из носа/рук персонала на S. aureus" data-letter="П"><a href="ru/sa-screening.ru.html">Посев/мазок из носа и рук на Staphylococcus aureus</a></li>
<li data-k="Проба с дексаметазоном Тест подавления дексаметазоном DEXAMETHASONE_SUPPRESSION DST Dexamethasone suppression test тест подавления дексаметазоном (ночной)" data-letter="П"><a href="ru/dexamethasone-suppression.ru.html">Проба с дексаметазоном</a></li>
<li data-k="Прогестерон и эстрадиол (у женщин) Progesterone and Estradiol" data-letter="П"><a href="ru/e2.ru.html">Прогестерон и эстрадиол (у женщин)</a></li>
<li data-k="Програнулин в плазме" data-letter="П"><a href="ru/progranulin.ru.html">Програнулин в плазме</a></li>
<li data-k="Прозрачность мочи" data-letter="П"><a href="ru/u-clarity.ru.html">Прозрачность мочи</a></li>
<li data-k="Проинсулин Proinsulin проинсулин" data-letter="П"><a href="ru/proinsulin.ru.html">Проинсулин</a></li>
<li data-k="Прокальцитонин" data-letter="П"><a href="ru/pct.ru.html">Прокальцитонин</a></li>
<li data-k="Пролактин Prolactin" data-letter="П"><a href="ru/prl.ru.html">Пролактин</a></li>
<li data-k="Протеинурия (белок/креатинин в моче) Protein/creatinine ratio" data-letter="П"><a href="ru/protein-cre-ratio.ru.html">Протеинурия (белок/креатинин в моче)</a></li>
<li data-k="Протопорфирин эритроцитов EPP Erythrocyte protoporphyrin" data-letter="П"><a href="ru/protoporphyrin.ru.html">Протопорфирин эритроцитов</a></li>
<li data-k="Протромбин по Квику" data-letter="П"><a href="ru/pt-quick.ru.html">Протромбин по Квику</a></li>
<li data-k="Протромбиновое время" data-letter="П"><a href="ru/pt-sec.ru.html">Протромбиновое время</a></li>
<li data-k="Прямая иммунофлюоресценция (IgG/C3) в коже" data-letter="П"><a href="ru/skin-dif.ru.html">Прямая иммунофлюоресценция (IgG/C3) в коже</a></li>
<li data-k="Прямая проба Кумбса" data-letter="П"><a href="ru/combs-direct-test.ru.html">Прямая проба Кумбса</a></li>
<li data-k="ПСА общий" data-letter="П"><a href="ru/psa.ru.html">ПСА общий</a></li>
<li data-k="ПСА свободный" data-letter="П"><a href="ru/psa-free.ru.html">ПСА свободный</a></li>
<li data-k="Психозин Psychosin" data-letter="П"><a href="ru/psychosin.ru.html">Психозин</a></li>
<li data-k="Птерины в моче Urine pterins птерины в моче" data-letter="П"><a href="ru/urine-pterins.ru.html">Птерины в моче</a></li>
<li data-k="ПЦР Bartonella в аспирате лимфоузла Bartonella PCR lymph node aspirate" data-letter="П"><a href="ru/pcr-bartonella-ln.ru.html">ПЦР Bartonella в аспирате лимфоузла</a></li>
<li data-k="ПЦР BCR::ABL1 (количественная) BCR::ABL1 PCR BCR-ABL1 PCR (количественная) BCR-ABL1 quantitative PCR BCR‑ABL1 PCR" data-letter="П"><a href="ru/bcr-abl1-pcr.ru.html">ПЦР BCR::ABL1 (количественная)</a></li>
<li data-k="ПЦР ETV6::RUNX1 ETV6::RUNX1 PCR ETV6-RUNX1 fusion PCR" data-letter="П"><a href="ru/etv6-runx1-pcr.ru.html">ПЦР ETV6::RUNX1</a></li>
<li data-k="ПЦР H. pylori в кале/биоптате H. pylori PCR" data-letter="П"><a href="ru/hp-pcr.ru.html">ПЦР H. pylori в кале/биоптате</a></li>
<li data-k="ПЦР HHV‑8 в крови HHV‑8 PCR PCR HHV‑8 в крови" data-letter="П"><a href="ru/pcr-hhv8.ru.html">ПЦР HHV‑8 в крови</a></li>
<li data-k="ПЦР HSV в крови новорождённого PCR HSV в крови новорождённого" data-letter="П"><a href="ru/hsv-pcr-blood-neonate.ru.html">ПЦР HSV в крови новорождённого</a></li>
<li data-k="ПЦР HSV в ликворе PCR HSV в ликворе PCR HSV в ликворе (при подозрении на энцефалит)" data-letter="П"><a href="ru/hsv-pcr-csf.ru.html">ПЦР HSV в ликворе</a></li>
<li data-k="ПЦР HSV в спинномозговой жидкости HSV PCR CSF PCR HSV в CSF" data-letter="П"><a href="ru/hsv-csf-pcr.ru.html">ПЦР HSV в спинномозговой жидкости</a></li>
<li data-k="ПЦР Legionella в мокроте/БАЛ Legionella PCR sputum" data-letter="П"><a href="ru/pcr-legionella-sputum.ru.html">ПЦР Legionella в мокроте/БАЛ</a></li>
<li data-k="ПЦР Pneumocystis jirovecii в мокроте/БАЛ P. jirovecii PCR PCR Pneumocystis jirovecii в мокроте/бронхоальвеолярном лаваже" data-letter="П"><a href="ru/pcp-pcr.ru.html">ПЦР Pneumocystis jirovecii в мокроте/БАЛ</a></li>
<li data-k="ПЦР S. pneumoniae в крови/ликворе Streptococcus pneumoniae PCR" data-letter="П"><a href="ru/spneumo-pcr.ru.html">ПЦР S. pneumoniae в крови/ликворе</a></li>
<li data-k="ПЦР Sarcoptes scabiei PCR на Sarcoptes scabiei Sarcoptes PCR scabies PCR" data-letter="П"><a href="ru/sarcoptes-pcr.ru.html">ПЦР Sarcoptes scabiei</a></li>
<li data-k="ПЦР T. cruzi в крови T. cruzi PCR blood" data-letter="П"><a href="ru/pcr-t-cruzi-blood.ru.html">ПЦР T. cruzi в крови</a></li>
<li data-k="ПЦР Yersinia pestis Yersinia pestis PCR" data-letter="П"><a href="ru/yersinia-pcr.ru.html">ПЦР Yersinia pestis</a></li>
<li data-k="ПЦР амниотической жидкости Amniotic fluid PCR PCR амнио" data-letter="П"><a href="ru/amniotic-fluid-pcr.ru.html">ПЦР амниотической жидкости</a></li>
<li data-k="ПЦР в ликворе CSF PCR ПЦР ликвора" data-letter="П"><a href="ru/csf-pcr.ru.html">ПЦР в ликворе</a></li>
<li data-k="ПЦР ВИЧ у новорождённого HIV PCR neonate" data-letter="П"><a href="ru/hiv-pcr-neonate.ru.html">ПЦР ВИЧ у новорождённого</a></li>
<li data-k="ПЦР ВЭБ в крови PCR ВЭБ в крови EBV PCR blood" data-letter="П"><a href="ru/ebv-pcr-blood.ru.html">ПЦР ВЭБ в крови</a></li>
<li data-k="ПЦР ДНК B19 в крови" data-letter="П"><a href="ru/b19-pcr-blood.ru.html">ПЦР ДНК B19 в крови</a></li>
<li data-k="ПЦР ДНК VZV из содержимого пузырька или корочки ПЦР DNA VZV из содержимого пузырька или корочки PCR DNA VZV из содержимого пузырька или корочки PCR VZV VZV PCR Varicella-zoster virus PCR" data-letter="П"><a href="ru/vzv-pcr.ru.html">ПЦР ДНК VZV из содержимого пузырька или корочки</a></li>
<li data-k="ПЦР к краснухе PCR Rubella Rubella PCR Rubella PCR (мазок из носоглотки/урины)" data-letter="П"><a href="ru/rubella-pcr.ru.html">ПЦР к краснухе</a></li>
<li data-k="ПЦР кала на Salmonella PCR Salmonella stool PCR кала Salmonella Salmonella PCR stool" data-letter="П"><a href="ru/pcr-salmonella.ru.html">ПЦР кала на Salmonella</a></li>
<li data-k="ПЦР кала на ДНК Shigella (ген ipaH) ПЦР кала на DNA Shigella (ген ipaH) Shigella ipaH PCR" data-letter="П"><a href="ru/shigella-pcr.ru.html">ПЦР кала на ДНК Shigella (ген ipaH)</a></li>
<li data-k="ПЦР кала на норовирус Norovirus PCR PCR кала на норовирус" data-letter="П"><a href="ru/pcr-norovirus.ru.html">ПЦР кала на норовирус</a></li>
<li data-k="ПЦР кала на патогены Кал на патогены PCR" data-letter="П"><a href="ru/stool-pathogen-pcr.ru.html">ПЦР кала на патогены</a></li>
<li data-k="ПЦР кала на ротавирус Rotavirus PCR" data-letter="П"><a href="ru/pcr-rotavirus.ru.html">ПЦР кала на ротавирус</a></li>
<li data-k="ПЦР кала на энтеровирусы Stool enterovirus PCR Enterovirus PCR stool Enterovirus stool PCR" data-letter="П"><a href="ru/enterovirus-pcr-stool.ru.html">ПЦР кала на энтеровирусы</a></li>
<li data-k="ПЦР кожи (биопсия) Skin biopsy PCR" data-letter="П"><a href="ru/pcr-skin-biopsy.ru.html">ПЦР кожи (биопсия)</a></li>
<li data-k="ПЦР крови" data-letter="П"><a href="ru/blood-pcr.ru.html">ПЦР крови</a></li>
<li data-k="ПЦР крови или ликвора Полимеразная цепная реакция крови или ликвора PCR крови PCR крови/ликвора ПЦР крови или ликвора" data-letter="П"><a href="ru/pcr-blood-csf.ru.html">ПЦР крови или ликвора</a></li>
<li data-k="ПЦР крови на вирус Эбола Ebola PCR PCR крови на вирус Эбола" data-letter="П"><a href="ru/ebola-rna-pcr.ru.html">ПЦР крови на вирус Эбола</a></li>
<li data-k="ПЦР ликвора (бактерии, вирусы) Полимеразная цепная реакция ликвора (бактерии/вирусы) PCR CSF PCR ликвора ПЦР ликвора (бактерии/вирусы)" data-letter="П"><a href="ru/pcr-csf.ru.html">ПЦР ликвора (бактерии, вирусы)</a></li>
<li data-k="ПЦР мазка из носоглотки на Bordetella pertussis PCR назофарингеального мазка на Bordetella pertussis PCR коклюш Pertussis PCR ПЦР на коклюш" data-letter="П"><a href="ru/pertussis-pcr.ru.html">ПЦР мазка из носоглотки на Bordetella pertussis</a></li>
<li data-k="ПЦР на Anaplasma phagocytophilum Anaplasma PCR PCR Anaplasma phagocytophilum PCR к Anaplasma phagocytophilum" data-letter="П"><a href="ru/anaplasma-pcr.ru.html">ПЦР на Anaplasma phagocytophilum</a></li>
<li data-k="ПЦР на Candida PCR на Candida" data-letter="П"><a href="ru/candida-pcr.ru.html">ПЦР на Candida</a></li>
<li data-k="ПЦР на Gardnerella, Atopobium, Prevotella ПЦР‑тест на Gardnerella, Atopobium, Prevotella" data-letter="П"><a href="ru/pcr-gardnerella-panel.ru.html">ПЦР на Gardnerella, Atopobium, Prevotella</a></li>
<li data-k="ПЦР на mpox (мазок с сыпи) Monkeypox PCR PCR mpox (мазок с сыпи)" data-letter="П"><a href="ru/pcr-mpox.ru.html">ПЦР на mpox (мазок с сыпи)</a></li>
<li data-k="ПЦР на Mycobacterium tuberculosis в мокроте MTB PCR PCR TB PCR на M. tuberculosis в мокроте" data-letter="П"><a href="ru/mtb-pcr.ru.html">ПЦР на Mycobacterium tuberculosis в мокроте</a></li>
<li data-k="ПЦР на Mycoplasma genitalium Mycoplasma genitalium PCR PCR M. genitalium" data-letter="П"><a href="ru/m-genitalium-pcr.ru.html">ПЦР на Mycoplasma genitalium</a></li>
<li data-k="ПЦР на Neisseria gonorrhoeae Gonorrhea PCR PCR Neisseria gonorrhoeae" data-letter="П"><a href="ru/gonorrhea-pcr.ru.html">ПЦР на Neisseria gonorrhoeae</a></li>
<li data-k="ПЦР на Plasmodium" data-letter="П"><a href="ru/malaria-pcr.ru.html">ПЦР на Plasmodium</a></li>
<li data-k="ПЦР на SARS-CoV-2 PCR на SARS‑CoV‑2 COVID-19 PCR" data-letter="П"><a href="ru/sars-cov2-pcr.ru.html">ПЦР на SARS-CoV-2</a></li>
<li data-k="ПЦР на SARS‑CoV‑2 и грипп Multiplex PCR SARS-CoV-2/Influenza PCR COVID-19 and flu" data-letter="П"><a href="ru/sars-cov2-influenza-pcr.ru.html">ПЦР на SARS‑CoV‑2 и грипп</a></li>
<li data-k="ПЦР на Treponema pallidum из язвы/высыпаний PCR for Treponema pallidum" data-letter="П"><a href="ru/pcr-treponema.ru.html">ПЦР на Treponema pallidum из язвы/высыпаний</a></li>
<li data-k="ПЦР на Vibrio cholerae в стуле Cholera PCR ПЦР на V. cholerae в стуле" data-letter="П"><a href="ru/cholera-pcr.ru.html">ПЦР на Vibrio cholerae в стуле</a></li>
<li data-k="ПЦР на вирус денге PCR/NAAT DENV Dengue PCR" data-letter="П"><a href="ru/dengue-pcr.ru.html">ПЦР на вирус денге</a></li>
<li data-k="ПЦР на вирус Зика (моча/кровь) Zika virus PCR тест на Zika PCR (моча/кровь)" data-letter="П"><a href="ru/zika-pcr.ru.html">ПЦР на вирус Зика (моча/кровь)</a></li>
<li data-k="ПЦР на вирус простого герпеса (HSV) HSV DNA PCR HSV PCR HSV PCR lesion PCR HSV DNA из поражения PCR HSV DNA из соскоба поражения ПЦР на ВПГ (герпес)" data-letter="П"><a href="ru/hsv-pcr.ru.html">ПЦР на вирус простого герпеса (HSV)</a></li>
<li data-k="ПЦР на вирус простого герпеса из язв HSV PCR из язв PCR HSV DNA из свежего пузырька/язвы Тест на HSV PCR из язв" data-letter="П"><a href="ru/hsv-pcr-lesion.ru.html">ПЦР на вирус простого герпеса из язв</a></li>
<li data-k="ПЦР на вирусный геном PCR for viral genome viral genome PCR" data-letter="П"><a href="ru/viral-pcr.ru.html">ПЦР на вирусный геном</a></li>
<li data-k="ПЦР на вирусы Virus PCR" data-letter="П"><a href="ru/virus-pcr.ru.html">ПЦР на вирусы</a></li>
<li data-k="ПЦР на вирусы (аденовирус, герпес) Viral multiplex PCR" data-letter="П"><a href="ru/virus-multiplex-pcr.ru.html">ПЦР на вирусы (аденовирус, герпес)</a></li>
<li data-k="ПЦР на ген tox" data-letter="П"><a href="ru/tox-gene-pcr.ru.html">ПЦР на ген tox</a></li>
<li data-k="ПЦР на гены mecA/mecC (метициллин-резистентный S. aureus) mecA PCR mecC PCR ПЦР mecA/mecC" data-letter="П"><a href="ru/mrsa-pcr.ru.html">ПЦР на гены mecA/mecC (метициллин-резистентный S. aureus)</a></li>
<li data-k="ПЦР на гены токсинов Clostridioides difficile в кале ПЦР на гены токсина кала C. difficile toxin gene PCR" data-letter="П"><a href="ru/cdi-pcr-toxin.ru.html">ПЦР на гены токсинов Clostridioides difficile в кале</a></li>
<li data-k="ПЦР на герпес Herpes PCR PCR герпеса" data-letter="П"><a href="ru/herpes-pcr.ru.html">ПЦР на герпес</a></li>
<li data-k="ПЦР на гонококк в синовиальной жидкости PCR Neisseria gonorrhoeae synovial fluid Synovial fluid gonorrhea PCR" data-letter="П"><a href="ru/pcr-gonorrhea-syn.ru.html">ПЦР на гонококк в синовиальной жидкости</a></li>
<li data-k="ПЦР на гонококк и хламидии GC/Chlamydia NAAT GC/Chlamydia PCR Gonorrhea and chlamydia PCR ПЦР на гонорею и хламидиоз ПЦР/NAAT на хламидии и гонококк" data-letter="П"><a href="ru/gc-chlam-pcr.ru.html">ПЦР на гонококк и хламидии</a></li>
<li data-k="ПЦР на гонорею и хламидии из прямой кишки ПЦР на гонорею и хламидию из прямой кишки ПЦР на гонорею и хламидии из прямой кишки" data-letter="П"><a href="ru/ngct-rectal-pcr.ru.html">ПЦР на гонорею и хламидии из прямой кишки</a></li>
<li data-k="ПЦР на гонорею, хламидиоз, трихомониаз STI multiplex PCR" data-letter="П"><a href="ru/sti-multiplex-pcr.ru.html">ПЦР на гонорею, хламидиоз, трихомониаз</a></li>
<li data-k="ПЦР на грипп (молекулярный тест) Flu PCR Influenza PCR PCR на грипп" data-letter="П"><a href="ru/influenza-pcr.ru.html">ПЦР на грипп (молекулярный тест)</a></li>
<li data-k="ПЦР на грипп A (H1N1) в мазке из носоглотки PCR на грипп A (H1N1) в мазке из носоглотки Flu A H1N1 PCR Influenza A H1N1 PCR" data-letter="П"><a href="ru/influenza-a-h1n1-pcr.ru.html">ПЦР на грипп A (H1N1) в мазке из носоглотки</a></li>
<li data-k="ПЦР на грипп A (мазок из носоглотки) PCR influenza A (назофарингеальный) PCR influenza A (nasopharyngeal)" data-letter="П"><a href="ru/influenza-a-pcr.ru.html">ПЦР на грипп A (мазок из носоглотки)</a></li>
<li data-k="ПЦР на дерматофиты" data-letter="П"><a href="ru/dermatophytes-pcr.ru.html">ПЦР на дерматофиты</a></li>
<li data-k="ПЦР на ДНК Coccidioides Coccidioides PCR ПЦР на ДНК Coccidioides в мокроте/тканях" data-letter="П"><a href="ru/coccidioides-pcr.ru.html">ПЦР на ДНК Coccidioides</a></li>
<li data-k="ПЦР на ДНК Histoplasma (ткань, БАЛ) PCR for Histoplasma DNA (tissue, BAL) Histoplasma PCR" data-letter="П"><a href="ru/histo-pcr.ru.html">ПЦР на ДНК Histoplasma (ткань, БАЛ)</a></li>
<li data-k="ПЦР на ДНК Leishmania Leishmania PCR ПЦР крови/тканевого материала на ДНК Leishmania" data-letter="П"><a href="ru/leishmania-pcr.ru.html">ПЦР на ДНК Leishmania</a></li>
<li data-k="ПЦР на ДНК Toxoplasma (кровь/спинномозговая жидкость) ПЦР на DNA Toxoplasma (кровь/спинномозговая жидкость) PCR Toxoplasma DNA Toxoplasma PCR ПЦР на Toxoplasma DNA (кровь/спинномозговая жидкость)" data-letter="П"><a href="ru/toxo-pcr.ru.html">ПЦР на ДНК Toxoplasma (кровь/спинномозговая жидкость)</a></li>
<li data-k="ПЦР на ДНК остриц в кале Enterobius PCR" data-letter="П"><a href="ru/pcr-ostrich.ru.html">ПЦР на ДНК остриц в кале</a></li>
<li data-k="ПЦР на инфекции, передающиеся половым путём (ИППП) PCR на инфекции, передающиеся половым путём (ИППП) PCR STI PCR на ИППП" data-letter="П"><a href="ru/pcr-sti.ru.html">ПЦР на инфекции, передающиеся половым путём (ИППП)</a></li>
<li data-k="ПЦР на ИППП (гонококк, хламидии, микоплазма) Multiplex STI PCR PCR на ИППП STI PCR panel ПЦР на хламидии, гонококки, трихомонады" data-letter="П"><a href="ru/sti-pcr-panel.ru.html">ПЦР на ИППП (гонококк, хламидии, микоплазма)</a></li>
<li data-k="ПЦР на РСВ (респираторно-синцитиальный вирус) ПЦР на RSV (мазок из носа) PCR на RSV (мазок из носа) RSV PCR" data-letter="П"><a href="ru/pcr-rsv.ru.html">ПЦР на РСВ (респираторно-синцитиальный вирус)</a></li>
<li data-k="ПЦР на трихомонады PCR Trichomonas PCR на Trichomonas vaginalis (молекулярный тест) Trichomonas PCR" data-letter="П"><a href="ru/trichomonas-pcr.ru.html">ПЦР на трихомонады</a></li>
<li data-k="ПЦР на туберкулез Mycobacterium tuberculosis PCR PCR_TB TB PCR" data-letter="П"><a href="ru/pcr-tb.ru.html">ПЦР на туберкулез</a></li>
<li data-k="ПЦР на хантавирус Hantavirus PCR PCR на хантавирус" data-letter="П"><a href="ru/hantavirus-pcr.ru.html">ПЦР на хантавирус</a></li>
<li data-k="ПЦР на хламидии Chlamydia PCR Chlamydia trachomatis PCR PCR C. trachomatis PCR Chlamydia PCR Chlamydia trachomatis ПЦР на Chlamydia trachomatis ПЦР на Chlamydia trachomatis (влагалищный/уретральный/прямокишечный/глоточный мазок) Тест ПЦР хламидий Тест на хламидии (PCR)" data-letter="П"><a href="ru/chlam-pcr.ru.html">ПЦР на хламидии</a></li>
<li data-k="ПЦР на цитомегаловирус (ЦМВ) CMV PCR" data-letter="П"><a href="ru/cmv-pcr.ru.html">ПЦР на цитомегаловирус (ЦМВ)</a></li>
<li data-k="ПЦР на энтеровирусы (мазок из носоглотки) Enterovirus PCR (nasopharyngeal swab) Enterovirus NP PCR Enterovirus PCR nasopharyngeal" data-letter="П"><a href="ru/enterovirus-pcr-np.ru.html">ПЦР на энтеровирусы (мазок из носоглотки)</a></li>
<li data-k="ПЦР на энтеровирусы в ликворе Enterovirus PCR (CSF) Enterovirus CSF PCR Enterovirus PCR CSF" data-letter="П"><a href="ru/enterovirus-pcr-csf.ru.html">ПЦР на энтеровирусы в ликворе</a></li>
<li data-k="ПЦР на эпидемический паротит PCR на эпидемический паротит Mumps PCR PCR паротит mumps PCR saliva ПЦР вируса паротита в слюне" data-letter="П"><a href="ru/mumps-pcr.ru.html">ПЦР на эпидемический паротит</a></li>
<li data-k="ПЦР ногтевых масс Nail PCR" data-letter="П"><a href="ru/pcr-nail.ru.html">ПЦР ногтевых масс</a></li>
<li data-k="ПЦР ректального мазка Ректальный мазок на ПЦР (при анальном контакте) Rectal swab PCR" data-letter="П"><a href="ru/rectal-swab-pcr.ru.html">ПЦР ректального мазка</a></li>
<li data-k="ПЦР РНК вируса в крови/ликворе/мочи Viral RNA PCR" data-letter="П"><a href="ru/viral-rna-pcr.ru.html">ПЦР РНК вируса в крови/ликворе/мочи</a></li>
<li data-k="ПЦР РНК вируса Зика в моче Zika virus RNA PCR urine" data-letter="П"><a href="ru/zika-rna-pcr-urine.ru.html">ПЦР РНК вируса Зика в моче</a></li>
<li data-k="ПЦР РНК вируса Зика в сыворотке Zika virus RNA PCR serum" data-letter="П"><a href="ru/zika-rna-pcr-serum.ru.html">ПЦР РНК вируса Зика в сыворотке</a></li>
<li data-k="ПЦР РНК вируса чикунгунья ПЦР RNA Chikungunya Chikungunya RNA PCR PCR chikungunya (RNA)" data-letter="П"><a href="ru/chikv-rna-pcr.ru.html">ПЦР РНК вируса чикунгунья</a></li>
<li data-k="ПЦР синовиальной жидкости Synovial fluid PCR" data-letter="П"><a href="ru/pcr-synovial-fluid.ru.html">ПЦР синовиальной жидкости</a></li>
<li data-k="ПЦР соскоба роговицы ПЦР соскоба Corneal scrape PCR" data-letter="П"><a href="ru/corneal-scrape-pcr.ru.html">ПЦР соскоба роговицы</a></li>
<li data-k="ПЦР спермы на Ebola Ebola sperm PCR PCR спермы на Ebola" data-letter="П"><a href="ru/ebola-sperm-pcr.ru.html">ПЦР спермы на Ebola</a></li>
<li data-k="ПЦР/посев кала на Salmonella, Shigella, Yersinia, Campylobacter PCR/посев кала (Salmonella, Shigella, Yersinia, Campylobacter) Stool bacterial panel" data-letter="П"><a href="ru/stool-pathogens.ru.html">ПЦР/посев кала на Salmonella, Shigella, Yersinia, Campylobacter</a></li>
<li data-k="ПЦР‑панель кала (Giardia)" data-letter="П"><a href="ru/giardia-pcr-panel.ru.html">ПЦР‑панель кала (Giardia)</a></li>
</ul></div>
<div class="ed-group" data-letter="Р"><h3 id="l-%D0%A0">Р</h3>
<ul>
<li data-k="Растворимый рецептор IL‑2 (sIL‑2R) Soluble IL‑2 receptor sIL‑2R (растворимый рецептор IL‑2)" data-letter="Р"><a href="ru/sil2r.ru.html">Растворимый рецептор IL‑2 (sIL‑2R)</a></li>
<li data-k="Расчётная СКФ (eGFR) eGFR Estimated GFR" data-letter="Р"><a href="ru/egfr.ru.html">Расчётная СКФ (eGFR)</a></li>
<li data-k="Реакция нейтрализации (PRNT) PRNT (нейтрализационный тест) Plaque reduction neutralization test" data-letter="Р"><a href="ru/prnt.ru.html">Реакция нейтрализации (PRNT)</a></li>
<li data-k="Ревматоидный фактор Rheumatoid factor" data-letter="Р"><a href="ru/rf.ru.html">Ревматоидный фактор</a></li>
<li data-k="Ренин RENIN Renin ренин" data-letter="Р"><a href="ru/renin.ru.html">Ренин</a></li>
<li data-k="Ретикулоциты" data-letter="Р"><a href="ru/retic.ru.html">Ретикулоциты</a></li>
<li data-k="РНК вируса гепатита A (ПЦР) HAV RNA PCR HAV RNA Hepatitis A virus RNA PCR" data-letter="Р"><a href="ru/hav-rna.ru.html">РНК вируса гепатита A (ПЦР)</a></li>
<li data-k="РНК вируса гепатита C (ПЦР) HCV RNA HCV RNA PCR HCV viral load Hepatitis C virus RNA РНК ВГС (ПЦР)" data-letter="Р"><a href="ru/hcv-rna.ru.html">РНК вируса гепатита C (ПЦР)</a></li>
<li data-k="РЭА" data-letter="Р"><a href="ru/cea.ru.html">РЭА</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="С-пептид C-Peptide" data-letter="С"><a href="ru/cpep.ru.html">С-пептид</a></li>
<li data-k="С-реактивный белок C-reactive protein – protein" data-letter="С"><a href="ru/crp.ru.html">С-реактивный белок</a></li>
<li data-k="Салицилаты (уровень в крови) Blood salicylate level Salicylates (blood level)" data-letter="С"><a href="ru/salicylates-blood.ru.html">Салицилаты (уровень в крови)</a></li>
<li data-k="Свинец в крови Blood lead Blood lead level Lead level Pb Pb blood blood lead Уровень свинца в крови уровень свинца" data-letter="С"><a href="ru/blood-lead.ru.html">Свинец в крови</a></li>
<li data-k="Свободные лёгкие цепи κ/λ FLC Free light chains Free κ and λ chains free light chains κ/λ chains κ/λ свободные цепи Свободные лёгкие цепи (κ/λ)" data-letter="С"><a href="ru/free-light-chains.ru.html">Свободные лёгкие цепи κ/λ</a></li>
<li data-k="Связывание VWF с коллагеном (VWF:CB) VWF collagen binding" data-letter="С"><a href="ru/vwf-cb.ru.html">Связывание VWF с коллагеном (VWF:CB)</a></li>
<li data-k="Связывание VWF с фактором VIII (VWF:FVIIIB) VWF factor VIII binding" data-letter="С"><a href="ru/vwf-fviiiib.ru.html">Связывание VWF с фактором VIII (VWF:FVIIIB)</a></li>
<li data-k="Секвенирование POLE POLE sequencing" data-letter="С"><a href="ru/pole-seq.ru.html">Секвенирование POLE</a></li>
<li data-k="Секвенирование гена HEXA HEXA gene sequencing" data-letter="С"><a href="ru/hexa-sequencing.ru.html">Секвенирование гена HEXA</a></li>
<li data-k="Секвенирование гена PRNP PRNP sequencing" data-letter="С"><a href="ru/prnp-sequencing.ru.html">Секвенирование гена PRNP</a></li>
<li data-k="Секвенирование длинных прочтений гена HTT Длинночтение (long‑read sequencing) HTT HTT long‑read sequencing" data-letter="С"><a href="ru/htt-long-read-sequencing.ru.html">Секвенирование длинных прочтений гена HTT</a></li>
<li data-k="Секвенирование экзома, хромосомный микроматричный анализ Генетическое исследование (экзом, МКА) Экзомное секвенирование" data-letter="С"><a href="ru/exome-sequencing.ru.html">Секвенирование экзома, хромосомный микроматричный анализ</a></li>
<li data-k="Селен Selenium" data-letter="С"><a href="ru/se.ru.html">Селен</a></li>
<li data-k="Серологические тесты на сифилис, ВИЧ, герпес" data-letter="С"><a href="ru/serol-syphilis-hiv-hsv.ru.html">Серологические тесты на сифилис, ВИЧ, герпес</a></li>
<li data-k="Серологический IgG к H. pylori H. pylori IgG serology" data-letter="С"><a href="ru/hp-igg.ru.html">Серологический IgG к H. pylori</a></li>
<li data-k="Серологический тест IgG к T. cruzi (двойное ИФА/РНИФ) Chagas disease IgG serology" data-letter="С"><a href="ru/serol-t-cruzi-igg.ru.html">Серологический тест IgG к T. cruzi (двойное ИФА/РНИФ)</a></li>
<li data-k="Серологический тест на антитела (парные пробы) paired serology" data-letter="С"><a href="ru/serum-antibody-pair.ru.html">Серологический тест на антитела (парные пробы)</a></li>
<li data-k="Серологический тест на антитела к Leishmania Leishmania serology" data-letter="С"><a href="ru/leishmania-serum.ru.html">Серологический тест на антитела к Leishmania</a></li>
<li data-k="Серология (парные сыворотки) Convalescent serum serology" data-letter="С"><a href="ru/serology-convalescent.ru.html">Серология (парные сыворотки)</a></li>
<li data-k="Серология Borrelia Borrelia serology Серология боррелиоза" data-letter="С"><a href="ru/borrelia-ser.ru.html">Серология Borrelia</a></li>
<li data-k="Серология Campylobacter jejuni и других предшествующих инфекций Campylobacter serology Serology of preceding infections Серология *Campylobacter jejuni* и других предшествующих инфекций" data-letter="С"><a href="ru/campylobacter-serum.ru.html">Серология Campylobacter jejuni и других предшествующих инфекций</a></li>
<li data-k="Серология IgG/IgM к Bartonella henselae Bartonella henselae serology" data-letter="С"><a href="ru/bartonella-serum-igg-igm.ru.html">Серология IgG/IgM к Bartonella henselae</a></li>
<li data-k="Серология на Rickettsia prowazekii Rickettsia prowazekii serology" data-letter="С"><a href="ru/rickettsia-prowazekii-ser.ru.html">Серология на Rickettsia prowazekii</a></li>
<li data-k="Серология на бартонеллы Bartonella serology Serology Bartonella" data-letter="С"><a href="ru/bartonella-ser.ru.html">Серология на бартонеллы</a></li>
<li data-k="Серология на Эболу/Марбург (IgM/IgG) Ebola serology IgM/IgG Ebola IgM/IgG Marburg Marburg serology Serology for Ebola/Marburg (IgM/IgG)" data-letter="С"><a href="ru/ebola-marburg-ser.ru.html">Серология на Эболу/Марбург (IgM/IgG)</a></li>
<li data-k="Серология на эхинококк (ИФА)" data-letter="С"><a href="ru/echinococcus-serum.ru.html">Серология на эхинококк (ИФА)</a></li>
<li data-k="Серология/ПЦР вирусов (ВИЧ, гепатиты, парвовирус)" data-letter="С"><a href="ru/virus-sero-pcr-panel.ru.html">Серология/ПЦР вирусов (ВИЧ, гепатиты, парвовирус)</a></li>
<li data-k="Серология/ПЦР на Bartonella quintana Bartonella quintana test" data-letter="С"><a href="ru/bartonella-quintana-ser.ru.html">Серология/ПЦР на Bartonella quintana</a></li>
<li data-k="Серология/ПЦР на Borrelia recurrentis Borrelia recurrentis test" data-letter="С"><a href="ru/borrelia-recurrentis-ser.ru.html">Серология/ПЦР на Borrelia recurrentis</a></li>
<li data-k="Серотипирование изолята Isolate serotyping" data-letter="С"><a href="ru/isolate-serotyping.ru.html">Серотипирование изолята</a></li>
<li data-k="Серотонин (в плазме) Plasma serotonin" data-letter="С"><a href="ru/serotonin-plasma.ru.html">Серотонин (в плазме)</a></li>
<li data-k="Скрининг на наркотики/алкоголь Drug and alcohol screening скрининг на наркотики/алкоголь" data-letter="С"><a href="ru/drug-alcohol-screen.ru.html">Скрининг на наркотики/алкоголь</a></li>
<li data-k="Скрытая кровь в кале FIT FIT (иммунохимический тест кала) FIT (тест кала на скрытую кровь) FOBT FOBT (тест на скрытую кровь в кале) Fecal immunochemical test Fecal occult blood test Анализ кала на скрытую кровь Иммунохимический тест на скрытую кровь (FIT) Кал на скрытую кровь Кал на скрытую кровь (occult blood) Тест на скрытую кровь в кале" data-letter="С"><a href="ru/stool-occult.ru.html">Скрытая кровь в кале</a></li>
<li data-k="СКФ (расчёт по креатинину) GFR eGFR calculation" data-letter="С"><a href="ru/gfr-calc.ru.html">СКФ (расчёт по креатинину)</a></li>
<li data-k="Слизь в моче" data-letter="С"><a href="ru/u-mucus.ru.html">Слизь в моче</a></li>
<li data-k="Слияние ROS1 ROS1 fusion" data-letter="С"><a href="ru/ros1-fusion.ru.html">Слияние ROS1</a></li>
<li data-k="Слияние генов NTRK Тест на слияние NTRK NTRK gene fusion test" data-letter="С"><a href="ru/ntrk-fusion.ru.html">Слияние генов NTRK</a></li>
<li data-k="Слюноотделение (объём, состав) Saliva composition Saliva secretion volume" data-letter="С"><a href="ru/saliva-secretion.ru.html">Слюноотделение (объём, состав)</a></li>
<li data-k="Соотношение Aβ42/Aβ40 в спинномозговой жидкости Aβ42/Aβ40 ratio (CSF) Aβ42/Aβ40 ratio CSF CSF Aβ42/40 ratio" data-letter="С"><a href="ru/csf-abeta42-40-ratio.ru.html">Соотношение Aβ42/Aβ40 в спинномозговой жидкости</a></li>
<li data-k="Соотношение Aβ42/Aβ40 в сыворотке Blood amyloid‑β 42/40 ratio" data-letter="С"><a href="ru/serum-abeta42-40-ratio.ru.html">Соотношение Aβ42/Aβ40 в сыворотке</a></li>
<li data-k="Соотношение sFlt‑1/PlGF sFlt-1/PlGF ratio" data-letter="С"><a href="ru/sflt1-plgf-ratio.ru.html">Соотношение sFlt‑1/PlGF</a></li>
<li data-k="Соотношение альдостерон/ренин (ARR) ARR Aldosterone/renin ratio соотношение альдостерон/ренин (ARR)" data-letter="С"><a href="ru/arr.ru.html">Соотношение альдостерон/ренин (ARR)</a></li>
<li data-k="Соотношение фенилаланин/тирозин в крови Phenylalanine/tyrosine ratio соотношение фенилаланин/тирозин в крови" data-letter="С"><a href="ru/phe-tyr-ratio.ru.html">Соотношение фенилаланин/тирозин в крови</a></li>
<li data-k="Соскоб на энтеробиоз Enterobius vermicularis stool exam" data-letter="С"><a href="ru/enterobius-smear.ru.html">Соскоб на энтеробиоз</a></li>
<li data-k="СОЭ (ESR) ESR" data-letter="С"><a href="ru/esr.ru.html">СОЭ (ESR)</a></li>
<li data-k="Специфическая ПЦР на вирус Variola PCR (Variola) – специфическая ПЦР Variola PCR" data-letter="С"><a href="ru/variola-pcr.ru.html">Специфическая ПЦР на вирус Variola</a></li>
<li data-k="Специфические IgE к пшенице wheat specific IgE" data-letter="С"><a href="ru/wheat-specific-ige.ru.html">Специфические IgE к пшенице</a></li>
<li data-k="Специфические антитела к центромеру, Scl‑70 и др. Centromere antibodies Scl-70 antibodies специфические антитела к центромеру, Scl‑70 и др" data-letter="С"><a href="ru/specific-autoantibodies.ru.html">Специфические антитела к центромеру, Scl‑70 и др.</a></li>
<li data-k="Специфический IgE IgE к аллергенам Specific IgE sIgE specific IgE specific IgE skin test Специфические IgE Специфические IgE (кожные пробы) Специфические IgE к аллергенам Специфический IgE (sIgE) к пищевому аллергену Специфический IgE к аллергенам специфический IgE специфический IgE (sIgE)" data-letter="С"><a href="ru/specific-ige.ru.html">Специфический IgE</a></li>
<li data-k="Специфический IgE к белку коровьего молока Cow&#x27;s milk specific IgE специфический IgE к белку коровьего молока" data-letter="С"><a href="ru/specific-ige-cow-milk.ru.html">Специфический IgE к белку коровьего молока</a></li>
<li data-k="Специфический IgE к латексу Specific IgE latex" data-letter="С"><a href="ru/ige-latex.ru.html">Специфический IgE к латексу</a></li>
<li data-k="Специфический IgE к яду пчелы/осы/шершня IgE к яду пчел Venom specific IgE Специфические IgE к яду пчелы/осы/шершня" data-letter="С"><a href="ru/specific-ige-venom.ru.html">Специфический IgE к яду пчелы/осы/шершня</a></li>
<li data-k="Средняя концентрация гемоглобина в эритроците (MCHC)" data-letter="С"><a href="ru/mchc.ru.html">Средняя концентрация гемоглобина в эритроците (MCHC)</a></li>
<li data-k="Статус ER/PR (иммунохимия) ER/PR статус (иммунохимия)" data-letter="С"><a href="ru/er-pr-ihc.ru.html">Статус ER/PR (иммунохимия)</a></li>
<li data-k="Статус HER2 Тестирование HER2 HER2 testing HER2 статус" data-letter="С"><a href="ru/her2-test.ru.html">Статус HER2</a></li>
<li data-k="Статус HER2 (иммунохимия/FISH) HER2 статус (иммунохимия/FISH)" data-letter="С"><a href="ru/her2-ihc-fish.ru.html">Статус HER2 (иммунохимия/FISH)</a></li>
<li data-k="Суточная экскреция уратов 24‑hour urate excretion" data-letter="С"><a href="ru/urate-24h-excretion.ru.html">Суточная экскреция уратов</a></li>
<li data-k="Суточный объём мочи" data-letter="С"><a href="ru/u24-vol.ru.html">Суточный объём мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Т3 свободный T3 free – T3" data-letter="Т"><a href="ru/ft3.ru.html">Т3 свободный</a></li>
<li data-k="Т4 свободный T4 free – T4" data-letter="Т"><a href="ru/ft4.ru.html">Т4 свободный</a></li>
<li data-k="Тау-белок в спинномозговой жидкости (CSF total tau) CSF tau CSF total tau" data-letter="Т"><a href="ru/csf-tau.ru.html">Тау-белок в спинномозговой жидкости (CSF total tau)</a></li>
<li data-k="ТГК-COOH в моче THC-COOH urine ТГК-COOH в моче (анализ на каннабиноиды)" data-letter="Т"><a href="ru/thc-cooh-urine.ru.html">ТГК-COOH в моче</a></li>
<li data-k="Тест «папоротника» (кристаллизация)" data-letter="Т"><a href="ru/fern-test.ru.html">Тест «папоротника» (кристаллизация)</a></li>
<li data-k="Тест ДНК FMR1 (анализ CGG‑повтора) FMR1 CGG repeat analysis FMR1 DNA test (CGG repeat analysis)" data-letter="Т"><a href="ru/fmr1-test.ru.html">Тест ДНК FMR1 (анализ CGG‑повтора)</a></li>
<li data-k="Тест Клейхауэра‑Бетке (определение фетальных эритроцитов) Kleihauer‑Betke test Тест Клейхауэра–Бетке" data-letter="Т"><a href="ru/kleih-betke.ru.html">Тест Клейхауэра‑Бетке (определение фетальных эритроцитов)</a></li>
<li data-k="Тест на Helicobacter pylori H. pylori antigen in stool H. pylori breath test H. pylori stool antigen H. pylori test Тест на *H. pylori* (дыхательный уреазный или антиген в кале) Тест на Helicobacter pylori (дыхательный тест, антиген в кале) Тест на Helicobacter pylori (дыхательный уреазный или антиген в кале)" data-letter="Т"><a href="ru/h-pylori-test.ru.html">Тест на Helicobacter pylori</a></li>
<li data-k="Тест на PAMG-1 Тест на PAMG-1 (положительный)" data-letter="Т"><a href="ru/pamg1-test.ru.html">Тест на PAMG-1</a></li>
<li data-k="Тест на амфетамины в моче Urine amphetamines" data-letter="Т"><a href="ru/amphetamines-urine.ru.html">Тест на амфетамины в моче</a></li>
<li data-k="Тест на беременность в моче urine pregnancy test Тест на беременность (уринальный)" data-letter="Т"><a href="ru/pregnancy-urine.ru.html">Тест на беременность в моче</a></li>
<li data-k="Тест на ВПЧ высокого риска (типы 16/18) HPV 16/18 test High-risk HPV 16/18 Тест на ВПЧ высокого риска (тип 16/18)" data-letter="Т"><a href="ru/hpv-hr-16-18.ru.html">Тест на ВПЧ высокого риска (типы 16/18)</a></li>
<li data-k="Тест на генетические полиморфизмы детоксикации Detox polymorphisms" data-letter="Т"><a href="ru/detoxification-genetic-polymorphism-test.ru.html">Тест на генетические полиморфизмы детоксикации</a></li>
<li data-k="Тест на гепатит B и C HBV/HCV serology гепатит B и C" data-letter="Т"><a href="ru/hep-b-c-serum.ru.html">Тест на гепатит B и C</a></li>
<li data-k="Тест на гетерофильные антитела (Монотест) Heterophile antibody test Monotest" data-letter="Т"><a href="ru/hetero-antibody.ru.html">Тест на гетерофильные антитела (Монотест)</a></li>
<li data-k="Тест на гонококк" data-letter="Т"><a href="ru/gonorrhea-test.ru.html">Тест на гонококк</a></li>
<li data-k="Тест на дефекты пути IL‑12/IFN‑γ IL‑12/IFN‑γ pathway defect test Тест на дефекты IL‑12/IFN‑γ пути" data-letter="Т"><a href="ru/il12-ifng-defect.ru.html">Тест на дефекты пути IL‑12/IFN‑γ</a></li>
<li data-k="Тест на малярию (быстрый/толстый мазок) Malaria rapid test / thick smear malaria rapid test malaria thick smear" data-letter="Т"><a href="ru/malaria-rapid.ru.html">Тест на малярию (быстрый/толстый мазок)</a></li>
<li data-k="Тест на мутации устойчивости к макролидам (23S рРНК) Тест на мутации устойчивости к макролидам (23S rRNA) Macrolide resistance 23S rRNA test" data-letter="Т"><a href="ru/macrolide-resistance-23s.ru.html">Тест на мутации устойчивости к макролидам (23S рРНК)</a></li>
<li data-k="Тест на наркотики (скрининг) drug screen Тест на наркотики наркотики" data-letter="Т"><a href="ru/drug-screen.ru.html">Тест на наркотики (скрининг)</a></li>
<li data-k="Тест на наркотики в волосах Hair drug test" data-letter="Т"><a href="ru/drugs-hair.ru.html">Тест на наркотики в волосах</a></li>
<li data-k="Тест на сифилис Антитела к Treponema pallidum RPR VDRL РМП ИФА на сифилис Syphilis serology Серологический тест на сифилис Серология сифилиса РПГА TPHA" data-letter="Т"><a href="ru/syphilis.ru.html">Тест на сифилис</a></li>
<li data-k="Тест на токсин C. difficile (ПЦР + токсин) Clostridioides difficile toxin PCR" data-letter="Т"><a href="ru/cdi-toxin-pcr.ru.html">Тест на токсин C. difficile (ПЦР + токсин)</a></li>
<li data-k="Тест на хламидии" data-letter="Т"><a href="ru/chlamydia-test.ru.html">Тест на хламидии</a></li>
<li data-k="Тест на энтеротоксин Staphylococcus aureus в пищевых остатках Enterotoxin S. aureus Staph aureus enterotoxin test Тест на энтеротоксин S. aureus в пищевых остатках" data-letter="Т"><a href="ru/sa-enterotoxin.ru.html">Тест на энтеротоксин Staphylococcus aureus в пищевых остатках</a></li>
<li data-k="Тест Элека (иммунопреципитация)" data-letter="Т"><a href="ru/elisa-test.ru.html">Тест Элека (иммунопреципитация)</a></li>
<li data-k="Тестостерон Testosterone" data-letter="Т"><a href="ru/testo.ru.html">Тестостерон</a></li>
<li data-k="Тесты на трихомонады, хламидии, гонорею (NAAT) ПЦР на хламидии, гонорею, трихомонады" data-letter="Т"><a href="ru/sti-naat-panel.ru.html">Тесты на трихомонады, хламидии, гонорею (NAAT)</a></li>
<li data-k="Тесты на тромбофилию (фактор V Leiden, протромбин) Thrombophilia panel" data-letter="Т"><a href="ru/thrombophilia-panel.ru.html">Тесты на тромбофилию (фактор V Leiden, протромбин)</a></li>
<li data-k="Тест‑полоска мочи (лейкоцитарная эстераза, нитриты) Urine dipstick" data-letter="Т"><a href="ru/urine-dipstick-leu-nit.ru.html">Тест‑полоска мочи (лейкоцитарная эстераза, нитриты)</a></li>
<li data-k="Тест‑полоски на фентанил Fentanyl test strip" data-letter="Т"><a href="ru/fentanyl-test-strip.ru.html">Тест‑полоски на фентанил</a></li>
<li data-k="Типирование HLA‑DQ2/DQ8 HLA‑DQ2/DQ8 typing" data-letter="Т"><a href="ru/hla-dq2-dq8.ru.html">Типирование HLA‑DQ2/DQ8</a></li>
<li data-k="Типоспецифические IgG к HSV‑1/HSV‑2 HSV IgG HSV IgG серология (gG‑1, gG‑2) HSV-1 IgG HSV-2 IgG" data-letter="Т"><a href="ru/hsv-igg.ru.html">Типоспецифические IgG к HSV‑1/HSV‑2</a></li>
<li data-k="Типоспецифические IgG к HSV‑2 (gG2)" data-letter="Т"><a href="ru/hsv2-igg-g2.ru.html">Типоспецифические IgG к HSV‑2 (gG2)</a></li>
<li data-k="Тиреоглобулин TG Thyroglobulin" data-letter="Т"><a href="ru/thyroglobulin.ru.html">Тиреоглобулин</a></li>
<li data-k="Титр антител к тетанотоксину Tetanus antibody titer Титр к тетанусу" data-letter="Т"><a href="ru/tetanus-ab-titer.ru.html">Титр антител к тетанотоксину</a></li>
<li data-k="Титр анти‑D Anti‑D titer Титр анти-D" data-letter="Т"><a href="ru/anti-d-titer.ru.html">Титр анти‑D</a></li>
<li data-k="Токсикологический анализ мочи" data-letter="Т"><a href="ru/toxicology-urine.ru.html">Токсикологический анализ мочи</a></li>
<li data-k="Токсикологический скрининг (опиоиды) Opioid toxicology screen" data-letter="Т"><a href="ru/tox-screen-opioids.ru.html">Токсикологический скрининг (опиоиды)</a></li>
<li data-k="Токсикологический скрининг (постмортальный) Postmortem toxicology screen" data-letter="Т"><a href="ru/toxicological-screening-postmortem.ru.html">Токсикологический скрининг (постмортальный)</a></li>
<li data-k="Токсикологический скрининг мочи Urine toxicology screen" data-letter="Т"><a href="ru/tox-screen-urine.ru.html">Токсикологический скрининг мочи</a></li>
<li data-k="Токсин ботулизма в сыворотке/кал/пищевых образцах Botulinum toxin test Токсин ботулизма в сыворотке/кал/пищевых образцах (биопроба, ИФА)" data-letter="Т"><a href="ru/botulism-toxin-test.ru.html">Токсин ботулизма в сыворотке/кал/пищевых образцах</a></li>
<li data-k="Токсины A/B Clostridioides difficile в кале Тест на токсины A/B кала Clostridioides difficile toxin A/B" data-letter="Т"><a href="ru/cdi-toxin-ab.ru.html">Токсины A/B Clostridioides difficile в кале</a></li>
<li data-k="Токсический скрининг (парацетамол, салицилаты и др.) Toxicology screen" data-letter="Т"><a href="ru/toxic-screen.ru.html">Токсический скрининг (парацетамол, салицилаты и др.)</a></li>
<li data-k="Транстиретин (преальбумин) Prealbumin Prealbumin (транстиретин) Транстиретин" data-letter="Т"><a href="ru/prealbumin.ru.html">Транстиретин (преальбумин)</a></li>
<li data-k="Трепонемный тест (ИФА/ХЛИА, РПГА) FTA-ABS TPPA Treponemal test" data-letter="Т"><a href="ru/treponemal-test.ru.html">Трепонемный тест (ИФА/ХЛИА, РПГА)</a></li>
<li data-k="Триглицериды" data-letter="Т"><a href="ru/tg.ru.html">Триглицериды</a></li>
<li data-k="Триптаза Trypsin" data-letter="Т"><a href="ru/triptase.ru.html">Триптаза</a></li>
<li data-k="Триптаза крови Serum tryptase трептаза" data-letter="Т"><a href="ru/tryptase.ru.html">Триптаза крови</a></li>
<li data-k="Тромбиновое время Thrombin time – thrombin" data-letter="Т"><a href="ru/tt.ru.html">Тромбиновое время</a></li>
<li data-k="Тромбоциты (PLT) Platelets" data-letter="Т"><a href="ru/plt.ru.html">Тромбоциты (PLT)</a></li>
<li data-k="Тромбоэластография Thromboelastography ТЭГ" data-letter="Т"><a href="ru/thromboelastography.ru.html">Тромбоэластография</a></li>
<li data-k="Тромбоэластометрия (ROTEM/TEG) ROTEM TEG" data-letter="Т"><a href="ru/rotem.ru.html">Тромбоэластометрия (ROTEM/TEG)</a></li>
<li data-k="Тропонин I" data-letter="Т"><a href="ru/troponin.ru.html">Тропонин I</a></li>
<li data-k="ТТГ тиреотропный гормон TSH" data-letter="Т"><a href="ru/tsh.ru.html">ТТГ тиреотропный гормон</a></li>
</ul></div>
<div class="ed-group" data-letter="У"><h3 id="l-%D0%A3">У</h3>
<ul>
<li data-k="Углеводдефицитный трансферрин (CDT) Карбо-гидратный трансферрин (CDT) CDT Carbohydrate‑deficient transferrin" data-letter="У"><a href="ru/cdt.ru.html">Углеводдефицитный трансферрин (CDT)</a></li>
<li data-k="Удельный вес мочи" data-letter="У"><a href="ru/u-sg.ru.html">Удельный вес мочи</a></li>
<li data-k="Унипарентальная дисомия 15 Тест на унипарентальную дисомию 15 Uniparental disomy 15 test" data-letter="У"><a href="ru/uniparental-disomy-15.ru.html">Унипарентальная дисомия 15</a></li>
<li data-k="Уретральный цитологический тест" data-letter="У"><a href="ru/urethral-cyto.ru.html">Уретральный цитологический тест</a></li>
<li data-k="Уровень альфа-1-антитрипсина A1AT Alpha-1 antitrypsin Alpha-1 antitrypsin level Alpha-1-antitrypsin Альфа-1-антитрипсин Альфа‑1‑антитрипсин уровень альфа-1-антитрипсина" data-letter="У"><a href="ru/a1at-level.ru.html">Уровень альфа-1-антитрипсина</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Фактор VIII активность FVIII activity Factor VIII activity" data-letter="Ф"><a href="ru/f8-activity.ru.html">Фактор VIII активность</a></li>
<li data-k="Фактор Виллебранда: ристоцетин-кофакторная активность Тест на фактор Виллебранда (Ristocetin cofactor) Ristocetin cofactor test VWF factor assay Тест на болезнь Виллебранда (фактор Виллебранда, Ristocetin cofactor)" data-letter="Ф"><a href="ru/vwd-factor.ru.html">Фактор Виллебранда: ристоцетин-кофакторная активность</a></li>
<li data-k="Фактор роста эндотелия сосудов (VEGF) в плазме Вазоактивный эндотелиальный фактор роста (VEGF) в плазме VEGF VEGF в плазме" data-letter="Ф"><a href="ru/vegf.ru.html">Фактор роста эндотелия сосудов (VEGF) в плазме</a></li>
<li data-k="Фенилаланин в плазме крови Phenylalanine level уровень фенилаланина в крови" data-letter="Ф"><a href="ru/phenylalanine.ru.html">Фенилаланин в плазме крови</a></li>
<li data-k="Ферритин" data-letter="Ф"><a href="ru/ferritin.ru.html">Ферритин</a></li>
<li data-k="Фетальный гемоглобин (HbF) Fetal hemoglobin HbF HbF (фетальный гемоглобин)" data-letter="Ф"><a href="ru/hbf.ru.html">Фетальный гемоглобин (HbF)</a></li>
<li data-k="Фетальный фибронектин во влагалищном секрете Фибронектин плода (ПАМГ‑1, ПСИФР‑1) во влагалищном секрете Fetal fibronectin PAMG-1 PSIFR-1 фибронектин плода / ПАМГ‑1 / ПСИФР‑1 во влагалищном секрете" data-letter="Ф"><a href="ru/fetal-fibronectin.ru.html">Фетальный фибронектин во влагалищном секрете</a></li>
<li data-k="Фибриноген" data-letter="Ф"><a href="ru/fibrinogen.ru.html">Фибриноген</a></li>
<li data-k="Фибулин‑3 Fibulin‑3" data-letter="Ф"><a href="ru/fibulin3.ru.html">Фибулин‑3</a></li>
<li data-k="Флуоресцентная гибридизация in situ (FISH) FISH Chromosome analysis Fluorescence in situ hybridization Karyotype Karyotype from blood NGS cytogenetics chromosome microarray karyotype Кариотип Кариотип (кровь) Кариотип (хромосомный анализ) Кариотип (цитогенетика, FISH) Кариотипный анализ (хромосомный микроматричный)" data-letter="Ф"><a href="ru/fish.ru.html">Флуоресцентная гибридизация in situ (FISH)</a></li>
<li data-k="Фолаты (фолиевая кислота) Folate" data-letter="Ф"><a href="ru/folate.ru.html">Фолаты (фолиевая кислота)</a></li>
<li data-k="Фолаты в эритроцитах Erythrocyte folate фолаты эритроцитов" data-letter="Ф"><a href="ru/rbc-folate.ru.html">Фолаты в эритроцитах</a></li>
<li data-k="Фосфатаза щелочная Alkaline phosphatase" data-letter="Ф"><a href="ru/alp.ru.html">Фосфатаза щелочная</a></li>
<li data-k="Фосфатидилэтанол (PEth) — маркер употребления алкоголя PEth (фосфатида этанола) – маркер употребления алкоголя PEth" data-letter="Ф"><a href="ru/peth.ru.html">Фосфатидилэтанол (PEth) — маркер употребления алкоголя</a></li>
<li data-k="Фосфатидилэтанол в крови новорождённого PEth Phosphatidylethanol" data-letter="Ф"><a href="ru/phosphatidyl-ethanol.ru.html">Фосфатидилэтанол в крови новорождённого</a></li>
<li data-k="Фосфор неорганический P Phosphorus" data-letter="Ф"><a href="ru/p.ru.html">Фосфор неорганический</a></li>
<li data-k="Фрагментация ДНК сперматозоидов Анализ фрагментации ДНК спермы sperm DNA fragmentation" data-letter="Ф"><a href="ru/sperm-dna-frag.ru.html">Фрагментация ДНК сперматозоидов</a></li>
<li data-k="ФСГ" data-letter="Ф"><a href="ru/fsh.ru.html">ФСГ</a></li>
</ul></div>
<div class="ed-group" data-letter="Х"><h3 id="l-%D0%A5">Х</h3>
<ul>
<li data-k="ХГЧ HCG Pregnancy test Quantitative β‑hCG beta‑hCG hCG urine test β-hCG количественный β‑hCG β‑hCG test β‑hCG urine test β‑ХГЧ Тест на беременность Тест на беременность (HCG)" data-letter="Х"><a href="ru/hcg.ru.html">ХГЧ</a></li>
<li data-k="Хлориды Chlorides" data-letter="Х"><a href="ru/cl.ru.html">Хлориды</a></li>
<li data-k="Хлориды пота (потовая проба) Потовая проба – определение хлоридов пота sweat chloride test Потовая проба (хлориды пота)" data-letter="Х"><a href="ru/sweat-chloride.ru.html">Хлориды пота (потовая проба)</a></li>
<li data-k="Холестерин липопротеинов высокой плотности HDL" data-letter="Х"><a href="ru/hdl.ru.html">Холестерин липопротеинов высокой плотности</a></li>
<li data-k="Холестерин липопротеинов низкой плотности LDL" data-letter="Х"><a href="ru/ldl.ru.html">Холестерин липопротеинов низкой плотности</a></li>
<li data-k="Холестерин липопротеинов очень низкой плотности (ЛПОНП) ЛПОНП" data-letter="Х"><a href="ru/very-low-density-lipoprotein-cholesterol-vldl.ru.html">Холестерин липопротеинов очень низкой плотности (ЛПОНП)</a></li>
<li data-k="Хромогранин A Chromogranin A" data-letter="Х"><a href="ru/chromogranin-a.ru.html">Хромогранин A</a></li>
<li data-k="Хромосомная ломкость (анемия Фанкони) Тест на хромосомную ломкость (для Fanconi)" data-letter="Х"><a href="ru/fanconi-breakage-test.ru.html">Хромосомная ломкость (анемия Фанкони)</a></li>
<li data-k="Хромосомный микроматричный анализ плода Генетический микромассив плода CNV array fetal microarray" data-letter="Х"><a href="ru/fetal-microarray.ru.html">Хромосомный микроматричный анализ плода</a></li>
</ul></div>
<div class="ed-group" data-letter="Ц"><h3 id="l-%D0%A6">Ц</h3>
<ul>
<li data-k="Цвет кала" data-letter="Ц"><a href="ru/stool-color.ru.html">Цвет кала</a></li>
<li data-k="Цвет мочи" data-letter="Ц"><a href="ru/u-color.ru.html">Цвет мочи</a></li>
<li data-k="Цереулид в пище (ИФА) Тест на цереулид в пище (иммуноферментный) Cereulide ELISA" data-letter="Ц"><a href="ru/cereulid-test.ru.html">Цереулид в пище (ИФА)</a></li>
<li data-k="Церулоплазмин Ceruloplasmin" data-letter="Ц"><a href="ru/ceruloplasmin.ru.html">Церулоплазмин</a></li>
<li data-k="Цилиндры в моче" data-letter="Ц"><a href="ru/u-casts.ru.html">Цилиндры в моче</a></li>
<li data-k="Цинк Zinc" data-letter="Ц"><a href="ru/zn.ru.html">Цинк</a></li>
<li data-k="Цинк-протопорфирин (свободный протопорфирин эритроцитов) Свободный эритроцитарный протопорфирин (зинк‑протопорфирин) Free erythrocyte protoporphyrin Зинк‑протопорфирин" data-letter="Ц"><a href="ru/zinc-protoporphyrin.ru.html">Цинк-протопорфирин (свободный протопорфирин эритроцитов)</a></li>
<li data-k="Цистатин С Cystatin C" data-letter="Ц"><a href="ru/cysc.ru.html">Цистатин С</a></li>
<li data-k="Цитогенетика и молекулярное исследование костного мозга" data-letter="Ц"><a href="ru/bm-cytogenetics-molecular.ru.html">Цитогенетика и молекулярное исследование костного мозга</a></li>
<li data-k="Цитология шейки матки Pap smear" data-letter="Ц"><a href="ru/cervical-cytology.ru.html">Цитология шейки матки</a></li>
<li data-k="Цитрат мочи Urine citrate" data-letter="Ц"><a href="ru/urine-citrate.ru.html">Цитрат мочи</a></li>
</ul></div>
<div class="ed-group" data-letter="Ч"><h3 id="l-%D0%A7">Ч</h3>
<ul>
<li data-k="Число CAG‑повторов в гене HTT HTT CAG repeat analysis Анализ числа CAG-повторов HTT" data-letter="Ч"><a href="ru/htt-cag-repeat-count.ru.html">Число CAG‑повторов в гене HTT</a></li>
<li data-k="Чувствительность MAC к макролидам и амикацину Тест чувствительности к макролидам и амикацину (MAC) MAC susceptibility test" data-letter="Ч"><a href="ru/mac-susc.ru.html">Чувствительность MAC к макролидам и амикацину</a></li>
<li data-k="Чувствительность к противогрибковым препаратам Тест чувствительности к противогрибковым" data-letter="Ч"><a href="ru/antimycotic-sensitivity.ru.html">Чувствительность к противогрибковым препаратам</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Экспресс-тест на антиген стрептококка Быстрый антигенный тест на стрептококк Rapid strep test Тест на стрептококк (быстрый антигенный тест)" data-letter="Э"><a href="ru/rapid-strep-ag.ru.html">Экспресс-тест на антиген стрептококка</a></li>
<li data-k="Экспрессия CLDN18.2 CLDN18.2 экспрессия CLDN18.2 Claudin 18.2" data-letter="Э"><a href="ru/cldn18-2.ru.html">Экспрессия CLDN18.2</a></li>
<li data-k="Экспресс‑тест / ПЦР на грипп, COVID‑19, RSV Multiplex PCR respiratory viruses" data-letter="Э"><a href="ru/multiplex-pcr-resp.ru.html">Экспресс‑тест / ПЦР на грипп, COVID‑19, RSV</a></li>
<li data-k="Экспресс‑тест на RSV (антиген) RSV rapid antigen test" data-letter="Э"><a href="ru/rsv-antigen.ru.html">Экспресс‑тест на RSV (антиген)</a></li>
<li data-k="Экспресс‑тест на антиген Vibrio cholerae в стуле Cholera rapid antigen test Экспресс‑тест на антиген V. cholerae в стуле" data-letter="Э"><a href="ru/cholera-antigen-rapid.ru.html">Экспресс‑тест на антиген Vibrio cholerae в стуле</a></li>
<li data-k="Экспресс‑тест на антиген БГСА Rapid antigen test for Strep A Rapid antigen test for group A streptococcus Strep A rapid test БГСА экспресс‑тест Экспресс‑тест на антиген Streptococcus A (мазок из миндалин)" data-letter="Э"><a href="ru/rapid-ag-strep-a.ru.html">Экспресс‑тест на антиген БГСА</a></li>
<li data-k="Экспресс‑тест на антиген гриппа Flu Ag rapid Rapid influenza antigen test Быстрый антигенный тест на грипп" data-letter="Э"><a href="ru/influenza-ag-rapid.ru.html">Экспресс‑тест на антиген гриппа</a></li>
<li data-k="Экспресс‑тест на антиген стрептококка группы A (перианальный) Rapid antigen test for Strep A Strep A rapid antigen" data-letter="Э"><a href="ru/strep-a-antigen-rapid.ru.html">Экспресс‑тест на антиген стрептококка группы A (перианальный)</a></li>
<li data-k="Электрофорез белков сыворотки Serum protein electrophoresis" data-letter="Э"><a href="ru/serum-protein-electrophoresis.ru.html">Электрофорез белков сыворотки</a></li>
<li data-k="Электрофорез гемоглобина Hemoglobin electrophoresis Гемоглобин ВЭЖХ Электрофорез гемоглобина (HbA2, HbF, HbH) Электрофорез гемоглобина / ВЭЖХ" data-letter="Э"><a href="ru/hemoglobin-electrophoresis.ru.html">Электрофорез гемоглобина</a></li>
<li data-k="Электрофорез мочи (Bence Jones) UPEP Urine protein electrophoresis" data-letter="Э"><a href="ru/urine-electrophoresis-bence-jones.ru.html">Электрофорез мочи (Bence Jones)</a></li>
<li data-k="Электрофорез сыворотки с иммунофиксацией Immunofixation SPEP Serum protein electrophoresis Электрофорез сыворотки и иммунофиксация" data-letter="Э"><a href="ru/serum-electrophoresis-immunofix.ru.html">Электрофорез сыворотки с иммунофиксацией</a></li>
<li data-k="Энтеротоксин CPE в стуле (ИФА, ПЦР) CPE stool test" data-letter="Э"><a href="ru/cpe-stool.ru.html">Энтеротоксин CPE в стуле (ИФА, ПЦР)</a></li>
<li data-k="Эозинофилы (EOS) Eosinophils" data-letter="Э"><a href="ru/eos-pct.ru.html">Эозинофилы (EOS)</a></li>
<li data-k="Эозинофилы в биопсии пищевода" data-letter="Э"><a href="ru/eosinophil-biopsy-esophagus.ru.html">Эозинофилы в биопсии пищевода</a></li>
<li data-k="Эпигенетический возраст (тест на метилирование ДНК) Epigenetic age" data-letter="Э"><a href="ru/epigenetic-age-dna-methylation-test.ru.html">Эпигенетический возраст (тест на метилирование ДНК)</a></li>
<li data-k="Эритропоэтин EPO serum erythropoietin Эритропоэтин сыворотки" data-letter="Э"><a href="ru/epo.ru.html">Эритропоэтин</a></li>
<li data-k="Эритроцитарные цилиндры в моче RBC casts urine" data-letter="Э"><a href="ru/rbc-casts.ru.html">Эритроцитарные цилиндры в моче</a></li>
<li data-k="Эритроциты (RBC) Erythrocytes" data-letter="Э"><a href="ru/rbc.ru.html">Эритроциты (RBC)</a></li>
<li data-k="Этанол в крови blood alcohol Алкоголь в крови алкоголь в крови" data-letter="Э"><a href="ru/ethanol.ru.html">Этанол в крови</a></li>
<li data-k="Этилглюкуронид в моче EtG Ethyl glucuronide" data-letter="Э"><a href="ru/ethylglucuronide.ru.html">Этилглюкуронид в моче</a></li>
<li data-k="Этиленгликоль Ethylene glycol level Уровень этиленгликоля" data-letter="Э"><a href="ru/ethylene-glycol-level.ru.html">Этиленгликоль</a></li>
</ul></div>
<div class="ed-group" data-letter="Я"><h3 id="l-%D0%AF">Я</h3>
<ul>
<li data-k="Яйца гельминтов и простейшие в кале" data-letter="Я"><a href="ru/stool-parasites.ru.html">Яйца гельминтов и простейшие в кале</a></li>
</ul></div>
  </div>
</div>

<div class="dx-grid ed-dx-grid">
<a class="dx-card" href="ru/blood/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Кровь</span></span><span class="dx-desc">Общий анализ, биохимия, гормоны, инфекции и другие показатели крови</span><span class="dx-count">698 статей</span></span></a>
<a class="dx-card" href="ru/urine/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Моча</span></span><span class="dx-desc">Общий анализ мочи, Нечипоренко, суточная и другие</span><span class="dx-count">75 статей</span></span></a>
<a class="dx-card" href="ru/stool/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Кал</span></span><span class="dx-desc">Копрограмма, скрытая кровь, эластаза, патогены и другие</span><span class="dx-count">55 статей</span></span></a>
<a class="dx-card" href="ru/swab/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Мазки</span></span><span class="dx-desc">Слюна, мазки, мокрота, отделяемое слизистых и ран</span><span class="dx-count">69 статей</span></span></a>
<a class="dx-card" href="ru/csf/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Ликвор</span></span><span class="dx-desc">Спинномозговая жидкость: белок, клетки, инфекции ЦНС</span><span class="dx-count">35 статей</span></span></a>
<a class="dx-card" href="ru/fluid/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Другие жидкости</span></span><span class="dx-desc">Плевральная, синовиальная, асцит, амниотическая и выпоты</span><span class="dx-count">15 статей</span></span></a>
<a class="dx-card" href="ru/tissue/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Ткань</span></span><span class="dx-desc">Биоптат, гистология, цитология, FISH и исследования ткани</span><span class="dx-count">27 статей</span></span></a>
<a class="dx-card" href="ru/other/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Прочее</span></span><span class="dx-desc">Пот, ногти, волосы, кожный соскоб, FeNO и редкие материалы</span><span class="dx-count">24 статьи</span></span></a>
</div>

<script>
(function () {
  var input = document.getElementById('ed-q'), found = document.getElementById('ed-found');
  var hits = document.getElementById('ed-letter-hits');
  var list = document.getElementById('ed-list');
  var abcSrc = document.getElementById('ed-abc');
  var openBtn = document.getElementById('ed-letter-open');
  var clearBtn = document.getElementById('ed-letter-clear');
  var items = Array.prototype.slice.call(list.querySelectorAll('li'));
  var groups = Array.prototype.slice.call(list.querySelectorAll('.ed-group'));
  var letter = '';
  var norm = function (s) { return s.toLowerCase().replace(/ё/g, 'е'); };
  items.forEach(function (li) { li._k = norm(li.getAttribute('data-k') || li.textContent); });
  groups.forEach(function (g) { g._letter = g.getAttribute('data-letter') || ''; });
  function syncLetterUi() {
    openBtn.textContent = letter ? ('Буква: ' + letter) : 'Буква';
    openBtn.classList.toggle('on', !!letter);
    openBtn.setAttribute('aria-pressed', letter ? 'true' : 'false');
    clearBtn.hidden = !letter;
  }
  function run() {
    var q = norm(input.value.trim());
    var showHits = !!letter || !!q;
    hits.hidden = !showHits;
    var n = 0;
    items.forEach(function (li) {
      var L = li.getAttribute('data-letter') || '';
      var byLetter = !letter || L === letter;
      var byQ = !q || li._k.indexOf(q) !== -1;
      var ok = byLetter && byQ;
      li.classList.toggle('ed-hide', !ok);
      if (ok) n++;
    });
    groups.forEach(function (g) {
      var byLetter = !letter || g._letter === letter;
      var hasItems = !!g.querySelector('li:not(.ed-hide)');
      g.classList.toggle('ed-hide', !byLetter || !hasItems);
    });
    if (!showHits) { found.textContent = ''; return; }
    if (q && letter) found.textContent = n ? ('«' + letter + '» + поиск: ' + n) : 'Ничего не найдено';
    else if (q) found.textContent = n ? ('Найдено: ' + n) : 'Ничего не найдено';
    else found.textContent = n ? ('Буква «' + letter + '»: ' + n) : ('На «' + letter + '» ничего нет');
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
        if (hits.scrollIntoView) hits.scrollIntoView({ block: 'nearest' });
      });
    });
    function onEsc(e) { if (e.key === 'Escape') closeDlg(ov, onEsc); }
    ov.querySelector('.cv-x').addEventListener('click', function () { closeDlg(ov, onEsc); });
    ov.addEventListener('click', function (e) { if (e.target === ov) closeDlg(ov, onEsc); });
    document.addEventListener('keydown', onEsc);
    var focusBtn = dlg.querySelector('button.ed-abc-btn.on') || dlg.querySelector('button.ed-abc-btn') || dlg.querySelector('.cv-x');
    if (focusBtn) focusBtn.focus();
  }
  openBtn.addEventListener('click', openDlg);
  clearBtn.addEventListener('click', function () { setLetter(''); });
  input.addEventListener('input', run);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (letter && !input.value) { setLetter(''); return; }
      input.value = ''; run();
    }
    if (e.key === 'Enter') {
      var first = list.querySelector('.ed-group:not(.ed-hide) li:not(.ed-hide) a');
      if (first && (input.value.trim() || letter)) first.click();
    }
  });
  syncLetterUi();
  run();
})();
</script>
