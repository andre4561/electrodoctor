---
title: БАДы — Электродоктор Генетер
---

<div class="ed-head">
  <h1>БАДы</h1>
  <p class="ed-lead">152 статьи</p>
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
<div class="ed-abc"><span>A</span><button type="button" class="ed-abc-btn" data-letter="B">B</button><span>C</span><button type="button" class="ed-abc-btn" data-letter="D">D</button><span>E</span><span>F</span><span>G</span><span>H</span><span>I</span><span>J</span><span>K</span><button type="button" class="ed-abc-btn" data-letter="L">L</button><span>M</span><span>N</span><span>O</span><span>P</span><span>Q</span><span>R</span><button type="button" class="ed-abc-btn" data-letter="S">S</button><span>T</span><span>U</span><span>V</span><span>W</span><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><button type="button" class="ed-abc-btn" data-letter="В">В</button><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><button type="button" class="ed-abc-btn" data-letter="Д">Д</button><span>Е</span><button type="button" class="ed-abc-btn" data-letter="Ж">Ж</button><button type="button" class="ed-abc-btn" data-letter="З">З</button><button type="button" class="ed-abc-btn" data-letter="И">И</button><button type="button" class="ed-abc-btn" data-letter="Й">Й</button><button type="button" class="ed-abc-btn" data-letter="К">К</button><button type="button" class="ed-abc-btn" data-letter="Л">Л</button><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><button type="button" class="ed-abc-btn" data-letter="Р">Р</button><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><span>У</span><button type="button" class="ed-abc-btn" data-letter="Ф">Ф</button><button type="button" class="ed-abc-btn" data-letter="Х">Х</button><button type="button" class="ed-abc-btn" data-letter="Ц">Ц</button><button type="button" class="ed-abc-btn" data-letter="Ч">Ч</button><button type="button" class="ed-abc-btn" data-letter="Ш">Ш</button><span>Щ</span><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="#"><h3 id="l-num">#</h3>
<ul>
<li data-k="5-HTP" data-letter="#"><a href="ru/5-htp.ru.html">5-HTP</a></li>
</ul></div>
<div class="ed-group" data-letter="B"><h3 id="l-B">B</h3>
<ul>
<li data-k="BAM15 микромолекула BAM15" data-letter="B"><a href="ru/bam15-micromolecule.ru.html">BAM15 микромолекула</a></li>
</ul></div>
<div class="ed-group" data-letter="D"><h3 id="l-D">D</h3>
<ul>
<li data-k="DHEA" data-letter="D"><a href="ru/dhea.ru.html">DHEA</a></li>
</ul></div>
<div class="ed-group" data-letter="L"><h3 id="l-L">L</h3>
<ul>
<li data-k="L-Аргинин L-Arginine" data-letter="L"><a href="ru/l-arginine.ru.html">L-Аргинин</a></li>
<li data-k="L-Пролин L-Proline" data-letter="L"><a href="ru/l-proline.ru.html">L-Пролин</a></li>
<li data-k="L-Теанин L-Theanine" data-letter="L"><a href="ru/l-theanine.ru.html">L-Теанин</a></li>
<li data-k="L-Тирозин L-Tyrosine" data-letter="L"><a href="ru/l-tyrosine.ru.html">L-Тирозин</a></li>
<li data-k="L-Тироксин L-Thyroxine" data-letter="L"><a href="ru/l-thyroxine.ru.html">L-Тироксин</a></li>
<li data-k="L-Цистеин L-Cysteine" data-letter="L"><a href="ru/l-cysteine.ru.html">L-Цистеин</a></li>
</ul></div>
<div class="ed-group" data-letter="S"><h3 id="l-S">S</h3>
<ul>
<li data-k="S-ацетил-L-глутатион S-Acetyl-Glutathione" data-letter="S"><a href="ru/s-acetyl-l-glutathione.ru.html">S-ацетил-L-глутатион</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Агарик бразильский, Agaricus blazei" data-letter="А"><a href="ru/agaric-of-brazil-agaricus-blazei.ru.html">Агарик бразильский, Agaricus blazei</a></li>
<li data-k="Адеметионин (SAM-e) Ademetionine (SAM-e)" data-letter="А"><a href="ru/ademethionine-sam-e.ru.html">Адеметионин (SAM-e)</a></li>
<li data-k="Алоэ вера Aloe vera" data-letter="А"><a href="ru/aloe-vera.ru.html">Алоэ вера</a></li>
<li data-k="Альфа-липоевая кислота Alpha-Lipoic Acid" data-letter="А"><a href="ru/alpha-lipoic-acid.ru.html">Альфа-липоевая кислота</a></li>
<li data-k="Андростендион Androstenedione" data-letter="А"><a href="ru/androstenedione.ru.html">Андростендион</a></li>
<li data-k="Аргинин альфа-кетоглутарат Arginine AKG" data-letter="А"><a href="ru/arginine-alpha-ketoglutarate.ru.html">Аргинин альфа-кетоглутарат</a></li>
<li data-k="Аргинин аминокислота Arginine" data-letter="А"><a href="ru/arginine-is-an-amino-acid.ru.html">Аргинин аминокислота</a></li>
<li data-k="Аспарагинат магния Magnesium aspartate" data-letter="А"><a href="ru/magnesium-asparaginate.ru.html">Аспарагинат магния</a></li>
<li data-k="Астаксантин Astaxanthin" data-letter="А"><a href="ru/astaxanthin.ru.html">Астаксантин</a></li>
<li data-k="Астрагал Astragalus" data-letter="А"><a href="ru/astragalus.ru.html">Астрагал</a></li>
<li data-k="Ацетил-L-карнитин Acetyl-L-carnitine" data-letter="А"><a href="ru/acetyl-l-carnitine.ru.html">Ацетил-L-карнитин</a></li>
<li data-k="Ашваганда Ashwagandha" data-letter="А"><a href="ru/ashwagandha.ru.html">Ашваганда</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Берберин Berberine" data-letter="Б"><a href="ru/berberine.ru.html">Берберин</a></li>
<li data-k="Бета-глюканы Beta-glucans" data-letter="Б"><a href="ru/beta-glucans.ru.html">Бета-глюканы</a></li>
<li data-k="Биотин (В7) Biotin (B7)" data-letter="Б"><a href="ru/biotin-b7.ru.html">Биотин (В7)</a></li>
<li data-k="Бисглицинат железа Iron bisglycinate" data-letter="Б"><a href="ru/iron-bisglycinate.ru.html">Бисглицинат железа</a></li>
<li data-k="Бор Bor" data-letter="Б"><a href="ru/boron.ru.html">Бор</a></li>
<li data-k="Боровая матка False Unicorn Root" data-letter="Б"><a href="ru/the-borovaya-uterus.ru.html">Боровая матка</a></li>
<li data-k="Бромелаин Bromelain" data-letter="Б"><a href="ru/bromelain.ru.html">Бромелаин</a></li>
<li data-k="Брусника Lingonberry" data-letter="Б"><a href="ru/lingonberry.ru.html">Брусника</a></li>
</ul></div>
<div class="ed-group" data-letter="В"><h3 id="l-%D0%92">В</h3>
<ul>
<li data-k="Валериана Valerian" data-letter="В"><a href="ru/valerian.ru.html">Валериана</a></li>
<li data-k="Витамин D3 Vitamin D3" data-letter="В"><a href="ru/vitamin-d3.ru.html">Витамин D3</a></li>
<li data-k="Витамин В12 Витамин B12" data-letter="В"><a href="ru/vitamin-b12.ru.html">Витамин В12</a></li>
<li data-k="Витамин С Vitamin C" data-letter="В"><a href="ru/vitamin-c.ru.html">Витамин С</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="ГАМК GABA" data-letter="Г"><a href="ru/gaba.ru.html">ГАМК</a></li>
<li data-k="Гесперидин Hesperidin" data-letter="Г"><a href="ru/hesperidin.ru.html">Гесперидин</a></li>
<li data-k="Гинкго билоба Ginkgo biloba" data-letter="Г"><a href="ru/ginkgo-biloba.ru.html">Гинкго билоба</a></li>
<li data-k="Глицерофосфат кальция Calcium glycerophosphate" data-letter="Г"><a href="ru/calcium-glycerophosphate.ru.html">Глицерофосфат кальция</a></li>
<li data-k="Глицин Glycine" data-letter="Г"><a href="ru/glycine.ru.html">Глицин</a></li>
<li data-k="Глицинат магния Magnesium glycinate" data-letter="Г"><a href="ru/magnesium-glycinate.ru.html">Глицинат магния</a></li>
<li data-k="Глутатион Glutathione" data-letter="Г"><a href="ru/glutathione.ru.html">Глутатион</a></li>
<li data-k="Глюкозамин Glucosamine" data-letter="Г"><a href="ru/glucosamine.ru.html">Глюкозамин</a></li>
<li data-k="Гормон роста Growth hormone" data-letter="Г"><a href="ru/growth-hormone.ru.html">Гормон роста</a></li>
</ul></div>
<div class="ed-group" data-letter="Д"><h3 id="l-%D0%94">Д</h3>
<ul>
<li data-k="Допамин Dopamine" data-letter="Д"><a href="ru/dopamine.ru.html">Допамин</a></li>
<li data-k="Дягиль Dyagil" data-letter="Д"><a href="ru/angelica.ru.html">Дягиль</a></li>
</ul></div>
<div class="ed-group" data-letter="Ж"><h3 id="l-%D0%96">Ж</h3>
<ul>
<li data-k="Железо Iron" data-letter="Ж"><a href="ru/iron.ru.html">Железо</a></li>
<li data-k="Женьшень Ginseng" data-letter="Ж"><a href="ru/ginseng.ru.html">Женьшень</a></li>
</ul></div>
<div class="ed-group" data-letter="З"><h3 id="l-%D0%97">З</h3>
<ul>
<li data-k="Зверобой" data-letter="З"><a href="ru/st-john-s-wort.ru.html">Зверобой</a></li>
<li data-k="Зеаксантин Zeaxanthin" data-letter="З"><a href="ru/zeaxanthin.ru.html">Зеаксантин</a></li>
</ul></div>
<div class="ed-group" data-letter="И"><h3 id="l-%D0%98">И</h3>
<ul>
<li data-k="Изофлавоны Сои Isoflavones" data-letter="И"><a href="ru/soy-isoflavones.ru.html">Изофлавоны Сои</a></li>
<li data-k="Имбирь Ginger" data-letter="И"><a href="ru/ginger.ru.html">Имбирь</a></li>
<li data-k="Инозитол (В8) Inositol (B8)" data-letter="И"><a href="ru/inositol-b8.ru.html">Инозитол (В8)</a></li>
<li data-k="Инулин Inulin" data-letter="И"><a href="ru/inulin.ru.html">Инулин</a></li>
</ul></div>
<div class="ed-group" data-letter="Й"><h3 id="l-%D0%99">Й</h3>
<ul>
<li data-k="Йод Iodine" data-letter="Й"><a href="ru/iodine.ru.html">Йод</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Казеин Casein" data-letter="К"><a href="ru/casein.ru.html">Казеин</a></li>
<li data-k="Календула Calendula" data-letter="К"><a href="ru/calendula.ru.html">Календула</a></li>
<li data-k="Калий Potassium" data-letter="К"><a href="ru/potassium.ru.html">Калий</a></li>
<li data-k="Кальций Calcium" data-letter="К"><a href="ru/calcium.ru.html">Кальций</a></li>
<li data-k="Кверцетин Quercetin" data-letter="К"><a href="ru/quercetin.ru.html">Кверцетин</a></li>
<li data-k="Клопогон Cimicifuga" data-letter="К"><a href="ru/bedbug.ru.html">Клопогон</a></li>
<li data-k="Клюква Cranberry" data-letter="К"><a href="ru/cranberry.ru.html">Клюква</a></li>
<li data-k="Коллаген Collagen" data-letter="К"><a href="ru/collagen.ru.html">Коллаген</a></li>
<li data-k="Кора ивы Willow bark" data-letter="К"><a href="ru/willow-bark.ru.html">Кора ивы</a></li>
<li data-k="Кора крушины Buckthorn bark" data-letter="К"><a href="ru/buckthorn-bark.ru.html">Кора крушины</a></li>
<li data-k="Кордицепс, Cordyceps sinensis/militaris" data-letter="К"><a href="ru/cordyceps-cordyceps-sinensis-militaris.ru.html">Кордицепс, Cordyceps sinensis/militaris</a></li>
<li data-k="Коэнзим Q10 Coenzyme Q10" data-letter="К"><a href="ru/coenzyme-q10.ru.html">Коэнзим Q10</a></li>
<li data-k="Красная щетка Red Brush" data-letter="К"><a href="ru/the-red-brush.ru.html">Красная щетка</a></li>
<li data-k="Креатин Creatine" data-letter="К"><a href="ru/creatine.ru.html">Креатин</a></li>
<li data-k="Кремний Silicon" data-letter="К"><a href="ru/silicon.ru.html">Кремний</a></li>
<li data-k="Кудзу Kudzu" data-letter="К"><a href="ru/kudzu.ru.html">Кудзу</a></li>
<li data-k="Куркумин Curcumin" data-letter="К"><a href="ru/curcumin.ru.html">Куркумин</a></li>
</ul></div>
<div class="ed-group" data-letter="Л"><h3 id="l-%D0%9B">Л</h3>
<ul>
<li data-k="Лактоферрин Lactoferrin" data-letter="Л"><a href="ru/lactoferrin.ru.html">Лактоферрин</a></li>
<li data-k="Левзея Leuzea" data-letter="Л"><a href="ru/levzey.ru.html">Левзея</a></li>
<li data-k="Лимонник Schisandra" data-letter="Л"><a href="ru/lemongrass.ru.html">Лимонник</a></li>
<li data-k="Литий Lithium" data-letter="Л"><a href="ru/lithium.ru.html">Литий</a></li>
<li data-k="Лумброкиназа Lumbrokinase" data-letter="Л"><a href="ru/lumbrokinase.ru.html">Лумброкиназа</a></li>
<li data-k="Львиная грива, Hericium erinaceus" data-letter="Л"><a href="ru/lion-s-mane-hericium-erinaceus.ru.html">Львиная грива, Hericium erinaceus</a></li>
<li data-k="Лютеин Lutein" data-letter="Л"><a href="ru/lutein.ru.html">Лютеин</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Малат магния Magnesium malate" data-letter="М"><a href="ru/magnesium-malate.ru.html">Малат магния</a></li>
<li data-k="Марганец Manganese" data-letter="М"><a href="ru/manganese.ru.html">Марганец</a></li>
<li data-k="Маточное молочко Royal jelly" data-letter="М"><a href="ru/royal-jelly.ru.html">Маточное молочко</a></li>
<li data-k="Мед манука Manuka honey" data-letter="М"><a href="ru/manuka-honey.ru.html">Мед манука</a></li>
<li data-k="Медь Copper" data-letter="М"><a href="ru/copper.ru.html">Медь</a></li>
<li data-k="Мелатонин" data-letter="М"><a href="ru/melatonin.ru.html">Мелатонин</a></li>
<li data-k="Метиленовый синий (МС) Methylene Blue" data-letter="М"><a href="ru/methylene-blue-ms.ru.html">Метиленовый синий (МС)</a></li>
<li data-k="Молибден Molybdenum" data-letter="М"><a href="ru/molybdenum.ru.html">Молибден</a></li>
<li data-k="Мята перечная Peppermint" data-letter="М"><a href="ru/peppermint.ru.html">Мята перечная</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Наттокиназа Nattokinase" data-letter="Н"><a href="ru/nattokinase.ru.html">Наттокиназа</a></li>
<li data-k="Ниацин Niacin" data-letter="Н"><a href="ru/niacin.ru.html">Ниацин</a></li>
<li data-k="Никотинамид Nicotinamide" data-letter="Н"><a href="ru/nicotinamide.ru.html">Никотинамид</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Омега-3" data-letter="О"><a href="ru/omega-3.ru.html">Омега-3</a></li>
<li data-k="Орнитин Ornithine" data-letter="О"><a href="ru/ornithine.ru.html">Орнитин</a></li>
<li data-k="Оротат калия Potassium orotate" data-letter="О"><a href="ru/potassium-orotate.ru.html">Оротат калия</a></li>
<li data-k="Оротат лития Lithium orotate" data-letter="О"><a href="ru/lithium-orotate.ru.html">Оротат лития</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="ПАБК (В10) VBD (B10)" data-letter="П"><a href="ru/paba-b10.ru.html">ПАБК (В10)</a></li>
<li data-k="Пантотеновая кислота (В5) Pantothenic Acid (B5)" data-letter="П"><a href="ru/pantothenic-acid-b5.ru.html">Пантотеновая кислота (В5)</a></li>
<li data-k="Папаин Papain" data-letter="П"><a href="ru/papain.ru.html">Папаин</a></li>
<li data-k="Перга Pollen" data-letter="П"><a href="ru/perga.ru.html">Перга</a></li>
<li data-k="Пиколинат хрома Chromium picolinate" data-letter="П"><a href="ru/chromium-picolinate.ru.html">Пиколинат хрома</a></li>
<li data-k="Пиколинат цинка Zinc Picolinate" data-letter="П"><a href="ru/zinc-picolinate.ru.html">Пиколинат цинка</a></li>
<li data-k="Пория китайская, Poria cocos" data-letter="П"><a href="ru/poria-chinaia-poria-cocos.ru.html">Пория китайская, Poria cocos</a></li>
<li data-k="Прамирацетам" data-letter="П"><a href="ru/pramiracetam.ru.html">Прамирацетам</a></li>
<li data-k="Прегненолон Pregnenolone" data-letter="П"><a href="ru/pregnenolone.ru.html">Прегненолон</a></li>
<li data-k="Пробиотики (лактобактерии) Probiotics (Lactobacilli)" data-letter="П"><a href="ru/probiotics-lactobacilli.ru.html">Пробиотики (лактобактерии)</a></li>
<li data-k="Прополис Propolis" data-letter="П"><a href="ru/propolis.ru.html">Прополис</a></li>
<li data-k="Пустырник Motherwort" data-letter="П"><a href="ru/motherwort.ru.html">Пустырник</a></li>
<li data-k="Пуэрария Pueraria" data-letter="П"><a href="ru/pueraria.ru.html">Пуэрария</a></li>
</ul></div>
<div class="ed-group" data-letter="Р"><h3 id="l-%D0%A0">Р</h3>
<ul>
<li data-k="Расторопша (силимарин) Milk Thistle (Silymarin)" data-letter="Р"><a href="ru/milk-thistle-silymarin.ru.html">Расторопша (силимарин)</a></li>
<li data-k="Ресвератрол Resveratrol" data-letter="Р"><a href="ru/resveratrol.ru.html">Ресвератрол</a></li>
<li data-k="Родиола розовая Rhodiola rosea" data-letter="Р"><a href="ru/rhodiola-rosea.ru.html">Родиола розовая</a></li>
<li data-k="Розмариновая кислота - против гликирования Rosmarinic Acid" data-letter="Р"><a href="ru/rosmarinic-acid-against-glycation.ru.html">Розмариновая кислота - против гликирования</a></li>
<li data-k="Ромашка Chamomile" data-letter="Р"><a href="ru/chamomile.ru.html">Ромашка</a></li>
<li data-k="Рутин Rutin" data-letter="Р"><a href="ru/routine.ru.html">Рутин</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Селен Selenium" data-letter="С"><a href="ru/selenium.ru.html">Селен</a></li>
<li data-k="Сенна Senna" data-letter="С"><a href="ru/senna.ru.html">Сенна</a></li>
<li data-k="Сера (МСМ) Sulfur (MSM)" data-letter="С"><a href="ru/sulfur-msm.ru.html">Сера (МСМ)</a></li>
<li data-k="Серотонин Serotonin" data-letter="С"><a href="ru/serotonin.ru.html">Серотонин</a></li>
<li data-k="Серрапептаза Serrapeptase" data-letter="С"><a href="ru/serrapeptase.ru.html">Серрапептаза</a></li>
<li data-k="Солодка Licorice" data-letter="С"><a href="ru/licorice.ru.html">Солодка</a></li>
<li data-k="Спирулина Spirulina" data-letter="С"><a href="ru/spirulina.ru.html">Спирулина</a></li>
<li data-k="Сульфат железа Iron sulfate" data-letter="С"><a href="ru/iron-sulfate.ru.html">Сульфат железа</a></li>
<li data-k="Сульфат цинка Zinc sulfate" data-letter="С"><a href="ru/zinc-sulfate.ru.html">Сульфат цинка</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Таурат магния Torah of Magnesium" data-letter="Т"><a href="ru/magnesium-taurate.ru.html">Таурат магния</a></li>
<li data-k="Таурин Taurine" data-letter="Т"><a href="ru/taurine.ru.html">Таурин</a></li>
<li data-k="Тремелла, Tremella fuciformis" data-letter="Т"><a href="ru/tremella-tremella-fuciformis.ru.html">Тремелла, Tremella fuciformis</a></li>
<li data-k="Треонат магния Magnesium Threonate" data-letter="Т"><a href="ru/magnesium-threonate.ru.html">Треонат магния</a></li>
<li data-k="Триптофан Tryptophan" data-letter="Т"><a href="ru/tryptophan.ru.html">Триптофан</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Фибринолитики - Природные и Фармакологические Fibrinolytics" data-letter="Ф"><a href="ru/fibrinolytics-natural-and-pharmacological.ru.html">Фибринолитики - Природные и Фармакологические</a></li>
<li data-k="Фукоидан Fucoidan" data-letter="Ф"><a href="ru/fucoidan.ru.html">Фукоидан</a></li>
<li data-k="Фумарат железа Iron fumarate" data-letter="Ф"><a href="ru/iron-fumarate.ru.html">Фумарат железа</a></li>
</ul></div>
<div class="ed-group" data-letter="Х"><h3 id="l-%D0%A5">Х</h3>
<ul>
<li data-k="Хитозан Chitosan" data-letter="Х"><a href="ru/chitosan.ru.html">Хитозан</a></li>
<li data-k="Хлорелла Chlorella" data-letter="Х"><a href="ru/chlorella.ru.html">Хлорелла</a></li>
<li data-k="Хлорофилл Chlorophyll" data-letter="Х"><a href="ru/chlorophyll.ru.html">Хлорофилл</a></li>
<li data-k="Холин (В4) Choline (B4)" data-letter="Х"><a href="ru/choline-b4.ru.html">Холин (В4)</a></li>
<li data-k="Хондроитин Chondroitin" data-letter="Х"><a href="ru/chondroitin.ru.html">Хондроитин</a></li>
<li data-k="Хром Chrome" data-letter="Х"><a href="ru/chrome.ru.html">Хром</a></li>
</ul></div>
<div class="ed-group" data-letter="Ц"><h3 id="l-%D0%A6">Ц</h3>
<ul>
<li data-k="Цитрат калия Potassium citrate" data-letter="Ц"><a href="ru/potassium-citrate.ru.html">Цитрат калия</a></li>
<li data-k="Цитрат магния Magnesium Citrate" data-letter="Ц"><a href="ru/magnesium-citrate.ru.html">Цитрат магния</a></li>
<li data-k="Цитрат цинка Zinc citrate" data-letter="Ц"><a href="ru/zinc-citrate.ru.html">Цитрат цинка</a></li>
<li data-k="Цитруллин Citrulline" data-letter="Ц"><a href="ru/citrulline.ru.html">Цитруллин</a></li>
<li data-k="Цитруллин малат Citulline Malate" data-letter="Ц"><a href="ru/citrulline-malate.ru.html">Цитруллин малат</a></li>
</ul></div>
<div class="ed-group" data-letter="Ч"><h3 id="l-%D0%A7">Ч</h3>
<ul>
<li data-k="Чага, Inonotus obliquus" data-letter="Ч"><a href="ru/chaga-inonotus-obliquus.ru.html">Чага, Inonotus obliquus</a></li>
</ul></div>
<div class="ed-group" data-letter="Ш"><h3 id="l-%D0%A8">Ш</h3>
<ul>
<li data-k="Шалфей Sage" data-letter="Ш"><a href="ru/sage.ru.html">Шалфей</a></li>
<li data-k="Шиитаке, Lentinula edodes" data-letter="Ш"><a href="ru/shiitake-lentinula-edodes.ru.html">Шиитаке, Lentinula edodes</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Экстракт виноградных косточек Grape Seed Extract" data-letter="Э"><a href="ru/grape-seed-extract.ru.html">Экстракт виноградных косточек</a></li>
<li data-k="Экстракт гарцинии Garlic extract" data-letter="Э"><a href="ru/garcinia-extract.ru.html">Экстракт гарцинии</a></li>
<li data-k="Экстракт горькой дыни Bitter Melon Extract" data-letter="Э"><a href="ru/bitter-melon-extract.ru.html">Экстракт горькой дыни</a></li>
<li data-k="Экстракт зеленого чая Green tea extract" data-letter="Э"><a href="ru/green-tea-extract.ru.html">Экстракт зеленого чая</a></li>
<li data-k="Экстракт йохимбе Yohimbe Extract" data-letter="Э"><a href="ru/yohimbe-extract.ru.html">Экстракт йохимбе</a></li>
<li data-k="Экстракт каскары Cascara extract" data-letter="Э"><a href="ru/cascara-extract.ru.html">Экстракт каскары</a></li>
<li data-k="Экстракт корицы Cinnamon Extract" data-letter="Э"><a href="ru/cinnamon-extract.ru.html">Экстракт корицы</a></li>
<li data-k="Элеутерококк Eleutherococcus" data-letter="Э"><a href="ru/eleutherococcus.ru.html">Элеутерококк</a></li>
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
