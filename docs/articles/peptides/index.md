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
<li data-k="4E-BP1 activating peptides 4E-BP1" data-letter="#"><a href="ru/4e-bp1-activating-peptides.ru.html">4E-BP1 activating peptides</a></li>
<li data-k="4E-BP1 mimetic peptides 4E-BP1" data-letter="#"><a href="ru/4e-bp1-mimetic-peptides.ru.html">4E-BP1 mimetic peptides</a></li>
<li data-k="α-MSH (Alpha-Melanocyte Stimulating Hormone) α-МСГ" data-letter="#"><a href="ru/msh-alpha-melanocyte-stimulating-hormone.ru.html">α-MSH (Alpha-Melanocyte Stimulating Hormone)</a></li>
<li data-k="β-Defensin-2 β-Дефенсин-2" data-letter="#"><a href="ru/defensin-2.ru.html">β-Defensin-2</a></li>
<li data-k="β-MSH β-Меланоцитостимулирующий гормон" data-letter="#"><a href="ru/msh.ru.html">β-MSH</a></li>
<li data-k="γ-MSH" data-letter="#"><a href="ru/msh-2.ru.html">γ-MSH</a></li>
</ul></div>
<div class="ed-group" data-letter="A"><h3 id="l-A">A</h3>
<ul>
<li data-k="ACE-031" data-letter="A"><a href="ru/ace-031.ru.html">ACE-031</a></li>
<li data-k="ACE-031 soluble receptor ACE-031" data-letter="A"><a href="ru/ace-031-soluble-receptor.ru.html">ACE-031 soluble receptor</a></li>
<li data-k="ACE-083 (локальный ингибитор миостатина) Ингибитор миостатина" data-letter="A"><a href="ru/ace-083-local-myostatin-inhibitor.ru.html">ACE-083 (локальный ингибитор миостатина)</a></li>
<li data-k="Activin A Активин А" data-letter="A"><a href="ru/activin-a.ru.html">Activin A</a></li>
<li data-k="Activin B Активин B" data-letter="A"><a href="ru/activin-b.ru.html">Activin B</a></li>
<li data-k="Actovegin (депротеинизированный гемодериват) Actovegin" data-letter="A"><a href="ru/actovegin-deproteinized-hemoderivate.ru.html">Actovegin (депротеинизированный гемодериват)</a></li>
<li data-k="Adiponectin fragments Адипонектин" data-letter="A"><a href="ru/adiponectin-fragments.ru.html">Adiponectin fragments</a></li>
<li data-k="Adipotide Adipotide – пептид" data-letter="A"><a href="ru/adipotide.ru.html">Adipotide</a></li>
<li data-k="Adjuvant peptides Адъювантные пептиды" data-letter="A"><a href="ru/adjuvant-peptides.ru.html">Adjuvant peptides</a></li>
<li data-k="Adrenomedullin Адреномедуллин" data-letter="A"><a href="ru/adrenomedullin.ru.html">Adrenomedullin</a></li>
<li data-k="Adrenomedullin 2 (Intermedin) Adrenomedullin 2" data-letter="A"><a href="ru/adrenomedullin-2-intermedin.ru.html">Adrenomedullin 2 (Intermedin)</a></li>
<li data-k="Adropin" data-letter="A"><a href="ru/adropin.ru.html">Adropin</a></li>
<li data-k="African killifish diapause peptides Диапауза" data-letter="A"><a href="ru/african-killifish-diapause-peptides.ru.html">African killifish diapause peptides</a></li>
<li data-k="AIM2 inhibitory peptides AIM2" data-letter="A"><a href="ru/aim2-inhibitory-peptides.ru.html">AIM2 inhibitory peptides</a></li>
<li data-k="AKT inhibitory peptides AKT-пептиды" data-letter="A"><a href="ru/akt-inhibitory-peptides.ru.html">AKT inhibitory peptides</a></li>
<li data-k="AKT mimetic peptides AKT-пептиды" data-letter="A"><a href="ru/akt-mimetic-peptides.ru.html">AKT mimetic peptides</a></li>
<li data-k="ALK inhibitory peptides ALK-ингибиторы" data-letter="A"><a href="ru/alk-inhibitory-peptides.ru.html">ALK inhibitory peptides</a></li>
<li data-k="ALK mimetic peptides ALK-пептиды" data-letter="A"><a href="ru/alk-mimetic-peptides.ru.html">ALK mimetic peptides</a></li>
<li data-k="Allergen peptides аллергены" data-letter="A"><a href="ru/allergen-peptides.ru.html">Allergen peptides</a></li>
<li data-k="AMPK activating peptides AMPK" data-letter="A"><a href="ru/ampk-activating-peptides.ru.html">AMPK activating peptides</a></li>
<li data-k="Angiotensin II Ангиотензин II" data-letter="A"><a href="ru/angiotensin-ii.ru.html">Angiotensin II</a></li>
<li data-k="AOD-9604" data-letter="A"><a href="ru/aod-9604.ru.html">AOD-9604</a></li>
<li data-k="AOD-9604 fragment AOD-9604" data-letter="A"><a href="ru/aod-9604-fragment.ru.html">AOD-9604 fragment</a></li>
<li data-k="APE1 mimetic peptides APE1" data-letter="A"><a href="ru/ape1-mimetic-peptides.ru.html">APE1 mimetic peptides</a></li>
<li data-k="Apelin-12 Апелин-12" data-letter="A"><a href="ru/apelin-12.ru.html">Apelin-12</a></li>
<li data-k="Apelin-13" data-letter="A"><a href="ru/apelin-13.ru.html">Apelin-13</a></li>
<li data-k="Apelin-17 Апелин-17" data-letter="A"><a href="ru/apelin-17.ru.html">Apelin-17</a></li>
<li data-k="Apelin-36" data-letter="A"><a href="ru/apelin-36.ru.html">Apelin-36</a></li>
<li data-k="Apoptosis inducing peptides (BH3 mimetics) BH3-миметики" data-letter="A"><a href="ru/apoptosis-inducing-peptides-bh3-mimetics.ru.html">Apoptosis inducing peptides (BH3 mimetics)</a></li>
<li data-k="Apoptosis inhibitory peptides (caspase inhibitors) каптазы" data-letter="A"><a href="ru/apoptosis-inhibitory-peptides-caspase-inhibitors.ru.html">Apoptosis inhibitory peptides (caspase inhibitors)</a></li>
<li data-k="ARA-290 (Cibinetide) Cibinetide" data-letter="A"><a href="ru/ara-290-cibinetide.ru.html">ARA-290 (Cibinetide)</a></li>
<li data-k="Argireline Пептид" data-letter="A"><a href="ru/argireline.ru.html">Argireline</a></li>
<li data-k="Armadillo antimicrobial peptides Армадилло пептиды" data-letter="A"><a href="ru/armadillo-antimicrobial-peptides.ru.html">Armadillo antimicrobial peptides</a></li>
<li data-k="Asprosin Аспросин" data-letter="A"><a href="ru/asprosin.ru.html">Asprosin</a></li>
<li data-k="ATM inhibitory peptides ATM-пептиды" data-letter="A"><a href="ru/atm-inhibitory-peptides.ru.html">ATM inhibitory peptides</a></li>
<li data-k="ATM mimetic peptides ATM-пептиды" data-letter="A"><a href="ru/atm-mimetic-peptides.ru.html">ATM mimetic peptides</a></li>
<li data-k="Atosiban Атоксибан" data-letter="A"><a href="ru/atosiban.ru.html">Atosiban</a></li>
<li data-k="ATR inhibitory peptides ATR-пептиды" data-letter="A"><a href="ru/atr-inhibitory-peptides.ru.html">ATR inhibitory peptides</a></li>
<li data-k="ATR mimetic peptides ATR-пептиды" data-letter="A"><a href="ru/atr-mimetic-peptides.ru.html">ATR mimetic peptides</a></li>
<li data-k="Atrial Natriuretic Peptide (ANP) ANP" data-letter="A"><a href="ru/atrial-natriuretic-peptide-anp.ru.html">Atrial Natriuretic Peptide (ANP)</a></li>
<li data-k="Autoantigen peptides Аутоантигенные пептиды" data-letter="A"><a href="ru/autoantigen-peptides.ru.html">Autoantigen peptides</a></li>
<li data-k="Autophagy inducing peptides (TAT-Beclin 1) TAT-Beclin 1" data-letter="A"><a href="ru/autophagy-inducing-peptides-tat-beclin-1.ru.html">Autophagy inducing peptides (TAT-Beclin 1)</a></li>
<li data-k="AXL inhibitory peptides AXL пептиды" data-letter="A"><a href="ru/axl-inhibitory-peptides.ru.html">AXL inhibitory peptides</a></li>
<li data-k="AXL mimetic peptides AXL пептиды" data-letter="A"><a href="ru/axl-mimetic-peptides.ru.html">AXL mimetic peptides</a></li>
<li data-k="Axolotl regeneration peptides пептиды регенерации" data-letter="A"><a href="ru/axolotl-regeneration-peptides.ru.html">Axolotl regeneration peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="B"><h3 id="l-B">B</h3>
<ul>
<li data-k="B-type Natriuretic Peptide (BNP) BNP" data-letter="B"><a href="ru/b-type-natriuretic-peptide-bnp.ru.html">B-type Natriuretic Peptide (BNP)</a></li>
<li data-k="B7-H3 blocking peptides B7-H3" data-letter="B"><a href="ru/b7-h3-blocking-peptides.ru.html">B7-H3 blocking peptides</a></li>
<li data-k="B7-H4 blocking peptides B7-H4" data-letter="B"><a href="ru/b7-h4-blocking-peptides.ru.html">B7-H4 blocking peptides</a></li>
<li data-k="Bacterial antigen peptides Антигенные пептиды" data-letter="B"><a href="ru/bacterial-antigen-peptides.ru.html">Bacterial antigen peptides</a></li>
<li data-k="Bacterial mimicry peptides Бактериальные пептиды" data-letter="B"><a href="ru/bacterial-mimicry-peptides.ru.html">Bacterial mimicry peptides</a></li>
<li data-k="Bcl-2 inhibitory peptides Bcl-2 ингибиторы" data-letter="B"><a href="ru/bcl-2-inhibitory-peptides.ru.html">Bcl-2 inhibitory peptides</a></li>
<li data-k="Bcl-xL inhibitory peptides Bcl-xL" data-letter="B"><a href="ru/bcl-xl-inhibitory-peptides.ru.html">Bcl-xL inhibitory peptides</a></li>
<li data-k="BLM mimetic peptides BLM-пептиды" data-letter="B"><a href="ru/blm-mimetic-peptides.ru.html">BLM mimetic peptides</a></li>
<li data-k="BMP-7 (Bone Morphogenetic Protein-7) BMP-7" data-letter="B"><a href="ru/bmp-7-bone-morphogenetic-protein-7.ru.html">BMP-7 (Bone Morphogenetic Protein-7)</a></li>
<li data-k="BMP-9" data-letter="B"><a href="ru/bmp-9.ru.html">BMP-9</a></li>
<li data-k="Bombesin Бомбезин" data-letter="B"><a href="ru/bombesin.ru.html">Bombesin</a></li>
<li data-k="Bowhead whale longevity peptides Bowhead peptides" data-letter="B"><a href="ru/bowhead-whale-longevity-peptides.ru.html">Bowhead whale longevity peptides</a></li>
<li data-k="BPC-157 TB (thymus-brain analog) BPC-157" data-letter="B"><a href="ru/bpc-157-tb-thymus-brain-analog.ru.html">BPC-157 TB (thymus-brain analog)</a></li>
<li data-k="BPC-157 VA (vascular analog) BPC-157" data-letter="B"><a href="ru/bpc-157-va-vascular-analog.ru.html">BPC-157 VA (vascular analog)</a></li>
<li data-k="BRAF inhibitory peptides BRAF-пептиды" data-letter="B"><a href="ru/braf-inhibitory-peptides.ru.html">BRAF inhibitory peptides</a></li>
<li data-k="BRAF mimetic peptides BRAF-пептиды" data-letter="B"><a href="ru/braf-mimetic-peptides.ru.html">BRAF mimetic peptides</a></li>
<li data-k="BRCA1/2 mimetic peptides BRCA1/2 пептиды" data-letter="B"><a href="ru/brca1-2-mimetic-peptides.ru.html">BRCA1/2 mimetic peptides</a></li>
<li data-k="Bremelanotide (PT-141) PT-141" data-letter="B"><a href="ru/bremelanotide-pt-141.ru.html">Bremelanotide (PT-141)</a></li>
<li data-k="Brine shrimp (Artemia) cryptobiosis peptides криптобиоз пептиды" data-letter="B"><a href="ru/brine-shrimp-artemia-cryptobiosis-peptides.ru.html">Brine shrimp (Artemia) cryptobiosis peptides</a></li>
<li data-k="Buserelin Бусерелин" data-letter="B"><a href="ru/buserelin.ru.html">Buserelin</a></li>
</ul></div>
<div class="ed-group" data-letter="C"><h3 id="l-C">C</h3>
<ul>
<li data-k="c-MET inhibitory peptides c-MET" data-letter="C"><a href="ru/c-met-inhibitory-peptides.ru.html">c-MET inhibitory peptides</a></li>
<li data-k="c-MET mimetic peptides c-MET пептиды" data-letter="C"><a href="ru/c-met-mimetic-peptides.ru.html">c-MET mimetic peptides</a></li>
<li data-k="C-type Natriuretic Peptide (CNP) CNP" data-letter="C"><a href="ru/c-type-natriuretic-peptide-cnp.ru.html">C-type Natriuretic Peptide (CNP)</a></li>
<li data-k="Cancer vaccine peptides Пептиды" data-letter="C"><a href="ru/cancer-vaccine-peptides.ru.html">Cancer vaccine peptides</a></li>
<li data-k="Carbetocin Карбетоцин" data-letter="C"><a href="ru/carbetocin.ru.html">Carbetocin</a></li>
<li data-k="Casein-derived peptides (casokinins) Казокинины" data-letter="C"><a href="ru/casein-derived-peptides-casokinins.ru.html">Casein-derived peptides (casokinins)</a></li>
<li data-k="CD137 (4-1BB) agonist peptides CD137" data-letter="C"><a href="ru/cd137-4-1bb-agonist-peptides.ru.html">CD137 (4-1BB) agonist peptides</a></li>
<li data-k="CD24 blocking peptides CD24" data-letter="C"><a href="ru/cd24-blocking-peptides.ru.html">CD24 blocking peptides</a></li>
<li data-k="CD27 agonist peptides CD27-пептиды" data-letter="C"><a href="ru/cd27-agonist-peptides.ru.html">CD27 agonist peptides</a></li>
<li data-k="CD28 superagonist peptides CD28-пептиды" data-letter="C"><a href="ru/cd28-superagonist-peptides.ru.html">CD28 superagonist peptides</a></li>
<li data-k="CD40 agonist peptides CD40-пептиды" data-letter="C"><a href="ru/cd40-agonist-peptides.ru.html">CD40 agonist peptides</a></li>
<li data-k="CD47 blocking peptides (\\&quot;don&#x27;t eat me\\&quot; signal inhibitors) CD47" data-letter="C"><a href="ru/cd47-blocking-peptides-don-t-eat-me-signal-inhibitors.ru.html">CD47 blocking peptides (\\&quot;don&#x27;t eat me\\&quot; signal inhibitors)</a></li>
<li data-k="CDC25 inhibitory peptides CDC25 ингибиторы" data-letter="C"><a href="ru/cdc25-inhibitory-peptides.ru.html">CDC25 inhibitory peptides</a></li>
<li data-k="CDC25 mimetic peptides CDC25" data-letter="C"><a href="ru/cdc25-mimetic-peptides.ru.html">CDC25 mimetic peptides</a></li>
<li data-k="Cell-penetrating peptides (TAT, penetratin) CPP" data-letter="C"><a href="ru/cell-penetrating-peptides-tat-penetratin.ru.html">Cell-penetrating peptides (TAT, penetratin)</a></li>
<li data-k="Centipede venom peptides Центипедин" data-letter="C"><a href="ru/centipede-venom-peptides.ru.html">Centipede venom peptides</a></li>
<li data-k="Cerebrolysin (пептидная фракция) Cerebrolysin – пептидная фракция" data-letter="C"><a href="ru/cerebrolysin-peptide-fraction.ru.html">Cerebrolysin (пептидная фракция)</a></li>
<li data-k="cGAS agonist peptides cGAS-пептиды" data-letter="C"><a href="ru/cgas-agonist-peptides.ru.html">cGAS agonist peptides</a></li>
<li data-k="CGRP CGRP – пептид" data-letter="C"><a href="ru/cgrp.ru.html">CGRP</a></li>
<li data-k="Checkpoint inhibitor peptides (PD-1/PD-L1 blocking) PD-1/PD-L1" data-letter="C"><a href="ru/checkpoint-inhibitor-peptides-pd-1-pd-l1-blocking.ru.html">Checkpoint inhibitor peptides (PD-1/PD-L1 blocking)</a></li>
<li data-k="Chemerin Chemerin – белок" data-letter="C"><a href="ru/chemerin.ru.html">Chemerin</a></li>
<li data-k="CHK1 inhibitory peptides CHK1 ингибиторы" data-letter="C"><a href="ru/chk1-inhibitory-peptides.ru.html">CHK1 inhibitory peptides</a></li>
<li data-k="CHK1 mimetic peptides CHK1-пептиды" data-letter="C"><a href="ru/chk1-mimetic-peptides.ru.html">CHK1 mimetic peptides</a></li>
<li data-k="CHK2 inhibitory peptides CHK2 ингибиторы" data-letter="C"><a href="ru/chk2-inhibitory-peptides.ru.html">CHK2 inhibitory peptides</a></li>
<li data-k="CHK2 mimetic peptides CHK2 пептиды" data-letter="C"><a href="ru/chk2-mimetic-peptides.ru.html">CHK2 mimetic peptides</a></li>
<li data-k="Cholecystokinin (CCK-8) Холецистокинин" data-letter="C"><a href="ru/cholecystokinin-cck-8.ru.html">Cholecystokinin (CCK-8)</a></li>
<li data-k="CJC-1295 DAC CJC-1295" data-letter="C"><a href="ru/cjc-1295-dac.ru.html">CJC-1295 DAC</a></li>
<li data-k="CJC-1295 with DAC CJC-1295" data-letter="C"><a href="ru/cjc-1295-with-dac.ru.html">CJC-1295 with DAC</a></li>
<li data-k="CJC-1295 without DAC (Modified GRF 1-29) CJC-1295" data-letter="C"><a href="ru/cjc-1295-without-dac-modified-grf-1-29.ru.html">CJC-1295 without DAC (Modified GRF 1-29)</a></li>
<li data-k="Collagen peptides (hydrolyzed collagen) Коллаген" data-letter="C"><a href="ru/collagen-peptides-hydrolyzed-collagen.ru.html">Collagen peptides (hydrolyzed collagen)</a></li>
<li data-k="Cone snail venom peptides (conotoxins) Конотоксины" data-letter="C"><a href="ru/cone-snail-venom-peptides-conotoxins.ru.html">Cone snail venom peptides (conotoxins)</a></li>
<li data-k="Contulakin-G Контулакин-Г" data-letter="C"><a href="ru/contulakin-g.ru.html">Contulakin-G</a></li>
<li data-k="Copeptin (C-terminal fragment of vasopressin precursor) Copeptin" data-letter="C"><a href="ru/copeptin-c-terminal-fragment-of-vasopressin-precursor.ru.html">Copeptin (C-terminal fragment of vasopressin precursor)</a></li>
<li data-k="Cortagen Кортаген" data-letter="C"><a href="ru/cortagen.ru.html">Cortagen</a></li>
<li data-k="Corticorelin Кортикорелин" data-letter="C"><a href="ru/corticorelin.ru.html">Corticorelin</a></li>
<li data-k="Corticotropin (ACTH 1-39) ACTH" data-letter="C"><a href="ru/corticotropin-acth-1-39.ru.html">Corticotropin (ACTH 1-39)</a></li>
<li data-k="Corticotropin-Releasing Factor (CRF) CRF" data-letter="C"><a href="ru/corticotropin-releasing-factor-crf.ru.html">Corticotropin-Releasing Factor (CRF)</a></li>
<li data-k="Corticotropin-Zinc Кортикотропин" data-letter="C"><a href="ru/corticotropin-zinc.ru.html">Corticotropin-Zinc</a></li>
<li data-k="cosyntropin Косинтросин" data-letter="C"><a href="ru/cosyntropin.ru.html">cosyntropin</a></li>
<li data-k="CRISPR guide RNA delivery peptides gRNA-пептиды" data-letter="C"><a href="ru/crispr-guide-rna-delivery-peptides.ru.html">CRISPR guide RNA delivery peptides</a></li>
<li data-k="Crocodile antimicrobial peptides Антибактериальные пептиды" data-letter="C"><a href="ru/crocodile-antimicrobial-peptides.ru.html">Crocodile antimicrobial peptides</a></li>
<li data-k="CTLA-4 blocking peptides CTLA-4" data-letter="C"><a href="ru/ctla-4-blocking-peptides.ru.html">CTLA-4 blocking peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="D"><h3 id="l-D">D</h3>
<ul>
<li data-k="Dauer formation peptides (C. elegans) Dauer-пептиды" data-letter="D"><a href="ru/dauer-formation-peptides-c-elegans.ru.html">Dauer formation peptides (C. elegans)</a></li>
<li data-k="Davunetide (NAP) Davunetide" data-letter="D"><a href="ru/davunetide-nap.ru.html">Davunetide (NAP)</a></li>
<li data-k="DDB2 mimetic peptides DDB2-пептиды" data-letter="D"><a href="ru/ddb2-mimetic-peptides.ru.html">DDB2 mimetic peptides</a></li>
<li data-k="Deer antler velvet peptides Пептиды" data-letter="D"><a href="ru/deer-antler-velvet-peptides.ru.html">Deer antler velvet peptides</a></li>
<li data-k="Dendroaspis Natriuretic Peptide (DNP) DNP" data-letter="D"><a href="ru/dendroaspis-natriuretic-peptide-dnp.ru.html">Dendroaspis Natriuretic Peptide (DNP)</a></li>
<li data-k="Dermcidin" data-letter="D"><a href="ru/dermcidin.ru.html">Dermcidin</a></li>
<li data-k="Dermorphin Дерморфин" data-letter="D"><a href="ru/dermorphin.ru.html">Dermorphin</a></li>
<li data-k="Des-acyl ghrelin Дес-ацил-грелин" data-letter="D"><a href="ru/des-acyl-ghrelin.ru.html">Des-acyl ghrelin</a></li>
<li data-k="Deslorelin Деслорелин" data-letter="D"><a href="ru/deslorelin.ru.html">Deslorelin</a></li>
<li data-k="Desmopressin Десмопрессин" data-letter="D"><a href="ru/desmopressin.ru.html">Desmopressin</a></li>
<li data-k="Dihexa" data-letter="D"><a href="ru/dihexa.ru.html">Dihexa</a></li>
<li data-k="DKK1 inhibitory peptides DKK1 – ингибиторные пептиды" data-letter="D"><a href="ru/dkk1-inhibitory-peptides.ru.html">DKK1 inhibitory peptides</a></li>
<li data-k="DNA delivery peptides ДНК-пептиды" data-letter="D"><a href="ru/dna-delivery-peptides.ru.html">DNA delivery peptides</a></li>
<li data-k="DNA-PK inhibitory peptides DNA-PK" data-letter="D"><a href="ru/dna-pk-inhibitory-peptides.ru.html">DNA-PK inhibitory peptides</a></li>
<li data-k="DNA-PK mimetic peptides DNA-PK" data-letter="D"><a href="ru/dna-pk-mimetic-peptides.ru.html">DNA-PK mimetic peptides</a></li>
<li data-k="Dolcanatide Долканатид" data-letter="D"><a href="ru/dolcanatide.ru.html">Dolcanatide</a></li>
<li data-k="Dolphin antimicrobial peptides Антибактериальные пептиды" data-letter="D"><a href="ru/dolphin-antimicrobial-peptides.ru.html">Dolphin antimicrobial peptides</a></li>
<li data-k="Drosophila longevity peptides лонгевитин" data-letter="D"><a href="ru/drosophila-longevity-peptides.ru.html">Drosophila longevity peptides</a></li>
<li data-k="DSIP (Delta Sleep-Inducing Peptide) DSIP – пептид сна" data-letter="D"><a href="ru/dsip-delta-sleep-inducing-peptide.ru.html">DSIP (Delta Sleep-Inducing Peptide)</a></li>
<li data-k="Dulaglutide Дулаглутид" data-letter="D"><a href="ru/dulaglutide.ru.html">Dulaglutide</a></li>
<li data-k="Dynorphin A(1-13) Динорфин" data-letter="D"><a href="ru/dynorphin-a-1-13.ru.html">Dynorphin A(1-13)</a></li>
</ul></div>
<div class="ed-group" data-letter="E"><h3 id="l-E">E</h3>
<ul>
<li data-k="E2F mimetic peptides E2F-пептиды" data-letter="E"><a href="ru/e2f-mimetic-peptides.ru.html">E2F mimetic peptides</a></li>
<li data-k="EGFR mimetic peptides EGFR-пептиды" data-letter="E"><a href="ru/egfr-mimetic-peptides.ru.html">EGFR mimetic peptides</a></li>
<li data-k="Egg white-derived peptides (ovokinin) Овокинин" data-letter="E"><a href="ru/egg-white-derived-peptides-ovokinin.ru.html">Egg white-derived peptides (ovokinin)</a></li>
<li data-k="eIF4E inhibitory peptides eIF4E" data-letter="E"><a href="ru/eif4e-inhibitory-peptides.ru.html">eIF4E inhibitory peptides</a></li>
<li data-k="eIF4E mimetic peptides eIF4E" data-letter="E"><a href="ru/eif4e-mimetic-peptides.ru.html">eIF4E mimetic peptides</a></li>
<li data-k="Elastin peptides Эластин" data-letter="E"><a href="ru/elastin-peptides.ru.html">Elastin peptides</a></li>
<li data-k="Elephant antimicrobial peptides Антибактериальные пептиды" data-letter="E"><a href="ru/elephant-antimicrobial-peptides.ru.html">Elephant antimicrobial peptides</a></li>
<li data-k="Endomorphin-1 Эндорфин" data-letter="E"><a href="ru/endomorphin-1.ru.html">Endomorphin-1</a></li>
<li data-k="Endosomal escape peptides эндосомальный выход" data-letter="E"><a href="ru/endosomal-escape-peptides.ru.html">Endosomal escape peptides</a></li>
<li data-k="Epitalon (N-Acetyl Epitalon Amidate) Эпиталон" data-letter="E"><a href="ru/epitalon-n-acetyl-epitalon-amidate.ru.html">Epitalon (N-Acetyl Epitalon Amidate)</a></li>
<li data-k="EPO mimetic peptides (ARA-270) ЭПО-миметики" data-letter="E"><a href="ru/epo-mimetic-peptides-ara-270.ru.html">EPO mimetic peptides (ARA-270)</a></li>
<li data-k="ERCC1 mimetic peptides ERCC1" data-letter="E"><a href="ru/ercc1-mimetic-peptides.ru.html">ERCC1 mimetic peptides</a></li>
<li data-k="ERK inhibitory peptides ERK-пептиды" data-letter="E"><a href="ru/erk-inhibitory-peptides.ru.html">ERK inhibitory peptides</a></li>
<li data-k="ERK mimetic peptides ERK-пептиды" data-letter="E"><a href="ru/erk-mimetic-peptides.ru.html">ERK mimetic peptides</a></li>
<li data-k="Erythropoietin mimetic peptide (EMP1) EMP1" data-letter="E"><a href="ru/erythropoietin-mimetic-peptide-emp1.ru.html">Erythropoietin mimetic peptide (EMP1)</a></li>
<li data-k="Exenatide экзенатид" data-letter="E"><a href="ru/exenatide.ru.html">Exenatide</a></li>
<li data-k="Eyeseryl Eyeseryl – пептид" data-letter="E"><a href="ru/eyeseryl.ru.html">Eyeseryl</a></li>
</ul></div>
<div class="ed-group" data-letter="F"><h3 id="l-F">F</h3>
<ul>
<li data-k="FANCD2 mimetic peptides FANCD2" data-letter="F"><a href="ru/fancd2-mimetic-peptides.ru.html">FANCD2 mimetic peptides</a></li>
<li data-k="FEN1 mimetic peptides FEN1 пептиды" data-letter="F"><a href="ru/fen1-mimetic-peptides.ru.html">FEN1 mimetic peptides</a></li>
<li data-k="Ferroptosis inhibitory peptides Ферроптоз" data-letter="F"><a href="ru/ferroptosis-inhibitory-peptides.ru.html">Ferroptosis inhibitory peptides</a></li>
<li data-k="FGF19 mimetic peptides FGF19" data-letter="F"><a href="ru/fgf19-mimetic-peptides.ru.html">FGF19 mimetic peptides</a></li>
<li data-k="FGF21 mimetic peptides FGF21" data-letter="F"><a href="ru/fgf21-mimetic-peptides.ru.html">FGF21 mimetic peptides</a></li>
<li data-k="FGF23" data-letter="F"><a href="ru/fgf23.ru.html">FGF23</a></li>
<li data-k="FGFR inhibitory peptides FGFR-пептиды" data-letter="F"><a href="ru/fgfr-inhibitory-peptides.ru.html">FGFR inhibitory peptides</a></li>
<li data-k="FGFR mimetic peptides FGFR-пептиды" data-letter="F"><a href="ru/fgfr-mimetic-peptides.ru.html">FGFR mimetic peptides</a></li>
<li data-k="Follistatin 288 Follistatin" data-letter="F"><a href="ru/follistatin-288.ru.html">Follistatin 288</a></li>
<li data-k="Follistatin 315 Follistatin" data-letter="F"><a href="ru/follistatin-315.ru.html">Follistatin 315</a></li>
<li data-k="FOXO transcription factor activating peptides FOXO" data-letter="F"><a href="ru/foxo-transcription-factor-activating-peptides.ru.html">FOXO transcription factor activating peptides</a></li>
<li data-k="Frog skin peptides (dermaseptins) дермасептины" data-letter="F"><a href="ru/frog-skin-peptides-dermaseptins.ru.html">Frog skin peptides (dermaseptins)</a></li>
<li data-k="Fungal antigen peptides Антигены" data-letter="F"><a href="ru/fungal-antigen-peptides.ru.html">Fungal antigen peptides</a></li>
<li data-k="Fungal mimicry peptides Фунгальные пептиды" data-letter="F"><a href="ru/fungal-mimicry-peptides.ru.html">Fungal mimicry peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="G"><h3 id="l-G">G</h3>
<ul>
<li data-k="Galanin Галанин" data-letter="G"><a href="ru/galanin.ru.html">Galanin</a></li>
<li data-k="Gastrin-17 Гастрин-17" data-letter="G"><a href="ru/gastrin-17.ru.html">Gastrin-17</a></li>
<li data-k="Gastrin-34 Гастрин" data-letter="G"><a href="ru/gastrin-34.ru.html">Gastrin-34</a></li>
<li data-k="GDF-11" data-letter="G"><a href="ru/gdf-11.ru.html">GDF-11</a></li>
<li data-k="GDF-15" data-letter="G"><a href="ru/gdf-15.ru.html">GDF-15</a></li>
<li data-k="Gecko tail regeneration peptides пептиды регенерации" data-letter="G"><a href="ru/gecko-tail-regeneration-peptides.ru.html">Gecko tail regeneration peptides</a></li>
<li data-k="Ghrelin (acylated) Грелин" data-letter="G"><a href="ru/ghrelin-acylated.ru.html">Ghrelin (acylated)</a></li>
<li data-k="GHRH 1-44 GHRH" data-letter="G"><a href="ru/ghrh-1-44.ru.html">GHRH 1-44</a></li>
<li data-k="GHRP-1 GHRP-1 – пептид" data-letter="G"><a href="ru/ghrp-1.ru.html">GHRP-1</a></li>
<li data-k="GHRP-4" data-letter="G"><a href="ru/ghrp-4.ru.html">GHRP-4</a></li>
<li data-k="GHRP-8 GHRP-8 – пептид" data-letter="G"><a href="ru/ghrp-8.ru.html">GHRP-8</a></li>
<li data-k="Gila monster venom peptides (exenatide) экзенатид" data-letter="G"><a href="ru/gila-monster-venom-peptides-exenatide.ru.html">Gila monster venom peptides (exenatide)</a></li>
<li data-k="GITR agonist peptides GITR-пептиды" data-letter="G"><a href="ru/gitr-agonist-peptides.ru.html">GITR agonist peptides</a></li>
<li data-k="Glucagon Глюкагон" data-letter="G"><a href="ru/glucagon.ru.html">Glucagon</a></li>
<li data-k="Gonadorelin Гонадорелин" data-letter="G"><a href="ru/gonadorelin.ru.html">Gonadorelin</a></li>
<li data-k="Goserelin Гозерелин" data-letter="G"><a href="ru/goserelin.ru.html">Goserelin</a></li>
<li data-k="GRB2 inhibitory peptides GRB2-пептиды" data-letter="G"><a href="ru/grb2-inhibitory-peptides.ru.html">GRB2 inhibitory peptides</a></li>
<li data-k="GRB2 mimetic peptides GRB2-пептиды" data-letter="G"><a href="ru/grb2-mimetic-peptides.ru.html">GRB2 mimetic peptides</a></li>
<li data-k="Greenland shark longevity peptides Пептиды долголетия" data-letter="G"><a href="ru/greenland-shark-longevity-peptides.ru.html">Greenland shark longevity peptides</a></li>
<li data-k="Growth Hormone-Releasing Hormone (GHRH 1-29) Гормон роста" data-letter="G"><a href="ru/growth-hormone-releasing-hormone-ghrh-1-29.ru.html">Growth Hormone-Releasing Hormone (GHRH 1-29)</a></li>
<li data-k="Guanylin Гуанилин" data-letter="G"><a href="ru/guanylin.ru.html">Guanylin</a></li>
</ul></div>
<div class="ed-group" data-letter="H"><h3 id="l-H">H</h3>
<ul>
<li data-k="Hepcidin Гепцидин" data-letter="H"><a href="ru/hepcidin.ru.html">Hepcidin</a></li>
<li data-k="Hepcidin antagonist (PTG-300) Hepcidin antagonist" data-letter="H"><a href="ru/hepcidin-antagonist-ptg-300.ru.html">Hepcidin antagonist (PTG-300)</a></li>
<li data-k="HER2 inhibitory peptides HER2-пептиды" data-letter="H"><a href="ru/her2-inhibitory-peptides.ru.html">HER2 inhibitory peptides</a></li>
<li data-k="HER2 mimetic peptides HER2-пептиды" data-letter="H"><a href="ru/her2-mimetic-peptides.ru.html">HER2 mimetic peptides</a></li>
<li data-k="Hexarelin acetate Гексарелин" data-letter="H"><a href="ru/hexarelin-acetate.ru.html">Hexarelin acetate</a></li>
<li data-k="HGH fragment 177-191 HGH Fragment" data-letter="H"><a href="ru/hgh-fragment-177-191.ru.html">HGH fragment 177-191</a></li>
<li data-k="HGH fragment 191-195 HGH Fragment" data-letter="H"><a href="ru/hgh-fragment-191-195.ru.html">HGH fragment 191-195</a></li>
<li data-k="HIF-1α inhibitory peptides HIF-1α" data-letter="H"><a href="ru/hif-1-inhibitory-peptides.ru.html">HIF-1α inhibitory peptides</a></li>
<li data-k="HIF-1α mimetic peptides HIF-1α" data-letter="H"><a href="ru/hif-1-mimetic-peptides.ru.html">HIF-1α mimetic peptides</a></li>
<li data-k="Histatin-1" data-letter="H"><a href="ru/histatin-1.ru.html">Histatin-1</a></li>
<li data-k="Histatin-3" data-letter="H"><a href="ru/histatin-3.ru.html">Histatin-3</a></li>
<li data-k="Histatin-5 Histatin-5 - Histatin" data-letter="H"><a href="ru/histatin-5.ru.html">Histatin-5</a></li>
<li data-k="Histatin-9" data-letter="H"><a href="ru/histatin-9.ru.html">Histatin-9</a></li>
<li data-k="HRAS inhibitory peptides HRAS-пептиды" data-letter="H"><a href="ru/hras-inhibitory-peptides.ru.html">HRAS inhibitory peptides</a></li>
<li data-k="HRAS mimetic peptides HRAS-пептиды" data-letter="H"><a href="ru/hras-mimetic-peptides.ru.html">HRAS mimetic peptides</a></li>
<li data-k="Human β-defensin-1 β-дефенсин" data-letter="H"><a href="ru/human-defensin-1.ru.html">Human β-defensin-1</a></li>
<li data-k="Human β-defensin-2 β-дефенсин" data-letter="H"><a href="ru/human-defensin-2.ru.html">Human β-defensin-2</a></li>
<li data-k="Human β-defensin-3 β-дефенсин" data-letter="H"><a href="ru/human-defensin-3.ru.html">Human β-defensin-3</a></li>
<li data-k="Human β-defensin-4 β-дефенсин" data-letter="H"><a href="ru/human-defensin-4.ru.html">Human β-defensin-4</a></li>
<li data-k="Humanin Хьюманин" data-letter="H"><a href="ru/humanin.ru.html">Humanin</a></li>
<li data-k="Hydra head regeneration peptides peptides" data-letter="H"><a href="ru/hydra-head-regeneration-peptides.ru.html">Hydra head regeneration peptides</a></li>
<li data-k="Hydra immortality peptides Hydra пептиды" data-letter="H"><a href="ru/hydra-immortality-peptides.ru.html">Hydra immortality peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="I"><h3 id="l-I">I</h3>
<ul>
<li data-k="Icatibant Икатибант" data-letter="I"><a href="ru/icatibant.ru.html">Icatibant</a></li>
<li data-k="ICOS agonist peptides ICOS" data-letter="I"><a href="ru/icos-agonist-peptides.ru.html">ICOS agonist peptides</a></li>
<li data-k="IGF-1 DES (1-3) IGF-1 DES" data-letter="I"><a href="ru/igf-1-des-1-3.ru.html">IGF-1 DES (1-3)</a></li>
<li data-k="IGF-1 LR3 IGF-1 LR3 – IGF-1" data-letter="I"><a href="ru/igf-1-lr3.ru.html">IGF-1 LR3</a></li>
<li data-k="IGF-1R inhibitory peptides IGF-1R" data-letter="I"><a href="ru/igf-1r-inhibitory-peptides.ru.html">IGF-1R inhibitory peptides</a></li>
<li data-k="IGF-1R mimetic peptides IGF-1R" data-letter="I"><a href="ru/igf-1r-mimetic-peptides.ru.html">IGF-1R mimetic peptides</a></li>
<li data-k="IGF-2" data-letter="I"><a href="ru/igf-2.ru.html">IGF-2</a></li>
<li data-k="Immunomodulatory peptides Иммуномодуляторы" data-letter="I"><a href="ru/immunomodulatory-peptides.ru.html">Immunomodulatory peptides</a></li>
<li data-k="Inflammasome modulating peptides Инфламмасома" data-letter="I"><a href="ru/inflammasome-modulating-peptides.ru.html">Inflammasome modulating peptides</a></li>
<li data-k="Inhibin A Ингибин A" data-letter="I"><a href="ru/inhibin-a.ru.html">Inhibin A</a></li>
<li data-k="Inhibin B Ингибин B" data-letter="I"><a href="ru/inhibin-b.ru.html">Inhibin B</a></li>
<li data-k="INSL3 (Insulin-like peptide 3) INSL3" data-letter="I"><a href="ru/insl3-insulin-like-peptide-3.ru.html">INSL3 (Insulin-like peptide 3)</a></li>
<li data-k="INSL5 INSL5 – гормон" data-letter="I"><a href="ru/insl5.ru.html">INSL5</a></li>
<li data-k="INSL6" data-letter="I"><a href="ru/insl6.ru.html">INSL6</a></li>
<li data-k="Ipamorelin" data-letter="I"><a href="ru/ipamorelin.ru.html">Ipamorelin</a></li>
<li data-k="Ipamorelin acetate Ipamorelin" data-letter="I"><a href="ru/ipamorelin-acetate.ru.html">Ipamorelin acetate</a></li>
<li data-k="Irisin (FNDC5 fragment) Ирисин" data-letter="I"><a href="ru/irisin-fndc5-fragment.ru.html">Irisin (FNDC5 fragment)</a></li>
</ul></div>
<div class="ed-group" data-letter="K"><h3 id="l-K">K</h3>
<ul>
<li data-k="Keratin peptides Кератин" data-letter="K"><a href="ru/keratin-peptides.ru.html">Keratin peptides</a></li>
<li data-k="Kisspeptin-10" data-letter="K"><a href="ru/kisspeptin-10.ru.html">Kisspeptin-10</a></li>
<li data-k="Kisspeptin-54" data-letter="K"><a href="ru/kisspeptin-54.ru.html">Kisspeptin-54</a></li>
<li data-k="Klotho fragments Klotho" data-letter="K"><a href="ru/klotho-fragments.ru.html">Klotho fragments</a></li>
<li data-k="Koebnerisin (S100A15) S100A15" data-letter="K"><a href="ru/koebnerisin-s100a15.ru.html">Koebnerisin (S100A15)</a></li>
<li data-k="Komodo dragon antimicrobial peptides Антибактериальные пептиды" data-letter="K"><a href="ru/komodo-dragon-antimicrobial-peptides.ru.html">Komodo dragon antimicrobial peptides</a></li>
<li data-k="KPV" data-letter="K"><a href="ru/kpv.ru.html">KPV</a></li>
<li data-k="KPV tripeptide KPV" data-letter="K"><a href="ru/kpv-tripeptide.ru.html">KPV tripeptide</a></li>
<li data-k="KRAS inhibitory peptides (G12C, G12D, G12V specific) KRAS-пептиды" data-letter="K"><a href="ru/kras-inhibitory-peptides-g12c-g12d-g12v-specific.ru.html">KRAS inhibitory peptides (G12C, G12D, G12V specific)</a></li>
<li data-k="KRAS mimetic peptides KRAS-пептиды" data-letter="K"><a href="ru/kras-mimetic-peptides.ru.html">KRAS mimetic peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="L"><h3 id="l-L">L</h3>
<ul>
<li data-k="Lactoferrampin Лактоферропе́н" data-letter="L"><a href="ru/lactoferrampin.ru.html">Lactoferrampin</a></li>
<li data-k="Lactoferricin Лактоферрицин" data-letter="L"><a href="ru/lactoferricin.ru.html">Lactoferricin</a></li>
<li data-k="Lactoferrin fragments Лактоферрин" data-letter="L"><a href="ru/lactoferrin-fragments.ru.html">Lactoferrin fragments</a></li>
<li data-k="Lactoferrin-derived peptides Лактоферрицин" data-letter="L"><a href="ru/lactoferrin-derived-peptides.ru.html">Lactoferrin-derived peptides</a></li>
<li data-k="LAG-3 blocking peptides LAG-3" data-letter="L"><a href="ru/lag-3-blocking-peptides.ru.html">LAG-3 blocking peptides</a></li>
<li data-k="Lanreotide Соматостатин" data-letter="L"><a href="ru/lanreotide.ru.html">Lanreotide</a></li>
<li data-k="Leptin fragments Лептин" data-letter="L"><a href="ru/leptin-fragments.ru.html">Leptin fragments</a></li>
<li data-k="Leu-enkephalin Лей-энкефалин" data-letter="L"><a href="ru/leu-enkephalin.ru.html">Leu-enkephalin</a></li>
<li data-k="Leuphasyl Лейфасил" data-letter="L"><a href="ru/leuphasyl.ru.html">Leuphasyl</a></li>
<li data-k="Leuprorelin Леупрорелин" data-letter="L"><a href="ru/leuprorelin.ru.html">Leuprorelin</a></li>
<li data-k="LIG1 mimetic peptides LIG1 пептиды" data-letter="L"><a href="ru/lig1-mimetic-peptides.ru.html">LIG1 mimetic peptides</a></li>
<li data-k="LIG3 mimetic peptides LIG3 пептиды" data-letter="L"><a href="ru/lig3-mimetic-peptides.ru.html">LIG3 mimetic peptides</a></li>
<li data-k="LIG4 mimetic peptides LIG4 пептиды" data-letter="L"><a href="ru/lig4-mimetic-peptides.ru.html">LIG4 mimetic peptides</a></li>
<li data-k="Linaclotide Linaclotide – препарат" data-letter="L"><a href="ru/linaclotide.ru.html">Linaclotide</a></li>
<li data-k="Liraglutide Лираглутид" data-letter="L"><a href="ru/liraglutide.ru.html">Liraglutide</a></li>
<li data-k="Lixisenatide Lixisenatide – аналог GLP-1" data-letter="L"><a href="ru/lixisenatide.ru.html">Lixisenatide</a></li>
<li data-k="Lizard venom peptides (exendin-4) Экзендин-4" data-letter="L"><a href="ru/lizard-venom-peptides-exendin-4.ru.html">Lizard venom peptides (exendin-4)</a></li>
<li data-k="LL-37" data-letter="L"><a href="ru/ll-37.ru.html">LL-37</a></li>
<li data-k="LL-37 (cathelicidin) LL-37" data-letter="L"><a href="ru/ll-37-cathelicidin.ru.html">LL-37 (cathelicidin)</a></li>
<li data-k="Long-R3-IGF-1 Long-R3-IGF-1 – аналог инсулина" data-letter="L"><a href="ru/long-r3-igf-1.ru.html">Long-R3-IGF-1</a></li>
<li data-k="Lumixyl (decapeptide) Lumixyl" data-letter="L"><a href="ru/lumixyl-decapeptide.ru.html">Lumixyl (decapeptide)</a></li>
</ul></div>
<div class="ed-group" data-letter="M"><h3 id="l-M">M</h3>
<ul>
<li data-k="Marine collagen peptides Коллаген" data-letter="M"><a href="ru/marine-collagen-peptides.ru.html">Marine collagen peptides</a></li>
<li data-k="Matrixyl Matrixyl – пептид" data-letter="M"><a href="ru/matrixyl.ru.html">Matrixyl</a></li>
<li data-k="Mcl-1 inhibitory peptides Mcl-1" data-letter="M"><a href="ru/mcl-1-inhibitory-peptides.ru.html">Mcl-1 inhibitory peptides</a></li>
<li data-k="MDA5 agonist peptides MDA5 агонисты" data-letter="M"><a href="ru/mda5-agonist-peptides.ru.html">MDA5 agonist peptides</a></li>
<li data-k="MDM2 inhibitory peptides MDM2" data-letter="M"><a href="ru/mdm2-inhibitory-peptides.ru.html">MDM2 inhibitory peptides</a></li>
<li data-k="MDM2 mimetic peptides MDM2-пептиды" data-letter="M"><a href="ru/mdm2-mimetic-peptides.ru.html">MDM2 mimetic peptides</a></li>
<li data-k="MDM4 inhibitory peptides MDM4" data-letter="M"><a href="ru/mdm4-inhibitory-peptides.ru.html">MDM4 inhibitory peptides</a></li>
<li data-k="MDM4 mimetic peptides MDM4 пептиды" data-letter="M"><a href="ru/mdm4-mimetic-peptides.ru.html">MDM4 mimetic peptides</a></li>
<li data-k="MEK inhibitory peptides MEK-пептиды" data-letter="M"><a href="ru/mek-inhibitory-peptides.ru.html">MEK inhibitory peptides</a></li>
<li data-k="MEK mimetic peptides MEK-пептиды" data-letter="M"><a href="ru/mek-mimetic-peptides.ru.html">MEK mimetic peptides</a></li>
<li data-k="Melanostatin Меланостатин" data-letter="M"><a href="ru/melanostatin.ru.html">Melanostatin</a></li>
<li data-k="Melanotan II acetate Меланотан II" data-letter="M"><a href="ru/melanotan-ii-acetate.ru.html">Melanotan II acetate</a></li>
<li data-k="Melanotan-Nle4 Меланотан" data-letter="M"><a href="ru/melanotan-nle4.ru.html">Melanotan-Nle4</a></li>
<li data-k="Membrane fusion peptides фузогенные пептиды" data-letter="M"><a href="ru/membrane-fusion-peptides.ru.html">Membrane fusion peptides</a></li>
<li data-k="Meteorin-like (Metrnl) Metrnl" data-letter="M"><a href="ru/meteorin-like-metrnl.ru.html">Meteorin-like (Metrnl)</a></li>
<li data-k="Methuselah mutant peptides (Drosophila) Methuselah" data-letter="M"><a href="ru/methuselah-mutant-peptides-drosophila.ru.html">Methuselah mutant peptides (Drosophila)</a></li>
<li data-k="MGF (Mechano Growth Factor) MGF" data-letter="M"><a href="ru/mgf-mechano-growth-factor.ru.html">MGF (Mechano Growth Factor)</a></li>
<li data-k="MGMT mimetic peptides MGMT-пептиды" data-letter="M"><a href="ru/mgmt-mimetic-peptides.ru.html">MGMT mimetic peptides</a></li>
<li data-k="Mid-regional pro-adrenomedullin (MR-proADM) MR-proADM" data-letter="M"><a href="ru/mid-regional-pro-adrenomedullin-mr-proadm.ru.html">Mid-regional pro-adrenomedullin (MR-proADM)</a></li>
<li data-k="Mid-regional pro-atrial natriuretic peptide (MR-proANP) MR-proANP" data-letter="M"><a href="ru/mid-regional-pro-atrial-natriuretic-peptide-mr-proanp.ru.html">Mid-regional pro-atrial natriuretic peptide (MR-proANP)</a></li>
<li data-k="Mitophagy inducing peptides (SS-31/Elamipretide) Митофагия" data-letter="M"><a href="ru/mitophagy-inducing-peptides-ss-31-elamipretide.ru.html">Mitophagy inducing peptides (SS-31/Elamipretide)</a></li>
<li data-k="MOG 35-55" data-letter="M"><a href="ru/mog-35-55.ru.html">MOG 35-55</a></li>
<li data-k="Motilin Мотилин" data-letter="M"><a href="ru/motilin.ru.html">Motilin</a></li>
<li data-k="MOTS-C" data-letter="M"><a href="ru/mots-c.ru.html">MOTS-C</a></li>
<li data-k="MRE11 mimetic peptides MRE11 пептиды" data-letter="M"><a href="ru/mre11-mimetic-peptides.ru.html">MRE11 mimetic peptides</a></li>
<li data-k="mRNA delivery peptides mRNA-пептиды" data-letter="M"><a href="ru/mrna-delivery-peptides.ru.html">mRNA delivery peptides</a></li>
<li data-k="mTOR inhibitory peptides mTOR-пептиды" data-letter="M"><a href="ru/mtor-inhibitory-peptides.ru.html">mTOR inhibitory peptides</a></li>
<li data-k="mTOR mimetic peptides mTOR-пептиды" data-letter="M"><a href="ru/mtor-mimetic-peptides.ru.html">mTOR mimetic peptides</a></li>
<li data-k="Mussel adhesive protein peptides Mussel adhesive protein peptides - MAP-пептиды" data-letter="M"><a href="ru/mussel-adhesive-protein-peptides.ru.html">Mussel adhesive protein peptides</a></li>
<li data-k="Myc inhibitory peptides Myc-пептиды" data-letter="M"><a href="ru/myc-inhibitory-peptides.ru.html">Myc inhibitory peptides</a></li>
<li data-k="Myc mimetic peptides Myc-пептиды" data-letter="M"><a href="ru/myc-mimetic-peptides.ru.html">Myc mimetic peptides</a></li>
<li data-k="Myostatin propeptide Миостатин" data-letter="M"><a href="ru/myostatin-propeptide.ru.html">Myostatin propeptide</a></li>
</ul></div>
<div class="ed-group" data-letter="N"><h3 id="l-N">N</h3>
<ul>
<li data-k="Nafarelin" data-letter="N"><a href="ru/nafarelin.ru.html">Nafarelin</a></li>
<li data-k="Naked mole-rat cancer resistance peptides Naked mole-rat peptides" data-letter="N"><a href="ru/naked-mole-rat-cancer-resistance-peptides.ru.html">Naked mole-rat cancer resistance peptides</a></li>
<li data-k="NBS1 mimetic peptides NBS1 пептиды" data-letter="N"><a href="ru/nbs1-mimetic-peptides.ru.html">NBS1 mimetic peptides</a></li>
<li data-k="Necroptosis inhibitory peptides Necroptosis" data-letter="N"><a href="ru/necroptosis-inhibitory-peptides.ru.html">Necroptosis inhibitory peptides</a></li>
<li data-k="Neoantigen peptides Neoантигены" data-letter="N"><a href="ru/neoantigen-peptides.ru.html">Neoantigen peptides</a></li>
<li data-k="Nesfatin-1 Несфатин-1" data-letter="N"><a href="ru/nesfatin-1.ru.html">Nesfatin-1</a></li>
<li data-k="Neurokinin A Нейрокинин A" data-letter="N"><a href="ru/neurokinin-a.ru.html">Neurokinin A</a></li>
<li data-k="Neurokinin B Нейрокинин B" data-letter="N"><a href="ru/neurokinin-b.ru.html">Neurokinin B</a></li>
<li data-k="Neuromedin B Нейромедин B" data-letter="N"><a href="ru/neuromedin-b.ru.html">Neuromedin B</a></li>
<li data-k="Neuromedin C Нейромедин C" data-letter="N"><a href="ru/neuromedin-c.ru.html">Neuromedin C</a></li>
<li data-k="Neuromedin U Нейропептид" data-letter="N"><a href="ru/neuromedin-u.ru.html">Neuromedin U</a></li>
<li data-k="Neuropeptide Y Нейропептид Y" data-letter="N"><a href="ru/neuropeptide-y.ru.html">Neuropeptide Y</a></li>
<li data-k="NLRP3 inhibitory peptides NLRP3" data-letter="N"><a href="ru/nlrp3-inhibitory-peptides.ru.html">NLRP3 inhibitory peptides</a></li>
<li data-k="Nociceptin Ноцептин" data-letter="N"><a href="ru/nociceptin.ru.html">Nociceptin</a></li>
<li data-k="NOD1 agonist peptides NOD1-агонист" data-letter="N"><a href="ru/nod1-agonist-peptides.ru.html">NOD1 agonist peptides</a></li>
<li data-k="NOD2 agonist peptides NOD2" data-letter="N"><a href="ru/nod2-agonist-peptides.ru.html">NOD2 agonist peptides</a></li>
<li data-k="NRAS inhibitory peptides NRAS-пептиды" data-letter="N"><a href="ru/nras-inhibitory-peptides.ru.html">NRAS inhibitory peptides</a></li>
<li data-k="NRAS mimetic peptides NRAS-пептиды" data-letter="N"><a href="ru/nras-mimetic-peptides.ru.html">NRAS mimetic peptides</a></li>
<li data-k="NT-proBNP" data-letter="N"><a href="ru/nt-probnp.ru.html">NT-proBNP</a></li>
<li data-k="Nuclear localization signal peptides (NLS) NLS" data-letter="N"><a href="ru/nuclear-localization-signal-peptides-nls.ru.html">Nuclear localization signal peptides (NLS)</a></li>
</ul></div>
<div class="ed-group" data-letter="O"><h3 id="l-O">O</h3>
<ul>
<li data-k="Obestatin Обестатин" data-letter="O"><a href="ru/obestatin.ru.html">Obestatin</a></li>
<li data-k="Ocean quahog longevity peptides квагоги пептиды" data-letter="O"><a href="ru/ocean-quahog-longevity-peptides.ru.html">Ocean quahog longevity peptides</a></li>
<li data-k="Octreotide Октреотид" data-letter="O"><a href="ru/octreotide.ru.html">Octreotide</a></li>
<li data-k="Omentin Оментин" data-letter="O"><a href="ru/omentin.ru.html">Omentin</a></li>
<li data-k="Optogenetic peptides Optogenetic peptides - оптогенетика" data-letter="O"><a href="ru/optogenetic-peptides.ru.html">Optogenetic peptides</a></li>
<li data-k="Orexin-A Орексин-A" data-letter="O"><a href="ru/orexin-a.ru.html">Orexin-A</a></li>
<li data-k="Orexin-B Орексин B" data-letter="O"><a href="ru/orexin-b.ru.html">Orexin-B</a></li>
<li data-k="Osteocalcin fragments Остеокальцин" data-letter="O"><a href="ru/osteocalcin-fragments.ru.html">Osteocalcin fragments</a></li>
<li data-k="Osteoprotegerin fragments Остеопротегерин" data-letter="O"><a href="ru/osteoprotegerin-fragments.ru.html">Osteoprotegerin fragments</a></li>
<li data-k="OX40 agonist peptides OX40" data-letter="O"><a href="ru/ox40-agonist-peptides.ru.html">OX40 agonist peptides</a></li>
<li data-k="Oxytocin Acetate Окситоцин" data-letter="O"><a href="ru/oxytocin-acetate.ru.html">Oxytocin Acetate</a></li>
</ul></div>
<div class="ed-group" data-letter="P"><h3 id="l-P">P</h3>
<ul>
<li data-k="p14ARF activating peptides p14ARF" data-letter="P"><a href="ru/p14arf-activating-peptides.ru.html">p14ARF activating peptides</a></li>
<li data-k="p14ARF mimetic peptides p14ARF" data-letter="P"><a href="ru/p14arf-mimetic-peptides.ru.html">p14ARF mimetic peptides</a></li>
<li data-k="p16 activating peptides p16-пептиды" data-letter="P"><a href="ru/p16-activating-peptides.ru.html">p16 activating peptides</a></li>
<li data-k="p16 mimetic peptides p16" data-letter="P"><a href="ru/p16-mimetic-peptides.ru.html">p16 mimetic peptides</a></li>
<li data-k="P21" data-letter="P"><a href="ru/p21.ru.html">P21</a></li>
<li data-k="p21 activating peptides p21-пептиды" data-letter="P"><a href="ru/p21-activating-peptides.ru.html">p21 activating peptides</a></li>
<li data-k="p21 mimetic peptides p21-пептиды" data-letter="P"><a href="ru/p21-mimetic-peptides.ru.html">p21 mimetic peptides</a></li>
<li data-k="p27 mimetic peptides p27-пептиды" data-letter="P"><a href="ru/p27-mimetic-peptides.ru.html">p27 mimetic peptides</a></li>
<li data-k="p53 mimetic peptides p53 пептиды" data-letter="P"><a href="ru/p53-mimetic-peptides.ru.html">p53 mimetic peptides</a></li>
<li data-k="p53 reactivating peptides p53" data-letter="P"><a href="ru/p53-reactivating-peptides.ru.html">p53 reactivating peptides</a></li>
<li data-k="Pancreatic Polypeptide Панкреатический полипептид" data-letter="P"><a href="ru/pancreatic-polypeptide.ru.html">Pancreatic Polypeptide</a></li>
<li data-k="Pangolin antimicrobial peptides Пептиды" data-letter="P"><a href="ru/pangolin-antimicrobial-peptides.ru.html">Pangolin antimicrobial peptides</a></li>
<li data-k="Parasite antigen peptides Паразитные пептиды" data-letter="P"><a href="ru/parasite-antigen-peptides.ru.html">Parasite antigen peptides</a></li>
<li data-k="Parasite mimicry peptides Паразитарные пептиды" data-letter="P"><a href="ru/parasite-mimicry-peptides.ru.html">Parasite mimicry peptides</a></li>
<li data-k="PARP inhibitory peptides PARP-пептиды" data-letter="P"><a href="ru/parp-inhibitory-peptides.ru.html">PARP inhibitory peptides</a></li>
<li data-k="PARP mimetic peptides PARP-пептиды" data-letter="P"><a href="ru/parp-mimetic-peptides.ru.html">PARP mimetic peptides</a></li>
<li data-k="Pasireotide Пасиреотид" data-letter="P"><a href="ru/pasireotide.ru.html">Pasireotide</a></li>
<li data-k="PDGFR inhibitory peptides PDGFR-пептиды" data-letter="P"><a href="ru/pdgfr-inhibitory-peptides.ru.html">PDGFR inhibitory peptides</a></li>
<li data-k="PDGFR mimetic peptides PDGFR-пептиды" data-letter="P"><a href="ru/pdgfr-mimetic-peptides.ru.html">PDGFR mimetic peptides</a></li>
<li data-k="PEG-MGF" data-letter="P"><a href="ru/peg-mgf.ru.html">PEG-MGF</a></li>
<li data-k="pH-sensitive peptides pH-пептиды" data-letter="P"><a href="ru/ph-sensitive-peptides.ru.html">pH-sensitive peptides</a></li>
<li data-k="Photo-switchable peptides Фото-пептиды" data-letter="P"><a href="ru/photo-switchable-peptides.ru.html">Photo-switchable peptides</a></li>
<li data-k="PI3K inhibitory peptides PI3K-ингибиторы" data-letter="P"><a href="ru/pi3k-inhibitory-peptides.ru.html">PI3K inhibitory peptides</a></li>
<li data-k="PI3K mimetic peptides PI3K-пептиды" data-letter="P"><a href="ru/pi3k-mimetic-peptides.ru.html">PI3K mimetic peptides</a></li>
<li data-k="Pinealon Пептид" data-letter="P"><a href="ru/pinealon.ru.html">Pinealon</a></li>
<li data-k="Pinealon (tripeptide) Пептид" data-letter="P"><a href="ru/pinealon-tripeptide.ru.html">Pinealon (tripeptide)</a></li>
<li data-k="Pituitary Adenylate Cyclase-Activating Polypeptide (PACAP-27) PACAP-27" data-letter="P"><a href="ru/pituitary-adenylate-cyclase-activating-polypeptide-pacap-27.ru.html">Pituitary Adenylate Cyclase-Activating Polypeptide (PACAP-27)</a></li>
<li data-k="Planarian regeneration peptides пептиды регенерации" data-letter="P"><a href="ru/planarian-regeneration-peptides.ru.html">Planarian regeneration peptides</a></li>
<li data-k="Plecanatide Плеканатид" data-letter="P"><a href="ru/plecanatide.ru.html">Plecanatide</a></li>
<li data-k="PNC-27 PNC-27 – пептид" data-letter="P"><a href="ru/pnc-27.ru.html">PNC-27</a></li>
<li data-k="POLB mimetic peptides POLB-пептиды" data-letter="P"><a href="ru/polb-mimetic-peptides.ru.html">POLB mimetic peptides</a></li>
<li data-k="PP2A activating peptides PP2A-пептиды" data-letter="P"><a href="ru/pp2a-activating-peptides.ru.html">PP2A activating peptides</a></li>
<li data-k="PP2A mimetic peptides PP2A-пептиды" data-letter="P"><a href="ru/pp2a-mimetic-peptides.ru.html">PP2A mimetic peptides</a></li>
<li data-k="Pramlintide Прамлинтид" data-letter="P"><a href="ru/pramlintide.ru.html">Pramlintide</a></li>
<li data-k="PRKDC (DNA-PKcs) mimetic peptides DNA-PKcs" data-letter="P"><a href="ru/prkdc-dna-pkcs-mimetic-peptides.ru.html">PRKDC (DNA-PKcs) mimetic peptides</a></li>
<li data-k="Protirelin (TRH) Тиреолиберин" data-letter="P"><a href="ru/protirelin-trh.ru.html">Protirelin (TRH)</a></li>
<li data-k="Psoriasin (S100A7) S100A7" data-letter="P"><a href="ru/psoriasin-s100a7.ru.html">Psoriasin (S100A7)</a></li>
<li data-k="PT-141 (Bremelanotide) Bremelanotide" data-letter="P"><a href="ru/pt-141-bremelanotide.ru.html">PT-141 (Bremelanotide)</a></li>
<li data-k="PTEN activating peptides PTEN-пептиды" data-letter="P"><a href="ru/pten-activating-peptides.ru.html">PTEN activating peptides</a></li>
<li data-k="PTEN mimetic peptides PTEN-пептиды" data-letter="P"><a href="ru/pten-mimetic-peptides.ru.html">PTEN mimetic peptides</a></li>
<li data-k="PTP1B inhibitory peptides PTP1B" data-letter="P"><a href="ru/ptp1b-inhibitory-peptides.ru.html">PTP1B inhibitory peptides</a></li>
<li data-k="PTP1B mimetic peptides PTP1B" data-letter="P"><a href="ru/ptp1b-mimetic-peptides.ru.html">PTP1B mimetic peptides</a></li>
<li data-k="PTPN11 inhibitory peptides PTPN11" data-letter="P"><a href="ru/ptpn11-inhibitory-peptides.ru.html">PTPN11 inhibitory peptides</a></li>
<li data-k="PTPN11 mimetic peptides PTPN11" data-letter="P"><a href="ru/ptpn11-mimetic-peptides.ru.html">PTPN11 mimetic peptides</a></li>
<li data-k="Pyroptosis inhibitory peptides Пироптозингибиторы" data-letter="P"><a href="ru/pyroptosis-inhibitory-peptides.ru.html">Pyroptosis inhibitory peptides</a></li>
<li data-k="PYY3-36 PYY3-36 – Пептид" data-letter="P"><a href="ru/pyy3-36.ru.html">PYY3-36</a></li>
</ul></div>
<div class="ed-group" data-letter="R"><h3 id="l-R">R</h3>
<ul>
<li data-k="RAD50 mimetic peptides RAD50 пептиды" data-letter="R"><a href="ru/rad50-mimetic-peptides.ru.html">RAD50 mimetic peptides</a></li>
<li data-k="RAD51 mimetic peptides RAD51" data-letter="R"><a href="ru/rad51-mimetic-peptides.ru.html">RAD51 mimetic peptides</a></li>
<li data-k="Raf inhibitory peptides Raf-пептиды" data-letter="R"><a href="ru/raf-inhibitory-peptides.ru.html">Raf inhibitory peptides</a></li>
<li data-k="Raf mimetic peptides Raf-пептиды" data-letter="R"><a href="ru/raf-mimetic-peptides.ru.html">Raf mimetic peptides</a></li>
<li data-k="RANKL inhibitory peptides RANKL-пептиды" data-letter="R"><a href="ru/rankl-inhibitory-peptides.ru.html">RANKL inhibitory peptides</a></li>
<li data-k="Ras inhibitory peptides Ras-пептиды" data-letter="R"><a href="ru/ras-inhibitory-peptides.ru.html">Ras inhibitory peptides</a></li>
<li data-k="Ras mimetic peptides Ras-пептиды" data-letter="R"><a href="ru/ras-mimetic-peptides.ru.html">Ras mimetic peptides</a></li>
<li data-k="RB1 mimetic peptides RB1-пептиды" data-letter="R"><a href="ru/rb1-mimetic-peptides.ru.html">RB1 mimetic peptides</a></li>
<li data-k="RECQL4 mimetic peptides RECQL4 – пептиды" data-letter="R"><a href="ru/recql4-mimetic-peptides.ru.html">RECQL4 mimetic peptides</a></li>
<li data-k="Relaxin-2 Релаксин-2" data-letter="R"><a href="ru/relaxin-2.ru.html">Relaxin-2</a></li>
<li data-k="Relaxin-3 Релаксин-3" data-letter="R"><a href="ru/relaxin-3.ru.html">Relaxin-3</a></li>
<li data-k="RET inhibitory peptides RET-пептиды" data-letter="R"><a href="ru/ret-inhibitory-peptides.ru.html">RET inhibitory peptides</a></li>
<li data-k="RET mimetic peptides RET-пептиды" data-letter="R"><a href="ru/ret-mimetic-peptides.ru.html">RET mimetic peptides</a></li>
<li data-k="Retatrutide Ретратрутид" data-letter="R"><a href="ru/retatrutide.ru.html">Retatrutide</a></li>
<li data-k="Retinol Binding Protein 4 (RBP4) RBP4" data-letter="R"><a href="ru/retinol-binding-protein-4-rbp4.ru.html">Retinol Binding Protein 4 (RBP4)</a></li>
<li data-k="Rice-derived peptides Рисовые пептиды" data-letter="R"><a href="ru/rice-derived-peptides.ru.html">Rice-derived peptides</a></li>
<li data-k="RIG-I agonist peptides RIG-I" data-letter="R"><a href="ru/rig-i-agonist-peptides.ru.html">RIG-I agonist peptides</a></li>
<li data-k="Rigin (Palmitoyl Tetrapeptide-7) Пептид" data-letter="R"><a href="ru/rigin-palmitoyl-tetrapeptide-7.ru.html">Rigin (Palmitoyl Tetrapeptide-7)</a></li>
<li data-k="RNase 7" data-letter="R"><a href="ru/rnase-7.ru.html">RNase 7</a></li>
<li data-k="ROS1 inhibitory peptides ROS1 ингибиторы" data-letter="R"><a href="ru/ros1-inhibitory-peptides.ru.html">ROS1 inhibitory peptides</a></li>
<li data-k="ROS1 mimetic peptides ROS1 пептиды" data-letter="R"><a href="ru/ros1-mimetic-peptides.ru.html">ROS1 mimetic peptides</a></li>
<li data-k="Rotifer anhydrobiosis peptides Пептиды" data-letter="R"><a href="ru/rotifer-anhydrobiosis-peptides.ru.html">Rotifer anhydrobiosis peptides</a></li>
<li data-k="Rougheye rockfish longevity peptides Пептиды долголетия" data-letter="R"><a href="ru/rougheye-rockfish-longevity-peptides.ru.html">Rougheye rockfish longevity peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="S"><h3 id="l-S">S</h3>
<ul>
<li data-k="S6K inhibitory peptides S6K" data-letter="S"><a href="ru/s6k-inhibitory-peptides.ru.html">S6K inhibitory peptides</a></li>
<li data-k="S6K mimetic peptides S6K пептиды" data-letter="S"><a href="ru/s6k-mimetic-peptides.ru.html">S6K mimetic peptides</a></li>
<li data-k="Salamander limb regeneration peptides пептиды регенерации" data-letter="S"><a href="ru/salamander-limb-regeneration-peptides.ru.html">Salamander limb regeneration peptides</a></li>
<li data-k="Sauvagine Саувагин" data-letter="S"><a href="ru/sauvagine.ru.html">Sauvagine</a></li>
<li data-k="Sclerostin inhibitory peptides Склеростин" data-letter="S"><a href="ru/sclerostin-inhibitory-peptides.ru.html">Sclerostin inhibitory peptides</a></li>
<li data-k="Scorpion venom peptides Скорпионный яд" data-letter="S"><a href="ru/scorpion-venom-peptides.ru.html">Scorpion venom peptides</a></li>
<li data-k="Secretin Секретин" data-letter="S"><a href="ru/secretin.ru.html">Secretin</a></li>
<li data-k="Selank Селанк" data-letter="S"><a href="ru/selank.ru.html">Selank</a></li>
<li data-k="Selank (heptapeptide) Селанк" data-letter="S"><a href="ru/selank-heptapeptide.ru.html">Selank (heptapeptide)</a></li>
<li data-k="Semax Семакс" data-letter="S"><a href="ru/semax.ru.html">Semax</a></li>
<li data-k="Semax (heptapeptide) Семакс" data-letter="S"><a href="ru/semax-heptapeptide.ru.html">Semax (heptapeptide)</a></li>
<li data-k="Senolytic peptides (FOXO4-DRI) FOXO4-DRI" data-letter="S"><a href="ru/senolytic-peptides-foxo4-dri.ru.html">Senolytic peptides (FOXO4-DRI)</a></li>
<li data-k="Senomorphic peptides Сеноморфины" data-letter="S"><a href="ru/senomorphic-peptides.ru.html">Senomorphic peptides</a></li>
<li data-k="Sermorelin acetate Серморелин" data-letter="S"><a href="ru/sermorelin-acetate-2.ru.html">Sermorelin acetate</a></li>
<li data-k="Sermorelin Acetate Серморелин" data-letter="S"><a href="ru/sermorelin-acetate.ru.html">Sermorelin Acetate</a></li>
<li data-k="Shark antimicrobial peptides Антибактериальные пептиды" data-letter="S"><a href="ru/shark-antimicrobial-peptides.ru.html">Shark antimicrobial peptides</a></li>
<li data-k="SHP1 inhibitory peptides SHP1-пептиды" data-letter="S"><a href="ru/shp1-inhibitory-peptides.ru.html">SHP1 inhibitory peptides</a></li>
<li data-k="SHP1 mimetic peptides SHP1-пептиды" data-letter="S"><a href="ru/shp1-mimetic-peptides.ru.html">SHP1 mimetic peptides</a></li>
<li data-k="SHP2 inhibitory peptides SHP2" data-letter="S"><a href="ru/shp2-inhibitory-peptides.ru.html">SHP2 inhibitory peptides</a></li>
<li data-k="SHP2 mimetic peptides SHP2 пептиды" data-letter="S"><a href="ru/shp2-mimetic-peptides.ru.html">SHP2 mimetic peptides</a></li>
<li data-k="Silk fibroin peptides Фиброин" data-letter="S"><a href="ru/silk-fibroin-peptides.ru.html">Silk fibroin peptides</a></li>
<li data-k="siRNA delivery peptides siRNA-пептиды" data-letter="S"><a href="ru/sirna-delivery-peptides.ru.html">siRNA delivery peptides</a></li>
<li data-k="SIRT1 activating peptides SIRT1-пептиды" data-letter="S"><a href="ru/sirt1-activating-peptides.ru.html">SIRT1 activating peptides</a></li>
<li data-k="SIRT6 activating peptides SIRT6" data-letter="S"><a href="ru/sirt6-activating-peptides.ru.html">SIRT6 activating peptides</a></li>
<li data-k="Snake venom peptides (disintegrins) Дисинтегрины" data-letter="S"><a href="ru/snake-venom-peptides-disintegrins.ru.html">Snake venom peptides (disintegrins)</a></li>
<li data-k="SNAP-8" data-letter="S"><a href="ru/snap-8.ru.html">SNAP-8</a></li>
<li data-k="Somatostatin Соматостатин" data-letter="S"><a href="ru/somatostatin.ru.html">Somatostatin</a></li>
<li data-k="SOS1 inhibitory peptides SOS1-пептиды" data-letter="S"><a href="ru/sos1-inhibitory-peptides.ru.html">SOS1 inhibitory peptides</a></li>
<li data-k="SOS1 mimetic peptides SOS1-пептиды" data-letter="S"><a href="ru/sos1-mimetic-peptides.ru.html">SOS1 mimetic peptides</a></li>
<li data-k="Soy-derived peptides (soybean peptides) Соевые пептиды" data-letter="S"><a href="ru/soy-derived-peptides-soybean-peptides.ru.html">Soy-derived peptides (soybean peptides)</a></li>
<li data-k="SP-102 (corticorelin) Кортикорелин" data-letter="S"><a href="ru/sp-102-corticorelin.ru.html">SP-102 (corticorelin)</a></li>
<li data-k="Spider venom peptides (huwentoxins) Хавентоксины" data-letter="S"><a href="ru/spider-venom-peptides-huwentoxins.ru.html">Spider venom peptides (huwentoxins)</a></li>
<li data-k="STa (heat-stable enterotoxin) STa" data-letter="S"><a href="ru/sta-heat-stable-enterotoxin.ru.html">STa (heat-stable enterotoxin)</a></li>
<li data-k="Starfish arm regeneration peptides peptides" data-letter="S"><a href="ru/starfish-arm-regeneration-peptides.ru.html">Starfish arm regeneration peptides</a></li>
<li data-k="STING agonist peptides STING-агонисты" data-letter="S"><a href="ru/sting-agonist-peptides.ru.html">STING agonist peptides</a></li>
<li data-k="Stresscopin Стресскопин" data-letter="S"><a href="ru/stresscopin.ru.html">Stresscopin</a></li>
<li data-k="Stresscopin-related peptide Stresscopin" data-letter="S"><a href="ru/stresscopin-related-peptide.ru.html">Stresscopin-related peptide</a></li>
<li data-k="Substance P Субстанция P" data-letter="S"><a href="ru/substance-p.ru.html">Substance P</a></li>
<li data-k="Syn-ake" data-letter="S"><a href="ru/syn-ake.ru.html">Syn-ake</a></li>
</ul></div>
<div class="ed-group" data-letter="T"><h3 id="l-T">T</h3>
<ul>
<li data-k="Tadpole tail regeneration peptides Регенерация" data-letter="T"><a href="ru/tadpole-tail-regeneration-peptides.ru.html">Tadpole tail regeneration peptides</a></li>
<li data-k="Tardigrade (water bear) desiccation resistance peptides Пептиды устойчивости" data-letter="T"><a href="ru/tardigrade-water-bear-desiccation-resistance-peptides.ru.html">Tardigrade (water bear) desiccation resistance peptides</a></li>
<li data-k="Tenatoprazole (пептидоподобный) Тенатопразол" data-letter="T"><a href="ru/tenatoprazole-peptide-like.ru.html">Tenatoprazole (пептидоподобный)</a></li>
<li data-k="Teriparatide Терипаратид" data-letter="T"><a href="ru/teriparatide.ru.html">Teriparatide</a></li>
<li data-k="Terlipressin Терлипрессин" data-letter="T"><a href="ru/terlipressin.ru.html">Terlipressin</a></li>
<li data-k="Tesamorelin acetate Tesamorelin" data-letter="T"><a href="ru/tesamorelin-acetate.ru.html">Tesamorelin acetate</a></li>
<li data-k="Tetracosactide (ACTH 1-24) ACTH" data-letter="T"><a href="ru/tetracosactide-acth-1-24.ru.html">Tetracosactide (ACTH 1-24)</a></li>
<li data-k="Thermosensitive peptides Термочувствительные пептиды" data-letter="T"><a href="ru/thermosensitive-peptides.ru.html">Thermosensitive peptides</a></li>
<li data-k="Thrombopoietin mimetic peptides Тромбопоэтины" data-letter="T"><a href="ru/thrombopoietin-mimetic-peptides.ru.html">Thrombopoietin mimetic peptides</a></li>
<li data-k="Thymopentin Тимопентин" data-letter="T"><a href="ru/thymopentin.ru.html">Thymopentin</a></li>
<li data-k="Thymosin α1 acetate Тимозин α1" data-letter="T"><a href="ru/thymosin-1-acetate.ru.html">Thymosin α1 acetate</a></li>
<li data-k="Thymosin β4 acetate Тимозин β4" data-letter="T"><a href="ru/thymosin-4-acetate.ru.html">Thymosin β4 acetate</a></li>
<li data-k="Thymulin (facteur thymique sérique) Тимулин" data-letter="T"><a href="ru/thymulin-facteur-thymique-serique.ru.html">Thymulin (facteur thymique sérique)</a></li>
<li data-k="TIGIT blocking peptides TIGIT" data-letter="T"><a href="ru/tigit-blocking-peptides.ru.html">TIGIT blocking peptides</a></li>
<li data-k="TIM-3 blocking peptides TIM-3" data-letter="T"><a href="ru/tim-3-blocking-peptides.ru.html">TIM-3 blocking peptides</a></li>
<li data-k="Tirzepatide" data-letter="T"><a href="ru/tirzepatide.ru.html">Tirzepatide</a></li>
<li data-k="TLR agonist peptides (TLR2, TLR4, TLR7/8, TLR9) TLR-агонисты" data-letter="T"><a href="ru/tlr-agonist-peptides-tlr2-tlr4-tlr7-8-tlr9.ru.html">TLR agonist peptides (TLR2, TLR4, TLR7/8, TLR9)</a></li>
<li data-k="Toad skin peptides (buforin) Буфорин" data-letter="T"><a href="ru/toad-skin-peptides-buforin.ru.html">Toad skin peptides (buforin)</a></li>
<li data-k="Tolerogenic peptides Толерогенные пептиды" data-letter="T"><a href="ru/tolerogenic-peptides.ru.html">Tolerogenic peptides</a></li>
<li data-k="Triptorelin Трипторелин" data-letter="T"><a href="ru/triptorelin.ru.html">Triptorelin</a></li>
<li data-k="Tuftsin Туфцин" data-letter="T"><a href="ru/tuftsin.ru.html">Tuftsin</a></li>
<li data-k="Tumor-associated antigen peptides Антигены" data-letter="T"><a href="ru/tumor-associated-antigen-peptides.ru.html">Tumor-associated antigen peptides</a></li>
<li data-k="Tumor-specific antigen peptides Антигены" data-letter="T"><a href="ru/tumor-specific-antigen-peptides.ru.html">Tumor-specific antigen peptides</a></li>
<li data-k="Turritopsis dohrnii (immortal jellyfish) peptides Immortal jellyfish" data-letter="T"><a href="ru/turritopsis-dohrnii-immortal-jellyfish-peptides.ru.html">Turritopsis dohrnii (immortal jellyfish) peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="U"><h3 id="l-U">U</h3>
<ul>
<li data-k="Urocortin 1 Урокортин-1" data-letter="U"><a href="ru/urocortin-1.ru.html">Urocortin 1</a></li>
<li data-k="Urocortin 2 Урокортин-2" data-letter="U"><a href="ru/urocortin-2.ru.html">Urocortin 2</a></li>
<li data-k="Urocortin 3" data-letter="U"><a href="ru/urocortin-3.ru.html">Urocortin 3</a></li>
<li data-k="Urodilatin Уродилатин" data-letter="U"><a href="ru/urodilatin.ru.html">Urodilatin</a></li>
<li data-k="Uroguanylin Урогуанилин" data-letter="U"><a href="ru/uroguanylin.ru.html">Uroguanylin</a></li>
<li data-k="Urotensin II Уротензин II" data-letter="U"><a href="ru/urotensin-ii.ru.html">Urotensin II</a></li>
<li data-k="Urotensin II-related peptide Urotensin II" data-letter="U"><a href="ru/urotensin-ii-related-peptide.ru.html">Urotensin II-related peptide</a></li>
</ul></div>
<div class="ed-group" data-letter="V"><h3 id="l-V">V</h3>
<ul>
<li data-k="Vapreotide Соматостатин" data-letter="V"><a href="ru/vapreotide.ru.html">Vapreotide</a></li>
<li data-k="Vasoactive Intestinal Peptide (VIP) VIP" data-letter="V"><a href="ru/vasoactive-intestinal-peptide-vip.ru.html">Vasoactive Intestinal Peptide (VIP)</a></li>
<li data-k="Vaspin Vaspin – адипокин" data-letter="V"><a href="ru/vaspin.ru.html">Vaspin</a></li>
<li data-k="VEGF inhibitory peptides VEGF-пептиды" data-letter="V"><a href="ru/vegf-inhibitory-peptides.ru.html">VEGF inhibitory peptides</a></li>
<li data-k="VEGF mimetic peptides VEGF-пептиды" data-letter="V"><a href="ru/vegf-mimetic-peptides.ru.html">VEGF mimetic peptides</a></li>
<li data-k="VEGFR inhibitory peptides VEGFR" data-letter="V"><a href="ru/vegfr-inhibitory-peptides.ru.html">VEGFR inhibitory peptides</a></li>
<li data-k="VEGFR mimetic peptides VEGFR-пептиды" data-letter="V"><a href="ru/vegfr-mimetic-peptides.ru.html">VEGFR mimetic peptides</a></li>
<li data-k="Vilon (dipeptide) Дипептид" data-letter="V"><a href="ru/vilon-dipeptide.ru.html">Vilon (dipeptide)</a></li>
<li data-k="VIP (Vasoactive Intestinal Peptide) VIP" data-letter="V"><a href="ru/vip-vasoactive-intestinal-peptide.ru.html">VIP (Vasoactive Intestinal Peptide)</a></li>
<li data-k="Viral antigen peptides Вирусные пептиды" data-letter="V"><a href="ru/viral-antigen-peptides.ru.html">Viral antigen peptides</a></li>
<li data-k="Viral mimicry peptides Пептиды" data-letter="V"><a href="ru/viral-mimicry-peptides.ru.html">Viral mimicry peptides</a></li>
<li data-k="Visfatin Висфатин" data-letter="V"><a href="ru/visfatin.ru.html">Visfatin</a></li>
<li data-k="VISTA blocking peptides VISTA" data-letter="V"><a href="ru/vista-blocking-peptides.ru.html">VISTA blocking peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="W"><h3 id="l-W">W</h3>
<ul>
<li data-k="Wee1 inhibitory peptides Wee1 ингибиторы" data-letter="W"><a href="ru/wee1-inhibitory-peptides.ru.html">Wee1 inhibitory peptides</a></li>
<li data-k="Wee1 mimetic peptides Wee1-пептиды" data-letter="W"><a href="ru/wee1-mimetic-peptides.ru.html">Wee1 mimetic peptides</a></li>
<li data-k="Whale antimicrobial peptides Антибактериальные пептиды" data-letter="W"><a href="ru/whale-antimicrobial-peptides.ru.html">Whale antimicrobial peptides</a></li>
<li data-k="Whey-derived peptides Whey-пептиды" data-letter="W"><a href="ru/whey-derived-peptides.ru.html">Whey-derived peptides</a></li>
<li data-k="WRN mimetic peptides WRN-пептиды" data-letter="W"><a href="ru/wrn-mimetic-peptides.ru.html">WRN mimetic peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="X"><h3 id="l-X">X</h3>
<ul>
<li data-k="XPA mimetic peptides XPA-пептиды" data-letter="X"><a href="ru/xpa-mimetic-peptides.ru.html">XPA mimetic peptides</a></li>
<li data-k="XPC mimetic peptides XPC пептиды" data-letter="X"><a href="ru/xpc-mimetic-peptides.ru.html">XPC mimetic peptides</a></li>
<li data-k="XRCC1 mimetic peptides XRCC1 – пептиды" data-letter="X"><a href="ru/xrcc1-mimetic-peptides.ru.html">XRCC1 mimetic peptides</a></li>
<li data-k="XRCC4 mimetic peptides XRCC4" data-letter="X"><a href="ru/xrcc4-mimetic-peptides.ru.html">XRCC4 mimetic peptides</a></li>
<li data-k="XRCC5 (Ku80) mimetic peptides Ku80" data-letter="X"><a href="ru/xrcc5-ku80-mimetic-peptides.ru.html">XRCC5 (Ku80) mimetic peptides</a></li>
<li data-k="XRCC6 (Ku70) mimetic peptides Ku70" data-letter="X"><a href="ru/xrcc6-ku70-mimetic-peptides.ru.html">XRCC6 (Ku70) mimetic peptides</a></li>
</ul></div>
<div class="ed-group" data-letter="Z"><h3 id="l-Z">Z</h3>
<ul>
<li data-k="Zebrafish heart regeneration peptides пептиды регенерации" data-letter="Z"><a href="ru/zebrafish-heart-regeneration-peptides.ru.html">Zebrafish heart regeneration peptides</a></li>
<li data-k="Ziconotide (ω-конотоксин) Ziconotide" data-letter="Z"><a href="ru/ziconotide-w-conotoxin.ru.html">Ziconotide (ω-конотоксин)</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Анализы используемые при терапии пептидом Эпиталон Epitalon Tests" data-letter="А"><a href="ru/assays-used-in-epithalon-peptide-therapy.ru.html">Анализы используемые при терапии пептидом Эпиталон</a></li>
</ul></div>
<div class="ed-group" data-letter="В"><h3 id="l-%D0%92">В</h3>
<ul>
<li data-k="Влияние ТБ-500 (Тимозина Бета-4) на онкологические процессы TB-500" data-letter="В"><a href="ru/the-effect-of-tb-500-thymosin-beta-4-on-oncological-processes.ru.html">Влияние ТБ-500 (Тимозина Бета-4) на онкологические процессы</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Калькулятор расчета количества пептидов в шприце Пептиды – расчет дозировки" data-letter="К"><a href="ru/calculator-for-calculating-the-amount-of-peptides-in-a-syringe.ru.html">Калькулятор расчета количества пептидов в шприце</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Мейтаке, Grifola frondosa Мейтаке" data-letter="М"><a href="ru/meitake-grifola-frondosa.ru.html">Мейтаке, Grifola frondosa</a></li>
<li data-k="Меланотан" data-letter="М"><a href="ru/melanotan.ru.html">Меланотан</a></li>
<li data-k="Мет-энкефалин (метионин-энкефалин) Мет-энкефалин" data-letter="М"><a href="ru/meth-enkephalin-methionine-enkephalin.ru.html">Мет-энкефалин (метионин-энкефалин)</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Ноотропные пептиды. Описание. Nootropic Peptides" data-letter="Н"><a href="ru/nootropic-peptides-description.ru.html">Ноотропные пептиды. Описание.</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Онкогенный риск пептида IGF-1 IGF-1" data-letter="О"><a href="ru/oncogenic-risk-of-igf-1-peptide.ru.html">Онкогенный риск пептида IGF-1</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Пептид B7-33 B7-33" data-letter="П"><a href="ru/peptide-b7-33.ru.html">Пептид B7-33</a></li>
<li data-k="Пептид BPC-157 BPC-157" data-letter="П"><a href="ru/bpc-157-peptide.ru.html">Пептид BPC-157</a></li>
<li data-k="Пептид CJC-1295 CJC-1295" data-letter="П"><a href="ru/the-cjc-1295-peptide.ru.html">Пептид CJC-1295</a></li>
<li data-k="Пептид GHK-Cu описание GHK-Cu" data-letter="П"><a href="ru/ghk-cu-peptide-description.ru.html">Пептид GHK-Cu описание</a></li>
<li data-k="Пептид GHRP-2 GHRP-2" data-letter="П"><a href="ru/ghrp-2-peptide.ru.html">Пептид GHRP-2</a></li>
<li data-k="Пептид GHRP-6 GHRP-6" data-letter="П"><a href="ru/ghrp-6-peptide.ru.html">Пептид GHRP-6</a></li>
<li data-k="Пептид HGH 176-191 HGH 176-191" data-letter="П"><a href="ru/peptide-hgh-176-191.ru.html">Пептид HGH 176-191</a></li>
<li data-k="Пептид JDF-11 JDF-11" data-letter="П"><a href="ru/the-jdf-11-peptide.ru.html">Пептид JDF-11</a></li>
<li data-k="Пептид PEGMGF (Пегилированный Mechano Growth Factor) PEGMGF" data-letter="П"><a href="ru/pegmgf-peptide-pegylated-mechano-growth-factor.ru.html">Пептид PEGMGF (Пегилированный Mechano Growth Factor)</a></li>
<li data-k="Пептид SLU-PP-332 SLU-PP-332" data-letter="П"><a href="ru/peptide-slu-pp-332.ru.html">Пептид SLU-PP-332</a></li>
<li data-k="Пептид SS-31 SS-31" data-letter="П"><a href="ru/ss-31-peptide.ru.html">Пептид SS-31</a></li>
<li data-k="Пептид TB-500 TB-500" data-letter="П"><a href="ru/tb-500-peptide.ru.html">Пептид TB-500</a></li>
<li data-k="Пептид Кегрилентайд (Cagrilintide) Cagrilintide" data-letter="П"><a href="ru/peptide-kegrilentide-cagrilintide.ru.html">Пептид Кегрилентайд (Cagrilintide)</a></li>
<li data-k="Пептид Тимозин альфа 1 Thymosin Alpha-1" data-letter="П"><a href="ru/peptide-thymosin-alpha-1.ru.html">Пептид Тимозин альфа 1</a></li>
<li data-k="Пептид Тимозин-β4 (ТБ-500) TB-500" data-letter="П"><a href="ru/peptide-thymosin-4-tb-500.ru.html">Пептид Тимозин-β4 (ТБ-500)</a></li>
<li data-k="Пептидные блокаторы голода Appetite Blockers" data-letter="П"><a href="ru/peptide-hunger-blockers.ru.html">Пептидные блокаторы голода</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Семаглютид" data-letter="С"><a href="ru/semaglutide.ru.html">Семаглютид</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Тезаморелин синтетический аналог гормона GHRH. Тезаморелин" data-letter="Т"><a href="ru/thesamorelin-is-a-synthetic-analogue-of-the-hormone-ghrh.ru.html">Тезаморелин синтетический аналог гормона GHRH.</a></li>
<li data-k="Тималин" data-letter="Т"><a href="ru/thymalin.ru.html">Тималин</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Фоллистатин Follistatin" data-letter="Ф"><a href="ru/follistatin.ru.html">Фоллистатин</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Эпиталон и N-Acetyl Epitalon Amidate Эпиталон" data-letter="Э"><a href="ru/epitalon-and-n-acetyl-epitalon-amidate.ru.html">Эпиталон и N-Acetyl Epitalon Amidate</a></li>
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
