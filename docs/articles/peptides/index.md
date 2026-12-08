---
title: Пептиды — Электродоктор Генетер
---

<div class="ed-head">
  <h1>Пептиды</h1>
  <p class="ed-lead">513 статей</p>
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
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="A">A</button><button type="button" class="ed-abc-btn" data-letter="B">B</button><button type="button" class="ed-abc-btn" data-letter="C">C</button><button type="button" class="ed-abc-btn" data-letter="D">D</button><button type="button" class="ed-abc-btn" data-letter="E">E</button><button type="button" class="ed-abc-btn" data-letter="F">F</button><button type="button" class="ed-abc-btn" data-letter="G">G</button><button type="button" class="ed-abc-btn" data-letter="H">H</button><button type="button" class="ed-abc-btn" data-letter="I">I</button><span>J</span><button type="button" class="ed-abc-btn" data-letter="K">K</button><button type="button" class="ed-abc-btn" data-letter="L">L</button><button type="button" class="ed-abc-btn" data-letter="M">M</button><button type="button" class="ed-abc-btn" data-letter="N">N</button><button type="button" class="ed-abc-btn" data-letter="O">O</button><button type="button" class="ed-abc-btn" data-letter="P">P</button><span>Q</span><button type="button" class="ed-abc-btn" data-letter="R">R</button><button type="button" class="ed-abc-btn" data-letter="S">S</button><button type="button" class="ed-abc-btn" data-letter="T">T</button><button type="button" class="ed-abc-btn" data-letter="U">U</button><button type="button" class="ed-abc-btn" data-letter="V">V</button><button type="button" class="ed-abc-btn" data-letter="W">W</button><button type="button" class="ed-abc-btn" data-letter="X">X</button><span>Y</span><button type="button" class="ed-abc-btn" data-letter="Z">Z</button></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><span>Б</span><button type="button" class="ed-abc-btn" data-letter="В">В</button><span>Г</span><span>Д</span><span>Е</span><span>Ж</span><span>З</span><span>И</span><span>Й</span><button type="button" class="ed-abc-btn" data-letter="К">К</button><span>Л</span><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><span>Р</span><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><span>У</span><button type="button" class="ed-abc-btn" data-letter="Ф">Ф</button><span>Х</span><span>Ц</span><span>Ч</span><span>Ш</span><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="#"><h3 id="l-num">#</h3>
<ul>
<li data-k="4E-BP1 activating peptides 4E-BP1" data-letter="#"><a href="ru/4E-BP1%20activating%20peptides.html">4E-BP1 activating peptides</a></li>
<li data-k="4E-BP1 mimetic peptides 4E-BP1" data-letter="#"><a href="ru/4E-BP1%20mimetic%20peptides.html">4E-BP1 mimetic peptides</a></li>
<li data-k="α-MSH (Alpha-Melanocyte Stimulating Hormone) α-МСГ" data-letter="#"><a href="ru/%CE%B1-MSH%20%28Alpha-Melanocyte%20Stimulating%20Hormone%29.html">α-MSH (Alpha-Melanocyte Stimulating Hormone)</a></li>
<li data-k="β-Defensin-2 β-Дефенсин-2" data-letter="#"><a href="ru/%CE%B2-Defensin-2.html">β-Defensin-2</a></li>
<li data-k="β-MSH β-Меланоцитостимулирующий гормон" data-letter="#"><a href="ru/%CE%B2-MSH.html">β-MSH</a></li>
<li data-k="γ-MSH" data-letter="#"><a href="ru/%CE%B3-MSH.html">γ-MSH</a></li>
</ul></div>
<div class="ed-group" data-letter="A"><h3 id="l-A">A</h3>
<ul>
<li data-k="ACE-031" data-letter="A"><a href="ru/ACE-031.html">ACE-031</a></li>
<li data-k="ACE-031 soluble receptor ACE-031" data-letter="A"><a href="ru/ACE-031%20soluble%20receptor.html">ACE-031 soluble receptor</a></li>
<li data-k="ACE-083 (локальный ингибитор миостатина) Ингибитор миостатина" data-letter="A"><a href="ru/ACE-083%20%28%D0%BB%D0%BE%D0%BA%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%B8%D0%BD%D0%B3%D0%B8%D0%B1%D0%B8%D1%82%D0%BE%D1%80%20%D0%BC%D0%B8%D0%BE%D1%81%D1%82%D0%B0%D1%82%D0%B8%D0%BD%D0%B0%29.html">ACE-083 (локальный ингибитор миостатина)</a></li>
<li data-k="Activin A Активин А" data-letter="A"><a href="ru/Activin%20A.html">Activin A</a></li>
<li data-k="Activin B Активин B" data-letter="A"><a href="ru/Activin%20B.html">Activin B</a></li>
<li data-k="Actovegin (депротеинизированный гемодериват) Actovegin" data-letter="A"><a href="ru/Actovegin%20%28%D0%B4%D0%B5%D0%BF%D1%80%D0%BE%D1%82%D0%B5%D0%B8%D0%BD%D0%B8%D0%B7%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9%20%D0%B3%D0%B5%D0%BC%D0%BE%D0%B4%D0%B5%D1%80%D0%B8%D0%B2%D0%B0%D1%82%29.html">Actovegin (депротеинизированный гемодериват)</a></li>
<li data-k="Adiponectin fragments Адипонектин" data-letter="A"><a href="ru/Adiponectin%20fragments.html">Adiponectin fragments</a></li>
<li data-k="Adipotide Adipotide – пептид" data-letter="A"><a href="ru/Adipotide.html">Adipotide</a></li>
<li data-k="Adjuvant peptides Адъювантные пептиды" data-letter="A"><a href="ru/Adjuvant%20peptides.html">Adjuvant peptides</a></li>
<li data-k="Adrenomedullin Адреномедуллин" data-letter="A"><a href="ru/Adrenomedullin.html">Adrenomedullin</a></li>
<li data-k="Adrenomedullin 2 (Intermedin) Adrenomedullin 2" data-letter="A"><a href="ru/Adrenomedullin%202%20%28Intermedin%29.html">Adrenomedullin 2 (Intermedin)</a></li>
<li data-k="Adropin" data-letter="A"><a href="ru/Adropin.html">Adropin</a></li>
<li data-k="African killifish diapause peptides Диапауза" data-letter="A"><a href="ru/African%20killifish%20diapause%20peptides.html">African killifish diapause peptides</a></li>
<li data-k="AIM2 inhibitory peptides AIM2" data-letter="A"><a href="ru/AIM2%20inhibitory%20peptides.html">AIM2 inhibitory peptides</a></li>
<li data-k="AKT inhibitory peptides AKT-пептиды" data-letter="A"><a href="ru/AKT%20inhibitory%20peptides.html">AKT inhibitory peptides</a></li>
<li data-k="AKT mimetic peptides AKT-пептиды" data-letter="A"><a href="ru/AKT%20mimetic%20peptides.html">AKT mimetic peptides</a></li>
<li data-k="ALK inhibitory peptides ALK-ингибиторы" data-letter="A"><a href="ru/ALK%20inhibitory%20peptides.html">ALK inhibitory peptides</a></li>
<li data-k="ALK mimetic peptides ALK-пептиды" data-letter="A"><a href="ru/ALK%20mimetic%20peptides.html">ALK mimetic peptides</a></li>
<li data-k="Allergen peptides аллергены" data-letter="A"><a href="ru/Allergen%20peptides.html">Allergen peptides</a></li>
<li data-k="AMPK activating peptides AMPK" data-letter="A"><a href="ru/AMPK%20activating%20peptides.html">AMPK activating peptides</a></li>
<li data-k="Angiotensin II Ангиотензин II" data-letter="A"><a href="ru/Angiotensin%20II.html">Angiotensin II</a></li>
<li data-k="AOD-9604" data-letter="A"><a href="ru/AOD-9604.html">AOD-9604</a></li>
<li data-k="AOD-9604 fragment AOD-9604" data-letter="A"><a href="ru/AOD-9604%20fragment.html">AOD-9604 fragment</a></li>
<li data-k="APE1 mimetic peptides APE1" data-letter="A"><a href="ru/APE1%20mimetic%20peptides.html">APE1 mimetic peptides</a></li>
<li data-k="Apelin-12 Апелин-12" data-letter="A"><a href="ru/Apelin-12.html">Apelin-12</a></li>
<li data-k="Apelin-13" data-letter="A"><a href="ru/Apelin-13.html">Apelin-13</a></li>
<li data-k="Apelin-17 Апелин-17" data-letter="A"><a href="ru/Apelin-17.html">Apelin-17</a></li>
<li data-k="Apelin-36" data-letter="A"><a href="ru/Apelin-36.html">Apelin-36</a></li>
<li data-k="Apoptosis inducing peptides (BH3 mimetics) BH3-миметики" data-letter="A"><a href="ru/Apoptosis%20inducing%20peptides%20%28BH3%20mimetics%29.html">Apoptosis inducing peptides (BH3 mimetics)</a></li>
<li data-k="Apoptosis inhibitory peptides (caspase inhibitors) каптазы" data-letter="A"><a href="ru/Apoptosis%20inhibitory%20peptides%20%28caspase%20inhibitors%29.html">Apoptosis inhibitory peptides (caspase inhibitors)</a></li>
<li data-k="ARA-290 (Cibinetide) Cibinetide" data-letter="A"><a href="ru/ARA-290%20%28Cibinetide%29.html">ARA-290 (Cibinetide)</a></li>
<li data-k="Argireline Пептид" data-letter="A"><a href="ru/Argireline.html">Argireline</a></li>
<li data-k="Armadillo antimicrobial peptides Армадилло пептиды" data-letter="A"><a href="ru/Armadillo%20antimicrobial%20peptides.html">Armadillo antimicrobial peptides</a></li>
<li data-k="Asprosin Аспросин" data-letter="A"><a href="ru/Asprosin.html">Asprosin</a></li>
<li data-k="ATM inhibitory peptides ATM-пептиды" data-letter="A"><a href="ru/ATM%20inhibitory%20peptides.html">ATM inhibitory peptides</a></li>
<li data-k="ATM mimetic peptides ATM-пептиды" data-letter="A"><a href="ru/ATM%20mimetic%20peptides.html">ATM mimetic peptides</a></li>
<li data-k="Atosiban Атоксибан" data-letter="A"><a href="ru/Atosiban.html">Atosiban</a></li>
<li data-k="ATR inhibitory peptides ATR-пептиды" data-letter="A"><a href="ru/ATR%20inhibitory%20peptides.html">ATR inhibitory peptides</a></li>
<li data-k="ATR mimetic peptides ATR-пептиды" data-letter="A"><a href="ru/ATR%20mimetic%20peptides.html">ATR mimetic peptides</a></li>
<li data-k="Atrial Natriuretic Peptide (ANP) ANP" data-letter="A"><a href="ru/Atrial%20Natriuretic%20Peptide%20%28ANP%29.html">Atrial Natriuretic Peptide (ANP)</a></li>
<li data-k="Autoantigen peptides Аутоантигенные пептиды" data-letter="A"><a href="ru/Autoantigen%20peptides.html">Autoantigen peptides</a></li>
<li data-k="Autophagy inducing peptides (TAT-Beclin 1) TAT-Beclin 1" data-letter="A"><a href="ru/Autophagy%20inducing%20peptides%20%28TAT-Beclin%201%29.html">Autophagy inducing peptides (TAT-Beclin 1)</a></li>
<li data-k="AXL inhibitory peptides AXL пептиды" data-letter="A"><a href="ru/AXL%20inhibitory%20peptides.html">AXL inhibitory peptides</a></li>
<li data-k="AXL mimetic peptides AXL пептиды" data-letter="A"><a href="ru/AXL%20mimetic%20peptides.html">AXL mimetic peptides</a></li>
<li data-k="Axolotl regeneration peptides пептиды регенерации" data-letter="A"><a href="ru/Axolotl%20regeneration%20peptides.html">Axolotl regeneration peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="B"><h3 id="l-B">B</h3>
<ul>
<li data-k="B-type Natriuretic Peptide (BNP) BNP" data-letter="B"><a href="ru/B-type%20Natriuretic%20Peptide%20%28BNP%29.html">B-type Natriuretic Peptide (BNP)</a></li>
<li data-k="B7-H3 blocking peptides B7-H3" data-letter="B"><a href="ru/B7-H3%20blocking%20peptides.html">B7-H3 blocking peptides</a></li>
<li data-k="B7-H4 blocking peptides B7-H4" data-letter="B"><a href="ru/B7-H4%20blocking%20peptides.html">B7-H4 blocking peptides</a></li>
<li data-k="Bacterial antigen peptides Антигенные пептиды" data-letter="B"><a href="ru/Bacterial%20antigen%20peptides.html">Bacterial antigen peptides</a></li>
<li data-k="Bacterial mimicry peptides Бактериальные пептиды" data-letter="B"><a href="ru/Bacterial%20mimicry%20peptides.html">Bacterial mimicry peptides</a></li>
<li data-k="Bcl-2 inhibitory peptides Bcl-2 ингибиторы" data-letter="B"><a href="ru/Bcl-2%20inhibitory%20peptides.html">Bcl-2 inhibitory peptides</a></li>
<li data-k="Bcl-xL inhibitory peptides Bcl-xL" data-letter="B"><a href="ru/Bcl-xL%20inhibitory%20peptides.html">Bcl-xL inhibitory peptides</a></li>
<li data-k="BLM mimetic peptides BLM-пептиды" data-letter="B"><a href="ru/BLM%20mimetic%20peptides.html">BLM mimetic peptides</a></li>
<li data-k="BMP-7 (Bone Morphogenetic Protein-7) BMP-7" data-letter="B"><a href="ru/BMP-7%20%28Bone%20Morphogenetic%20Protein-7%29.html">BMP-7 (Bone Morphogenetic Protein-7)</a></li>
<li data-k="BMP-9" data-letter="B"><a href="ru/BMP-9.html">BMP-9</a></li>
<li data-k="Bombesin Бомбезин" data-letter="B"><a href="ru/Bombesin.html">Bombesin</a></li>
<li data-k="Bowhead whale longevity peptides Bowhead peptides" data-letter="B"><a href="ru/Bowhead%20whale%20longevity%20peptides.html">Bowhead whale longevity peptides</a></li>
<li data-k="BPC-157 TB (thymus-brain analog) BPC-157" data-letter="B"><a href="ru/BPC-157%20TB%20%28thymus-brain%20analog%29.html">BPC-157 TB (thymus-brain analog)</a></li>
<li data-k="BPC-157 VA (vascular analog) BPC-157" data-letter="B"><a href="ru/BPC-157%20VA%20%28vascular%20analog%29.html">BPC-157 VA (vascular analog)</a></li>
<li data-k="BRAF inhibitory peptides BRAF-пептиды" data-letter="B"><a href="ru/BRAF%20inhibitory%20peptides.html">BRAF inhibitory peptides</a></li>
<li data-k="BRAF mimetic peptides BRAF-пептиды" data-letter="B"><a href="ru/BRAF%20mimetic%20peptides.html">BRAF mimetic peptides</a></li>
<li data-k="BRCA1/2 mimetic peptides BRCA1/2 пептиды" data-letter="B"><a href="ru/BRCA1-2%20mimetic%20peptides.html">BRCA1/2 mimetic peptides</a></li>
<li data-k="Bremelanotide (PT-141) PT-141" data-letter="B"><a href="ru/Bremelanotide%20%28PT-141%29.html">Bremelanotide (PT-141)</a></li>
<li data-k="Brine shrimp (Artemia) cryptobiosis peptides криптобиоз пептиды" data-letter="B"><a href="ru/Brine%20shrimp%20%28Artemia%29%20cryptobiosis%20peptides.html">Brine shrimp (Artemia) cryptobiosis peptides</a></li>
<li data-k="Buserelin Бусерелин" data-letter="B"><a href="ru/Buserelin.html">Buserelin</a></li>
</ul></div>
<div class="ed-group" data-letter="C"><h3 id="l-C">C</h3>
<ul>
<li data-k="c-MET inhibitory peptides c-MET" data-letter="C"><a href="ru/c-MET%20inhibitory%20peptides.html">c-MET inhibitory peptides</a></li>
<li data-k="c-MET mimetic peptides c-MET пептиды" data-letter="C"><a href="ru/c-MET%20mimetic%20peptides.html">c-MET mimetic peptides</a></li>
<li data-k="C-type Natriuretic Peptide (CNP) CNP" data-letter="C"><a href="ru/C-type%20Natriuretic%20Peptide%20%28CNP%29.html">C-type Natriuretic Peptide (CNP)</a></li>
<li data-k="Cancer vaccine peptides Пептиды" data-letter="C"><a href="ru/Cancer%20vaccine%20peptides.html">Cancer vaccine peptides</a></li>
<li data-k="Carbetocin Карбетоцин" data-letter="C"><a href="ru/Carbetocin.html">Carbetocin</a></li>
<li data-k="Casein-derived peptides (casokinins) Казокинины" data-letter="C"><a href="ru/Casein-derived%20peptides%20%28casokinins%29.html">Casein-derived peptides (casokinins)</a></li>
<li data-k="CD137 (4-1BB) agonist peptides CD137" data-letter="C"><a href="ru/CD137%20%284-1BB%29%20agonist%20peptides.html">CD137 (4-1BB) agonist peptides</a></li>
<li data-k="CD24 blocking peptides CD24" data-letter="C"><a href="ru/CD24%20blocking%20peptides.html">CD24 blocking peptides</a></li>
<li data-k="CD27 agonist peptides CD27-пептиды" data-letter="C"><a href="ru/CD27%20agonist%20peptides.html">CD27 agonist peptides</a></li>
<li data-k="CD28 superagonist peptides CD28-пептиды" data-letter="C"><a href="ru/CD28%20superagonist%20peptides.html">CD28 superagonist peptides</a></li>
<li data-k="CD40 agonist peptides CD40-пептиды" data-letter="C"><a href="ru/CD40%20agonist%20peptides.html">CD40 agonist peptides</a></li>
<li data-k="CD47 blocking peptides (\\&quot;don&#x27;t eat me\\&quot; signal inhibitors) CD47" data-letter="C"><a href="ru/CD47%20blocking%20peptides%20%28don%27t%20eat%20me%20signal%20inhibitors%29.html">CD47 blocking peptides (\\&quot;don&#x27;t eat me\\&quot; signal inhibitors)</a></li>
<li data-k="CDC25 inhibitory peptides CDC25 ингибиторы" data-letter="C"><a href="ru/CDC25%20inhibitory%20peptides.html">CDC25 inhibitory peptides</a></li>
<li data-k="CDC25 mimetic peptides CDC25" data-letter="C"><a href="ru/CDC25%20mimetic%20peptides.html">CDC25 mimetic peptides</a></li>
<li data-k="Cell-penetrating peptides (TAT, penetratin) CPP" data-letter="C"><a href="ru/Cell-penetrating%20peptides%20%28TAT%2C%20penetratin%29.html">Cell-penetrating peptides (TAT, penetratin)</a></li>
<li data-k="Centipede venom peptides Центипедин" data-letter="C"><a href="ru/Centipede%20venom%20peptides.html">Centipede venom peptides</a></li>
<li data-k="Cerebrolysin (пептидная фракция) Cerebrolysin – пептидная фракция" data-letter="C"><a href="ru/Cerebrolysin%20%28%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BD%D0%B0%D1%8F%20%D1%84%D1%80%D0%B0%D0%BA%D1%86%D0%B8%D1%8F%29.html">Cerebrolysin (пептидная фракция)</a></li>
<li data-k="cGAS agonist peptides cGAS-пептиды" data-letter="C"><a href="ru/cGAS%20agonist%20peptides.html">cGAS agonist peptides</a></li>
<li data-k="CGRP CGRP – пептид" data-letter="C"><a href="ru/CGRP.html">CGRP</a></li>
<li data-k="Checkpoint inhibitor peptides (PD-1/PD-L1 blocking) PD-1/PD-L1" data-letter="C"><a href="ru/Checkpoint%20inhibitor%20peptides%20%28PD-1-PD-L1%20blocking%29.html">Checkpoint inhibitor peptides (PD-1/PD-L1 blocking)</a></li>
<li data-k="Chemerin Chemerin – белок" data-letter="C"><a href="ru/Chemerin.html">Chemerin</a></li>
<li data-k="CHK1 inhibitory peptides CHK1 ингибиторы" data-letter="C"><a href="ru/CHK1%20inhibitory%20peptides.html">CHK1 inhibitory peptides</a></li>
<li data-k="CHK1 mimetic peptides CHK1-пептиды" data-letter="C"><a href="ru/CHK1%20mimetic%20peptides.html">CHK1 mimetic peptides</a></li>
<li data-k="CHK2 inhibitory peptides CHK2 ингибиторы" data-letter="C"><a href="ru/CHK2%20inhibitory%20peptides.html">CHK2 inhibitory peptides</a></li>
<li data-k="CHK2 mimetic peptides CHK2 пептиды" data-letter="C"><a href="ru/CHK2%20mimetic%20peptides.html">CHK2 mimetic peptides</a></li>
<li data-k="Cholecystokinin (CCK-8) Холецистокинин" data-letter="C"><a href="ru/Cholecystokinin%20%28CCK-8%29.html">Cholecystokinin (CCK-8)</a></li>
<li data-k="CJC-1295 DAC CJC-1295" data-letter="C"><a href="ru/CJC-1295%20DAC.html">CJC-1295 DAC</a></li>
<li data-k="CJC-1295 with DAC CJC-1295" data-letter="C"><a href="ru/CJC-1295%20with%20DAC.html">CJC-1295 with DAC</a></li>
<li data-k="CJC-1295 without DAC (Modified GRF 1-29) CJC-1295" data-letter="C"><a href="ru/CJC-1295%20without%20DAC%20%28Modified%20GRF%201-29%29.html">CJC-1295 without DAC (Modified GRF 1-29)</a></li>
<li data-k="Collagen peptides (hydrolyzed collagen) Коллаген" data-letter="C"><a href="ru/Collagen%20peptides%20%28hydrolyzed%20collagen%29.html">Collagen peptides (hydrolyzed collagen)</a></li>
<li data-k="Cone snail venom peptides (conotoxins) Конотоксины" data-letter="C"><a href="ru/Cone%20snail%20venom%20peptides%20%28conotoxins%29.html">Cone snail venom peptides (conotoxins)</a></li>
<li data-k="Contulakin-G Контулакин-Г" data-letter="C"><a href="ru/Contulakin-G.html">Contulakin-G</a></li>
<li data-k="Copeptin (C-terminal fragment of vasopressin precursor) Copeptin" data-letter="C"><a href="ru/Copeptin%20%28C-terminal%20fragment%20of%20vasopressin%20precursor%29.html">Copeptin (C-terminal fragment of vasopressin precursor)</a></li>
<li data-k="Cortagen Кортаген" data-letter="C"><a href="ru/Cortagen.html">Cortagen</a></li>
<li data-k="Corticorelin Кортикорелин" data-letter="C"><a href="ru/Corticorelin.html">Corticorelin</a></li>
<li data-k="Corticotropin (ACTH 1-39) ACTH" data-letter="C"><a href="ru/Corticotropin%20%28ACTH%201-39%29.html">Corticotropin (ACTH 1-39)</a></li>
<li data-k="Corticotropin-Releasing Factor (CRF) CRF" data-letter="C"><a href="ru/Corticotropin-Releasing%20Factor%20%28CRF%29.html">Corticotropin-Releasing Factor (CRF)</a></li>
<li data-k="Corticotropin-Zinc Кортикотропин" data-letter="C"><a href="ru/Corticotropin-Zinc.html">Corticotropin-Zinc</a></li>
<li data-k="cosyntropin Косинтросин" data-letter="C"><a href="ru/cosyntropin.html">cosyntropin</a></li>
<li data-k="CRISPR guide RNA delivery peptides gRNA-пептиды" data-letter="C"><a href="ru/CRISPR%20guide%20RNA%20delivery%20peptides.html">CRISPR guide RNA delivery peptides</a></li>
<li data-k="Crocodile antimicrobial peptides Антибактериальные пептиды" data-letter="C"><a href="ru/Crocodile%20antimicrobial%20peptides.html">Crocodile antimicrobial peptides</a></li>
<li data-k="CTLA-4 blocking peptides CTLA-4" data-letter="C"><a href="ru/CTLA-4%20blocking%20peptides.html">CTLA-4 blocking peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="D"><h3 id="l-D">D</h3>
<ul>
<li data-k="Dauer formation peptides (C. elegans) Dauer-пептиды" data-letter="D"><a href="ru/Dauer%20formation%20peptides%20%28C.%20elegans%29.html">Dauer formation peptides (C. elegans)</a></li>
<li data-k="Davunetide (NAP) Davunetide" data-letter="D"><a href="ru/Davunetide%20%28NAP%29.html">Davunetide (NAP)</a></li>
<li data-k="DDB2 mimetic peptides DDB2-пептиды" data-letter="D"><a href="ru/DDB2%20mimetic%20peptides.html">DDB2 mimetic peptides</a></li>
<li data-k="Deer antler velvet peptides Пептиды" data-letter="D"><a href="ru/Deer%20antler%20velvet%20peptides.html">Deer antler velvet peptides</a></li>
<li data-k="Dendroaspis Natriuretic Peptide (DNP) DNP" data-letter="D"><a href="ru/Dendroaspis%20Natriuretic%20Peptide%20%28DNP%29.html">Dendroaspis Natriuretic Peptide (DNP)</a></li>
<li data-k="Dermcidin" data-letter="D"><a href="ru/Dermcidin.html">Dermcidin</a></li>
<li data-k="Dermorphin Дерморфин" data-letter="D"><a href="ru/Dermorphin.html">Dermorphin</a></li>
<li data-k="Des-acyl ghrelin Дес-ацил-грелин" data-letter="D"><a href="ru/Des-acyl%20ghrelin.html">Des-acyl ghrelin</a></li>
<li data-k="Deslorelin Деслорелин" data-letter="D"><a href="ru/Deslorelin.html">Deslorelin</a></li>
<li data-k="Desmopressin Десмопрессин" data-letter="D"><a href="ru/Desmopressin.html">Desmopressin</a></li>
<li data-k="Dihexa" data-letter="D"><a href="ru/Dihexa.html">Dihexa</a></li>
<li data-k="DKK1 inhibitory peptides DKK1 – ингибиторные пептиды" data-letter="D"><a href="ru/DKK1%20inhibitory%20peptides.html">DKK1 inhibitory peptides</a></li>
<li data-k="DNA delivery peptides ДНК-пептиды" data-letter="D"><a href="ru/DNA%20delivery%20peptides.html">DNA delivery peptides</a></li>
<li data-k="DNA-PK inhibitory peptides DNA-PK" data-letter="D"><a href="ru/DNA-PK%20inhibitory%20peptides.html">DNA-PK inhibitory peptides</a></li>
<li data-k="DNA-PK mimetic peptides DNA-PK" data-letter="D"><a href="ru/DNA-PK%20mimetic%20peptides.html">DNA-PK mimetic peptides</a></li>
<li data-k="Dolcanatide Долканатид" data-letter="D"><a href="ru/Dolcanatide.html">Dolcanatide</a></li>
<li data-k="Dolphin antimicrobial peptides Антибактериальные пептиды" data-letter="D"><a href="ru/Dolphin%20antimicrobial%20peptides.html">Dolphin antimicrobial peptides</a></li>
<li data-k="Drosophila longevity peptides лонгевитин" data-letter="D"><a href="ru/Drosophila%20longevity%20peptides.html">Drosophila longevity peptides</a></li>
<li data-k="DSIP (Delta Sleep-Inducing Peptide) DSIP – пептид сна" data-letter="D"><a href="ru/DSIP%20%28Delta%20Sleep-Inducing%20Peptide%29.html">DSIP (Delta Sleep-Inducing Peptide)</a></li>
<li data-k="Dulaglutide Дулаглутид" data-letter="D"><a href="ru/Dulaglutide.html">Dulaglutide</a></li>
<li data-k="Dynorphin A(1-13) Динорфин" data-letter="D"><a href="ru/Dynorphin%20A%281-13%29.html">Dynorphin A(1-13)</a></li>
</ul></div>
<div class="ed-group" data-letter="E"><h3 id="l-E">E</h3>
<ul>
<li data-k="E2F mimetic peptides E2F-пептиды" data-letter="E"><a href="ru/E2F%20mimetic%20peptides.html">E2F mimetic peptides</a></li>
<li data-k="EGFR mimetic peptides EGFR-пептиды" data-letter="E"><a href="ru/EGFR%20mimetic%20peptides.html">EGFR mimetic peptides</a></li>
<li data-k="Egg white-derived peptides (ovokinin) Овокинин" data-letter="E"><a href="ru/Egg%20white-derived%20peptides%20%28ovokinin%29.html">Egg white-derived peptides (ovokinin)</a></li>
<li data-k="eIF4E inhibitory peptides eIF4E" data-letter="E"><a href="ru/eIF4E%20inhibitory%20peptides.html">eIF4E inhibitory peptides</a></li>
<li data-k="eIF4E mimetic peptides eIF4E" data-letter="E"><a href="ru/eIF4E%20mimetic%20peptides.html">eIF4E mimetic peptides</a></li>
<li data-k="Elastin peptides Эластин" data-letter="E"><a href="ru/Elastin%20peptides.html">Elastin peptides</a></li>
<li data-k="Elephant antimicrobial peptides Антибактериальные пептиды" data-letter="E"><a href="ru/Elephant%20antimicrobial%20peptides.html">Elephant antimicrobial peptides</a></li>
<li data-k="Endomorphin-1 Эндорфин" data-letter="E"><a href="ru/Endomorphin-1.html">Endomorphin-1</a></li>
<li data-k="Endosomal escape peptides эндосомальный выход" data-letter="E"><a href="ru/Endosomal%20escape%20peptides.html">Endosomal escape peptides</a></li>
<li data-k="Epitalon (N-Acetyl Epitalon Amidate) Эпиталон" data-letter="E"><a href="ru/Epitalon%20%28N-Acetyl%20Epitalon%20Amidate%29.html">Epitalon (N-Acetyl Epitalon Amidate)</a></li>
<li data-k="EPO mimetic peptides (ARA-270) ЭПО-миметики" data-letter="E"><a href="ru/EPO%20mimetic%20peptides%20%28ARA-270%29.html">EPO mimetic peptides (ARA-270)</a></li>
<li data-k="ERCC1 mimetic peptides ERCC1" data-letter="E"><a href="ru/ERCC1%20mimetic%20peptides.html">ERCC1 mimetic peptides</a></li>
<li data-k="ERK inhibitory peptides ERK-пептиды" data-letter="E"><a href="ru/ERK%20inhibitory%20peptides.html">ERK inhibitory peptides</a></li>
<li data-k="ERK mimetic peptides ERK-пептиды" data-letter="E"><a href="ru/ERK%20mimetic%20peptides.html">ERK mimetic peptides</a></li>
<li data-k="Erythropoietin mimetic peptide (EMP1) EMP1" data-letter="E"><a href="ru/Erythropoietin%20mimetic%20peptide%20%28EMP1%29.html">Erythropoietin mimetic peptide (EMP1)</a></li>
<li data-k="Exenatide экзенатид" data-letter="E"><a href="ru/Exenatide.html">Exenatide</a></li>
<li data-k="Eyeseryl Eyeseryl – пептид" data-letter="E"><a href="ru/Eyeseryl.html">Eyeseryl</a></li>
</ul></div>
<div class="ed-group" data-letter="F"><h3 id="l-F">F</h3>
<ul>
<li data-k="FANCD2 mimetic peptides FANCD2" data-letter="F"><a href="ru/FANCD2%20mimetic%20peptides.html">FANCD2 mimetic peptides</a></li>
<li data-k="FEN1 mimetic peptides FEN1 пептиды" data-letter="F"><a href="ru/FEN1%20mimetic%20peptides.html">FEN1 mimetic peptides</a></li>
<li data-k="Ferroptosis inhibitory peptides Ферроптоз" data-letter="F"><a href="ru/Ferroptosis%20inhibitory%20peptides.html">Ferroptosis inhibitory peptides</a></li>
<li data-k="FGF19 mimetic peptides FGF19" data-letter="F"><a href="ru/FGF19%20mimetic%20peptides.html">FGF19 mimetic peptides</a></li>
<li data-k="FGF21 mimetic peptides FGF21" data-letter="F"><a href="ru/FGF21%20mimetic%20peptides.html">FGF21 mimetic peptides</a></li>
<li data-k="FGF23" data-letter="F"><a href="ru/FGF23.html">FGF23</a></li>
<li data-k="FGFR inhibitory peptides FGFR-пептиды" data-letter="F"><a href="ru/FGFR%20inhibitory%20peptides.html">FGFR inhibitory peptides</a></li>
<li data-k="FGFR mimetic peptides FGFR-пептиды" data-letter="F"><a href="ru/FGFR%20mimetic%20peptides.html">FGFR mimetic peptides</a></li>
<li data-k="Follistatin 288 Follistatin" data-letter="F"><a href="ru/Follistatin%20288.html">Follistatin 288</a></li>
<li data-k="Follistatin 315 Follistatin" data-letter="F"><a href="ru/Follistatin%20315.html">Follistatin 315</a></li>
<li data-k="FOXO transcription factor activating peptides FOXO" data-letter="F"><a href="ru/FOXO%20transcription%20factor%20activating%20peptides.html">FOXO transcription factor activating peptides</a></li>
<li data-k="Frog skin peptides (dermaseptins) дермасептины" data-letter="F"><a href="ru/Frog%20skin%20peptides%20%28dermaseptins%29.html">Frog skin peptides (dermaseptins)</a></li>
<li data-k="Fungal antigen peptides Антигены" data-letter="F"><a href="ru/Fungal%20antigen%20peptides.html">Fungal antigen peptides</a></li>
<li data-k="Fungal mimicry peptides Фунгальные пептиды" data-letter="F"><a href="ru/Fungal%20mimicry%20peptides.html">Fungal mimicry peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="G"><h3 id="l-G">G</h3>
<ul>
<li data-k="Galanin Галанин" data-letter="G"><a href="ru/Galanin.html">Galanin</a></li>
<li data-k="Gastrin-17 Гастрин-17" data-letter="G"><a href="ru/Gastrin-17.html">Gastrin-17</a></li>
<li data-k="Gastrin-34 Гастрин" data-letter="G"><a href="ru/Gastrin-34.html">Gastrin-34</a></li>
<li data-k="GDF-11" data-letter="G"><a href="ru/GDF-11.html">GDF-11</a></li>
<li data-k="GDF-15" data-letter="G"><a href="ru/GDF-15.html">GDF-15</a></li>
<li data-k="Gecko tail regeneration peptides пептиды регенерации" data-letter="G"><a href="ru/Gecko%20tail%20regeneration%20peptides.html">Gecko tail regeneration peptides</a></li>
<li data-k="Ghrelin (acylated) Грелин" data-letter="G"><a href="ru/Ghrelin%20%28acylated%29.html">Ghrelin (acylated)</a></li>
<li data-k="GHRH 1-44 GHRH" data-letter="G"><a href="ru/GHRH%201-44.html">GHRH 1-44</a></li>
<li data-k="GHRP-1 GHRP-1 – пептид" data-letter="G"><a href="ru/GHRP-1.html">GHRP-1</a></li>
<li data-k="GHRP-4" data-letter="G"><a href="ru/GHRP-4.html">GHRP-4</a></li>
<li data-k="GHRP-8 GHRP-8 – пептид" data-letter="G"><a href="ru/GHRP-8.html">GHRP-8</a></li>
<li data-k="Gila monster venom peptides (exenatide) экзенатид" data-letter="G"><a href="ru/Gila%20monster%20venom%20peptides%20%28exenatide%29.html">Gila monster venom peptides (exenatide)</a></li>
<li data-k="GITR agonist peptides GITR-пептиды" data-letter="G"><a href="ru/GITR%20agonist%20peptides.html">GITR agonist peptides</a></li>
<li data-k="Glucagon Глюкагон" data-letter="G"><a href="ru/Glucagon.html">Glucagon</a></li>
<li data-k="Gonadorelin Гонадорелин" data-letter="G"><a href="ru/Gonadorelin.html">Gonadorelin</a></li>
<li data-k="Goserelin Гозерелин" data-letter="G"><a href="ru/Goserelin.html">Goserelin</a></li>
<li data-k="GRB2 inhibitory peptides GRB2-пептиды" data-letter="G"><a href="ru/GRB2%20inhibitory%20peptides.html">GRB2 inhibitory peptides</a></li>
<li data-k="GRB2 mimetic peptides GRB2-пептиды" data-letter="G"><a href="ru/GRB2%20mimetic%20peptides.html">GRB2 mimetic peptides</a></li>
<li data-k="Greenland shark longevity peptides Пептиды долголетия" data-letter="G"><a href="ru/Greenland%20shark%20longevity%20peptides.html">Greenland shark longevity peptides</a></li>
<li data-k="Growth Hormone-Releasing Hormone (GHRH 1-29) Гормон роста" data-letter="G"><a href="ru/Growth%20Hormone-Releasing%20Hormone%20%28GHRH%201-29%29.html">Growth Hormone-Releasing Hormone (GHRH 1-29)</a></li>
<li data-k="Guanylin Гуанилин" data-letter="G"><a href="ru/Guanylin.html">Guanylin</a></li>
</ul></div>
<div class="ed-group" data-letter="H"><h3 id="l-H">H</h3>
<ul>
<li data-k="Hepcidin Гепцидин" data-letter="H"><a href="ru/Hepcidin.html">Hepcidin</a></li>
<li data-k="Hepcidin antagonist (PTG-300) Hepcidin antagonist" data-letter="H"><a href="ru/Hepcidin%20antagonist%20%28PTG-300%29.html">Hepcidin antagonist (PTG-300)</a></li>
<li data-k="HER2 inhibitory peptides HER2-пептиды" data-letter="H"><a href="ru/HER2%20inhibitory%20peptides.html">HER2 inhibitory peptides</a></li>
<li data-k="HER2 mimetic peptides HER2-пептиды" data-letter="H"><a href="ru/HER2%20mimetic%20peptides.html">HER2 mimetic peptides</a></li>
<li data-k="Hexarelin acetate Гексарелин" data-letter="H"><a href="ru/Hexarelin%20acetate.html">Hexarelin acetate</a></li>
<li data-k="HGH fragment 177-191 HGH Fragment" data-letter="H"><a href="ru/HGH%20fragment%20177-191.html">HGH fragment 177-191</a></li>
<li data-k="HGH fragment 191-195 HGH Fragment" data-letter="H"><a href="ru/HGH%20fragment%20191-195.html">HGH fragment 191-195</a></li>
<li data-k="HIF-1α inhibitory peptides HIF-1α" data-letter="H"><a href="ru/HIF-1%CE%B1%20inhibitory%20peptides.html">HIF-1α inhibitory peptides</a></li>
<li data-k="HIF-1α mimetic peptides HIF-1α" data-letter="H"><a href="ru/HIF-1%CE%B1%20mimetic%20peptides.html">HIF-1α mimetic peptides</a></li>
<li data-k="Histatin-1" data-letter="H"><a href="ru/Histatin-1.html">Histatin-1</a></li>
<li data-k="Histatin-3" data-letter="H"><a href="ru/Histatin-3.html">Histatin-3</a></li>
<li data-k="Histatin-5 Histatin-5 - Histatin" data-letter="H"><a href="ru/Histatin-5.html">Histatin-5</a></li>
<li data-k="Histatin-9" data-letter="H"><a href="ru/Histatin-9.html">Histatin-9</a></li>
<li data-k="HRAS inhibitory peptides HRAS-пептиды" data-letter="H"><a href="ru/HRAS%20inhibitory%20peptides.html">HRAS inhibitory peptides</a></li>
<li data-k="HRAS mimetic peptides HRAS-пептиды" data-letter="H"><a href="ru/HRAS%20mimetic%20peptides.html">HRAS mimetic peptides</a></li>
<li data-k="Human β-defensin-1 β-дефенсин" data-letter="H"><a href="ru/Human%20%CE%B2-defensin-1.html">Human β-defensin-1</a></li>
<li data-k="Human β-defensin-2 β-дефенсин" data-letter="H"><a href="ru/Human%20%CE%B2-defensin-2.html">Human β-defensin-2</a></li>
<li data-k="Human β-defensin-3 β-дефенсин" data-letter="H"><a href="ru/Human%20%CE%B2-defensin-3.html">Human β-defensin-3</a></li>
<li data-k="Human β-defensin-4 β-дефенсин" data-letter="H"><a href="ru/Human%20%CE%B2-defensin-4.html">Human β-defensin-4</a></li>
<li data-k="Humanin Хьюманин" data-letter="H"><a href="ru/Humanin.html">Humanin</a></li>
<li data-k="Hydra head regeneration peptides peptides" data-letter="H"><a href="ru/Hydra%20head%20regeneration%20peptides.html">Hydra head regeneration peptides</a></li>
<li data-k="Hydra immortality peptides Hydra пептиды" data-letter="H"><a href="ru/Hydra%20immortality%20peptides.html">Hydra immortality peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="I"><h3 id="l-I">I</h3>
<ul>
<li data-k="Icatibant Икатибант" data-letter="I"><a href="ru/Icatibant.html">Icatibant</a></li>
<li data-k="ICOS agonist peptides ICOS" data-letter="I"><a href="ru/ICOS%20agonist%20peptides.html">ICOS agonist peptides</a></li>
<li data-k="IGF-1 DES (1-3) IGF-1 DES" data-letter="I"><a href="ru/IGF-1%20DES%20%281-3%29.html">IGF-1 DES (1-3)</a></li>
<li data-k="IGF-1 LR3 IGF-1 LR3 – IGF-1" data-letter="I"><a href="ru/IGF-1%20LR3.html">IGF-1 LR3</a></li>
<li data-k="IGF-1R inhibitory peptides IGF-1R" data-letter="I"><a href="ru/IGF-1R%20inhibitory%20peptides.html">IGF-1R inhibitory peptides</a></li>
<li data-k="IGF-1R mimetic peptides IGF-1R" data-letter="I"><a href="ru/IGF-1R%20mimetic%20peptides.html">IGF-1R mimetic peptides</a></li>
<li data-k="IGF-2" data-letter="I"><a href="ru/IGF-2.html">IGF-2</a></li>
<li data-k="Immunomodulatory peptides Иммуномодуляторы" data-letter="I"><a href="ru/Immunomodulatory%20peptides.html">Immunomodulatory peptides</a></li>
<li data-k="Inflammasome modulating peptides Инфламмасома" data-letter="I"><a href="ru/Inflammasome%20modulating%20peptides.html">Inflammasome modulating peptides</a></li>
<li data-k="Inhibin A Ингибин A" data-letter="I"><a href="ru/Inhibin%20A.html">Inhibin A</a></li>
<li data-k="Inhibin B Ингибин B" data-letter="I"><a href="ru/Inhibin%20B.html">Inhibin B</a></li>
<li data-k="INSL3 (Insulin-like peptide 3) INSL3" data-letter="I"><a href="ru/INSL3%20%28Insulin-like%20peptide%203%29.html">INSL3 (Insulin-like peptide 3)</a></li>
<li data-k="INSL5 INSL5 – гормон" data-letter="I"><a href="ru/INSL5.html">INSL5</a></li>
<li data-k="INSL6" data-letter="I"><a href="ru/INSL6.html">INSL6</a></li>
<li data-k="Ipamorelin" data-letter="I"><a href="ru/Ipamorelin.html">Ipamorelin</a></li>
<li data-k="Ipamorelin acetate Ipamorelin" data-letter="I"><a href="ru/Ipamorelin%20acetate.html">Ipamorelin acetate</a></li>
<li data-k="Irisin (FNDC5 fragment) Ирисин" data-letter="I"><a href="ru/Irisin%20%28FNDC5%20fragment%29.html">Irisin (FNDC5 fragment)</a></li>
</ul></div>
<div class="ed-group" data-letter="K"><h3 id="l-K">K</h3>
<ul>
<li data-k="Keratin peptides Кератин" data-letter="K"><a href="ru/Keratin%20peptides.html">Keratin peptides</a></li>
<li data-k="Kisspeptin-10" data-letter="K"><a href="ru/Kisspeptin-10.html">Kisspeptin-10</a></li>
<li data-k="Kisspeptin-54" data-letter="K"><a href="ru/Kisspeptin-54.html">Kisspeptin-54</a></li>
<li data-k="Klotho fragments Klotho" data-letter="K"><a href="ru/Klotho%20fragments.html">Klotho fragments</a></li>
<li data-k="Koebnerisin (S100A15) S100A15" data-letter="K"><a href="ru/Koebnerisin%20%28S100A15%29.html">Koebnerisin (S100A15)</a></li>
<li data-k="Komodo dragon antimicrobial peptides Антибактериальные пептиды" data-letter="K"><a href="ru/Komodo%20dragon%20antimicrobial%20peptides.html">Komodo dragon antimicrobial peptides</a></li>
<li data-k="KPV" data-letter="K"><a href="ru/KPV.html">KPV</a></li>
<li data-k="KPV tripeptide KPV" data-letter="K"><a href="ru/KPV%20tripeptide.html">KPV tripeptide</a></li>
<li data-k="KRAS inhibitory peptides (G12C, G12D, G12V specific) KRAS-пептиды" data-letter="K"><a href="ru/KRAS%20inhibitory%20peptides%20%28G12C%2C%20G12D%2C%20G12V%20specific%29.html">KRAS inhibitory peptides (G12C, G12D, G12V specific)</a></li>
<li data-k="KRAS mimetic peptides KRAS-пептиды" data-letter="K"><a href="ru/KRAS%20mimetic%20peptides.html">KRAS mimetic peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="L"><h3 id="l-L">L</h3>
<ul>
<li data-k="Lactoferrampin Лактоферропе́н" data-letter="L"><a href="ru/Lactoferrampin.html">Lactoferrampin</a></li>
<li data-k="Lactoferricin Лактоферрицин" data-letter="L"><a href="ru/Lactoferricin.html">Lactoferricin</a></li>
<li data-k="Lactoferrin fragments Лактоферрин" data-letter="L"><a href="ru/Lactoferrin%20fragments.html">Lactoferrin fragments</a></li>
<li data-k="Lactoferrin-derived peptides Лактоферрицин" data-letter="L"><a href="ru/Lactoferrin-derived%20peptides.html">Lactoferrin-derived peptides</a></li>
<li data-k="LAG-3 blocking peptides LAG-3" data-letter="L"><a href="ru/LAG-3%20blocking%20peptides.html">LAG-3 blocking peptides</a></li>
<li data-k="Lanreotide Соматостатин" data-letter="L"><a href="ru/Lanreotide.html">Lanreotide</a></li>
<li data-k="Leptin fragments Лептин" data-letter="L"><a href="ru/Leptin%20fragments.html">Leptin fragments</a></li>
<li data-k="Leu-enkephalin Лей-энкефалин" data-letter="L"><a href="ru/Leu-enkephalin.html">Leu-enkephalin</a></li>
<li data-k="Leuphasyl Лейфасил" data-letter="L"><a href="ru/Leuphasyl.html">Leuphasyl</a></li>
<li data-k="Leuprorelin Леупрорелин" data-letter="L"><a href="ru/Leuprorelin.html">Leuprorelin</a></li>
<li data-k="LIG1 mimetic peptides LIG1 пептиды" data-letter="L"><a href="ru/LIG1%20mimetic%20peptides.html">LIG1 mimetic peptides</a></li>
<li data-k="LIG3 mimetic peptides LIG3 пептиды" data-letter="L"><a href="ru/LIG3%20mimetic%20peptides.html">LIG3 mimetic peptides</a></li>
<li data-k="LIG4 mimetic peptides LIG4 пептиды" data-letter="L"><a href="ru/LIG4%20mimetic%20peptides.html">LIG4 mimetic peptides</a></li>
<li data-k="Linaclotide Linaclotide – препарат" data-letter="L"><a href="ru/Linaclotide.html">Linaclotide</a></li>
<li data-k="Liraglutide Лираглутид" data-letter="L"><a href="ru/Liraglutide.html">Liraglutide</a></li>
<li data-k="Lixisenatide Lixisenatide – аналог GLP-1" data-letter="L"><a href="ru/Lixisenatide.html">Lixisenatide</a></li>
<li data-k="Lizard venom peptides (exendin-4) Экзендин-4" data-letter="L"><a href="ru/Lizard%20venom%20peptides%20%28exendin-4%29.html">Lizard venom peptides (exendin-4)</a></li>
<li data-k="LL-37" data-letter="L"><a href="ru/LL-37.html">LL-37</a></li>
<li data-k="LL-37 (cathelicidin) LL-37" data-letter="L"><a href="ru/LL-37%20%28cathelicidin%29.html">LL-37 (cathelicidin)</a></li>
<li data-k="Long-R3-IGF-1 Long-R3-IGF-1 – аналог инсулина" data-letter="L"><a href="ru/Long-R3-IGF-1.html">Long-R3-IGF-1</a></li>
<li data-k="Lumixyl (decapeptide) Lumixyl" data-letter="L"><a href="ru/Lumixyl%20%28decapeptide%29.html">Lumixyl (decapeptide)</a></li>
</ul></div>
<div class="ed-group" data-letter="M"><h3 id="l-M">M</h3>
<ul>
<li data-k="Marine collagen peptides Коллаген" data-letter="M"><a href="ru/Marine%20collagen%20peptides.html">Marine collagen peptides</a></li>
<li data-k="Matrixyl Matrixyl – пептид" data-letter="M"><a href="ru/Matrixyl.html">Matrixyl</a></li>
<li data-k="Mcl-1 inhibitory peptides Mcl-1" data-letter="M"><a href="ru/Mcl-1%20inhibitory%20peptides.html">Mcl-1 inhibitory peptides</a></li>
<li data-k="MDA5 agonist peptides MDA5 агонисты" data-letter="M"><a href="ru/MDA5%20agonist%20peptides.html">MDA5 agonist peptides</a></li>
<li data-k="MDM2 inhibitory peptides MDM2" data-letter="M"><a href="ru/MDM2%20inhibitory%20peptides.html">MDM2 inhibitory peptides</a></li>
<li data-k="MDM2 mimetic peptides MDM2-пептиды" data-letter="M"><a href="ru/MDM2%20mimetic%20peptides.html">MDM2 mimetic peptides</a></li>
<li data-k="MDM4 inhibitory peptides MDM4" data-letter="M"><a href="ru/MDM4%20inhibitory%20peptides.html">MDM4 inhibitory peptides</a></li>
<li data-k="MDM4 mimetic peptides MDM4 пептиды" data-letter="M"><a href="ru/MDM4%20mimetic%20peptides.html">MDM4 mimetic peptides</a></li>
<li data-k="MEK inhibitory peptides MEK-пептиды" data-letter="M"><a href="ru/MEK%20inhibitory%20peptides.html">MEK inhibitory peptides</a></li>
<li data-k="MEK mimetic peptides MEK-пептиды" data-letter="M"><a href="ru/MEK%20mimetic%20peptides.html">MEK mimetic peptides</a></li>
<li data-k="Melanostatin Меланостатин" data-letter="M"><a href="ru/Melanostatin.html">Melanostatin</a></li>
<li data-k="Melanotan II acetate Меланотан II" data-letter="M"><a href="ru/Melanotan%20II%20acetate.html">Melanotan II acetate</a></li>
<li data-k="Melanotan-Nle4 Меланотан" data-letter="M"><a href="ru/Melanotan-Nle4.html">Melanotan-Nle4</a></li>
<li data-k="Membrane fusion peptides фузогенные пептиды" data-letter="M"><a href="ru/Membrane%20fusion%20peptides.html">Membrane fusion peptides</a></li>
<li data-k="Meteorin-like (Metrnl) Metrnl" data-letter="M"><a href="ru/Meteorin-like%20%28Metrnl%29.html">Meteorin-like (Metrnl)</a></li>
<li data-k="Methuselah mutant peptides (Drosophila) Methuselah" data-letter="M"><a href="ru/Methuselah%20mutant%20peptides%20%28Drosophila%29.html">Methuselah mutant peptides (Drosophila)</a></li>
<li data-k="MGF (Mechano Growth Factor) MGF" data-letter="M"><a href="ru/MGF%20%28Mechano%20Growth%20Factor%29.html">MGF (Mechano Growth Factor)</a></li>
<li data-k="MGMT mimetic peptides MGMT-пептиды" data-letter="M"><a href="ru/MGMT%20mimetic%20peptides.html">MGMT mimetic peptides</a></li>
<li data-k="Mid-regional pro-adrenomedullin (MR-proADM) MR-proADM" data-letter="M"><a href="ru/Mid-regional%20pro-adrenomedullin%20%28MR-proADM%29.html">Mid-regional pro-adrenomedullin (MR-proADM)</a></li>
<li data-k="Mid-regional pro-atrial natriuretic peptide (MR-proANP) MR-proANP" data-letter="M"><a href="ru/Mid-regional%20pro-atrial%20natriuretic%20peptide%20%28MR-proANP%29.html">Mid-regional pro-atrial natriuretic peptide (MR-proANP)</a></li>
<li data-k="Mitophagy inducing peptides (SS-31/Elamipretide) Митофагия" data-letter="M"><a href="ru/Mitophagy%20inducing%20peptides%20%28SS-31-Elamipretide%29.html">Mitophagy inducing peptides (SS-31/Elamipretide)</a></li>
<li data-k="MOG 35-55" data-letter="M"><a href="ru/MOG%2035-55.html">MOG 35-55</a></li>
<li data-k="Motilin Мотилин" data-letter="M"><a href="ru/Motilin.html">Motilin</a></li>
<li data-k="MOTS-C" data-letter="M"><a href="ru/MOTS-C.html">MOTS-C</a></li>
<li data-k="MRE11 mimetic peptides MRE11 пептиды" data-letter="M"><a href="ru/MRE11%20mimetic%20peptides.html">MRE11 mimetic peptides</a></li>
<li data-k="mRNA delivery peptides mRNA-пептиды" data-letter="M"><a href="ru/mRNA%20delivery%20peptides.html">mRNA delivery peptides</a></li>
<li data-k="mTOR inhibitory peptides mTOR-пептиды" data-letter="M"><a href="ru/mTOR%20inhibitory%20peptides.html">mTOR inhibitory peptides</a></li>
<li data-k="mTOR mimetic peptides mTOR-пептиды" data-letter="M"><a href="ru/mTOR%20mimetic%20peptides.html">mTOR mimetic peptides</a></li>
<li data-k="Mussel adhesive protein peptides Mussel adhesive protein peptides - MAP-пептиды" data-letter="M"><a href="ru/Mussel%20adhesive%20protein%20peptides.html">Mussel adhesive protein peptides</a></li>
<li data-k="Myc inhibitory peptides Myc-пептиды" data-letter="M"><a href="ru/Myc%20inhibitory%20peptides.html">Myc inhibitory peptides</a></li>
<li data-k="Myc mimetic peptides Myc-пептиды" data-letter="M"><a href="ru/Myc%20mimetic%20peptides.html">Myc mimetic peptides</a></li>
<li data-k="Myostatin propeptide Миостатин" data-letter="M"><a href="ru/Myostatin%20propeptide.html">Myostatin propeptide</a></li>
</ul></div>
<div class="ed-group" data-letter="N"><h3 id="l-N">N</h3>
<ul>
<li data-k="Nafarelin" data-letter="N"><a href="ru/Nafarelin.html">Nafarelin</a></li>
<li data-k="Naked mole-rat cancer resistance peptides Naked mole-rat peptides" data-letter="N"><a href="ru/Naked%20mole-rat%20cancer%20resistance%20peptides.html">Naked mole-rat cancer resistance peptides</a></li>
<li data-k="NBS1 mimetic peptides NBS1 пептиды" data-letter="N"><a href="ru/NBS1%20mimetic%20peptides.html">NBS1 mimetic peptides</a></li>
<li data-k="Necroptosis inhibitory peptides Necroptosis" data-letter="N"><a href="ru/Necroptosis%20inhibitory%20peptides.html">Necroptosis inhibitory peptides</a></li>
<li data-k="Neoantigen peptides Neoантигены" data-letter="N"><a href="ru/Neoantigen%20peptides.html">Neoantigen peptides</a></li>
<li data-k="Nesfatin-1 Несфатин-1" data-letter="N"><a href="ru/Nesfatin-1.html">Nesfatin-1</a></li>
<li data-k="Neurokinin A Нейрокинин A" data-letter="N"><a href="ru/Neurokinin%20A.html">Neurokinin A</a></li>
<li data-k="Neurokinin B Нейрокинин B" data-letter="N"><a href="ru/Neurokinin%20B.html">Neurokinin B</a></li>
<li data-k="Neuromedin B Нейромедин B" data-letter="N"><a href="ru/Neuromedin%20B.html">Neuromedin B</a></li>
<li data-k="Neuromedin C Нейромедин C" data-letter="N"><a href="ru/Neuromedin%20C.html">Neuromedin C</a></li>
<li data-k="Neuromedin U Нейропептид" data-letter="N"><a href="ru/Neuromedin%20U.html">Neuromedin U</a></li>
<li data-k="Neuropeptide Y Нейропептид Y" data-letter="N"><a href="ru/Neuropeptide%20Y.html">Neuropeptide Y</a></li>
<li data-k="NLRP3 inhibitory peptides NLRP3" data-letter="N"><a href="ru/NLRP3%20inhibitory%20peptides.html">NLRP3 inhibitory peptides</a></li>
<li data-k="Nociceptin Ноцептин" data-letter="N"><a href="ru/Nociceptin.html">Nociceptin</a></li>
<li data-k="NOD1 agonist peptides NOD1-агонист" data-letter="N"><a href="ru/NOD1%20agonist%20peptides.html">NOD1 agonist peptides</a></li>
<li data-k="NOD2 agonist peptides NOD2" data-letter="N"><a href="ru/NOD2%20agonist%20peptides.html">NOD2 agonist peptides</a></li>
<li data-k="NRAS inhibitory peptides NRAS-пептиды" data-letter="N"><a href="ru/NRAS%20inhibitory%20peptides.html">NRAS inhibitory peptides</a></li>
<li data-k="NRAS mimetic peptides NRAS-пептиды" data-letter="N"><a href="ru/NRAS%20mimetic%20peptides.html">NRAS mimetic peptides</a></li>
<li data-k="NT-proBNP" data-letter="N"><a href="ru/NT-proBNP.html">NT-proBNP</a></li>
<li data-k="Nuclear localization signal peptides (NLS) NLS" data-letter="N"><a href="ru/Nuclear%20localization%20signal%20peptides%20%28NLS%29.html">Nuclear localization signal peptides (NLS)</a></li>
</ul></div>
<div class="ed-group" data-letter="O"><h3 id="l-O">O</h3>
<ul>
<li data-k="Obestatin Обестатин" data-letter="O"><a href="ru/Obestatin.html">Obestatin</a></li>
<li data-k="Ocean quahog longevity peptides квагоги пептиды" data-letter="O"><a href="ru/Ocean%20quahog%20longevity%20peptides.html">Ocean quahog longevity peptides</a></li>
<li data-k="Octreotide Октреотид" data-letter="O"><a href="ru/Octreotide.html">Octreotide</a></li>
<li data-k="Omentin Оментин" data-letter="O"><a href="ru/Omentin.html">Omentin</a></li>
<li data-k="Optogenetic peptides Optogenetic peptides - оптогенетика" data-letter="O"><a href="ru/Optogenetic%20peptides.html">Optogenetic peptides</a></li>
<li data-k="Orexin-A Орексин-A" data-letter="O"><a href="ru/Orexin-A.html">Orexin-A</a></li>
<li data-k="Orexin-B Орексин B" data-letter="O"><a href="ru/Orexin-B.html">Orexin-B</a></li>
<li data-k="Osteocalcin fragments Остеокальцин" data-letter="O"><a href="ru/Osteocalcin%20fragments.html">Osteocalcin fragments</a></li>
<li data-k="Osteoprotegerin fragments Остеопротегерин" data-letter="O"><a href="ru/Osteoprotegerin%20fragments.html">Osteoprotegerin fragments</a></li>
<li data-k="OX40 agonist peptides OX40" data-letter="O"><a href="ru/OX40%20agonist%20peptides.html">OX40 agonist peptides</a></li>
<li data-k="Oxytocin Acetate Окситоцин" data-letter="O"><a href="ru/Oxytocin%20Acetate.html">Oxytocin Acetate</a></li>
</ul></div>
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="p14ARF activating peptides p14ARF" data-letter="P"><a href="ru/p14ARF%20activating%20peptides.html">p14ARF activating peptides</a></li>
<li data-k="p14ARF mimetic peptides p14ARF" data-letter="P"><a href="ru/p14ARF%20mimetic%20peptides.html">p14ARF mimetic peptides</a></li>
<li data-k="p16 activating peptides p16-пептиды" data-letter="P"><a href="ru/p16%20activating%20peptides.html">p16 activating peptides</a></li>
<li data-k="p16 mimetic peptides p16" data-letter="P"><a href="ru/p16%20mimetic%20peptides.html">p16 mimetic peptides</a></li>
<li data-k="P21" data-letter="P"><a href="ru/P21.html">P21</a></li>
<li data-k="p21 activating peptides p21-пептиды" data-letter="P"><a href="ru/p21%20activating%20peptides.html">p21 activating peptides</a></li>
<li data-k="p21 mimetic peptides p21-пептиды" data-letter="P"><a href="ru/p21%20mimetic%20peptides.html">p21 mimetic peptides</a></li>
<li data-k="p27 mimetic peptides p27-пептиды" data-letter="P"><a href="ru/p27%20mimetic%20peptides.html">p27 mimetic peptides</a></li>
<li data-k="p53 mimetic peptides p53 пептиды" data-letter="P"><a href="ru/p53%20mimetic%20peptides.html">p53 mimetic peptides</a></li>
<li data-k="p53 reactivating peptides p53" data-letter="P"><a href="ru/p53%20reactivating%20peptides.html">p53 reactivating peptides</a></li>
<li data-k="Pancreatic Polypeptide Панкреатический полипептид" data-letter="P"><a href="ru/Pancreatic%20Polypeptide.html">Pancreatic Polypeptide</a></li>
<li data-k="Pangolin antimicrobial peptides Пептиды" data-letter="P"><a href="ru/Pangolin%20antimicrobial%20peptides.html">Pangolin antimicrobial peptides</a></li>
<li data-k="Parasite antigen peptides Паразитные пептиды" data-letter="P"><a href="ru/Parasite%20antigen%20peptides.html">Parasite antigen peptides</a></li>
<li data-k="Parasite mimicry peptides Паразитарные пептиды" data-letter="P"><a href="ru/Parasite%20mimicry%20peptides.html">Parasite mimicry peptides</a></li>
<li data-k="PARP inhibitory peptides PARP-пептиды" data-letter="P"><a href="ru/PARP%20inhibitory%20peptides.html">PARP inhibitory peptides</a></li>
<li data-k="PARP mimetic peptides PARP-пептиды" data-letter="P"><a href="ru/PARP%20mimetic%20peptides.html">PARP mimetic peptides</a></li>
<li data-k="Pasireotide Пасиреотид" data-letter="P"><a href="ru/Pasireotide.html">Pasireotide</a></li>
<li data-k="PDGFR inhibitory peptides PDGFR-пептиды" data-letter="P"><a href="ru/PDGFR%20inhibitory%20peptides.html">PDGFR inhibitory peptides</a></li>
<li data-k="PDGFR mimetic peptides PDGFR-пептиды" data-letter="P"><a href="ru/PDGFR%20mimetic%20peptides.html">PDGFR mimetic peptides</a></li>
<li data-k="PEG-MGF" data-letter="P"><a href="ru/PEG-MGF.html">PEG-MGF</a></li>
<li data-k="pH-sensitive peptides pH-пептиды" data-letter="P"><a href="ru/pH-sensitive%20peptides.html">pH-sensitive peptides</a></li>
<li data-k="Photo-switchable peptides Фото-пептиды" data-letter="P"><a href="ru/Photo-switchable%20peptides.html">Photo-switchable peptides</a></li>
<li data-k="PI3K inhibitory peptides PI3K-ингибиторы" data-letter="P"><a href="ru/PI3K%20inhibitory%20peptides.html">PI3K inhibitory peptides</a></li>
<li data-k="PI3K mimetic peptides PI3K-пептиды" data-letter="P"><a href="ru/PI3K%20mimetic%20peptides.html">PI3K mimetic peptides</a></li>
<li data-k="Pinealon Пептид" data-letter="P"><a href="ru/Pinealon.html">Pinealon</a></li>
<li data-k="Pinealon (tripeptide) Пептид" data-letter="P"><a href="ru/Pinealon%20%28tripeptide%29.html">Pinealon (tripeptide)</a></li>
<li data-k="Pituitary Adenylate Cyclase-Activating Polypeptide (PACAP-27) PACAP-27" data-letter="P"><a href="ru/Pituitary%20Adenylate%20Cyclase-Activating%20Polypeptide%20%28PACAP-27%29.html">Pituitary Adenylate Cyclase-Activating Polypeptide (PACAP-27)</a></li>
<li data-k="Planarian regeneration peptides пептиды регенерации" data-letter="P"><a href="ru/Planarian%20regeneration%20peptides.html">Planarian regeneration peptides</a></li>
<li data-k="Plecanatide Плеканатид" data-letter="P"><a href="ru/Plecanatide.html">Plecanatide</a></li>
<li data-k="PNC-27 PNC-27 – пептид" data-letter="P"><a href="ru/PNC-27.html">PNC-27</a></li>
<li data-k="POLB mimetic peptides POLB-пептиды" data-letter="P"><a href="ru/POLB%20mimetic%20peptides.html">POLB mimetic peptides</a></li>
<li data-k="PP2A activating peptides PP2A-пептиды" data-letter="P"><a href="ru/PP2A%20activating%20peptides.html">PP2A activating peptides</a></li>
<li data-k="PP2A mimetic peptides PP2A-пептиды" data-letter="P"><a href="ru/PP2A%20mimetic%20peptides.html">PP2A mimetic peptides</a></li>
<li data-k="Pramlintide Прамлинтид" data-letter="P"><a href="ru/Pramlintide.html">Pramlintide</a></li>
<li data-k="PRKDC (DNA-PKcs) mimetic peptides DNA-PKcs" data-letter="P"><a href="ru/PRKDC%20%28DNA-PKcs%29%20mimetic%20peptides.html">PRKDC (DNA-PKcs) mimetic peptides</a></li>
<li data-k="Protirelin (TRH) Тиреолиберин" data-letter="P"><a href="ru/Protirelin%20%28TRH%29.html">Protirelin (TRH)</a></li>
<li data-k="Psoriasin (S100A7) S100A7" data-letter="P"><a href="ru/Psoriasin%20%28S100A7%29.html">Psoriasin (S100A7)</a></li>
<li data-k="PT-141 (Bremelanotide) Bremelanotide" data-letter="P"><a href="ru/PT-141%20%28Bremelanotide%29.html">PT-141 (Bremelanotide)</a></li>
<li data-k="PTEN activating peptides PTEN-пептиды" data-letter="P"><a href="ru/PTEN%20activating%20peptides.html">PTEN activating peptides</a></li>
<li data-k="PTEN mimetic peptides PTEN-пептиды" data-letter="P"><a href="ru/PTEN%20mimetic%20peptides.html">PTEN mimetic peptides</a></li>
<li data-k="PTP1B inhibitory peptides PTP1B" data-letter="P"><a href="ru/PTP1B%20inhibitory%20peptides.html">PTP1B inhibitory peptides</a></li>
<li data-k="PTP1B mimetic peptides PTP1B" data-letter="P"><a href="ru/PTP1B%20mimetic%20peptides.html">PTP1B mimetic peptides</a></li>
<li data-k="PTPN11 inhibitory peptides PTPN11" data-letter="P"><a href="ru/PTPN11%20inhibitory%20peptides.html">PTPN11 inhibitory peptides</a></li>
<li data-k="PTPN11 mimetic peptides PTPN11" data-letter="P"><a href="ru/PTPN11%20mimetic%20peptides.html">PTPN11 mimetic peptides</a></li>
<li data-k="Pyroptosis inhibitory peptides Пироптозингибиторы" data-letter="P"><a href="ru/Pyroptosis%20inhibitory%20peptides.html">Pyroptosis inhibitory peptides</a></li>
<li data-k="PYY3-36 PYY3-36 – Пептид" data-letter="P"><a href="ru/PYY3-36.html">PYY3-36</a></li>
</ul></div>
<div class="ed-group" data-letter="R"><h3 id="l-R">R</h3>
<ul>
<li data-k="RAD50 mimetic peptides RAD50 пептиды" data-letter="R"><a href="ru/RAD50%20mimetic%20peptides.html">RAD50 mimetic peptides</a></li>
<li data-k="RAD51 mimetic peptides RAD51" data-letter="R"><a href="ru/RAD51%20mimetic%20peptides.html">RAD51 mimetic peptides</a></li>
<li data-k="Raf inhibitory peptides Raf-пептиды" data-letter="R"><a href="ru/Raf%20inhibitory%20peptides.html">Raf inhibitory peptides</a></li>
<li data-k="Raf mimetic peptides Raf-пептиды" data-letter="R"><a href="ru/Raf%20mimetic%20peptides.html">Raf mimetic peptides</a></li>
<li data-k="RANKL inhibitory peptides RANKL-пептиды" data-letter="R"><a href="ru/RANKL%20inhibitory%20peptides.html">RANKL inhibitory peptides</a></li>
<li data-k="Ras inhibitory peptides Ras-пептиды" data-letter="R"><a href="ru/Ras%20inhibitory%20peptides.html">Ras inhibitory peptides</a></li>
<li data-k="Ras mimetic peptides Ras-пептиды" data-letter="R"><a href="ru/Ras%20mimetic%20peptides.html">Ras mimetic peptides</a></li>
<li data-k="RB1 mimetic peptides RB1-пептиды" data-letter="R"><a href="ru/RB1%20mimetic%20peptides.html">RB1 mimetic peptides</a></li>
<li data-k="RECQL4 mimetic peptides RECQL4 – пептиды" data-letter="R"><a href="ru/RECQL4%20mimetic%20peptides.html">RECQL4 mimetic peptides</a></li>
<li data-k="Relaxin-2 Релаксин-2" data-letter="R"><a href="ru/Relaxin-2.html">Relaxin-2</a></li>
<li data-k="Relaxin-3 Релаксин-3" data-letter="R"><a href="ru/Relaxin-3.html">Relaxin-3</a></li>
<li data-k="RET inhibitory peptides RET-пептиды" data-letter="R"><a href="ru/RET%20inhibitory%20peptides.html">RET inhibitory peptides</a></li>
<li data-k="RET mimetic peptides RET-пептиды" data-letter="R"><a href="ru/RET%20mimetic%20peptides.html">RET mimetic peptides</a></li>
<li data-k="Retatrutide Ретратрутид" data-letter="R"><a href="ru/Retatrutide.html">Retatrutide</a></li>
<li data-k="Retinol Binding Protein 4 (RBP4) RBP4" data-letter="R"><a href="ru/Retinol%20Binding%20Protein%204%20%28RBP4%29.html">Retinol Binding Protein 4 (RBP4)</a></li>
<li data-k="Rice-derived peptides Рисовые пептиды" data-letter="R"><a href="ru/Rice-derived%20peptides.html">Rice-derived peptides</a></li>
<li data-k="RIG-I agonist peptides RIG-I" data-letter="R"><a href="ru/RIG-I%20agonist%20peptides.html">RIG-I agonist peptides</a></li>
<li data-k="Rigin (Palmitoyl Tetrapeptide-7) Пептид" data-letter="R"><a href="ru/Rigin%20%28Palmitoyl%20Tetrapeptide-7%29.html">Rigin (Palmitoyl Tetrapeptide-7)</a></li>
<li data-k="RNase 7" data-letter="R"><a href="ru/RNase%207.html">RNase 7</a></li>
<li data-k="ROS1 inhibitory peptides ROS1 ингибиторы" data-letter="R"><a href="ru/ROS1%20inhibitory%20peptides.html">ROS1 inhibitory peptides</a></li>
<li data-k="ROS1 mimetic peptides ROS1 пептиды" data-letter="R"><a href="ru/ROS1%20mimetic%20peptides.html">ROS1 mimetic peptides</a></li>
<li data-k="Rotifer anhydrobiosis peptides Пептиды" data-letter="R"><a href="ru/Rotifer%20anhydrobiosis%20peptides.html">Rotifer anhydrobiosis peptides</a></li>
<li data-k="Rougheye rockfish longevity peptides Пептиды долголетия" data-letter="R"><a href="ru/Rougheye%20rockfish%20longevity%20peptides.html">Rougheye rockfish longevity peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="S"><h3 id="l-S">S</h3>
<ul>
<li data-k="S6K inhibitory peptides S6K" data-letter="S"><a href="ru/S6K%20inhibitory%20peptides.html">S6K inhibitory peptides</a></li>
<li data-k="S6K mimetic peptides S6K пептиды" data-letter="S"><a href="ru/S6K%20mimetic%20peptides.html">S6K mimetic peptides</a></li>
<li data-k="Salamander limb regeneration peptides пептиды регенерации" data-letter="S"><a href="ru/Salamander%20limb%20regeneration%20peptides.html">Salamander limb regeneration peptides</a></li>
<li data-k="Sauvagine Саувагин" data-letter="S"><a href="ru/Sauvagine.html">Sauvagine</a></li>
<li data-k="Sclerostin inhibitory peptides Склеростин" data-letter="S"><a href="ru/Sclerostin%20inhibitory%20peptides.html">Sclerostin inhibitory peptides</a></li>
<li data-k="Scorpion venom peptides Скорпионный яд" data-letter="S"><a href="ru/Scorpion%20venom%20peptides.html">Scorpion venom peptides</a></li>
<li data-k="Secretin Секретин" data-letter="S"><a href="ru/Secretin.html">Secretin</a></li>
<li data-k="Selank Селанк" data-letter="S"><a href="ru/Selank.html">Selank</a></li>
<li data-k="Selank (heptapeptide) Селанк" data-letter="S"><a href="ru/Selank%20%28heptapeptide%29.html">Selank (heptapeptide)</a></li>
<li data-k="Semax Семакс" data-letter="S"><a href="ru/Semax.html">Semax</a></li>
<li data-k="Semax (heptapeptide) Семакс" data-letter="S"><a href="ru/Semax%20%28heptapeptide%29.html">Semax (heptapeptide)</a></li>
<li data-k="Senolytic peptides (FOXO4-DRI) FOXO4-DRI" data-letter="S"><a href="ru/Senolytic%20peptides%20%28FOXO4-DRI%29.html">Senolytic peptides (FOXO4-DRI)</a></li>
<li data-k="Senomorphic peptides Сеноморфины" data-letter="S"><a href="ru/Senomorphic%20peptides.html">Senomorphic peptides</a></li>
<li data-k="Sermorelin acetate Серморелин" data-letter="S"><a href="ru/Sermorelin%20acetate%201.html">Sermorelin acetate</a></li>
<li data-k="Sermorelin Acetate Серморелин" data-letter="S"><a href="ru/Sermorelin%20Acetate.html">Sermorelin Acetate</a></li>
<li data-k="Shark antimicrobial peptides Антибактериальные пептиды" data-letter="S"><a href="ru/Shark%20antimicrobial%20peptides.html">Shark antimicrobial peptides</a></li>
<li data-k="SHP1 inhibitory peptides SHP1-пептиды" data-letter="S"><a href="ru/SHP1%20inhibitory%20peptides.html">SHP1 inhibitory peptides</a></li>
<li data-k="SHP1 mimetic peptides SHP1-пептиды" data-letter="S"><a href="ru/SHP1%20mimetic%20peptides.html">SHP1 mimetic peptides</a></li>
<li data-k="SHP2 inhibitory peptides SHP2" data-letter="S"><a href="ru/SHP2%20inhibitory%20peptides.html">SHP2 inhibitory peptides</a></li>
<li data-k="SHP2 mimetic peptides SHP2 пептиды" data-letter="S"><a href="ru/SHP2%20mimetic%20peptides.html">SHP2 mimetic peptides</a></li>
<li data-k="Silk fibroin peptides Фиброин" data-letter="S"><a href="ru/Silk%20fibroin%20peptides.html">Silk fibroin peptides</a></li>
<li data-k="siRNA delivery peptides siRNA-пептиды" data-letter="S"><a href="ru/siRNA%20delivery%20peptides.html">siRNA delivery peptides</a></li>
<li data-k="SIRT1 activating peptides SIRT1-пептиды" data-letter="S"><a href="ru/SIRT1%20activating%20peptides.html">SIRT1 activating peptides</a></li>
<li data-k="SIRT6 activating peptides SIRT6" data-letter="S"><a href="ru/SIRT6%20activating%20peptides.html">SIRT6 activating peptides</a></li>
<li data-k="Snake venom peptides (disintegrins) Дисинтегрины" data-letter="S"><a href="ru/Snake%20venom%20peptides%20%28disintegrins%29.html">Snake venom peptides (disintegrins)</a></li>
<li data-k="SNAP-8" data-letter="S"><a href="ru/SNAP-8.html">SNAP-8</a></li>
<li data-k="Somatostatin Соматостатин" data-letter="S"><a href="ru/Somatostatin.html">Somatostatin</a></li>
<li data-k="SOS1 inhibitory peptides SOS1-пептиды" data-letter="S"><a href="ru/SOS1%20inhibitory%20peptides.html">SOS1 inhibitory peptides</a></li>
<li data-k="SOS1 mimetic peptides SOS1-пептиды" data-letter="S"><a href="ru/SOS1%20mimetic%20peptides.html">SOS1 mimetic peptides</a></li>
<li data-k="Soy-derived peptides (soybean peptides) Соевые пептиды" data-letter="S"><a href="ru/Soy-derived%20peptides%20%28soybean%20peptides%29.html">Soy-derived peptides (soybean peptides)</a></li>
<li data-k="SP-102 (corticorelin) Кортикорелин" data-letter="S"><a href="ru/SP-102%20%28corticorelin%29.html">SP-102 (corticorelin)</a></li>
<li data-k="Spider venom peptides (huwentoxins) Хавентоксины" data-letter="S"><a href="ru/Spider%20venom%20peptides%20%28huwentoxins%29.html">Spider venom peptides (huwentoxins)</a></li>
<li data-k="STa (heat-stable enterotoxin) STa" data-letter="S"><a href="ru/STa%20%28heat-stable%20enterotoxin%29.html">STa (heat-stable enterotoxin)</a></li>
<li data-k="Starfish arm regeneration peptides peptides" data-letter="S"><a href="ru/Starfish%20arm%20regeneration%20peptides.html">Starfish arm regeneration peptides</a></li>
<li data-k="STING agonist peptides STING-агонисты" data-letter="S"><a href="ru/STING%20agonist%20peptides.html">STING agonist peptides</a></li>
<li data-k="Stresscopin Стресскопин" data-letter="S"><a href="ru/Stresscopin.html">Stresscopin</a></li>
<li data-k="Stresscopin-related peptide Stresscopin" data-letter="S"><a href="ru/Stresscopin-related%20peptide.html">Stresscopin-related peptide</a></li>
<li data-k="Substance P Субстанция P" data-letter="S"><a href="ru/Substance%20P.html">Substance P</a></li>
<li data-k="Syn-ake" data-letter="S"><a href="ru/Syn-ake.html">Syn-ake</a></li>
</ul></div>
<div class="ed-group" data-letter="T"><h3 id="l-T">T</h3>
<ul>
<li data-k="Tadpole tail regeneration peptides Регенерация" data-letter="T"><a href="ru/Tadpole%20tail%20regeneration%20peptides.html">Tadpole tail regeneration peptides</a></li>
<li data-k="Tardigrade (water bear) desiccation resistance peptides Пептиды устойчивости" data-letter="T"><a href="ru/Tardigrade%20%28water%20bear%29%20desiccation%20resistance%20peptides.html">Tardigrade (water bear) desiccation resistance peptides</a></li>
<li data-k="Tenatoprazole (пептидоподобный) Тенатопразол" data-letter="T"><a href="ru/Tenatoprazole%20%28%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BE%D0%BF%D0%BE%D0%B4%D0%BE%D0%B1%D0%BD%D1%8B%D0%B9%29.html">Tenatoprazole (пептидоподобный)</a></li>
<li data-k="Teriparatide Терипаратид" data-letter="T"><a href="ru/Teriparatide.html">Teriparatide</a></li>
<li data-k="Terlipressin Терлипрессин" data-letter="T"><a href="ru/Terlipressin.html">Terlipressin</a></li>
<li data-k="Tesamorelin acetate Tesamorelin" data-letter="T"><a href="ru/Tesamorelin%20acetate.html">Tesamorelin acetate</a></li>
<li data-k="Tetracosactide (ACTH 1-24) ACTH" data-letter="T"><a href="ru/Tetracosactide%20%28ACTH%201-24%29.html">Tetracosactide (ACTH 1-24)</a></li>
<li data-k="Thermosensitive peptides Термочувствительные пептиды" data-letter="T"><a href="ru/Thermosensitive%20peptides.html">Thermosensitive peptides</a></li>
<li data-k="Thrombopoietin mimetic peptides Тромбопоэтины" data-letter="T"><a href="ru/Thrombopoietin%20mimetic%20peptides.html">Thrombopoietin mimetic peptides</a></li>
<li data-k="Thymopentin Тимопентин" data-letter="T"><a href="ru/Thymopentin.html">Thymopentin</a></li>
<li data-k="Thymosin α1 acetate Тимозин α1" data-letter="T"><a href="ru/Thymosin%20%CE%B11%20acetate.html">Thymosin α1 acetate</a></li>
<li data-k="Thymosin β4 acetate Тимозин β4" data-letter="T"><a href="ru/Thymosin%20%CE%B24%20acetate.html">Thymosin β4 acetate</a></li>
<li data-k="Thymulin (facteur thymique sérique) Тимулин" data-letter="T"><a href="ru/Thymulin%20%28facteur%20thymique%20s%C3%A9rique%29.html">Thymulin (facteur thymique sérique)</a></li>
<li data-k="TIGIT blocking peptides TIGIT" data-letter="T"><a href="ru/TIGIT%20blocking%20peptides.html">TIGIT blocking peptides</a></li>
<li data-k="TIM-3 blocking peptides TIM-3" data-letter="T"><a href="ru/TIM-3%20blocking%20peptides.html">TIM-3 blocking peptides</a></li>
<li data-k="Tirzepatide" data-letter="T"><a href="ru/Tirzepatide.html">Tirzepatide</a></li>
<li data-k="TLR agonist peptides (TLR2, TLR4, TLR7/8, TLR9) TLR-агонисты" data-letter="T"><a href="ru/TLR%20agonist%20peptides%20%28TLR2%2C%20TLR4%2C%20TLR7-8%2C%20TLR9%29.html">TLR agonist peptides (TLR2, TLR4, TLR7/8, TLR9)</a></li>
<li data-k="Toad skin peptides (buforin) Буфорин" data-letter="T"><a href="ru/Toad%20skin%20peptides%20%28buforin%29.html">Toad skin peptides (buforin)</a></li>
<li data-k="Tolerogenic peptides Толерогенные пептиды" data-letter="T"><a href="ru/Tolerogenic%20peptides.html">Tolerogenic peptides</a></li>
<li data-k="Triptorelin Трипторелин" data-letter="T"><a href="ru/Triptorelin.html">Triptorelin</a></li>
<li data-k="Tuftsin Туфцин" data-letter="T"><a href="ru/Tuftsin.html">Tuftsin</a></li>
<li data-k="Tumor-associated antigen peptides Антигены" data-letter="T"><a href="ru/Tumor-associated%20antigen%20peptides.html">Tumor-associated antigen peptides</a></li>
<li data-k="Tumor-specific antigen peptides Антигены" data-letter="T"><a href="ru/Tumor-specific%20antigen%20peptides.html">Tumor-specific antigen peptides</a></li>
<li data-k="Turritopsis dohrnii (immortal jellyfish) peptides Immortal jellyfish" data-letter="T"><a href="ru/Turritopsis%20dohrnii%20%28immortal%20jellyfish%29%20peptides.html">Turritopsis dohrnii (immortal jellyfish) peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="U"><h3 id="l-U">U</h3>
<ul>
<li data-k="Urocortin 1 Урокортин-1" data-letter="U"><a href="ru/Urocortin%201.html">Urocortin 1</a></li>
<li data-k="Urocortin 2 Урокортин-2" data-letter="U"><a href="ru/Urocortin%202.html">Urocortin 2</a></li>
<li data-k="Urocortin 3" data-letter="U"><a href="ru/Urocortin%203.html">Urocortin 3</a></li>
<li data-k="Urodilatin Уродилатин" data-letter="U"><a href="ru/Urodilatin.html">Urodilatin</a></li>
<li data-k="Uroguanylin Урогуанилин" data-letter="U"><a href="ru/Uroguanylin.html">Uroguanylin</a></li>
<li data-k="Urotensin II Уротензин II" data-letter="U"><a href="ru/Urotensin%20II.html">Urotensin II</a></li>
<li data-k="Urotensin II-related peptide Urotensin II" data-letter="U"><a href="ru/Urotensin%20II-related%20peptide.html">Urotensin II-related peptide</a></li>
</ul></div>
<div class="ed-group" data-letter="V"><h3 id="l-V">V</h3>
<ul>
<li data-k="Vapreotide Соматостатин" data-letter="V"><a href="ru/Vapreotide.html">Vapreotide</a></li>
<li data-k="Vasoactive Intestinal Peptide (VIP) VIP" data-letter="V"><a href="ru/Vasoactive%20Intestinal%20Peptide%20%28VIP%29.html">Vasoactive Intestinal Peptide (VIP)</a></li>
<li data-k="Vaspin Vaspin – адипокин" data-letter="V"><a href="ru/Vaspin.html">Vaspin</a></li>
<li data-k="VEGF inhibitory peptides VEGF-пептиды" data-letter="V"><a href="ru/VEGF%20inhibitory%20peptides.html">VEGF inhibitory peptides</a></li>
<li data-k="VEGF mimetic peptides VEGF-пептиды" data-letter="V"><a href="ru/VEGF%20mimetic%20peptides.html">VEGF mimetic peptides</a></li>
<li data-k="VEGFR inhibitory peptides VEGFR" data-letter="V"><a href="ru/VEGFR%20inhibitory%20peptides.html">VEGFR inhibitory peptides</a></li>
<li data-k="VEGFR mimetic peptides VEGFR-пептиды" data-letter="V"><a href="ru/VEGFR%20mimetic%20peptides.html">VEGFR mimetic peptides</a></li>
<li data-k="Vilon (dipeptide) Дипептид" data-letter="V"><a href="ru/Vilon%20%28dipeptide%29.html">Vilon (dipeptide)</a></li>
<li data-k="VIP (Vasoactive Intestinal Peptide) VIP" data-letter="V"><a href="ru/VIP%20%28Vasoactive%20Intestinal%20Peptide%29.html">VIP (Vasoactive Intestinal Peptide)</a></li>
<li data-k="Viral antigen peptides Вирусные пептиды" data-letter="V"><a href="ru/Viral%20antigen%20peptides.html">Viral antigen peptides</a></li>
<li data-k="Viral mimicry peptides Пептиды" data-letter="V"><a href="ru/Viral%20mimicry%20peptides.html">Viral mimicry peptides</a></li>
<li data-k="Visfatin Висфатин" data-letter="V"><a href="ru/Visfatin.html">Visfatin</a></li>
<li data-k="VISTA blocking peptides VISTA" data-letter="V"><a href="ru/VISTA%20blocking%20peptides.html">VISTA blocking peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="W"><h3 id="l-W">W</h3>
<ul>
<li data-k="Wee1 inhibitory peptides Wee1 ингибиторы" data-letter="W"><a href="ru/Wee1%20inhibitory%20peptides.html">Wee1 inhibitory peptides</a></li>
<li data-k="Wee1 mimetic peptides Wee1-пептиды" data-letter="W"><a href="ru/Wee1%20mimetic%20peptides.html">Wee1 mimetic peptides</a></li>
<li data-k="Whale antimicrobial peptides Антибактериальные пептиды" data-letter="W"><a href="ru/Whale%20antimicrobial%20peptides.html">Whale antimicrobial peptides</a></li>
<li data-k="Whey-derived peptides Whey-пептиды" data-letter="W"><a href="ru/Whey-derived%20peptides.html">Whey-derived peptides</a></li>
<li data-k="WRN mimetic peptides WRN-пептиды" data-letter="W"><a href="ru/WRN%20mimetic%20peptides.html">WRN mimetic peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="X"><h3 id="l-X">X</h3>
<ul>
<li data-k="XPA mimetic peptides XPA-пептиды" data-letter="X"><a href="ru/XPA%20mimetic%20peptides.html">XPA mimetic peptides</a></li>
<li data-k="XPC mimetic peptides XPC пептиды" data-letter="X"><a href="ru/XPC%20mimetic%20peptides.html">XPC mimetic peptides</a></li>
<li data-k="XRCC1 mimetic peptides XRCC1 – пептиды" data-letter="X"><a href="ru/XRCC1%20mimetic%20peptides.html">XRCC1 mimetic peptides</a></li>
<li data-k="XRCC4 mimetic peptides XRCC4" data-letter="X"><a href="ru/XRCC4%20mimetic%20peptides.html">XRCC4 mimetic peptides</a></li>
<li data-k="XRCC5 (Ku80) mimetic peptides Ku80" data-letter="X"><a href="ru/XRCC5%20%28Ku80%29%20mimetic%20peptides.html">XRCC5 (Ku80) mimetic peptides</a></li>
<li data-k="XRCC6 (Ku70) mimetic peptides Ku70" data-letter="X"><a href="ru/XRCC6%20%28Ku70%29%20mimetic%20peptides.html">XRCC6 (Ku70) mimetic peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="Z"><h3 id="l-Z">Z</h3>
<ul>
<li data-k="Zebrafish heart regeneration peptides пептиды регенерации" data-letter="Z"><a href="ru/Zebrafish%20heart%20regeneration%20peptides.html">Zebrafish heart regeneration peptides</a></li>
<li data-k="Ziconotide (ω-конотоксин) Ziconotide" data-letter="Z"><a href="ru/Ziconotide%20%28%CF%89-%D0%BA%D0%BE%D0%BD%D0%BE%D1%82%D0%BE%D0%BA%D1%81%D0%B8%D0%BD%29.html">Ziconotide (ω-конотоксин)</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Анализы используемые при терапии пептидом Эпиталон Epitalon Tests" data-letter="А"><a href="ru/%D0%90%D0%BD%D0%B0%D0%BB%D0%B8%D0%B7%D1%8B%20%D0%B8%D1%81%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D1%83%D0%B5%D0%BC%D1%8B%D0%B5%20%D0%BF%D1%80%D0%B8%20%D1%82%D0%B5%D1%80%D0%B0%D0%BF%D0%B8%D0%B8%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BE%D0%BC%20%D0%AD%D0%BF%D0%B8%D1%82%D0%B0%D0%BB%D0%BE%D0%BD.html">Анализы используемые при терапии пептидом Эпиталон</a></li>
</ul></div>
<div class="ed-group" data-letter="В"><h3 id="l-%D0%92">В</h3>
<ul>
<li data-k="Влияние ТБ-500 (Тимозина Бета-4) на онкологические процессы TB-500" data-letter="В"><a href="ru/%D0%92%D0%BB%D0%B8%D1%8F%D0%BD%D0%B8%D0%B5%20%D0%A2%D0%91-500%20%28%D0%A2%D0%B8%D0%BC%D0%BE%D0%B7%D0%B8%D0%BD%D0%B0%20%D0%91%D0%B5%D1%82%D0%B0-4%29%20%D0%BD%D0%B0%20%D0%BE%D0%BD%D0%BA%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B5%20%D0%BF%D1%80%D0%BE%D1%86%D0%B5%D1%81%D1%81%D1%8B.html">Влияние ТБ-500 (Тимозина Бета-4) на онкологические процессы</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Калькулятор расчета количества пептидов в шприце Пептиды – расчет дозировки" data-letter="К"><a href="ru/%D0%9A%D0%B0%D0%BB%D1%8C%D0%BA%D1%83%D0%BB%D1%8F%D1%82%D0%BE%D1%80%20%D1%80%D0%B0%D1%81%D1%87%D0%B5%D1%82%D0%B0%20%D0%BA%D0%BE%D0%BB%D0%B8%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%B0%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BE%D0%B2%20%D0%B2%20%D1%88%D0%BF%D1%80%D0%B8%D1%86%D0%B5.html">Калькулятор расчета количества пептидов в шприце</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Мейтаке, Grifola frondosa Мейтаке" data-letter="М"><a href="ru/%D0%9C%D0%B5%D0%B9%D1%82%D0%B0%D0%BA%D0%B5%2C%20Grifola%20frondosa.html">Мейтаке, Grifola frondosa</a></li>
<li data-k="Меланотан" data-letter="М"><a href="ru/%D0%9C%D0%B5%D0%BB%D0%B0%D0%BD%D0%BE%D1%82%D0%B0%D0%BD.html">Меланотан</a></li>
<li data-k="Мет-энкефалин (метионин-энкефалин) Мет-энкефалин" data-letter="М"><a href="ru/%D0%9C%D0%B5%D1%82-%D1%8D%D0%BD%D0%BA%D0%B5%D1%84%D0%B0%D0%BB%D0%B8%D0%BD%20%28%D0%BC%D0%B5%D1%82%D0%B8%D0%BE%D0%BD%D0%B8%D0%BD-%D1%8D%D0%BD%D0%BA%D0%B5%D1%84%D0%B0%D0%BB%D0%B8%D0%BD%29.html">Мет-энкефалин (метионин-энкефалин)</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Ноотропные пептиды. Описание. Nootropic Peptides" data-letter="Н"><a href="ru/%D0%9D%D0%BE%D0%BE%D1%82%D1%80%D0%BE%D0%BF%D0%BD%D1%8B%D0%B5%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D1%8B.%20%D0%9E%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5.html">Ноотропные пептиды. Описание.</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Онкогенный риск пептида IGF-1 IGF-1" data-letter="О"><a href="ru/%D0%9E%D0%BD%D0%BA%D0%BE%D0%B3%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9%20%D1%80%D0%B8%D1%81%D0%BA%20%D0%BF%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%B0%20IGF-1.html">Онкогенный риск пептида IGF-1</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Пептид B7-33 B7-33" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20B7-33.html">Пептид B7-33</a></li>
<li data-k="Пептид BPC-157 BPC-157" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20BPC-157.html">Пептид BPC-157</a></li>
<li data-k="Пептид CJC-1295 CJC-1295" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20CJC-1295.html">Пептид CJC-1295</a></li>
<li data-k="Пептид GHK-Cu описание GHK-Cu" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20GHK-Cu%20%D0%BE%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5.html">Пептид GHK-Cu описание</a></li>
<li data-k="Пептид GHRP-2 GHRP-2" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20GHRP-2.html">Пептид GHRP-2</a></li>
<li data-k="Пептид GHRP-6 GHRP-6" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20GHRP-6.html">Пептид GHRP-6</a></li>
<li data-k="Пептид HGH 176-191 HGH 176-191" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20HGH%20176-191.html">Пептид HGH 176-191</a></li>
<li data-k="Пептид JDF-11 JDF-11" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20JDF-11.html">Пептид JDF-11</a></li>
<li data-k="Пептид PEGMGF (Пегилированный Mechano Growth Factor) PEGMGF" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20PEGMGF%20%28%D0%9F%D0%B5%D0%B3%D0%B8%D0%BB%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9%20Mechano%20Growth%20Factor%29.html">Пептид PEGMGF (Пегилированный Mechano Growth Factor)</a></li>
<li data-k="Пептид SLU-PP-332 SLU-PP-332" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20SLU-PP-332.html">Пептид SLU-PP-332</a></li>
<li data-k="Пептид SS-31 SS-31" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20SS-31.html">Пептид SS-31</a></li>
<li data-k="Пептид TB-500 TB-500" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20TB-500.html">Пептид TB-500</a></li>
<li data-k="Пептид Кегрилентайд (Cagrilintide) Cagrilintide" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20%D0%9A%D0%B5%D0%B3%D1%80%D0%B8%D0%BB%D0%B5%D0%BD%D1%82%D0%B0%D0%B9%D0%B4%20%28Cagrilintide%29.html">Пептид Кегрилентайд (Cagrilintide)</a></li>
<li data-k="Пептид Тимозин альфа 1 Thymosin Alpha-1" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20%D0%A2%D0%B8%D0%BC%D0%BE%D0%B7%D0%B8%D0%BD%20%D0%B0%D0%BB%D1%8C%D1%84%D0%B0%201.html">Пептид Тимозин альфа 1</a></li>
<li data-k="Пептид Тимозин-β4 (ТБ-500) TB-500" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%20%D0%A2%D0%B8%D0%BC%D0%BE%D0%B7%D0%B8%D0%BD-%CE%B24%20%28%D0%A2%D0%91-500%29.html">Пептид Тимозин-β4 (ТБ-500)</a></li>
<li data-k="Пептидные блокаторы голода Appetite Blockers" data-letter="П"><a href="ru/%D0%9F%D0%B5%D0%BF%D1%82%D0%B8%D0%B4%D0%BD%D1%8B%D0%B5%20%D0%B1%D0%BB%D0%BE%D0%BA%D0%B0%D1%82%D0%BE%D1%80%D1%8B%20%D0%B3%D0%BE%D0%BB%D0%BE%D0%B4%D0%B0.html">Пептидные блокаторы голода</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Семаглютид" data-letter="С"><a href="ru/%D0%A1%D0%B5%D0%BC%D0%B0%D0%B3%D0%BB%D1%8E%D1%82%D0%B8%D0%B4.html">Семаглютид</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Тезаморелин синтетический аналог гормона GHRH. Тезаморелин" data-letter="Т"><a href="ru/%D0%A2%D0%B5%D0%B7%D0%B0%D0%BC%D0%BE%D1%80%D0%B5%D0%BB%D0%B8%D0%BD%20%D1%81%D0%B8%D0%BD%D1%82%D0%B5%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9%20%D0%B0%D0%BD%D0%B0%D0%BB%D0%BE%D0%B3%20%D0%B3%D0%BE%D1%80%D0%BC%D0%BE%D0%BD%D0%B0%20GHRH.html">Тезаморелин синтетический аналог гормона GHRH.</a></li>
<li data-k="Тималин" data-letter="Т"><a href="ru/%D0%A2%D0%B8%D0%BC%D0%B0%D0%BB%D0%B8%D0%BD.html">Тималин</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Фоллистатин Follistatin" data-letter="Ф"><a href="ru/%D0%A4%D0%BE%D0%BB%D0%BB%D0%B8%D1%81%D1%82%D0%B0%D1%82%D0%B8%D0%BD.html">Фоллистатин</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Эпиталон и N-Acetyl Epitalon Amidate Эпиталон" data-letter="Э"><a href="ru/%D0%AD%D0%BF%D0%B8%D1%82%D0%B0%D0%BB%D0%BE%D0%BD%20%D0%B8%20N-Acetyl%20Epitalon%20Amidate.html">Эпиталон и N-Acetyl Epitalon Amidate</a></li>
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
