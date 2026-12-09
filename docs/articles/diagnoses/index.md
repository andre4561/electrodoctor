---
title: Диагнозы — Электродоктор Генетер
---

<div class="ed-head">
  <h1>Диагнозы</h1>
  <p class="ed-lead">734 статьи</p>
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
<div class="ed-abc"><span>A</span><span>B</span><button type="button" class="ed-abc-btn" data-letter="C">C</button><span>D</span><span>E</span><span>F</span><span>G</span><span>H</span><span>I</span><span>J</span><span>K</span><span>L</span><button type="button" class="ed-abc-btn" data-letter="M">M</button><span>N</span><span>O</span><span>P</span><span>Q</span><span>R</span><span>S</span><span>T</span><span>U</span><span>V</span><span>W</span><span>X</span><span>Y</span><span>Z</span></div>
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><button type="button" class="ed-abc-btn" data-letter="Б">Б</button><button type="button" class="ed-abc-btn" data-letter="В">В</button><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><button type="button" class="ed-abc-btn" data-letter="Д">Д</button><span>Е</span><button type="button" class="ed-abc-btn" data-letter="Ж">Ж</button><button type="button" class="ed-abc-btn" data-letter="З">З</button><button type="button" class="ed-abc-btn" data-letter="И">И</button><span>Й</span><button type="button" class="ed-abc-btn" data-letter="К">К</button><button type="button" class="ed-abc-btn" data-letter="Л">Л</button><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><button type="button" class="ed-abc-btn" data-letter="Р">Р</button><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><button type="button" class="ed-abc-btn" data-letter="У">У</button><button type="button" class="ed-abc-btn" data-letter="Ф">Ф</button><button type="button" class="ed-abc-btn" data-letter="Х">Х</button><button type="button" class="ed-abc-btn" data-letter="Ц">Ц</button><button type="button" class="ed-abc-btn" data-letter="Ч">Ч</button><button type="button" class="ed-abc-btn" data-letter="Ш">Ш</button><button type="button" class="ed-abc-btn" data-letter="Щ">Щ</button><button type="button" class="ed-abc-btn" data-letter="Э">Э</button><button type="button" class="ed-abc-btn" data-letter="Ю">Ю</button><button type="button" class="ed-abc-btn" data-letter="Я">Я</button></div>
</div>

<div id="ed-letter-hits" class="ed-letter-hits" hidden>
  <p class="ed-hits-label">Статьи по фильтру</p>
  <div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="C"><h3 id="l-C">C</h3>
<ul>
<li data-k="COVID-19 (Коронавирусная болезнь 2019 года) COVID-19 Коронавирусная болезнь 2019 года SARS-CoV-2-инфекция" data-letter="C"><a href="ru/covid-19-coronavirus-disease-of-2019.ru.html">COVID-19 (Коронавирусная болезнь 2019 года)</a></li>
</ul></div>
<div class="ed-group" data-letter="M"><h3 id="l-M">M</h3>
<ul>
<li data-k="Mpox (оспа обезьян) Mpox Оспа обезьян Monkeypox" data-letter="M"><a href="ru/mpox-monkeypox.ru.html">Mpox (оспа обезьян)</a></li>
<li data-k="MRSA-инфекция Метициллинрезистентный золотистый стафилококк MRSA МРЗС Methicillin-resistant Staphylococcus aureus" data-letter="M"><a href="ru/mrsa-infection.ru.html">MRSA-инфекция</a></li>
</ul></div>
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="Абсцесс Гнойник локализованное скопление гноя нарыв" data-letter="А"><a href="ru/abscess.ru.html">Абсцесс</a></li>
<li data-k="Абсцесс бартолиновой железы Абсцесс бартолинова протока Гнойный бартолинит" data-letter="А"><a href="ru/bartholin-gland-abscess.ru.html">Абсцесс бартолиновой железы</a></li>
<li data-k="Абсцесс молочной железы Гнойный мастит Лактационный абсцесс Подареолярный абсцесс Breast abscess" data-letter="А"><a href="ru/breast-abscess.ru.html">Абсцесс молочной железы</a></li>
<li data-k="Адгезивный капсулит плечевого сустава Замороженное плечо Адгезивный капсулит Плечелопаточный периартрит Frozen shoulder" data-letter="А"><a href="ru/adhesive-capsulitis-of-the-shoulder-joint.ru.html">Адгезивный капсулит плечевого сустава</a></li>
<li data-k="Аденома надпочечника Адренокортикальная аденома Инциденталома надпочечника Adrenal adenoma" data-letter="А"><a href="ru/adrenal-adenoma.ru.html">Аденома надпочечника</a></li>
<li data-k="Аденомиоз Внутренний эндометриоз Эндометриоз матки Adenomyosis" data-letter="А"><a href="ru/adenomyosis.ru.html">Аденомиоз</a></li>
<li data-k="Акне Акне угревая болезнь обыкновенные угри acne vulgaris" data-letter="А"><a href="ru/acne.ru.html">Акне</a></li>
<li data-k="Актинический кератоз Солнечный кератоз Сенильный кератоз Actinic keratosis AK" data-letter="А"><a href="ru/actinic-keratosis.ru.html">Актинический кератоз</a></li>
<li data-k="Алкогольная полинейропатия Алкогольная нейропатия Алкогольная полиневропатия" data-letter="А"><a href="ru/alcoholic-polyneuropathy.ru.html">Алкогольная полинейропатия</a></li>
<li data-k="Алкогольный гепатит Алкоголь-ассоциированный гепатит Острый алкогольный гепатит Alcoholic hepatitis AH" data-letter="А"><a href="ru/alcoholic-hepatitis.ru.html">Алкогольный гепатит</a></li>
<li data-k="Аллергия Аллергические реакции Анафилаксия Пищевая аллергия Лекарственная аллергия Атопия" data-letter="А"><a href="ru/allergy.ru.html">Аллергия</a></li>
<li data-k="Аллергия на латекс Гиперчувствительность к латексу латексная аллергия аллергия на натуральный каучук" data-letter="А"><a href="ru/latex-allergy.ru.html">Аллергия на латекс</a></li>
<li data-k="Амблиопия Амблиопия ленивый глаз синдром ленивого глаза" data-letter="А"><a href="ru/amblyopia.ru.html">Амблиопия</a></li>
<li data-k="Амилоидоз Амилоидоз системный амилоидоз AL-амилоидоз AA-амилоидоз ATTR-амилоидоз" data-letter="А"><a href="ru/amyloidosis.ru.html">Амилоидоз</a></li>
<li data-k="Анальная интраэпителиальная неоплазия Анальная дисплазия АИН AIN Anal intraepithelial neoplasia" data-letter="А"><a href="ru/anal-intraepithelial-neoplasia.ru.html">Анальная интраэпителиальная неоплазия</a></li>
<li data-k="Анальная трещина Трещина заднего прохода Anal fissure" data-letter="А"><a href="ru/anal-fissure.ru.html">Анальная трещина</a></li>
<li data-k="Анальный рак Анальный рак рак анального канала плоскоклеточный рак анального канала" data-letter="А"><a href="ru/anal-cancer.ru.html">Анальный рак</a></li>
<li data-k="Анальный свищ Свищ заднего прохода Аноректальный свищ Хронический парапроктит Fistula-in-ano" data-letter="А"><a href="ru/anal-fistula.ru.html">Анальный свищ</a></li>
<li data-k="Анафилаксия Анафилаксия анафилактический шок системная аллергическая реакция" data-letter="А"><a href="ru/anaphylaxis.ru.html">Анафилаксия</a></li>
<li data-k="Ангулярный хейлит Заеды Угловой хейлит Ангулярный стоматит" data-letter="А"><a href="ru/angular-cheilitis.ru.html">Ангулярный хейлит</a></li>
<li data-k="Аневризма аорты Аневризма аорты аневризма грудной аорты аневризма брюшной аорты AAA TAA" data-letter="А"><a href="ru/aortic-aneurysm.ru.html">Аневризма аорты</a></li>
<li data-k="Аневризма головного мозга Аневризма головного мозга церебральная аневризма внутричерепная аневризма аневризма Берри неразорвавшаяся внутричерепная аневризма аневризматическое субарахноидальное кровоизлияние" data-letter="А"><a href="ru/brain-aneurysm.ru.html">Аневризма головного мозга</a></li>
<li data-k="Аневризмы Аневризма аорты аневризма головного мозга внутричерепная аневризма аневризма периферической артерии висцеральная аневризма диссекция аорты" data-letter="А"><a href="ru/aneurysms.ru.html">Аневризмы</a></li>
<li data-k="Анемия Анемия железодефицитная анемия анемия хронического заболевания анемия при хронической болезни почек В12-дефицитная анемия фолатодефицитная анемия гемолитическая анемия апластическая анемия наследственная анемия" data-letter="А"><a href="ru/anemia.ru.html">Анемия</a></li>
<li data-k="Анемия хронического воспаления Анемия хронических заболеваний Анемия воспаления Функциональный дефицит железа Anemia of chronic disease ACD" data-letter="А"><a href="ru/anemia-of-chronic-inflammation.ru.html">Анемия хронического воспаления</a></li>
<li data-k="Анкилозирующий спондилит Анкилозирующий спондилит анкилозирующий спондилоартрит болезнь Бехтерева рентгенографический аксиальный спондилоартрит нерентгенографический аксиальный спондилоартрит axial spondyloarthritis ankylosing spondylitis" data-letter="А"><a href="ru/ankylosing-spondylitis.ru.html">Анкилозирующий спондилит</a></li>
<li data-k="Аномалии прикуса Неправильный прикус малокклюзия malocclusion" data-letter="А"><a href="ru/malocclusion.ru.html">Аномалии прикуса</a></li>
<li data-k="Аномалии рефракции Аномалии рефракции миопия близорукость гиперметропия дальнозоркость астигматизм пресбиопия анизометропия" data-letter="А"><a href="ru/refractive-errors.ru.html">Аномалии рефракции</a></li>
<li data-k="Аноректальный абсцесс Острый парапроктит Перианальный абсцесс Anorectal abscess" data-letter="А"><a href="ru/anorectal-abscess.ru.html">Аноректальный абсцесс</a></li>
<li data-k="Апикальный периодонтит Верхушечный периодонтит apical periodontitis" data-letter="А"><a href="ru/apical-periodontitis.ru.html">Апикальный периодонтит</a></li>
<li data-k="Апластическая анемия Апластическая анемия приобретённая апластическая анемия идиопатическая апластическая анемия тяжёлая апластическая анемия очень тяжёлая апластическая анемия анемия Фанкони недостаточность костного мозга" data-letter="А"><a href="ru/aplastic-anemia.ru.html">Апластическая анемия</a></li>
<li data-k="Апноэ во сне Синдром обструктивного апноэ сна СОАС ОАС Центральное апноэ сна Sleep apnea OSA" data-letter="А"><a href="ru/sleep-apnea.ru.html">Апноэ во сне</a></li>
<li data-k="Аппендицит Острый аппендицит Воспаление червеобразного отростка Appendicitis" data-letter="А"><a href="ru/appendicitis.ru.html">Аппендицит</a></li>
<li data-k="Аритмия Нарушения ритма сердца Нерегулярное сердцебиение Фибрилляция предсердий ФП Arrhythmia" data-letter="А"><a href="ru/arrhythmia.ru.html">Аритмия</a></li>
<li data-k="Артериальная гипертензия Высокое давление Гипертоническая болезнь Гипертония АГ Hypertension" data-letter="А"><a href="ru/arterial-hypertension.ru.html">Артериальная гипертензия</a></li>
<li data-k="Артериальная гипертензия и преэклампсия беременных Преэклампсия Эклампсия Гестоз Гестационная гипертензия HELLP-синдром Preeclampsia" data-letter="А"><a href="ru/arterial-hypertension-and-preeclampsia-of-pregnant-women.ru.html">Артериальная гипертензия и преэклампсия беременных</a></li>
<li data-k="Артериовенозные мальформации АВМ Артериовенозная мальформация головного мозга Arteriovenous malformation AVM" data-letter="А"><a href="ru/arteriovenous-malformations.ru.html">Артериовенозные мальформации</a></li>
<li data-k="Артрит Воспаление суставов Артропатия Остеоартрит Ревматоидный артрит Arthritis" data-letter="А"><a href="ru/arthritis.ru.html">Артрит</a></li>
<li data-k="Аспергиллёз Инвазивный аспергиллёз Аспергиллома АБЛА Aspergillosis" data-letter="А"><a href="ru/aspergillosis.ru.html">Аспергиллёз</a></li>
<li data-k="Атаксия Фридрейха Болезнь Фридрейха Наследственная спинальная атаксия Friedreich ataxia FRDA" data-letter="А"><a href="ru/friedreich-s-ataxia.ru.html">Атаксия Фридрейха</a></li>
<li data-k="Атаксия-телеангиэктазия Синдром Луи-Бар А-Т Ataxia-telangiectasia A-T" data-letter="А"><a href="ru/ataxia-telangiectasia.ru.html">Атаксия-телеангиэктазия</a></li>
<li data-k="Атеросклероз Артериосклероз Атеросклеротические сердечно-сосудистые заболевания АССЗ Atherosclerosis" data-letter="А"><a href="ru/atherosclerosis.ru.html">Атеросклероз</a></li>
<li data-k="Аутоиммунный тиреоидит Хашимото Болезнь Хашимото Хронический лимфоцитарный тиреоидит АИТ Hashimoto&#x27;s thyroiditis" data-letter="А"><a href="ru/hashimoto-s-autoimmune-thyroiditis.ru.html">Аутоиммунный тиреоидит Хашимото</a></li>
<li data-k="Афазия Нарушение речи при поражении мозга Первичная прогрессирующая афазия Aphasia" data-letter="А"><a href="ru/aphasia.ru.html">Афазия</a></li>
</ul></div>
<div class="ed-group" data-letter="Б"><h3 id="l-%D0%91">Б</h3>
<ul>
<li data-k="Бактериальный вагиноз БВ Бактериальный дисбиоз влагалища Bacterial vaginosis BV" data-letter="Б"><a href="ru/bacterial-vaginosis.ru.html">Бактериальный вагиноз</a></li>
<li data-k="Бактериальный фолликулит Поверхностный бактериальный фолликулит" data-letter="Б"><a href="ru/bacterial-folliculitis.ru.html">Бактериальный фолликулит</a></li>
<li data-k="Баланит и баланопостит Воспаление головки полового члена Баланит Баланопостит" data-letter="Б"><a href="ru/balanitis-and-balanoposthitis.ru.html">Баланит и баланопостит</a></li>
<li data-k="Баротравма Баротравма уха Аэроотит Баротравма лёгких Barotrauma" data-letter="Б"><a href="ru/barotrauma.ru.html">Баротравма</a></li>
<li data-k="Бесплодие Женское бесплодие Мужское бесплодие Субфертильность Infertility" data-letter="Б"><a href="ru/infertility.ru.html">Бесплодие</a></li>
<li data-k="Бессонница Инсомния Хроническая инсомния Нарушение сна Insomnia" data-letter="Б"><a href="ru/insomnia.ru.html">Бессонница</a></li>
<li data-k="Бешенство Гидрофобия Рабиес Rabies" data-letter="Б"><a href="ru/rabies.ru.html">Бешенство</a></li>
<li data-k="Биполярное аффективное расстройство БАР Маниакально-депрессивный психоз Маниакальная депрессия Bipolar disorder" data-letter="Б"><a href="ru/bipolar-affective-disorder.ru.html">Биполярное аффективное расстройство</a></li>
<li data-k="Блефарит Воспаление краёв век Blepharitis" data-letter="Б"><a href="ru/blepharitis.ru.html">Блефарит</a></li>
<li data-k="Боковой амиотрофический склероз БАС Болезнь двигательного нейрона Болезнь Лу Герига Болезнь Шарко Amyotrophic lateral sclerosis ALS" data-letter="Б"><a href="ru/amyotrophic-lateral-sclerosis.ru.html">Боковой амиотрофический склероз</a></li>
<li data-k="Болезнь Аддисона Первичная надпочечниковая недостаточность Гипокортицизм Бронзовая болезнь Addison&#x27;s disease" data-letter="Б"><a href="ru/addison-s-disease.ru.html">Болезнь Аддисона</a></li>
<li data-k="Болезнь Альцгеймера Деменция альцгеймеровского типа Сенильная деменция альцгеймеровского типа БА Alzheimer&#x27;s disease" data-letter="Б"><a href="ru/alzheimer-s-disease.ru.html">Болезнь Альцгеймера</a></li>
<li data-k="Болезнь Бехчета Болезнь Бехчета Синдром Бехчета Нейро-Бехчет Behcet disease" data-letter="Б"><a href="ru/behcet-s-disease.ru.html">Болезнь Бехчета</a></li>
<li data-k="Болезнь Виллебранда Болезнь фон Виллебранда Von Willebrand disease VWD" data-letter="Б"><a href="ru/willebrand-s-disease.ru.html">Болезнь Виллебранда</a></li>
<li data-k="Болезнь Вильсона Болезнь Вильсона–Коновалова Гепатолентикулярная дегенерация Болезнь накопления меди Wilson disease" data-letter="Б"><a href="ru/wilson-s-disease.ru.html">Болезнь Вильсона</a></li>
<li data-k="Болезнь Гоше Дефицит глюкоцереброзидазы Глюкозилцерамидный липидоз Gaucher disease" data-letter="Б"><a href="ru/gaucher-s-disease.ru.html">Болезнь Гоше</a></li>
<li data-k="Болезнь Грейвса Базедова болезнь Диффузный токсический зоб Болезнь Грейвса–Базедова Graves&#x27; disease" data-letter="Б"><a href="ru/graves-disease.ru.html">Болезнь Грейвса</a></li>
<li data-k="Болезнь движения (кинетоз) Морская болезнь Воздушная болезнь Укачивание Кинетоз Motion sickness" data-letter="Б"><a href="ru/motion-sickness.ru.html">Болезнь движения (кинетоз)</a></li>
<li data-k="Болезнь Кавасаки Синдром Кавасаки Слизисто-кожный лимфонодулярный синдром Kawasaki disease" data-letter="Б"><a href="ru/kawasaki-disease.ru.html">Болезнь Кавасаки</a></li>
<li data-k="Болезнь кошачьих царапин Фелиноз Доброкачественный лимфоретикулёз Бартонеллёз Cat scratch disease" data-letter="Б"><a href="ru/cat-scratch-disease.ru.html">Болезнь кошачьих царапин</a></li>
<li data-k="Болезнь Крейтцфельдта–Якоба БКЯ Прионная болезнь Губкообразная энцефалопатия Creutzfeldt-Jakob disease CJD" data-letter="Б"><a href="ru/creutzfeldtjakob-disease.ru.html">Болезнь Крейтцфельдта–Якоба</a></li>
<li data-k="Болезнь Крона Регионарный энтерит Гранулёматозный энтероколит ВЗК Crohn&#x27;s disease" data-letter="Б"><a href="ru/crohn-s-disease.ru.html">Болезнь Крона</a></li>
<li data-k="Болезнь Лайма Иксодовый клещевой боррелиоз Лайм-боррелиоз Клещевой боррелиоз Lyme disease" data-letter="Б"><a href="ru/lyme-disease.ru.html">Болезнь Лайма</a></li>
<li data-k="Болезнь легионеров Легионеллёз Легионеллёзная пневмония Лихорадка Понтиак Legionnaires&#x27; disease" data-letter="Б"><a href="ru/legionnaires-disease.ru.html">Болезнь легионеров</a></li>
<li data-k="Болезнь Меньера Эндолимфатический гидропс Синдром Меньера Ménière&#x27;s disease" data-letter="Б"><a href="ru/meniere-s-disease.ru.html">Болезнь Меньера</a></li>
<li data-k="Болезнь Паркинсона Дрожательный паралич Идиопатический паркинсонизм Parkinson&#x27;s disease" data-letter="Б"><a href="ru/parkinson-s-disease.ru.html">Болезнь Паркинсона</a></li>
<li data-k="Болезнь Пейрони Фибропластическая индурация полового члена Peyronie disease" data-letter="Б"><a href="ru/peyronie-disease.ru.html">Болезнь Пейрони</a></li>
<li data-k="Болезнь Севера Апофизит пяточной кости Пяточный апофизит Болезнь Хаглунда–Шинца Sever&#x27;s disease" data-letter="Б"><a href="ru/sever-s-disease.ru.html">Болезнь Севера</a></li>
<li data-k="Болезнь Тея–Сакса GM2-ганглиозидоз типа B Дефицит гексозаминидазы A Амавротическая идиотия Tay-Sachs disease" data-letter="Б"><a href="ru/taysachs-disease.ru.html">Болезнь Тея–Сакса</a></li>
<li data-k="Болезнь фон Гиппеля–Линдау Синдром фон Гиппеля–Линдау VHL Цереброретинальный ангиоматоз von Hippel-Lindau disease" data-letter="Б"><a href="ru/von-hippellindau-disease.ru.html">Болезнь фон Гиппеля–Линдау</a></li>
<li data-k="Болезнь Хантингтона Хорея Хантингтона Наследственная хорея Huntington&#x27;s disease" data-letter="Б"><a href="ru/huntington-s-disease.ru.html">Болезнь Хантингтона</a></li>
<li data-k="Болезнь Шагаса Американский трипаносомоз Трипаносомоз Шагаса Chagas disease" data-letter="Б"><a href="ru/chagas-disease.ru.html">Болезнь Шагаса</a></li>
<li data-k="Болезнь Шарко–Мари–Тута Наследственная моторно-сенсорная нейропатия НМСН Перонеальная мышечная атрофия Charcot-Marie-Tooth disease CMT" data-letter="Б"><a href="ru/charcotmarietooth-disease.ru.html">Болезнь Шарко–Мари–Тута</a></li>
<li data-k="Бородавки Вирусные бородавки Верруки Подошвенные бородавки Warts Verruca vulgaris" data-letter="Б"><a href="ru/warts.ru.html">Бородавки</a></li>
<li data-k="Ботулизм Пищевой ботулизм Ботулизм младенцев Раневой ботулизм Botulism" data-letter="Б"><a href="ru/botulism.ru.html">Ботулизм</a></li>
<li data-k="Бред и бредовое расстройство Бредовое расстройство Паранойя Бредовые идеи Delusional disorder Delusions" data-letter="Б"><a href="ru/delirium-and-delusional-disorder.ru.html">Бред и бредовое расстройство</a></li>
<li data-k="Бронхиальная астма Астма БА Asthma" data-letter="Б"><a href="ru/bronchial-asthma.ru.html">Бронхиальная астма</a></li>
<li data-k="Бронхиальная астма у детей Детская астма Педиатрическая астма Рецидивирующее свистящее дыхание Childhood asthma" data-letter="Б"><a href="ru/bronchial-asthma-in-children.ru.html">Бронхиальная астма у детей</a></li>
<li data-k="Бронхоконстрикция, вызванная физической нагрузкой Бронхоспазм физического усилия Бронхоспазм, вызванный физической нагрузкой Exercise-induced bronchoconstriction EIB" data-letter="Б"><a href="ru/exercise-induced-bronchoconstriction.ru.html">Бронхоконстрикция, вызванная физической нагрузкой</a></li>
<li data-k="Бронхолёгочная дисплазия БЛД Хроническое заболевание лёгких недоношенных Bronchopulmonary dysplasia BPD" data-letter="Б"><a href="ru/bronchopulmonary-dysplasia.ru.html">Бронхолёгочная дисплазия</a></li>
<li data-k="Бронхоэктатическая болезнь Бронхоэктазы Bronchiectasis" data-letter="Б"><a href="ru/bronchiectatic-disease.ru.html">Бронхоэктатическая болезнь</a></li>
<li data-k="Бурсит Воспаление синовиальной сумки Субакромиальный бурсит Препателлярный бурсит Локтевой бурсит Bursitis" data-letter="Б"><a href="ru/bursitis.ru.html">Бурсит</a></li>
</ul></div>
<div class="ed-group" data-letter="В"><h3 id="l-%D0%92">В</h3>
<ul>
<li data-k="В12-дефицитная анемия B12-дефицитная анемия Кобаламин-дефицитная анемия Мегалобластная анемия Пернициозная анемия Анемия Аддисона–Бирмера" data-letter="В"><a href="ru/b12-deficiency-anemia.ru.html">В12-дефицитная анемия</a></li>
<li data-k="Вагинит Кольпит Вульвовагинит Бактериальный вагиноз Молочница Трихомониаз Vaginitis" data-letter="В"><a href="ru/vaginitis.ru.html">Вагинит</a></li>
<li data-k="Вальгусная деформация большого пальца стопы Hallux valgus Косточка у основания большого пальца стопы Bunion" data-letter="В"><a href="ru/hallux-valgus.ru.html">Вальгусная деформация большого пальца стопы</a></li>
<li data-k="Варикозное расширение вен Варикоз Варикозная болезнь Хроническая венозная недостаточность Varicose veins" data-letter="В"><a href="ru/varicose-veins.ru.html">Варикозное расширение вен</a></li>
<li data-k="Варикоцеле Варикозное расширение вен семенного канатика Варикозное расширение вен мошонки Varicocele" data-letter="В"><a href="ru/varicocele.ru.html">Варикоцеле</a></li>
<li data-k="Васкулит Системный васкулит Ангиит АНЦА-ассоциированный васкулит Гигантоклеточный артериит Vasculitis" data-letter="В"><a href="ru/vasculitis.ru.html">Васкулит</a></li>
<li data-k="Вестибулярная мигрень Мигрень-ассоциированное головокружение Мигренозное головокружение Vestibular migraine" data-letter="В"><a href="ru/vestibular-migraine.ru.html">Вестибулярная мигрень</a></li>
<li data-k="Вестибулярная шваннома (неврома слухового нерва) Невринома слухового нерва Неврилеммома слухового нерва Вестибулярная шваннома Акустическая неврома Vestibular schwannoma" data-letter="В"><a href="ru/vestibular-schwannoma-acoustic-neuroma.ru.html">Вестибулярная шваннома (неврома слухового нерва)</a></li>
<li data-k="Ветряная оспа Ветрянка Варицелла Chickenpox Varicella" data-letter="В"><a href="ru/chicken-pox.ru.html">Ветряная оспа</a></li>
<li data-k="Вирус папилломы человека (ВПЧ) Папилломавирусная инфекция Остроконечные кондиломы Аногенитальные бородавки HPV" data-letter="В"><a href="ru/human-papillomavirus-hpv.ru.html">Вирус папилломы человека (ВПЧ)</a></li>
<li data-k="Вирусные геморрагические лихорадки ГЛПС Мышиная лихорадка Крымская-Конго лихорадка Эбола Денге Ласса Viral hemorrhagic fevers" data-letter="В"><a href="ru/viral-hemorrhagic-fevers.ru.html">Вирусные геморрагические лихорадки</a></li>
<li data-k="Височно-нижнечелюстные расстройства (дисфункция ВНЧС) Дисфункция ВНЧС ВНЧР Синдром Костена Миофасциальный болевой синдром лица TMD" data-letter="В"><a href="ru/temporomandibular-disorders-tmj-dysfunction.ru.html">Височно-нижнечелюстные расстройства (дисфункция ВНЧС)</a></li>
<li data-k="Витилиго Лейкодерма Песис Депигментация кожи Vitiligo" data-letter="В"><a href="ru/vitiligo.ru.html">Витилиго</a></li>
<li data-k="ВИЧ-инфекция Вирус иммунодефицита человека СПИД HIV AIDS ВИЧ у женщин ВИЧ-инфекция у женщин ВИЧ и беременность Перинатальная передача ВИЧ HIV in women" data-letter="В"><a href="ru/hiv-infection.ru.html">ВИЧ-инфекция</a></li>
<li data-k="Внезапная остановка сердца Остановка кровообращения Внезапная сердечная смерть Клиническая смерть Sudden cardiac arrest" data-letter="В"><a href="ru/sudden-cardiac-arrest.ru.html">Внезапная остановка сердца</a></li>
<li data-k="Внематочная беременность Внематочная беременность Трубная беременность Эктопическая беременность Ectopic pregnancy EP" data-letter="В"><a href="ru/ectopic-pregnancy.ru.html">Внематочная беременность</a></li>
<li data-k="Внутрипечёночный холестаз беременных Акушерский холестаз Холестаз беременности ICP" data-letter="В"><a href="ru/intrahepatic-cholestasis-of-pregnancy.ru.html">Внутрипечёночный холестаз беременных</a></li>
<li data-k="Внутрипротоковая папиллома молочной железы Интрадуктальная папиллома Внутрипротоковая папиллома Intraductal papilloma" data-letter="В"><a href="ru/intraductal-papilloma-of-the-breast.ru.html">Внутрипротоковая папиллома молочной железы</a></li>
<li data-k="Возрастная макулярная дегенерация ВМД Дегенерация жёлтого пятна Макулодистрофия Age-related macular degeneration AMD" data-letter="В"><a href="ru/age-related-macular-degeneration.ru.html">Возрастная макулярная дегенерация</a></li>
<li data-k="Воспалительные заболевания органов малого таза ВЗОМТ Сальпингоофорит Аднексит Эндометрит Тубоовариальный абсцесс Pelvic inflammatory disease PID" data-letter="В"><a href="ru/inflammatory-diseases-of-the-pelvic-organs.ru.html">Воспалительные заболевания органов малого таза</a></li>
<li data-k="Врождённые пороки сердца ВПС ДМЖП ДМПП Тетрада Фалло Коарктация аорты Congenital heart defects" data-letter="В"><a href="ru/congenital-heart-defects.ru.html">Врождённые пороки сердца</a></li>
<li data-k="Вросший ноготь Онихокриптоз Вросший ноготь большого пальца стопы Ingrown toenail" data-letter="В"><a href="ru/ingrown-toenail.ru.html">Вросший ноготь</a></li>
<li data-k="Вторичный гиперпаратиреоз Вторичная гиперфункция паращитовидных желёз Почечный гиперпаратиреоз Secondary hyperparathyroidism SHPT" data-letter="В"><a href="ru/secondary-hyperparathyroidism.ru.html">Вторичный гиперпаратиреоз</a></li>
<li data-k="Вульводиния Хроническая боль вульвы Вестибулодиния Вульварный вестибулит Vulvodynia" data-letter="В"><a href="ru/vulvodynia.ru.html">Вульводиния</a></li>
<li data-k="Вывих надколенника Вывих коленной чашечки Латеральный вывих надколенника Patellar dislocation" data-letter="В"><a href="ru/patellar-dislocation.ru.html">Вывих надколенника</a></li>
<li data-k="Вывих нижней челюсти Вывих височно-нижнечелюстного сустава Передний вывих нижней челюсти Привычный вывих челюсти TMJ dislocation" data-letter="В"><a href="ru/mandibular-dislocation.ru.html">Вывих нижней челюсти</a></li>
<li data-k="Вывих плеча Вывих плечевого сустава Привычный вывих плеча Нестабильность плечевого сустава Shoulder dislocation" data-letter="В"><a href="ru/shoulder-dislocation.ru.html">Вывих плеча</a></li>
<li data-k="Вывихи Травматический вывих Подвывих Люксация Dislocation" data-letter="В"><a href="ru/dislocations.ru.html">Вывихи</a></li>
<li data-k="Выкидыш Самопроизвольный аборт Неразвивающаяся беременность Привычное невынашивание Miscarriage" data-letter="В"><a href="ru/miscarriage.ru.html">Выкидыш</a></li>
<li data-k="Выпадение волос (алопеция) Алопеция Облысение Андрогенетическая алопеция Гнёздная алопеция Телогеновое выпадение Hair loss" data-letter="В"><a href="ru/hair-loss-alopecia.ru.html">Выпадение волос (алопеция)</a></li>
<li data-k="Выпадение прямой кишки Ректальный пролапс Пролапс прямой кишки Rectal prolapse" data-letter="В"><a href="ru/rectal-prolapse.ru.html">Выпадение прямой кишки</a></li>
<li data-k="Высокий холестерин у детей и подростков Дислипидемия у детей Семейная гиперхолестеринемия СГХС Pediatric hypercholesterolemia" data-letter="В"><a href="ru/high-cholesterol-in-children-and-adolescents.ru.html">Высокий холестерин у детей и подростков</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Ганглионная киста Гигрома Сухожильный ганглион Ганглиозная киста Ganglion cyst" data-letter="Г"><a href="ru/ganglion-cyst.ru.html">Ганглионная киста</a></li>
<li data-k="Гангрена Некроз тканей Сухая гангрена Влажная гангрена Газовая гангрена Диабетическая стопа Gangrene" data-letter="Г"><a href="ru/gangrene.ru.html">Гангрена</a></li>
<li data-k="Гастрит Воспаление слизистой оболочки желудка Хронический гастрит Хеликобактерный гастрит Gastritis" data-letter="Г"><a href="ru/gastritis.ru.html">Гастрит</a></li>
<li data-k="Гастроэзофагеальная рефлюксная болезнь (ГЭРБ) Рефлюкс-эзофагит Изжога Пищевод Барретта GERD GORD" data-letter="Г"><a href="ru/gastroesophageal-reflux-disease-gerd.ru.html">Гастроэзофагеальная рефлюксная болезнь (ГЭРБ)</a></li>
<li data-k="Гемангиома печени Кавернозная гемангиома печени Гепатическая гемангиома Hepatic hemangioma" data-letter="Г"><a href="ru/hepatic-hemangioma.ru.html">Гемангиома печени</a></li>
<li data-k="Геморрагический инсульт Кровоизлияние в мозг Внутримозговое кровоизлияние Субарахноидальное кровоизлияние Hemorrhagic stroke" data-letter="Г"><a href="ru/hemorrhagic-stroke.ru.html">Геморрагический инсульт</a></li>
<li data-k="Геморрой Геморроидальная болезнь Геморроидальные узлы Тромбоз геморроидального узла Hemorrhoids" data-letter="Г"><a href="ru/hemorrhoids.ru.html">Геморрой</a></li>
<li data-k="Гемофилия Гемофилия A Гемофилия B Болезнь Кристмаса Дефицит фактора VIII Haemophilia" data-letter="Г"><a href="ru/hemophilia.ru.html">Гемофилия</a></li>
<li data-k="Гемофильная инфекция Haemophilus influenzae Hib-инфекция Гемофильная палочка типа b Эпиглоттит" data-letter="Г"><a href="ru/haemophilus-influenzae-infection.ru.html">Гемофильная инфекция</a></li>
<li data-k="Генитальный герпес Герпес половых органов Аногенитальная герпетическая инфекция ВПГ-2 Genital herpes" data-letter="Г"><a href="ru/genital-herpes.ru.html">Генитальный герпес</a></li>
<li data-k="Генитоуринарный менопаузальный синдром ГУМС Урогенитальная атрофия Вульвовагинальная атрофия Атрофический вагинит Genitourinary syndrome of menopause GSM" data-letter="Г"><a href="ru/genitourinary-syndrome-of-menopause.ru.html">Генитоуринарный менопаузальный синдром</a></li>
<li data-k="Географический язык Доброкачественный мигрирующий глоссит Десквамативный глоссит Мигрирующая эритема языка Geographic tongue" data-letter="Г"><a href="ru/geographic-tongue.ru.html">Географический язык</a></li>
<li data-k="Гепатит Воспаление печени Вирусный гепатит Hepatitis" data-letter="Г"><a href="ru/hepatitis.ru.html">Гепатит</a></li>
<li data-k="Гепатит A Болезнь Боткина Инфекционный гепатит HAV Hepatitis A" data-letter="Г"><a href="ru/hepatitis-a.ru.html">Гепатит A</a></li>
<li data-k="Гепатит B Сывороточный гепатит HBV Хронический гепатит B HBsAg-носительство Hepatitis B" data-letter="Г"><a href="ru/hepatitis-b.ru.html">Гепатит B</a></li>
<li data-k="Гепатит C ВГС HCV Hepatitis C Хронический вирусный гепатит C" data-letter="Г"><a href="ru/hepatitis-c.ru.html">Гепатит C</a></li>
<li data-k="Гигантоклеточный артериит Височный артериит Болезнь Хортона ГКА Giant cell arteritis GCA" data-letter="Г"><a href="ru/giant-cell-arteritis.ru.html">Гигантоклеточный артериит</a></li>
<li data-k="Гидроцеле Водянка оболочек яичка Водянка яичка Hydrocele" data-letter="Г"><a href="ru/hydrocele.ru.html">Гидроцеле</a></li>
<li data-k="Гидроцефалия Водянка головного мозга Нормотензивная гидроцефалия Hydrocephalus NPH" data-letter="Г"><a href="ru/hydrocephalus.ru.html">Гидроцефалия</a></li>
<li data-k="Гиперактивный мочевой пузырь ГМП Ургентное недержание мочи Гиперактивность детрузора Overactive bladder OAB" data-letter="Г"><a href="ru/overactive-bladder.ru.html">Гиперактивный мочевой пузырь</a></li>
<li data-k="Гипергликемия Повышенный сахар крови Высокий уровень глюкозы Диабетический кетоацидоз Гиперосмолярное состояние Hyperglycemia" data-letter="Г"><a href="ru/hyperglycemia.ru.html">Гипергликемия</a></li>
<li data-k="Гиперплазия эндометрия Гиперплазия слизистой матки Атипическая гиперплазия эндометрия EIN Endometrial hyperplasia" data-letter="Г"><a href="ru/endometrial-hyperplasia.ru.html">Гиперплазия эндометрия</a></li>
<li data-k="Гиперспленизм Синдром гиперспленизма Гиперспленический синдром Hypersplenism" data-letter="Г"><a href="ru/hypersplenism.ru.html">Гиперспленизм</a></li>
<li data-k="Гипертиреоз Тиреотоксикоз Болезнь Грейвса Базедова болезнь Диффузный токсический зоб Hyperthyroidism" data-letter="Г"><a href="ru/hyperthyroidism.ru.html">Гипертиреоз</a></li>
<li data-k="Гипертрофия аденоидов Аденоиды гипертрофия носоглоточной миндалины аденоидные вегетации" data-letter="Г"><a href="ru/adenoid-hypertrophy.ru.html">Гипертрофия аденоидов</a></li>
<li data-k="Гипогликемия Низкий сахар крови Гипогликемическая кома Hypoglycemia" data-letter="Г"><a href="ru/hypoglycemia.ru.html">Гипогликемия</a></li>
<li data-k="Гипотермия Переохлаждение Общее охлаждение организма Hypothermia" data-letter="Г"><a href="ru/hypothermia.ru.html">Гипотермия</a></li>
<li data-k="Гипотиреоз Пониженная функция щитовидной железы Тиреоидит Хашимото Микседема Hypothyroidism" data-letter="Г"><a href="ru/hypothyroidism.ru.html">Гипотиреоз</a></li>
<li data-k="Гистоплазмоз Болезнь Дарлинга Пещерная болезнь Histoplasmosis" data-letter="Г"><a href="ru/histoplasmosis.ru.html">Гистоплазмоз</a></li>
<li data-k="Глаукома Открытоугольная глаукома Закрытоугольная глаукома ПОУГ Glaucoma" data-letter="Г"><a href="ru/glaucoma.ru.html">Глаукома</a></li>
<li data-k="Гломерулонефрит Гломерулярная болезнь Гломерулопатия ГН Glomerulonephritis GN" data-letter="Г"><a href="ru/glomerulonephritis.ru.html">Гломерулонефрит</a></li>
<li data-k="Гнойный гидраденит Инверсные угри Акне инверса Болезнь Вернейля Hidradenitis suppurativa HS" data-letter="Г"><a href="ru/purulent-hydradenitis.ru.html">Гнойный гидраденит</a></li>
<li data-k="Головной педикулёз Педикулёз Вшивость Головные вши Head lice Pediculosis capitis" data-letter="Г"><a href="ru/head-lice.ru.html">Головной педикулёз</a></li>
<li data-k="Гонорея Гонококковая инфекция Триппер Gonorrhea Neisseria gonorrhoeae" data-letter="Г"><a href="ru/gonorrhea.ru.html">Гонорея</a></li>
<li data-k="Гранулематоз с полиангиитом ГПА Гранулематоз Вегенера АНЦА-ассоциированный васкулит Granulomatosis with polyangiitis GPA" data-letter="Г"><a href="ru/granulomatosis-with-polyangiitis.ru.html">Гранулематоз с полиангиитом</a></li>
<li data-k="Грипп Инфлюэнца Сезонный грипп Influenza Flu" data-letter="Г"><a href="ru/flu.ru.html">Грипп</a></li>
<li data-k="Грипп H1N1 (свиной грипп) Свиной грипп Пандемический грипп 2009 A(H1N1)pdm09 Swine flu" data-letter="Г"><a href="ru/h1n1-flu-swine-flu.ru.html">Грипп H1N1 (свиной грипп)</a></li>
<li data-k="Грыжа межпозвонкового диска Грыжа диска Протрузия диска Радикулопатия Ишиас Синдром конского хвоста" data-letter="Г"><a href="ru/herniated-disc.ru.html">Грыжа межпозвонкового диска</a></li>
<li data-k="Грыжа пищеводного отверстия диафрагмы Хиатальная грыжа ГПОД Диафрагмальная грыжа Скользящая грыжа" data-letter="Г"><a href="ru/hernia-of-the-esophageal-orifice-of-the-diaphragm.ru.html">Грыжа пищеводного отверстия диафрагмы</a></li>
<li data-k="Грыжи живота Паховая грыжа Пупочная грыжа Бедренная грыжа Послеоперационная грыжа Ущемлённая грыжа" data-letter="Г"><a href="ru/abdominal-hernias.ru.html">Грыжи живота</a></li>
</ul></div>
<div class="ed-group" data-letter="Д"><h3 id="l-%D0%94">Д</h3>
<ul>
<li data-k="Дакриоцистит Воспаление слёзного мешка Дакриоцистит новорождённых Dacryocystitis" data-letter="Д"><a href="ru/dacryocystitis.ru.html">Дакриоцистит</a></li>
<li data-k="Дальтонизм Нарушение цветового зрения Цветослепота Дихромазия Ахроматопсия Color blindness" data-letter="Д"><a href="ru/color-blindness.ru.html">Дальтонизм</a></li>
<li data-k="Дегенеративная шейная миелопатия Шейная спондилогенная миелопатия Дискогенная шейная миелопатия ДШМ Degenerative cervical myelopathy DCM Cervical spondylotic myelopathy CSM" data-letter="Д"><a href="ru/degenerative-cervical-myelopathy.ru.html">Дегенеративная шейная миелопатия</a></li>
<li data-k="Деменция Слабоумие Нейрокогнитивное расстройство Старческое слабоумие Dementia" data-letter="Д"><a href="ru/dementia.ru.html">Деменция</a></li>
<li data-k="Деменция с тельцами Леви ДТЛ Болезнь телец Леви Деменция при болезни Паркинсона Dementia with Lewy bodies DLB" data-letter="Д"><a href="ru/dementia-with-lewy-bodies.ru.html">Деменция с тельцами Леви</a></li>
<li data-k="Депрессия Депрессивный эпизод Рекуррентное депрессивное расстройство Дистимия Большое депрессивное расстройство Major depressive disorder" data-letter="Д"><a href="ru/depression.ru.html">Депрессия</a></li>
<li data-k="Депрессия у подростков Подростковая депрессия Депрессия у детей Adolescent depression" data-letter="Д"><a href="ru/adolescent-depression.ru.html">Депрессия у подростков</a></li>
<li data-k="Дерматофитии (стригущий лишай) Стригущий лишай Дерматофития Микоз стоп Онихомикоз Микроспория Tinea Ringworm" data-letter="Д"><a href="ru/dermatophytosis-ringworm.ru.html">Дерматофитии (стригущий лишай)</a></li>
<li data-k="Детский церебральный паралич ДЦП Церебральный паралич Cerebral palsy CP" data-letter="Д"><a href="ru/cerebral-palsy-in-children.ru.html">Детский церебральный паралич</a></li>
<li data-k="Дефекты нервной трубки ДНТ Spina bifida Спинномозговая грыжа Миеломенингоцеле Анэнцефалия Neural tube defects" data-letter="Д"><a href="ru/neural-tube-defects.ru.html">Дефекты нервной трубки</a></li>
<li data-k="Дефицит альфа-1-антитрипсина ДААТ AATD Наследственная эмфизема Alpha-1 antitrypsin deficiency" data-letter="Д"><a href="ru/alpha-1-antitrypsin-deficiency.ru.html">Дефицит альфа-1-антитрипсина</a></li>
<li data-k="Дефицит витамина D Гиповитаминоз D Низкий уровень витамина D Рахит Остеомаляция Vitamin D deficiency" data-letter="Д"><a href="ru/vitamin-d-deficiency.ru.html">Дефицит витамина D</a></li>
<li data-k="Дефицит глюкозо-6-фосфатдегидрогеназы Дефицит ГФД Фавизм Дефицит G6PD G6PD deficiency" data-letter="Д"><a href="ru/glucose-6-phosphate-dehydrogenase-deficiency.ru.html">Дефицит глюкозо-6-фосфатдегидрогеназы</a></li>
<li data-k="Диабетическая болезнь почек (нефропатия) Диабетическая нефропатия Диабетические проблемы с почками Диабетический гломерулосклероз ХБП при диабете Diabetic kidney disease" data-letter="Д"><a href="ru/diabetic-kidney-disease-nephropathy.ru.html">Диабетическая болезнь почек (нефропатия)</a></li>
<li data-k="Диабетическая болезнь сердца Диабетическая кардиомиопатия ИБС при диабете Кардиальная автономная нейропатия Diabetic heart disease" data-letter="Д"><a href="ru/diabetic-heart-disease.ru.html">Диабетическая болезнь сердца</a></li>
<li data-k="Диабетическая нейропатия Диабетическая полинейропатия Диабетическая вегетативная нейропатия Нервные проблемы при диабете Diabetic neuropathy" data-letter="Д"><a href="ru/diabetic-neuropathy.ru.html">Диабетическая нейропатия</a></li>
<li data-k="Диабетическая ретинопатия Проблемы со зрением при диабете Диабетическая ретинопатия и другие проблемы со зрением при диабете Диабетический макулярный отёк Диабетические проблемы со зрением Diabetic retinopathy" data-letter="Д"><a href="ru/diabetic-retinopathy.ru.html">Диабетическая ретинопатия</a></li>
<li data-k="Диарея Понос Острый гастроэнтерит Диарея путешественников Хроническая диарея Diarrhea" data-letter="Д"><a href="ru/diarrhea.ru.html">Диарея</a></li>
<li data-k="Дивертикулёз и дивертикулит Дивертикулярная болезнь Дивертикулёз толстой кишки Diverticulitis Diverticulosis" data-letter="Д"><a href="ru/diverticulosis-and-diverticulitis.ru.html">Дивертикулёз и дивертикулит</a></li>
<li data-k="Дизартрия Нарушение артикуляции Анартрия Dysarthria" data-letter="Д"><a href="ru/dysarthria.ru.html">Дизартрия</a></li>
<li data-k="Дисгидротическая экзема Дисгидроз Помфоликс Везикулярная экзема кистей Dyshidrotic eczema Pompholyx" data-letter="Д"><a href="ru/dyshidrotic-eczema.ru.html">Дисгидротическая экзема</a></li>
<li data-k="Дисменорея (менструальная боль) Дисменорея Менструальные спазмы Болезненные менструации Альгодисменорея Dysmenorrhea" data-letter="Д"><a href="ru/dysmenorrhea-menstrual-pain.ru.html">Дисменорея (менструальная боль)</a></li>
<li data-k="Дисплазия тазобедренного сустава Врождённый вывих бедра Дисплазия тазобедренных суставов ДТБС Developmental dysplasia of the hip DDH" data-letter="Д"><a href="ru/hip-dysplasia.ru.html">Дисплазия тазобедренного сустава</a></li>
<li data-k="Дистония Мышечная дистония Спастическая кривошея Блефароспазм Писчий спазм Dystonia" data-letter="Д"><a href="ru/dystonia.ru.html">Дистония</a></li>
<li data-k="Дистоция плечиков Затруднённое рождение плечиков Дистоция плеч Shoulder dystocia" data-letter="Д"><a href="ru/shoulder-dystocia.ru.html">Дистоция плечиков</a></li>
<li data-k="Дисфункция слуховой трубы Дисфункция евстахиевой трубы Евстахиит Тубоотит Зияющая слуховая труба Eustachian tube dysfunction ETD" data-letter="Д"><a href="ru/dysfunction-of-the-auditory-tube.ru.html">Дисфункция слуховой трубы</a></li>
<li data-k="Дифтерия Дифтерия ротоглотки Истинный круп Corynebacterium diphtheriae Diphtheria" data-letter="Д"><a href="ru/diphtheria.ru.html">Дифтерия</a></li>
<li data-k="Доброкачественная гиперплазия предстательной железы (ДГПЖ) ДГПЖ Аденома предстательной железы Гиперплазия простаты Увеличение простаты Симптомы нижних мочевых путей" data-letter="Д"><a href="ru/benign-prostatic-hyperplasia-bph.ru.html">Доброкачественная гиперплазия предстательной железы (ДГПЖ)</a></li>
<li data-k="Доброкачественная стриктура желчного протока Доброкачественная билиарная стриктура Рубцовая стриктура желчных протоков ДБС Benign biliary stricture BBS" data-letter="Д"><a href="ru/benign-stricture-of-the-bile-duct.ru.html">Доброкачественная стриктура желчного протока</a></li>
<li data-k="Доброкачественная стриктура пищевода Рубцовая стриктура пищевода Пептическая стриктура пищевода Стеноз пищевода Benign esophageal stricture" data-letter="Д"><a href="ru/benign-esophageal-stricture.ru.html">Доброкачественная стриктура пищевода</a></li>
<li data-k="Доброкачественное пароксизмальное позиционное головокружение ДППГ Купулолитиаз Каналолитиаз Позиционное головокружение Benign paroxysmal positional vertigo BPPV" data-letter="Д"><a href="ru/benign-paroxysmal-positional-vertigo.ru.html">Доброкачественное пароксизмальное позиционное головокружение</a></li>
<li data-k="Дородовое излитие околоплодных вод Преждевременный разрыв плодных оболочек Дородовый разрыв плодных оболочек Преждевременное излитие околоплодных вод ПРПО ПДРПО Prelabour rupture of membranes PROM PPROM" data-letter="Д"><a href="ru/prenatal-discharge-of-amniotic-fluid.ru.html">Дородовое излитие околоплодных вод</a></li>
<li data-k="Друзы диска зрительного нерва Друзы головки зрительного нерва Друзы ДЗН Псевдозастойный диск Optic disc drusen ODD" data-letter="Д"><a href="ru/druses-of-the-optic-disc.ru.html">Друзы диска зрительного нерва</a></li>
<li data-k="Дыхательная недостаточность ДН Острая дыхательная недостаточность Гипоксемия Гиперкапния ОРДС Respiratory failure" data-letter="Д"><a href="ru/respiratory-failure.ru.html">Дыхательная недостаточность</a></li>
</ul></div>
<div class="ed-group" data-letter="Ж"><h3 id="l-%D0%96">Ж</h3>
<ul>
<li data-k="Железодефицитная анемия Железодефицитное малокровие Сидеропеническая анемия Гипохромная анемия ЖДА Iron deficiency anaemia IDA" data-letter="Ж"><a href="ru/iron-deficiency-anemia.ru.html">Железодефицитная анемия</a></li>
<li data-k="Желудочно-кишечное кровотечение ЖКК Кровотечение из верхних отделов ЖКТ Кишечное кровотечение Мелена Gastrointestinal bleeding" data-letter="Ж"><a href="ru/gastrointestinal-bleeding.ru.html">Желудочно-кишечное кровотечение</a></li>
<li data-k="Желчнокаменная болезнь Камни в желчном пузыре Холелитиаз Cholelithiasis Gallstone disease" data-letter="Ж"><a href="ru/cholelithiasis.ru.html">Желчнокаменная болезнь</a></li>
<li data-k="Желчнокислотная диарея Хологенная диарея Мальабсорбция желчных кислот Желчнокислотная мальабсорбция Bile acid diarrhoea BAD BAM" data-letter="Ж"><a href="ru/biliary-acid-diarrhea.ru.html">Желчнокислотная диарея</a></li>
<li data-k="Женское бесплодие Бесплодие Инфертильность Ановуляция Трубное бесплодие Female infertility" data-letter="Ж"><a href="ru/female-infertility.ru.html">Женское бесплодие</a></li>
</ul></div>
<div class="ed-group" data-letter="З"><h3 id="l-%D0%97">З</h3>
<ul>
<li data-k="Заболевание периферических артерий ЗПА Облитерирующий атеросклероз артерий нижних конечностей Перемежающаяся хромота PAD" data-letter="З"><a href="ru/peripheral-artery-disease.ru.html">Заболевание периферических артерий</a></li>
<li data-k="Заболевания дёсен (гингивит и пародонтит) Заболевания пародонта Гингивит Пародонтит Пародонтоз Periodontal disease" data-letter="З"><a href="ru/gum-diseases-gingivitis-and-periodontitis.ru.html">Заболевания дёсен (гингивит и пародонтит)</a></li>
<li data-k="Заболевания перикарда Перикардит Перикардиальный выпот Тампонада сердца Констриктивный перикардит Pericarditis" data-letter="З"><a href="ru/diseases-of-the-pericardium.ru.html">Заболевания перикарда</a></li>
<li data-k="Заболевания плевры Плеврит Плевральный выпот Пневмоторакс Эмпиема плевры Pleural disorders" data-letter="З"><a href="ru/diseases-of-the-pleura.ru.html">Заболевания плевры</a></li>
<li data-k="Заболевания сердечных клапанов Пороки клапанов сердца Аортальный стеноз Митральная регургитация Клапанная болезнь сердца Valvular heart disease" data-letter="З"><a href="ru/diseases-of-the-heart-valves.ru.html">Заболевания сердечных клапанов</a></li>
<li data-k="Заболевания сонных артерий Стеноз сонной артерии Атеросклероз сонных артерий Диссекция сонной артерии Carotid artery disease" data-letter="З"><a href="ru/carotid-artery-disease.ru.html">Заболевания сонных артерий</a></li>
<li data-k="Зависимость от амфетаминовых стимуляторов Амфетаминовая зависимость Метамфетаминовая зависимость Расстройство, связанное с употреблением стимуляторов Зависимость от психостимуляторов Amphetamine-type stimulant use disorder ATS" data-letter="З"><a href="ru/dependence-on-amphetamine-stimulants.ru.html">Зависимость от амфетаминовых стимуляторов</a></li>
<li data-k="Зависимость от каннабиса Расстройство, связанное с употреблением каннабиса Зависимость от каннабиноидов Зависимость от марихуаны Cannabis use disorder CUD" data-letter="З"><a href="ru/cannabis-addiction.ru.html">Зависимость от каннабиса</a></li>
<li data-k="Зависимость от кокаина Расстройство, связанное с употреблением кокаина Кокаиновая зависимость Кокаинизм Cocaine use disorder" data-letter="З"><a href="ru/cocaine-addiction.ru.html">Зависимость от кокаина</a></li>
<li data-k="Зависимость от седативных и снотворных средств Расстройство, связанное с употреблением седативных, снотворных или анксиолитиков Бензодиазепиновая зависимость Зависимость от транквилизаторов Sedative, hypnotic, or anxiolytic use disorder Benzodiazepine dependence" data-letter="З"><a href="ru/dependence-on-sedatives-and-sleeping-pills.ru.html">Зависимость от седативных и снотворных средств</a></li>
<li data-k="Заикание Нарушение беглости речи Логоневроз Stuttering" data-letter="З"><a href="ru/stuttering.ru.html">Заикание</a></li>
<li data-k="Запор Хронический запор Функциональный запор Обстипация Constipation" data-letter="З"><a href="ru/constipation.ru.html">Запор</a></li>
<li data-k="Затяжные роды и остановка родовой деятельности Замедленное прогрессирование родов Остановка прогрессирования родов Слабость родовой деятельности Дистоция в родах Protracted labour Arrest of labour Labour dystocia" data-letter="З"><a href="ru/prolonged-labor-and-labor-stoppage.ru.html">Затяжные роды и остановка родовой деятельности</a></li>
</ul></div>
<div class="ed-group" data-letter="И"><h3 id="l-%D0%98">И</h3>
<ul>
<li data-k="Игровое расстройство (лудомания) Зависимость от азартных игр Лудомания Игромания Патологический гэмблинг Gambling disorder" data-letter="И"><a href="ru/gaming-disorder-ludomania.ru.html">Игровое расстройство (лудомания)</a></li>
<li data-k="Идиопатический анальный зуд Первичный анальный зуд Идиопатический перианальный зуд Зуд заднего прохода Idiopathic pruritus ani Pruritus ani" data-letter="И"><a href="ru/idiopathic-anal-itching.ru.html">Идиопатический анальный зуд</a></li>
<li data-k="Импетиго Стрептостафилодермия Буллёзное импетиго Эктима Impetigo" data-letter="И"><a href="ru/impetigo.ru.html">Импетиго</a></li>
<li data-k="Ингаляционные травмы Отравление дымом Ожог дыхательных путей Отравление угарным газом Inhalation injury" data-letter="И"><a href="ru/inhalation-injuries.ru.html">Ингаляционные травмы</a></li>
<li data-k="Инородные тела Аспирация инородного тела Проглоченные предметы Удушье Foreign bodies" data-letter="И"><a href="ru/foreign-bodies.ru.html">Инородные тела</a></li>
<li data-k="Инсульт ОНМК Острое нарушение мозгового кровообращения Ишемический инсульт Геморрагический инсульт Stroke" data-letter="И"><a href="ru/stroke.ru.html">Инсульт</a></li>
<li data-k="Интерстициальные заболевания лёгких ИЗЛ Лёгочный фиброз Идиопатический лёгочный фиброз Гиперчувствительный пневмонит Interstitial lung disease" data-letter="И"><a href="ru/interstitial-lung-diseases.ru.html">Интерстициальные заболевания лёгких</a></li>
<li data-k="Интерстициальный цистит Синдром болезненного мочевого пузыря ИЦ/СБМП Язвы Ханнера Interstitial cystitis Bladder pain syndrome" data-letter="И"><a href="ru/interstitial-cystitis.ru.html">Интерстициальный цистит</a></li>
<li data-k="Инфекции мочевыводящих путей ИМП Цистит Пиелонефрит Бессимптомная бактериурия Urinary tract infection" data-letter="И"><a href="ru/urinary-tract-infections.ru.html">Инфекции мочевыводящих путей</a></li>
<li data-k="Инфекции, вызванные кишечной палочкой E. coli Эшерихиоз STEC EHEC O157:H7 Диарея путешественников Гемолитико-уремический синдром" data-letter="И"><a href="ru/e-coli-infections.ru.html">Инфекции, вызванные кишечной палочкой</a></li>
<li data-k="Инфекционный (септический) артрит Септический артрит Бактериальный артрит Гонококковый артрит Инфекция эндопротеза Septic arthritis" data-letter="И"><a href="ru/infectious-septic-arthritis.ru.html">Инфекционный (септический) артрит</a></li>
<li data-k="Инфекционный кератит Микробный кератит Бактериальный кератит Язва роговицы Гнойная язва роговицы Microbial keratitis Infectious keratitis" data-letter="И"><a href="ru/infectious-keratitis.ru.html">Инфекционный кератит</a></li>
<li data-k="Инфекционный мононуклеоз Мононуклеоз Железистая лихорадка Болезнь поцелуев ВЭБ-инфекция Infectious mononucleosis" data-letter="И"><a href="ru/infectious-mononucleosis.ru.html">Инфекционный мононуклеоз</a></li>
<li data-k="Инфекционный эндокардит Эндокардит Бактериальный эндокардит Септический эндокардит Инфекция клапанов сердца" data-letter="И"><a href="ru/infectious-endocarditis.ru.html">Инфекционный эндокардит</a></li>
<li data-k="Инфекция Clostridioides difficile Клостридиозная инфекция C. diff Псевдомембранозный колит Антибиотик-ассоциированный колит Clostridioides difficile infection" data-letter="И"><a href="ru/infection-with-clostridioides-difficile.ru.html">Инфекция Clostridioides difficile</a></li>
<li data-k="Инфекция Helicobacter pylori H. pylori Хеликобактерная инфекция Хеликобактерный гастрит Helicobacter pylori infection" data-letter="И"><a href="ru/infection-with-helicobacter-pylori.ru.html">Инфекция Helicobacter pylori</a></li>
<li data-k="Инфекция Mycoplasma genitalium Урогенитальная инфекция, вызванная Mycoplasma genitalium Микоплазменная инфекция половых путей Микоплазмоз M. genitalium Mycoplasma genitalium infection MG" data-letter="И"><a href="ru/mycoplasma-genitalium-infection.ru.html">Инфекция Mycoplasma genitalium</a></li>
<li data-k="Искривление носовой перегородки Девиация носовой перегородки Деформация носовой перегородки Смещение носовой перегородки Septal deviation Deviated nasal septum" data-letter="И"><a href="ru/curvature-of-the-nasal-septum.ru.html">Искривление носовой перегородки</a></li>
<li data-k="Истмико-цервикальная недостаточность ИЦН Цервикальная недостаточность Недостаточность шейки матки Короткая шейка матки Cervical insufficiency Incompetent cervix" data-letter="И"><a href="ru/isthmic-cervical-insufficiency.ru.html">Истмико-цервикальная недостаточность</a></li>
<li data-k="Ишемическая болезнь сердца ИБС Коронарная болезнь сердца Коронарный атеросклероз Стенокардия Coronary artery disease" data-letter="И"><a href="ru/coronary-heart-disease.ru.html">Ишемическая болезнь сердца</a></li>
<li data-k="Ишемический инсульт Инфаркт мозга Эмболический инсульт Тромботический инсульт Ischemic stroke" data-letter="И"><a href="ru/ischemic-stroke.ru.html">Ишемический инсульт</a></li>
<li data-k="Ишемический колит Ишемия толстой кишки Ишемическая колопатия Неокклюзионная ишемия ободочной кишки Ischemic colitis Colon ischemia" data-letter="И"><a href="ru/ischemic-colitis.ru.html">Ишемический колит</a></li>
<li data-k="Ишиас Люмбоишиалгия Поясничная радикулопатия Радикулит Грыжа межпозвонкового диска Sciatica" data-letter="И"><a href="ru/sciatica.ru.html">Ишиас</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Камень мочеточника Уретеролитиаз Камни мочеточника Почечная колика Мочекаменная болезнь МКБ Ureteral stone Ureterolithiasis" data-letter="К"><a href="ru/ureteral-stone.ru.html">Камень мочеточника</a></li>
<li data-k="Камни мочевого пузыря Цистолитиаз Камень мочевого пузыря Конкремент мочевого пузыря Bladder stones Bladder calculi Cystolithiasis" data-letter="К"><a href="ru/bladder-stones.ru.html">Камни мочевого пузыря</a></li>
<li data-k="Кампилобактериоз Кампилобактериальные инфекции Кампилобактериоз Campylobacteriosis Campylobacter infection" data-letter="К"><a href="ru/campylobacteriosis.ru.html">Кампилобактериоз</a></li>
<li data-k="Кандидоз Дрожжевые инфекции Молочница Вульвовагинальный кандидоз Кандидемия Candidiasis" data-letter="К"><a href="ru/candidiasis.ru.html">Кандидоз</a></li>
<li data-k="Кардиомиопатия Дилатационная кардиомиопатия Гипертрофическая кардиомиопатия Аритмогенная кардиомиопатия Рестриктивная кардиомиопатия Миокардиопатия" data-letter="К"><a href="ru/cardiomyopathy.ru.html">Кардиомиопатия</a></li>
<li data-k="Кариес зубов Кариес Кариозные полости Dental caries Tooth decay Dental cavities" data-letter="К"><a href="ru/dental-caries.ru.html">Кариес зубов</a></li>
<li data-k="Карликовость Низкорослость Ахондроплазия Гипохондроплазия Скелетная дисплазия" data-letter="К"><a href="ru/dwarfism.ru.html">Карликовость</a></li>
<li data-k="Карциноидные опухоли Карциноид Хорошо дифференцированная нейроэндокринная опухоль НЭО ЖКТ Бронхолёгочная НЭО Карциноидный синдром" data-letter="К"><a href="ru/carcinoid-tumors.ru.html">Карциноидные опухоли</a></li>
<li data-k="Катаракта Катаракта Помутнение хрусталика Cataract" data-letter="К"><a href="ru/cataract.ru.html">Катаракта</a></li>
<li data-k="Кератоконус Коническая роговица Кератэктазия КК Keratoconus KC" data-letter="К"><a href="ru/keratoconus.ru.html">Кератоконус</a></li>
<li data-k="Киста бартолиновой железы Киста протока бартолиновой железы Бартолинит Абсцесс бартолиновой железы Киста большой вестибулярной железы Bartholin cyst Bartholin gland cyst" data-letter="К"><a href="ru/bartholin-gland-cyst.ru.html">Киста бартолиновой железы</a></li>
<li data-k="Киста Бейкера Подколенная киста Киста Беккера Синовиальная киста подколенной области Baker cyst Popliteal cyst" data-letter="К"><a href="ru/baker-s-cyst.ru.html">Киста Бейкера</a></li>
<li data-k="Киста молочной железы Киста груди Кистозное образование молочной железы Breast cyst" data-letter="К"><a href="ru/breast-cyst.ru.html">Киста молочной железы</a></li>
<li data-k="Кисты почек Простые кисты почек Аутосомно-доминантный поликистоз почек Аутосомно-рецессивный поликистоз Приобретённая кистозная болезнь почек" data-letter="К"><a href="ru/kidney-cysts.ru.html">Кисты почек</a></li>
<li data-k="Кисты яичников Функциональная киста Фолликулярная киста Киста жёлтого тела Эндометриома Дермоидная киста Ovarian cysts" data-letter="К"><a href="ru/ovarian-cysts.ru.html">Кисты яичников</a></li>
<li data-k="Кишечная непроходимость Кишечная непроходимость Механическая кишечная непроходимость Паралитическая кишечная непроходимость Bowel obstruction Ileus" data-letter="К"><a href="ru/intestinal-obstruction.ru.html">Кишечная непроходимость</a></li>
<li data-k="Коклюш Коклюш Коклюшный кашель Pertussis Whooping cough" data-letter="К"><a href="ru/whooping-cough.ru.html">Коклюш</a></li>
<li data-k="Колоректальный рак Рак толстой кишки Рак ободочной кишки Рак прямой кишки КРР Colorectal cancer" data-letter="К"><a href="ru/colorectal-cancer.ru.html">Колоректальный рак</a></li>
<li data-k="Кома Коматозное состояние Нарушение сознания Вегетативное состояние Coma" data-letter="К"><a href="ru/coma.ru.html">Кома</a></li>
<li data-k="Комплексный регионарный болевой синдром КРБС Каузалгия Рефлекторная симпатическая дистрофия Синдром Зудека Complex regional pain syndrome" data-letter="К"><a href="ru/complex-regional-pain-syndrome.ru.html">Комплексный регионарный болевой синдром</a></li>
<li data-k="Компрессионный перелом позвонка Компрессионный перелом тела позвонка Остеопоротический перелом позвонка Компрессионный перелом позвоночника Vertebral compression fracture VCF" data-letter="К"><a href="ru/compression-fracture-of-the-vertebra.ru.html">Компрессионный перелом позвонка</a></li>
<li data-k="Контагиозный моллюск Моллюск контагиозный Заразный моллюск MCV Molluscum contagiosum" data-letter="К"><a href="ru/molluscum-contagiosum.ru.html">Контагиозный моллюск</a></li>
<li data-k="Контактный дерматит Раздражительный контактный дерматит Ирритантный дерматит Аллергический контактный дерматит Контактная экзема КД Contact dermatitis" data-letter="К"><a href="ru/contact-dermatitis.ru.html">Контактный дерматит</a></li>
<li data-k="Контактный дерматит вульвы Раздражительный контактный дерматит вульвы Аллергический контактный дерматит вульвы Контактный вульвит Vulvar contact dermatitis" data-letter="К"><a href="ru/contact-dermatitis-of-the-vulva.ru.html">Контактный дерматит вульвы</a></li>
<li data-k="Контрактура Дюпюитрена Болезнь Дюпюитрена Ладонный фиброматоз Ладонный фасциальный фиброматоз Dupuytren contracture Dupuytren disease" data-letter="К"><a href="ru/dupuytren-s-contracture.ru.html">Контрактура Дюпюитрена</a></li>
<li data-k="Конъюнктивит Конъюнктивит Красный глаз Conjunctivitis Pink eye" data-letter="К"><a href="ru/conjunctivitis.ru.html">Конъюнктивит</a></li>
<li data-k="Корь Корь Rubeola Measles" data-letter="К"><a href="ru/measles.ru.html">Корь</a></li>
<li data-k="Косоглазие Страбизм Гетеротропия Сходящееся косоглазие (эзотропия) Расходящееся косоглазие (экзотропия) Strabismus Squint" data-letter="К"><a href="ru/strabismus.ru.html">Косоглазие</a></li>
<li data-k="Костная болезнь Педжета Костная болезнь Педжета Деформирующий остеит Paget disease of bone" data-letter="К"><a href="ru/paget-s-bone-disease.ru.html">Костная болезнь Педжета</a></li>
<li data-k="Костохондрит Рёберно-грудинный синдром Реберно-хрящевой синдром Воспаление рёберных хрящей Синдром передней грудной стенки Costochondritis" data-letter="К"><a href="ru/costochondritis.ru.html">Костохондрит</a></li>
<li data-k="Крапивница Крапивница Уртикария Urticaria Hives" data-letter="К"><a href="ru/hives.ru.html">Крапивница</a></li>
<li data-k="Краснуха Краснуха Немецкая корь Трёхдневная корь Rubella German measles" data-letter="К"><a href="ru/rubella.ru.html">Краснуха</a></li>
<li data-k="Криптоспоридиоз Криптоспоридиоз Крипто Cryptosporidiosis" data-letter="К"><a href="ru/cryptosporidiosis.ru.html">Криптоспоридиоз</a></li>
<li data-k="Круп Круп Острый обструктивный ларингит Ларинготрахеит Croup" data-letter="К"><a href="ru/croup.ru.html">Круп</a></li>
<li data-k="Ксантелазма век Ксантелазма Ксантелазма века Плоская ксантома век Xanthelasma palpebrarum Xanthelasma" data-letter="К"><a href="ru/xanthelasm-of-the-eyelid.ru.html">Ксантелазма век</a></li>
</ul></div>
<div class="ed-group" data-letter="Л"><h3 id="l-%D0%9B">Л</h3>
<ul>
<li data-k="Лёгкие когнитивные нарушения Лёгкие когнитивные нарушения Лёгкое когнитивное расстройство MCI Mild cognitive impairment" data-letter="Л"><a href="ru/mild-cognitive-impairment.ru.html">Лёгкие когнитивные нарушения</a></li>
<li data-k="Лёгочная гипертензия Лёгочная гипертензия Лёгочная артериальная гипертензия ЛГ ЛАГ Pulmonary hypertension PAH" data-letter="Л"><a href="ru/pulmonary-hypertension.ru.html">Лёгочная гипертензия</a></li>
<li data-k="Лёгочный фиброз Лёгочный фиброз Идиопатический лёгочный фиброз ИЛФ Pulmonary fibrosis Idiopathic pulmonary fibrosis IPF" data-letter="Л"><a href="ru/pulmonary-fibrosis.ru.html">Лёгочный фиброз</a></li>
<li data-k="Лейкодистрофии Адренолейкодистрофия Метахроматическая лейкодистрофия Болезнь Краббе Болезнь Канавана Leukodystrophies" data-letter="Л"><a href="ru/leukodystrophy.ru.html">Лейкодистрофии</a></li>
<li data-k="Лейкоз (лейкемия) Лейкемия Рак крови ОМЛ ОЛЛ ХМЛ ХЛЛ Leukemia" data-letter="Л"><a href="ru/leukemia-leukemia.ru.html">Лейкоз (лейкемия)</a></li>
<li data-k="Лейкоплакия полости рта Оральная лейкоплакия Лейкоплакия слизистой оболочки рта Лейкоплакия языка ПВЛ Oral leukoplakia" data-letter="Л"><a href="ru/leukoplakia-of-the-oral-cavity.ru.html">Лейкоплакия полости рта</a></li>
<li data-k="Лейшманиоз Лейшманиоз Кала-азар Кожный лейшманиоз Висцеральный лейшманиоз Leishmaniasis" data-letter="Л"><a href="ru/leishmaniasis.ru.html">Лейшманиоз</a></li>
<li data-k="Лекарственное поражение печени Лекарственно-индуцированное поражение печени Лекарственный гепатит Токсический гепатит Гепатотоксичность ЛПП DILI Drug-induced liver injury" data-letter="Л"><a href="ru/medicinal-liver-damage.ru.html">Лекарственное поражение печени</a></li>
<li data-k="Лимфедема Лимфедема Лимфатическая обструкция Лимфатический отёк Lymphedema" data-letter="Л"><a href="ru/lymphedema.ru.html">Лимфедема</a></li>
<li data-k="Лимфома Неходжкинская лимфома Лимфома Ходжкина Лимфогранулематоз ДВККЛ Lymphoma" data-letter="Л"><a href="ru/lymphoma.ru.html">Лимфома</a></li>
<li data-k="Лимфома Ходжкина Лимфома Ходжкина Болезнь Ходжкина Hodgkin lymphoma Hodgkin disease" data-letter="Л"><a href="ru/hodgkin-s-lymphoma.ru.html">Лимфома Ходжкина</a></li>
<li data-k="Листериозные инфекции Листериозные инфекции Листериоз Listeriosis Listeria infection" data-letter="Л"><a href="ru/listeriosis-infections.ru.html">Листериозные инфекции</a></li>
<li data-k="Лихорадка денге Лихорадка денге Лихорадка перелома костей Dengue fever Dengue" data-letter="Л"><a href="ru/dengue-fever.ru.html">Лихорадка денге</a></li>
<li data-k="Лихорадка долины Лихорадка долины Кокцидиоидомикоз Coccidioidomycosis Valley fever" data-letter="Л"><a href="ru/valley-fever.ru.html">Лихорадка долины</a></li>
<li data-k="Лихорадка Западного Нила Вирус Западного Нила Энцефалит Западного Нила West Nile virus WNV" data-letter="Л"><a href="ru/west-nile-fever.ru.html">Лихорадка Западного Нила</a></li>
<li data-k="Лихорадка Зика Вирус Зика Болезнь, вызванная вирусом Зика Врождённый синдром Зика Zika virus" data-letter="Л"><a href="ru/zika-fever.ru.html">Лихорадка Зика</a></li>
<li data-k="Лобковые вши Лобковые вши Фтириаз Крабы Phthirus pubis Pubic lice" data-letter="Л"><a href="ru/pubic-lice.ru.html">Лобковые вши</a></li>
<li data-k="Лобно-височная деменция Фронтотемпоральная деменция Лобно-височная дегенерация Болезнь Пика ЛВД ФТД Frontotemporal dementia FTD" data-letter="Л"><a href="ru/frontotemporal-dementia.ru.html">Лобно-височная деменция</a></li>
<li data-k="Лямблиоз Жиардиаз Giardia Инфекции, вызванные лямблиями Giardiasis" data-letter="Л"><a href="ru/giardiasis.ru.html">Лямблиоз</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Макулярное отверстие Макулярный разрыв Сквозное макулярное отверстие Идиопатическое макулярное отверстие СМО Macular hole FTMH" data-letter="М"><a href="ru/macular-hole.ru.html">Макулярное отверстие</a></li>
<li data-k="Мальформация Киари Порок Киари Мальформация Арнольда–Киари Аномалия Киари Сирингомиелия Chiari malformation" data-letter="М"><a href="ru/chiari-malformation.ru.html">Мальформация Киари</a></li>
<li data-k="Малярия Малярия Плазмодиоз Malaria Plasmodium infection" data-letter="М"><a href="ru/malaria.ru.html">Малярия</a></li>
<li data-k="Мастит Воспаление молочной железы Лактационный мастит Послеродовый мастит Грудница Mastitis" data-letter="М"><a href="ru/mastitis.ru.html">Мастит</a></li>
<li data-k="Медиальный большеберцовый стресс-синдром Синдром расколотой голени Периостит большеберцовой кости Шинсплинт МТСС Medial tibial stress syndrome MTSS Shin splints" data-letter="М"><a href="ru/medial-tibial-stress-syndrome.ru.html">Медиальный большеберцовый стресс-синдром</a></li>
<li data-k="Мезотелиома Мезотелиома Злокачественная мезотелиома Malignant mesothelioma" data-letter="М"><a href="ru/mesothelioma.ru.html">Мезотелиома</a></li>
<li data-k="Мелазма Хлоазма Маска беременности Пигментные пятна на лице Melasma Chloasma" data-letter="М"><a href="ru/melasma.ru.html">Мелазма</a></li>
<li data-k="Меланома Меланома Злокачественная меланома Melanoma" data-letter="М"><a href="ru/melanoma.ru.html">Меланома</a></li>
<li data-k="Менингит Менингит Воспаление мозговых оболочек Meningitis" data-letter="М"><a href="ru/meningitis.ru.html">Менингит</a></li>
<li data-k="Менингококковая инфекция Менингококковая инфекция Менингококковая болезнь Менингококцемия Meningococcal disease" data-letter="М"><a href="ru/meningococcal-infection.ru.html">Менингококковая инфекция</a></li>
<li data-k="Мертворождение Антенатальная гибель плода Внутриутробная гибель плода Замершая беременность на позднем сроке Stillbirth" data-letter="М"><a href="ru/stillbirth.ru.html">Мертворождение</a></li>
<li data-k="Метаболический синдром Синдром инсулинорезистентности Метаболический синдром X Синдром Ривена Metabolic syndrome" data-letter="М"><a href="ru/metabolic-syndrome.ru.html">Метаболический синдром</a></li>
<li data-k="Миалгический энцефаломиелит / синдром хронической усталости СХУ МЭ/СХУ ME/CFS Синдром хронической усталости Миалгический энцефаломиелит SEID" data-letter="М"><a href="ru/myalgic-encephalomyelitis-chronic-fatigue-syndrome.ru.html">Миалгический энцефаломиелит / синдром хронической усталости</a></li>
<li data-k="Миастения гравис Миастения Астенический бульбарный паралич Болезнь Эрба–Гольдфлама Myasthenia gravis" data-letter="М"><a href="ru/myasthenia-gravis.ru.html">Миастения гравис</a></li>
<li data-k="Мигрень Мигрень с аурой Мигрень без ауры Хроническая мигрень Гемикрания Migraine" data-letter="М"><a href="ru/migraine.ru.html">Мигрень</a></li>
<li data-k="Миелодиспластические синдромы МДС MDS Миелодиспластические новообразования Предлейкоз Myelodysplastic syndromes" data-letter="М"><a href="ru/myelodysplastic-syndromes.ru.html">Миелодиспластические синдромы</a></li>
<li data-k="Микоз стоп Стопа атлета Грибок стопы Дерматофития стоп Tinea pedis Athlete&#x27;s foot" data-letter="М"><a href="ru/tinea-pedis-athlete-s-foot.ru.html">Микоз стоп</a></li>
<li data-k="Микроскопический колит Лимфоцитарный колит Коллагеновый колит МК Microscopic colitis Collagenous colitis Lymphocytic colitis" data-letter="М"><a href="ru/microscopic-colitis.ru.html">Микроскопический колит</a></li>
<li data-k="Миозит Воспалительные миопатии Дерматомиозит Полимиозит Миозит с включениями Антисинтетазный синдром Myositis" data-letter="М"><a href="ru/myositis.ru.html">Миозит</a></li>
<li data-k="Миокардит Воспаление миокарда Воспаление сердечной мышцы Вирусный миокардит Воспалительная кардиомиопатия Myocarditis" data-letter="М"><a href="ru/myocarditis.ru.html">Миокардит</a></li>
<li data-k="Миома матки Миома Лейомиома матки Фибромиома Uterine fibroids" data-letter="М"><a href="ru/uterine-fibroids.ru.html">Миома матки</a></li>
<li data-k="Митохондриальные заболевания Митохондриальные болезни MELAS MERRF Синдром Ли Атрофия зрительных нервов Лебера Mitochondrial diseases" data-letter="М"><a href="ru/mitochondrial-diseases.ru.html">Митохондриальные заболевания</a></li>
<li data-k="Множественная миелома Плазмоклеточная миелома Миеломная болезнь Болезнь Рустицкого–Калера Multiple myeloma" data-letter="М"><a href="ru/multiple-myeloma.ru.html">Множественная миелома</a></li>
<li data-k="Молоткообразная деформация пальцев стопы Молоткообразный палец стопы Молоткообразные пальцы Hammer toe Hammertoe" data-letter="М"><a href="ru/hammer-like-deformity-of-the-toes.ru.html">Молоткообразная деформация пальцев стопы</a></li>
<li data-k="Молоткообразный палец кисти Молоткообразная деформация пальца кисти Повреждение разгибателя дистальной фаланги Отрыв сухожилия разгибателя пальца Mallet finger Baseball finger" data-letter="М"><a href="ru/the-hammer-shaped-finger-of-the-brush.ru.html">Молоткообразный палец кисти</a></li>
<li data-k="Мочекаменная болезнь Камни в почках Нефролитиаз Уролитиаз Kidney stones Renal calculi" data-letter="М"><a href="ru/urolithiasis.ru.html">Мочекаменная болезнь</a></li>
<li data-k="Мужское бесплодие Азооспермия Олигозооспермия Мужской фактор бесплодия Male infertility" data-letter="М"><a href="ru/male-infertility.ru.html">Мужское бесплодие</a></li>
<li data-k="Муковисцидоз Кистозный фиброз CFTR Cystic fibrosis" data-letter="М"><a href="ru/cystic-fibrosis.ru.html">Муковисцидоз</a></li>
<li data-k="Мукоцеле полости рта Слизистая киста малой слюнной железы Ретенционная киста слизистой губы Мукоцеле губы Ранула Oral mucocele Mucous cyst" data-letter="М"><a href="ru/oral-mucocele.ru.html">Мукоцеле полости рта</a></li>
<li data-k="Мышечные дистрофии Миодистрофия МД Миодистрофия Дюшенна Миодистрофия Беккера Миотоническая дистрофия Muscular dystrophy" data-letter="М"><a href="ru/muscular-dystrophies.ru.html">Мышечные дистрофии</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Наботова киста шейки матки Ретенционная киста шейки матки Наботовы кисты Наботовы яички Кисты шейки матки Nabothian cyst" data-letter="Н"><a href="ru/nabothian-cyst-of-the-cervix.ru.html">Наботова киста шейки матки</a></li>
<li data-k="Нарушения голоса (дисфония) Дисфония Охриплость Ларингит Узелки голосовых складок Voice disorders Dysphonia" data-letter="Н"><a href="ru/voice-disorders-dysphonia.ru.html">Нарушения голоса (дисфония)</a></li>
<li data-k="Нарушения тазового дна Дисфункция тазового дна Пролапс тазовых органов Опущение матки Цистоцеле Ректоцеле Диссинергия дефекации Pelvic floor disorders" data-letter="Н"><a href="ru/pelvic-floor-disorders.ru.html">Нарушения тазового дна</a></li>
<li data-k="Наследственный гемохроматоз Гемохроматоз Перегрузка железом Бронзовый диабет HFE-гемохроматоз Hemochromatosis" data-letter="Н"><a href="ru/hereditary-hemochromatosis.ru.html">Наследственный гемохроматоз</a></li>
<li data-k="Натоптыши и мозоли Омозолелость Мозоль Гиперкератоз стоп Corns and calluses" data-letter="Н"><a href="ru/corns-and-calluses.ru.html">Натоптыши и мозоли</a></li>
<li data-k="Натуральная оспа Чёрная оспа Variola Smallpox" data-letter="Н"><a href="ru/smallpox.ru.html">Натуральная оспа</a></li>
<li data-k="Неаллергический ринит Вазомоторный ринит Идиопатический ринит Неаллергическая ринопатия NAR Non-allergic rhinitis Vasomotor rhinitis" data-letter="Н"><a href="ru/non-allergic-rhinitis.ru.html">Неаллергический ринит</a></li>
<li data-k="Неартериитная передняя ишемическая оптическая нейропатия Неартериитная передняя ишемическая нейропатия зрительного нерва Передняя ишемическая нейропатия Инфаркт диска зрительного нерва НАПИОН ПИОН NAION Non-arteritic anterior ischemic optic neuropathy" data-letter="Н"><a href="ru/non-arteritic-anterior-ischemic-optic-neuropathy.ru.html">Неартериитная передняя ишемическая оптическая нейропатия</a></li>
<li data-k="Невралгия тройничного нерва Тригеминальная невралгия Болезненный тик Тик долорё Trigeminal neuralgia" data-letter="Н"><a href="ru/trigeminal-neuralgia.ru.html">Невралгия тройничного нерва</a></li>
<li data-k="Неврит зрительного нерва Оптический неврит Ретробульбарный неврит Папиллит Демиелинизирующий неврит зрительного нерва ОН Optic neuritis" data-letter="Н"><a href="ru/optic-neuritis.ru.html">Неврит зрительного нерва</a></li>
<li data-k="Недержание кала Анальное недержание Энкопрез Инконтиненция кала Fecal incontinence" data-letter="Н"><a href="ru/fecal-incontinence.ru.html">Недержание кала</a></li>
<li data-k="Недержание мочи Инконтиненция Стрессовое недержание мочи Ургентное недержание Проблемы с контролем мочевого пузыря Urinary incontinence" data-letter="Н"><a href="ru/urinary-incontinence.ru.html">Недержание мочи</a></li>
<li data-k="Недоедание (недостаточность питания) Недостаточность питания Белково-энергетическая недостаточность Истощение Квашиоркор Маразм Malnutrition" data-letter="Н"><a href="ru/malnutrition-malnutrition.ru.html">Недоедание (недостаточность питания)</a></li>
<li data-k="Недоношенность Недоношенные дети Преждевременные роды Недоношенный новорождённый Preterm infant" data-letter="Н"><a href="ru/prematurity.ru.html">Недоношенность</a></li>
<li data-k="Недостаточность конвергенции Конвергенционная недостаточность Слабость конвергенции Нарушение конвергенции CI Convergence insufficiency" data-letter="Н"><a href="ru/lack-of-convergence.ru.html">Недостаточность конвергенции</a></li>
<li data-k="Нейробластома Нейробластома у детей Симпатобластома Neuroblastoma" data-letter="Н"><a href="ru/neuroblastoma.ru.html">Нейробластома</a></li>
<li data-k="Нейрогенная дисфункция мочевого пузыря Нейрогенный мочевой пузырь Нейрогенная дисфункция нижних мочевыводящих путей Нейрогенная гиперактивность детрузора НДНМП Neurogenic bladder Neurogenic lower urinary tract dysfunction" data-letter="Н"><a href="ru/neurogenic-bladder-dysfunction.ru.html">Нейрогенная дисфункция мочевого пузыря</a></li>
<li data-k="Нейропатия общего малоберцового нерва Невропатия малоберцового нерва Перонеальная нейропатия Поражение бокового подколенного нерва Туннельная нейропатия малоберцового нерва Свисающая стопа Common peroneal neuropathy Fibular neuropathy Foot drop" data-letter="Н"><a href="ru/neuropathy-of-the-common-fibular-nerve.ru.html">Нейропатия общего малоберцового нерва</a></li>
<li data-k="Нейрофиброматоз Болезнь Реклингхаузена НФ1 NF2-шванноматоз Шванноматоз Neurofibromatosis" data-letter="Н"><a href="ru/neurofibromatosis.ru.html">Нейрофиброматоз</a></li>
<li data-k="Непереносимость лактозы Лактазная недостаточность Гиполактазия Непереносимость молока Lactose intolerance" data-letter="Н"><a href="ru/lactose-intolerance.ru.html">Непереносимость лактозы</a></li>
<li data-k="Несахарный диабет Дефицит аргинин-вазопрессина Резистентность к аргинин-вазопрессину Центральный несахарный диабет Нефрогенный несахарный диабет Diabetes insipidus" data-letter="Н"><a href="ru/diabetes-insipidus.ru.html">Несахарный диабет</a></li>
<li data-k="Несовершенный остеогенез Болезнь хрупких костей НО Синдром Лобштейна–Вролика Osteogenesis imperfecta" data-letter="Н"><a href="ru/osteogenesis-imperfecta.ru.html">Несовершенный остеогенез</a></li>
<li data-k="Нетуберкулёзные микобактериальные инфекции Микобактериальные инфекции Атипичные микобактерии Микобактериоз MAC M. abscessus Nontuberculous mycobacteria" data-letter="Н"><a href="ru/non-tuberculosis-mycobacterial-infections.ru.html">Нетуберкулёзные микобактериальные инфекции</a></li>
<li data-k="Низкое артериальное давление (гипотензия) Артериальная гипотензия Пониженное давление Ортостатическая гипотензия Hypotension" data-letter="Н"><a href="ru/low-blood-pressure-hypotension.ru.html">Низкое артериальное давление (гипотензия)</a></li>
<li data-k="Никотиновая зависимость Табачная зависимость Табакокурение Синдром зависимости от табака Никотинизм Nicotine dependence Tobacco use disorder" data-letter="Н"><a href="ru/nicotine-addiction.ru.html">Никотиновая зависимость</a></li>
<li data-k="Нистагм Непроизвольные колебательные движения глаз Инфантильный нистагм Врождённый нистагм Приобретённый нистагм Nystagmus" data-letter="Н"><a href="ru/nystagmus.ru.html">Нистагм</a></li>
<li data-k="Норовирусная инфекция Норовирус Норуолк-вирус Желудочный грипп Зимняя рвотная болезнь Norovirus" data-letter="Н"><a href="ru/norovirus-infection.ru.html">Норовирусная инфекция</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Обезвоживание Дегидратация Эксикоз Гиповолемия Dehydration" data-letter="О"><a href="ru/dehydration.ru.html">Обезвоживание</a></li>
<li data-k="Обморожение Отморожение Холодовая травма Траншейная стопа Frostbite" data-letter="О"><a href="ru/frostbite.ru.html">Обморожение</a></li>
<li data-k="Обсессивно-компульсивное расстройство ОКР Невроз навязчивых состояний Навязчивости Obsessive-compulsive disorder OCD" data-letter="О"><a href="ru/obsessive-compulsive-disorder.ru.html">Обсессивно-компульсивное расстройство</a></li>
<li data-k="Ожирение Избыточная масса тела Морбидное ожирение Абдоминальное ожирение Obesity" data-letter="О"><a href="ru/fatness.ru.html">Ожирение</a></li>
<li data-k="Ожирение у детей Детское ожирение Ожирение у подростков Избыточный вес у детей Childhood obesity" data-letter="О"><a href="ru/obesity-in-children.ru.html">Ожирение у детей</a></li>
<li data-k="Ожоги Термический ожог Химический ожог Электроожог Ожоговая болезнь Burns" data-letter="О"><a href="ru/burns.ru.html">Ожоги</a></li>
<li data-k="Окклюзия вен сетчатки Тромбоз центральной вены сетчатки Тромбоз ветви центральной вены сетчатки Ретинальная венозная окклюзия ОЦВС ОВЦВС РВО Retinal vein occlusion RVO CRVO BRVO" data-letter="О"><a href="ru/retinal-vein-occlusion.ru.html">Окклюзия вен сетчатки</a></li>
<li data-k="Онихомикоз Грибковая инфекция ногтей Грибок ногтей Микоз ногтей Трихофития ногтей Tinea unguium Onychomycosis" data-letter="О"><a href="ru/onychomycosis.ru.html">Онихомикоз</a></li>
<li data-k="Опоясывающий лишай (герпес зостер) Герпес зостер Зостер Опоясывающий герпес Постгерпетическая невралгия" data-letter="О"><a href="ru/shingles-herpes-zoster.ru.html">Опоясывающий лишай (герпес зостер)</a></li>
<li data-k="Оппортунистические инфекции при ВИЧ ВИЧ-ассоциированные инфекции СПИД-индикаторные заболевания Opportunistic infections in HIV" data-letter="О"><a href="ru/opportunistic-infections-with-hiv.ru.html">Оппортунистические инфекции при ВИЧ</a></li>
<li data-k="Опухоли гипофиза Аденома гипофиза Пролактинома Акромегалия Болезнь Кушинга PitNET Pituitary tumors" data-letter="О"><a href="ru/tumors-of-the-pituitary-gland.ru.html">Опухоли гипофиза</a></li>
<li data-k="Опухоли головного мозга Глиома Глиобластома Менингиома Метастазы в головной мозг Brain tumors" data-letter="О"><a href="ru/brain-tumors.ru.html">Опухоли головного мозга</a></li>
<li data-k="Опухоли головного мозга у детей Медуллобластома Пилоцитарная астроцитома Эпендимома DIPG Детские опухоли ЦНС Pediatric brain tumors" data-letter="О"><a href="ru/brain-tumors-in-children.ru.html">Опухоли головного мозга у детей</a></li>
<li data-k="Опухоль Вильмса Нефробластома Вильмса опухоль Wilms tumor nephroblastoma" data-letter="О"><a href="ru/wilms-tumor.ru.html">Опухоль Вильмса</a></li>
<li data-k="Ортостатическая гипотензия Постуральная гипотензия Ортостатический коллапс Нейрогенная ортостатическая гипотензия ОГ Orthostatic hypotension Postural hypotension" data-letter="О"><a href="ru/orthostatic-hypotension.ru.html">Ортостатическая гипотензия</a></li>
<li data-k="Осложнения сахарного диабета Диабетическая ретинопатия Диабетическая нефропатия Диабетическая нейропатия Диабетическая стопа Кетоацидоз" data-letter="О"><a href="ru/complications-of-diabetes-mellitus.ru.html">Осложнения сахарного диабета</a></li>
<li data-k="Остеоартрит Остеоартроз Деформирующий остеоартроз Гонартроз Коксартроз ОА Osteoarthritis" data-letter="О"><a href="ru/osteoarthritis.ru.html">Остеоартрит</a></li>
<li data-k="Остеомаляция Нарушение минерализации кости у взрослых Размягчение костей Рахит взрослых Гипофосфатемическая остеомаляция Osteomalacia" data-letter="О"><a href="ru/osteomalacia.ru.html">Остеомаляция</a></li>
<li data-k="Остеомиелит Инфекции костей Спондилодисцит Перипротезная инфекция Osteomyelitis" data-letter="О"><a href="ru/osteomyelitis.ru.html">Остеомиелит</a></li>
<li data-k="Остеонекроз Асептический некроз Аваскулярный некроз Ишемический некроз кости Некроз головки бедра Osteonecrosis" data-letter="О"><a href="ru/osteonecrosis.ru.html">Остеонекроз</a></li>
<li data-k="Остеопороз Постменопаузальный остеопороз Хрупкость костей Остеопения Osteoporosis" data-letter="О"><a href="ru/osteoporosis.ru.html">Остеопороз</a></li>
<li data-k="Остроконечные кондиломы Аногенитальные бородавки Венерические бородавки ВПЧ-инфекция Genital warts" data-letter="О"><a href="ru/anogenital-warts.ru.html">Остроконечные кондиломы</a></li>
<li data-k="Острые лейкозы у детей Детский лейкоз ОЛЛ ОМЛ Острый лимфобластный лейкоз Childhood leukemia" data-letter="О"><a href="ru/acute-leukemia-in-children.ru.html">Острые лейкозы у детей</a></li>
<li data-k="Острый бактериальный простатит Острый простатит Простатит категории I ОБП Acute bacterial prostatitis ABP" data-letter="О"><a href="ru/acute-bacterial-prostatitis.ru.html">Острый бактериальный простатит</a></li>
<li data-k="Острый бактериальный сиалоаденит Острый гнойный сиалоаденит Острый гнойный паротит Бактериальный паротит Сиаладенит Acute bacterial sialadenitis Acute suppurative parotitis" data-letter="О"><a href="ru/acute-bacterial-sialoadenitis.ru.html">Острый бактериальный сиалоаденит</a></li>
<li data-k="Острый бактериальный цистит Инфекция мочевого пузыря Острый цистит Острый неосложнённый цистит ИМП Acute cystitis Bacterial cystitis Lower urinary tract infection" data-letter="О"><a href="ru/acute-bacterial-cystitis.ru.html">Острый бактериальный цистит</a></li>
<li data-k="Острый бронхиолит у детей Вирусный бронхиолит Острый бронхиолит РС-вирусный бронхиолит РСВ-инфекция нижних дыхательных путей Acute bronchiolitis RSV bronchiolitis" data-letter="О"><a href="ru/acute-bronchiolitis-in-children.ru.html">Острый бронхиолит у детей</a></li>
<li data-k="Острый бронхит Бронхит Острая инфекция нижних дыхательных путей Простуда в груди Acute bronchitis" data-letter="О"><a href="ru/acute-bronchitis.ru.html">Острый бронхит</a></li>
<li data-k="Острый вялый миелит ОВМ Полиомиелитоподобный синдром Энтеровирус D68 Acute flaccid myelitis AFM" data-letter="О"><a href="ru/acute-flaccid-myelitis.ru.html">Острый вялый миелит</a></li>
<li data-k="Острый гастроэнтерит Кишечная инфекция Желудочный грипп Норовирус Ротавирус Диарея путешественников Gastroenteritis" data-letter="О"><a href="ru/acute-gastroenteritis.ru.html">Острый гастроэнтерит</a></li>
<li data-k="Острый ларингит Острое воспаление гортани Острый катаральный ларингит Круп Acute laryngitis" data-letter="О"><a href="ru/acute-laryngitis.ru.html">Острый ларингит</a></li>
<li data-k="Острый лимфаденит Острое воспаление лимфатических узлов Гнойный лимфаденит Регионарный лимфаденит Acute lymphadenitis" data-letter="О"><a href="ru/acute-lymphadenitis.ru.html">Острый лимфаденит</a></li>
<li data-k="Острый лимфангит Лимфангиит Воспаление лимфатических сосудов Стволовой лимфангит Acute lymphangitis" data-letter="О"><a href="ru/acute-lymphangitis.ru.html">Острый лимфангит</a></li>
<li data-k="Острый лимфобластный лейкоз ОЛЛ Острый лимфолейкоз B-ОЛЛ T-ОЛЛ Acute lymphoblastic leukemia ALL" data-letter="О"><a href="ru/acute-lymphoblastic-leukemia.ru.html">Острый лимфобластный лейкоз</a></li>
<li data-k="Острый миелоидный лейкоз ОМЛ Острый миелобластный лейкоз Острый нелимфобластный лейкоз Острый промиелоцитарный лейкоз Acute myeloid leukemia AML" data-letter="О"><a href="ru/acute-myeloid-leukemia.ru.html">Острый миелоидный лейкоз</a></li>
<li data-k="Острый пиелонефрит Острая инфекция почки Инфекция верхних мочевых путей ИМП Acute pyelonephritis" data-letter="О"><a href="ru/acute-pyelonephritis.ru.html">Острый пиелонефрит</a></li>
<li data-k="Острый тубулоинтерстициальный нефрит Острый интерстициальный нефрит Лекарственный интерстициальный нефрит ОТИН ОИН Acute interstitial nephritis AIN" data-letter="О"><a href="ru/acute-tubulointerstitial-nephritis.ru.html">Острый тубулоинтерстициальный нефрит</a></li>
<li data-k="Острый фарингит Острое воспаление глотки Стрептококковый фарингит Тонзиллофарингит Acute pharyngitis Sore throat" data-letter="О"><a href="ru/acute-pharyngitis.ru.html">Острый фарингит</a></li>
<li data-k="Острый холангит Острый бактериальный холангит Восходящий холангит Гнойный холангит Acute cholangitis Ascending cholangitis" data-letter="О"><a href="ru/acute-cholangitis.ru.html">Острый холангит</a></li>
<li data-k="Острый холецистит Острое воспаление желчного пузыря Острый калькулёзный холецистит Острый бескаменный холецистит Acute cholecystitis" data-letter="О"><a href="ru/acute-cholecystitis.ru.html">Острый холецистит</a></li>
<li data-k="Отосклероз Отоспонгиоз Кохлеарный отосклероз Фенестральный отосклероз Otosclerosis Otospongiosis" data-letter="О"><a href="ru/otosclerosis.ru.html">Отосклероз</a></li>
<li data-k="Отравление свинцом Плюмбизм Сатурнизм Свинцовая интоксикация Lead poisoning" data-letter="О"><a href="ru/lead-poisoning.ru.html">Отравление свинцом</a></li>
<li data-k="Отравление угарным газом Отравление CO Отравление монооксидом углерода Карбоксигемоглобинемия Carbon monoxide poisoning" data-letter="О"><a href="ru/carbon-monoxide-poisoning.ru.html">Отравление угарным газом</a></li>
<li data-k="Отравления Интоксикация Передозировка Отравление угарным газом Отравление лекарствами" data-letter="О"><a href="ru/poisoning.ru.html">Отравления</a></li>
<li data-k="Отрубевидный лишай Разноцветный лишай Питириаз разноцветный Солнечный грибок Pityriasis versicolor Tinea versicolor" data-letter="О"><a href="ru/pityriasis.ru.html">Отрубевидный лишай</a></li>
<li data-k="Отслойка сетчатки Отслоение сетчатки Разрыв сетчатки Регматогенная отслойка Retinal detachment" data-letter="О"><a href="ru/retinal-detachment.ru.html">Отслойка сетчатки</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Паническое расстройство Панические атаки Эпизодическая пароксизмальная тревога Агорафобия Panic disorder" data-letter="П"><a href="ru/panic-disorder.ru.html">Паническое расстройство</a></li>
<li data-k="Панкреатит Острый панкреатит Хронический панкреатит Панкреонекроз Pancreatitis" data-letter="П"><a href="ru/pancreatitis.ru.html">Панкреатит</a></li>
<li data-k="Папиллома века Плоскоклеточная папиллома века Фиброэпителиальный полип века Акрохордон Eyelid papilloma Squamous papilloma of the eyelid" data-letter="П"><a href="ru/papilloma-of-the-century.ru.html">Папиллома века</a></li>
<li data-k="Паралич Белла Идиопатическая невропатия лицевого нерва Неврит лицевого нерва Парез лицевого нерва Bell&#x27;s palsy" data-letter="П"><a href="ru/bell-s-palsy.ru.html">Паралич Белла</a></li>
<li data-k="Парестетическая мералгия Болезнь Рота — Бернгардта Невропатия латерального кожного нерва бедра Синдром Рота Мералгия Рота Meralgia paresthetica" data-letter="П"><a href="ru/paresthetic-meralgia.ru.html">Парестетическая мералгия</a></li>
<li data-k="Паронихия Воспаление околоногтевого валика Паронихиальный панариций Околоногтевой панариций Paronychia" data-letter="П"><a href="ru/paronychia.ru.html">Паронихия</a></li>
<li data-k="Патологический фимоз Рубцовый фимоз Приобретённый фимоз Вторичный фимоз Pathological phimosis Secondary phimosis" data-letter="П"><a href="ru/pathological-phimosis.ru.html">Патологический фимоз</a></li>
<li data-k="Педикулёз тела (платяные вши) Платяные вши Платяной педикулёз Body lice Pediculosis corporis" data-letter="П"><a href="ru/body-lice-pediculosis-corporis.ru.html">Педикулёз тела (платяные вши)</a></li>
<li data-k="Пептическая язва Язвенная болезнь Язва желудка Язва двенадцатиперстной кишки Peptic ulcer" data-letter="П"><a href="ru/peptic-ulcer.ru.html">Пептическая язва</a></li>
<li data-k="Первичная недостаточность яичников ПНЯ Преждевременная недостаточность яичников Раннее истощение яичников POI POF" data-letter="П"><a href="ru/primary-ovarian-insufficiency.ru.html">Первичная недостаточность яичников</a></li>
<li data-k="Первичный гиперальдостеронизм Первичный альдостеронизм Синдром Конна Альдостерома Идиопатический гиперальдостеронизм ПГА Primary aldosteronism Conn syndrome" data-letter="П"><a href="ru/primary-hyperaldosteronism.ru.html">Первичный гиперальдостеронизм</a></li>
<li data-k="Первичный гиперпаратиреоз Первичная гиперфункция паращитовидных желёз Аденома паращитовидной железы Болезнь Реклингхаузена ПГПТ Primary hyperparathyroidism PHPT" data-letter="П"><a href="ru/primary-hyperparathyroidism.ru.html">Первичный гиперпаратиреоз</a></li>
<li data-k="Передозировка опиоидов Отравление опиоидами Передозировка фентанила Передозировка героина Opioid overdose" data-letter="П"><a href="ru/opioid-overdose.ru.html">Передозировка опиоидов</a></li>
<li data-k="Перекрут яичка Перекрут семенного канатика Тестикулярная торсия Заворот яичка Testicular torsion Spermatic cord torsion" data-letter="П"><a href="ru/testicular-torsion.ru.html">Перекрут яичка</a></li>
<li data-k="Перекрут яичника Аднексальная торсия Перекрут придатков матки Перекрут ножки яичника Перекрут кисты яичника Ovarian torsion Adnexal torsion" data-letter="П"><a href="ru/ovarian-torsion.ru.html">Перекрут яичника</a></li>
<li data-k="Перелом головки лучевой кости Перелом головки луча Перелом проксимального отдела лучевой кости Перелом верхнего конца лучевой кости Radial head fracture" data-letter="П"><a href="ru/fracture-of-the-head-of-the-radius.ru.html">Перелом головки лучевой кости</a></li>
<li data-k="Перелом диафиза бедренной кости Перелом тела бедренной кости Диафизарный перелом бедра Перелом бедра Femoral shaft fracture" data-letter="П"><a href="ru/fracture-of-the-femoral-diaphysis.ru.html">Перелом диафиза бедренной кости</a></li>
<li data-k="Перелом диафиза большеберцовой кости Перелом тела большеберцовой кости Диафизарный перелом голени Перелом голени Tibial shaft fracture" data-letter="П"><a href="ru/fracture-of-the-tibial-diaphysis.ru.html">Перелом диафиза большеберцовой кости</a></li>
<li data-k="Перелом диафиза костей предплечья Перелом тела лучевой кости Перелом тела локтевой кости Перелом обеих костей предплечья Перелом Монтеджи Перелом Галеацци Forearm shaft fracture" data-letter="П"><a href="ru/fracture-of-the-diaphysis-of-the-forearm-bones.ru.html">Перелом диафиза костей предплечья</a></li>
<li data-k="Перелом диафиза плечевой кости Перелом тела плечевой кости Диафизарный перелом плеча Перелом плеча Перелом Холстейна — Льюиса Humeral shaft fracture" data-letter="П"><a href="ru/fracture-of-the-humerus-diaphysis.ru.html">Перелом диафиза плечевой кости</a></li>
<li data-k="Перелом дистального отдела лучевой кости Перелом лучевой кости в типичном месте Перелом Коллеса Перелом Смита Перелом Бартона Перелом запястья Distal radius fracture" data-letter="П"><a href="ru/fracture-of-the-distal-radius.ru.html">Перелом дистального отдела лучевой кости</a></li>
<li data-k="Перелом зуба Перелом коронки зуба Перелом корня зуба Коронково-корневой перелом Скол зуба Трещина зуба Tooth fracture Cracked tooth" data-letter="П"><a href="ru/tooth-fracture.ru.html">Перелом зуба</a></li>
<li data-k="Перелом ключицы Перелом диафиза ключицы Перелом акромиального конца ключицы Перелом грудинного конца ключицы Clavicle fracture Collarbone fracture" data-letter="П"><a href="ru/broken-collarbone.ru.html">Перелом ключицы</a></li>
<li data-k="Перелом костей носа Перелом носа Перелом носовых костей Травма носа Nasal fracture Broken nose" data-letter="П"><a href="ru/fractured-nose-bones.ru.html">Перелом костей носа</a></li>
<li data-k="Перелом ладьевидной кости запястья Перелом ладьевидной кости кисти Перелом ладьевидной кости Ложный сустав ладьевидной кости Scaphoid fracture" data-letter="П"><a href="ru/fracture-of-the-navicular-bone-of-the-wrist.ru.html">Перелом ладьевидной кости запястья</a></li>
<li data-k="Перелом лодыжек Перелом лодыжки Перелом голеностопного сустава Двухлодыжечный перелом Трёхлодыжечный перелом Перелом Мезоннёва Ankle fracture Malleolar fracture" data-letter="П"><a href="ru/broken-ankles.ru.html">Перелом лодыжек</a></li>
<li data-k="Перелом нижней челюсти Мандибулярный перелом Перелом челюсти Перелом мыщелкового отростка Перелом угла нижней челюсти Mandibular fracture Broken jaw" data-letter="П"><a href="ru/fracture-of-the-lower-jaw.ru.html">Перелом нижней челюсти</a></li>
<li data-k="Перелом проксимального отдела бедренной кости Перелом шейки бедренной кости Перелом шейки бедра Вертельный перелом бедренной кости Чрезвертельный перелом Подвертельный перелом Hip fracture Proximal femoral fracture" data-letter="П"><a href="ru/fracture-of-the-proximal-femur.ru.html">Перелом проксимального отдела бедренной кости</a></li>
<li data-k="Перелом проксимального отдела плечевой кости Перелом верхнего отдела плечевой кости Перелом хирургической шейки плечевой кости Перелом большого бугорка Переломовывих плеча Proximal humerus fracture" data-letter="П"><a href="ru/fracture-of-the-proximal-humerus.ru.html">Перелом проксимального отдела плечевой кости</a></li>
<li data-k="Перелом ребра Переломы рёбер Перелом рёбер Множественные переломы рёбер Флотирующая грудная клетка Rib fracture Flail chest" data-letter="П"><a href="ru/rib-fracture.ru.html">Перелом ребра</a></li>
<li data-k="Перелом скуловой кости Перелом скуло-глазничного комплекса Перелом скуловой дуги Перелом скулы Zygomatic fracture Zygomaticomaxillary complex fracture" data-letter="П"><a href="ru/fracture-of-the-zygomatic-bone.ru.html">Перелом скуловой кости</a></li>
<li data-k="Перелом фаланги пальца кисти Перелом пальца руки Перелом фаланги большого пальца кисти Перелом ногтевой фаланги Костный молоткообразный палец Finger fracture Phalangeal fracture" data-letter="П"><a href="ru/fracture-of-the-phalanx-of-the-finger-of-the-hand.ru.html">Перелом фаланги пальца кисти</a></li>
<li data-k="Перелом фаланги пальца стопы Перелом пальца ноги Перелом большого пальца стопы Перелом мизинца стопы Toe fracture Phalangeal fracture of the foot" data-letter="П"><a href="ru/fracture-of-the-phalanx-of-the-toe.ru.html">Перелом фаланги пальца стопы</a></li>
<li data-k="Переломы Перелом кости Открытый перелом Стрессовый перелом Fractures" data-letter="П"><a href="ru/fractures.ru.html">Переломы</a></li>
<li data-k="Перианальный раздражительный контактный дерматит Ирритантный перианальный дерматит Простой контактный дерматит перианальной области Дерматит, связанный с недержанием Perianal irritant contact dermatitis Incontinence-associated dermatitis IAD" data-letter="П"><a href="ru/perianal-irritable-contact-dermatitis.ru.html">Перианальный раздражительный контактный дерматит</a></li>
<li data-k="Перианальный стрептококковый дерматит Перианальная стрептококковая инфекция Перианальный стрептококковый целлюлит Перианальная стрептодермия Perianal streptococcal dermatitis Perianal streptococcal disease" data-letter="П"><a href="ru/perianal-streptococcal-dermatitis.ru.html">Перианальный стрептококковый дерматит</a></li>
<li data-k="Периапикальный абсцесс зуба Апикальный абсцесс Абсцесс у верхушки корня Острый гнойный периодонтит Зубной абсцесс Periapical abscess Dental abscess" data-letter="П"><a href="ru/periapical-tooth-abscess.ru.html">Периапикальный абсцесс зуба</a></li>
<li data-k="Перикоронит Перикоронарит Воспаление десневого капюшона Затруднённое прорезывание зуба мудрости Pericoronitis" data-letter="П"><a href="ru/pericoronitis.ru.html">Перикоронит</a></li>
<li data-k="Перитонит Воспаление брюшины Спонтанный бактериальный перитонит Вторичный перитонит СБП Peritonitis" data-letter="П"><a href="ru/peritonitis.ru.html">Перитонит</a></li>
<li data-k="Перфорация барабанной перепонки Разрыв барабанной перепонки Травматическая перфорация барабанной перепонки Отверстие в барабанной перепонке Tympanic membrane perforation Perforated eardrum" data-letter="П"><a href="ru/perforation-of-the-eardrum.ru.html">Перфорация барабанной перепонки</a></li>
<li data-k="Перхоть и себорейный дерматит Себорея Себорейный дерматит Перхоть Молочные корочки Seborrheic dermatitis Dandruff" data-letter="П"><a href="ru/dandruff-and-seborrheic-dermatitis.ru.html">Перхоть и себорейный дерматит</a></li>
<li data-k="Пилонидальная болезнь Эпителиальный копчиковый ход Пилонидальная киста Пилонидальный синус Копчиковая киста ЭКХ Pilonidal disease Pilonidal sinus" data-letter="П"><a href="ru/pilonidal-disease.ru.html">Пилонидальная болезнь</a></li>
<li data-k="Пирофосфатная артропатия Болезнь отложения кристаллов пирофосфата кальция Хондрокальциноз Псевдоподагра Пирофосфатный артрит БОПК CPPD Calcium pyrophosphate deposition disease" data-letter="П"><a href="ru/pyrophosphate-arthropathy.ru.html">Пирофосфатная артропатия</a></li>
<li data-k="Пищевая аллергия Аллергия на еду Аллергия на арахис Пищевая анафилаксия FPIES Food allergy" data-letter="П"><a href="ru/food-allergies.ru.html">Пищевая аллергия</a></li>
<li data-k="Пищевая токсикоинфекция Clostridium perfringens Пищевое отравление, вызванное Clostridium perfringens Клостридиальная пищевая токсикоинфекция ПТИ клостридиальной этиологии Clostridium perfringens food poisoning" data-letter="П"><a href="ru/food-poisoning-with-clostridium-perfringens.ru.html">Пищевая токсикоинфекция Clostridium perfringens</a></li>
<li data-k="Пищевод Барретта Метаплазия Барретта Синдром Барретта Цилиндроклеточная метаплазия пищевода ПБ Barrett&#x27;s esophagus" data-letter="П"><a href="ru/barrett-s-esophagus.ru.html">Пищевод Барретта</a></li>
<li data-k="Пищевое отравление Bacillus cereus Пищевая токсикоинфекция Bacillus cereus Синдром жареного риса Рвотная и диарейная формы отравления B. cereus Bacillus cereus food poisoning Fried rice syndrome" data-letter="П"><a href="ru/bacillus-cereus-food-poisoning.ru.html">Пищевое отравление Bacillus cereus</a></li>
<li data-k="Пневмококковые инфекции Пневмококк Streptococcus pneumoniae Пневмококковая пневмония Пневмококковый менингит Pneumococcal infections" data-letter="П"><a href="ru/pneumococcal-infections.ru.html">Пневмококковые инфекции</a></li>
<li data-k="Пневмония Воспаление лёгких Внебольничная пневмония Госпитальная пневмония Бронхопневмония Pneumonia" data-letter="П"><a href="ru/pneumonia.ru.html">Пневмония</a></li>
<li data-k="Пневмоторакс (коллапс лёгкого) Коллапс лёгкого Спадение лёгкого Спонтанный пневмоторакс Напряжённый пневмоторакс Ателектаз Pneumothorax" data-letter="П"><a href="ru/pneumothorax-collapsed-lung.ru.html">Пневмоторакс (коллапс лёгкого)</a></li>
<li data-k="Пневмоцистная пневмония Пневмоцистоз PCP PJP Pneumocystis jirovecii Pneumocystis pneumonia" data-letter="П"><a href="ru/pneumocystis-pneumonia.ru.html">Пневмоцистная пневмония</a></li>
<li data-k="Поверхностный тромбофлебит Тромбоз поверхностных вен Тромбофлебит подкожных вен Варикотромбофлебит ТПВ Superficial vein thrombosis Superficial thrombophlebitis" data-letter="П"><a href="ru/superficial-thrombophlebitis.ru.html">Поверхностный тромбофлебит</a></li>
<li data-k="Повреждение акромиально-ключичного сочленения Вывих акромиального конца ключицы Разрыв акромиально-ключичного сочленения Повреждение акромиально-ключичного сустава Повреждение АКС Acromioclavicular joint injury AC joint separation Shoulder separation" data-letter="П"><a href="ru/damage-to-the-acromioclavicular-joint.ru.html">Повреждение акромиально-ключичного сочленения</a></li>
<li data-k="Повреждение медиальной коллатеральной связки колена Повреждение внутренней боковой связки коленного сустава Разрыв медиальной коллатеральной связки Растяжение внутренней боковой связки колена МКС MCL injury Medial collateral ligament injury" data-letter="П"><a href="ru/injury-to-the-medial-collateral-ligament-of-the-knee.ru.html">Повреждение медиальной коллатеральной связки колена</a></li>
<li data-k="Повреждение передней крестообразной связки Разрыв передней крестообразной связки Разрыв ПКС Передняя нестабильность коленного сустава ПКС ACL injury Anterior cruciate ligament tear" data-letter="П"><a href="ru/anterior-cruciate-ligament-injury.ru.html">Повреждение передней крестообразной связки</a></li>
<li data-k="Повреждения вращательной манжеты плеча Разрыв вращательной манжеты Импинджмент-синдром Тендинит надостной мышцы Плечелопаточный периартрит Rotator cuff injuries" data-letter="П"><a href="ru/rotator-cuff-injuries.ru.html">Повреждения вращательной манжеты плеча</a></li>
<li data-k="Повреждения плечевого сплетения Плексопатия Паралич Эрба Паралич Клюмпке Родовой паралич Невралгическая амиотрофия Brachial plexus injury" data-letter="П"><a href="ru/brachial-plexus-injuries.ru.html">Повреждения плечевого сплетения</a></li>
<li data-k="Подагра Подагрический артрит Гиперурикемия Тофусная подагра Gout" data-letter="П"><a href="ru/gout.ru.html">Подагра</a></li>
<li data-k="Подвывих головки лучевой кости у детей Болезненная пронация Пронационный подвывих Подвывих Шассеньяка Локоть няни Radial head subluxation Pulled elbow Nursemaid&#x27;s elbow" data-letter="П"><a href="ru/radial-head-subluxation-in-children.ru.html">Подвывих головки лучевой кости у детей</a></li>
<li data-k="Подошвенный фасциит Плантарный фасциит Плантарная фасциопатия Подошвенная фасциопатия Синдром болезненной пятки Plantar fasciitis Plantar heel pain" data-letter="П"><a href="ru/plantar-fasciitis.ru.html">Подошвенный фасциит</a></li>
<li data-k="Поздняя дискинезия Тардивная дискинезия Поздняя нейролептическая дискинезия Лекарственная (тардивная) дискинезия ПД TD Tardive dyskinesia" data-letter="П"><a href="ru/tardive-dyskinesia.ru.html">Поздняя дискинезия</a></li>
<li data-k="Полиомиелит и постполиомиелитный синдром Полиомиелит Детский паралич ППС Вакцинородственный полиовирус Poliomyelitis Post-polio syndrome" data-letter="П"><a href="ru/poliomyelitis-and-post-polio-syndrome.ru.html">Полиомиелит и постполиомиелитный синдром</a></li>
<li data-k="Полип шейки матки Полип цервикального канала Эндоцервикальный полип Полип цервикса Cervical polyp Endocervical polyp" data-letter="П"><a href="ru/cervical-polyp.ru.html">Полип шейки матки</a></li>
<li data-k="Полип эндометрия Эндометриальный полип Полип тела матки Полип полости матки Полипоз эндометрия Endometrial polyp Uterine polyp" data-letter="П"><a href="ru/endometrial-polyp.ru.html">Полип эндометрия</a></li>
<li data-k="Полипы желчного пузыря Полип желчного пузыря Полипоз желчного пузыря Полиповидные образования желчного пузыря Холестериновый полип Gallbladder polyps" data-letter="П"><a href="ru/gallbladder-polyps.ru.html">Полипы желчного пузыря</a></li>
<li data-k="Полипы толстой кишки Полипы кишечника Аденома толстой кишки Зубчатые полипы Семейный аденоматозный полипоз Colonic polyps" data-letter="П"><a href="ru/colonic-polyps.ru.html">Полипы толстой кишки</a></li>
<li data-k="Полный вывих зуба Авульсия зуба Экзартикуляция зуба Выбитый зуб Травматическое выпадение зуба Tooth avulsion Dental avulsion" data-letter="П"><a href="ru/complete-dislocation-of-the-tooth.ru.html">Полный вывих зуба</a></li>
<li data-k="Порфирии Острая перемежающаяся порфирия Поздняя кожная порфирия Эритропоэтическая протопорфирия Porphyria" data-letter="П"><a href="ru/porfiry.ru.html">Порфирии</a></li>
<li data-k="Послеродовая депрессия Перинатальная депрессия Постнатальная депрессия Послеродовой психоз Бэби-блюз Postpartum depression" data-letter="П"><a href="ru/postpartum-depression.ru.html">Послеродовая депрессия</a></li>
<li data-k="Послеродовое кровотечение Первичное послеродовое кровотечение Вторичное послеродовое кровотечение Раннее и позднее послеродовое кровотечение Атоническое кровотечение ПРК PPH Postpartum haemorrhage" data-letter="П"><a href="ru/postpartum-bleeding.ru.html">Послеродовое кровотечение</a></li>
<li data-k="Послеродовой тиреоидит Постпартальный тиреоидит Послеродовой безболевой тиреоидит ПТ Postpartum thyroiditis" data-letter="П"><a href="ru/postpartum-thyroiditis.ru.html">Послеродовой тиреоидит</a></li>
<li data-k="Поствоспалительная гиперпигментация Поствоспалительный меланоз Поствоспалительная пигментация ПВГ Postinflammatory hyperpigmentation PIH" data-letter="П"><a href="ru/post-inflammatory-hyperpigmentation.ru.html">Поствоспалительная гиперпигментация</a></li>
<li data-k="Постковидное состояние (длительный COVID) Длительный COVID Long COVID Постковидный синдром PASC" data-letter="П"><a href="ru/postcovoid-condition-prolonged-covid.ru.html">Постковидное состояние (длительный COVID)</a></li>
<li data-k="Посттравматическое стрессовое расстройство (ПТСР) ПТСР Комплексное ПТСР Острое стрессовое расстройство PTSD" data-letter="П"><a href="ru/post-traumatic-stress-disorder-ptsd.ru.html">Посттравматическое стрессовое расстройство (ПТСР)</a></li>
<li data-k="Почечная недостаточность Острое повреждение почек ОПП Хроническая почечная недостаточность Терминальная ХБП Уремия Kidney failure" data-letter="П"><a href="ru/kidney-failure.ru.html">Почечная недостаточность</a></li>
<li data-k="Преддиабет Нарушенная гликемия натощак Нарушенная толерантность к глюкозе Промежуточная гипергликемия Prediabetes" data-letter="П"><a href="ru/prediabetes.ru.html">Преддиабет</a></li>
<li data-k="Предлежание плаценты Низкое расположение плаценты Placenta praevia Placenta previa" data-letter="П"><a href="ru/placenta-previa.ru.html">Предлежание плаценты</a></li>
<li data-k="Предменструальный синдром ПМС Предменструальное дисфорическое расстройство ПМДР PMS PMDD" data-letter="П"><a href="ru/premenstrual-syndrome.ru.html">Предменструальный синдром</a></li>
<li data-k="Преждевременная отслойка нормально расположенной плаценты Отслойка плаценты ПОНРП Placental abruption Abruptio placentae" data-letter="П"><a href="ru/premature-detachment-of-a-normally-located-placenta.ru.html">Преждевременная отслойка нормально расположенной плаценты</a></li>
<li data-k="Преждевременные роды Преждевременный разрыв плодных оболочек Угроза преждевременных родов Короткая шейка матки Preterm labor" data-letter="П"><a href="ru/premature-birth.ru.html">Преждевременные роды</a></li>
<li data-k="Пресептальный целлюлит Периорбитальный целлюлит Флегмона века Пресептальная флегмона Preseptal cellulitis Periorbital cellulitis" data-letter="П"><a href="ru/preseptal-cellulite.ru.html">Пресептальный целлюлит</a></li>
<li data-k="Преходящая прокталгия Прокталгия фугакс Спазм анального сфинктера Функциональная аноректальная боль Proctalgia fugax" data-letter="П"><a href="ru/transient-proctalgia.ru.html">Преходящая прокталгия</a></li>
<li data-k="Прогрессирующий супрануклеарный паралич ПСП Синдром Стила–Ричардсона–Ольшевского Таупатия PSP" data-letter="П"><a href="ru/progressive-supranuclear-palsy.ru.html">Прогрессирующий супрануклеарный паралич</a></li>
<li data-k="Проктит Воспаление прямой кишки Язвенный проктит Лучевой проктит Proctitis" data-letter="П"><a href="ru/proctitis.ru.html">Проктит</a></li>
<li data-k="Пролапс митрального клапана ПМК Болезнь Барлоу Миксоматозная дегенерация митрального клапана Митральная регургитация Mitral valve prolapse" data-letter="П"><a href="ru/mitral-valve-prolapse.ru.html">Пролапс митрального клапана</a></li>
<li data-k="Пролапс тазовых органов Генитальный пролапс Опущение и выпадение тазовых органов Опущение стенок влагалища Выпадение матки ПТО Pelvic organ prolapse POP" data-letter="П"><a href="ru/pelvic-organ-prolapse.ru.html">Пролапс тазовых органов</a></li>
<li data-k="Пролежни Повреждение от давления Декубитальная язва Пролежневая язва Pressure ulcer Bedsore" data-letter="П"><a href="ru/pressure-sores.ru.html">Пролежни</a></li>
<li data-k="Простая киста печени Непаразитарная простая киста печени Солитарная киста печени Билиарная киста печени Simple hepatic cyst Simple liver cyst" data-letter="П"><a href="ru/simple-liver-cyst.ru.html">Простая киста печени</a></li>
<li data-k="Простой герпес Герпес на губах Лабиальный герпес Герпес губ Лихорадка на губах Герпетический стоматит Генитальный герпес ВПГ-1 ВПГ-2 HSV-1 HSV-2 Herpes simplex HSV" data-letter="П"><a href="ru/herpes-simplex.ru.html">Простой герпес</a></li>
<li data-k="Простуда ОРВИ Острый назофарингит Насморк Риновирусная инфекция Common cold" data-letter="П"><a href="ru/common-cold.ru.html">Простуда</a></li>
<li data-k="Психотические расстройства Психоз Шизофрения Шизоаффективное расстройство Бредовое расстройство Первый психотический эпизод Psychotic disorders" data-letter="П"><a href="ru/psychotic-disorders.ru.html">Психотические расстройства</a></li>
<li data-k="Псориаз Чешуйчатый лишай Бляшечный псориаз Каплевидный псориаз Пустулёзный псориаз Psoriasis" data-letter="П"><a href="ru/psoriasis.ru.html">Псориаз</a></li>
<li data-k="Псориатический артрит ПсА Псориатическая артропатия Псориатический спондилоартрит Psoriatic arthritis" data-letter="П"><a href="ru/psoriatic-arthritis.ru.html">Псориатический артрит</a></li>
<li data-k="Птеригиум Крыловидная плева Крыловидный птеригиум Глаз сёрфера Pterygium Surfer&#x27;s eye" data-letter="П"><a href="ru/pterygium.ru.html">Птеригиум</a></li>
<li data-k="Птичий грипп Грипп птиц H5N1 H7N9 Высокопатогенный птичий грипп Avian influenza Bird flu" data-letter="П"><a href="ru/avian-influenza.ru.html">Птичий грипп</a></li>
<li data-k="Птоз верхнего века Блефароптоз Опущение верхнего века Птоз века Blepharoptosis Ptosis" data-letter="П"><a href="ru/ptosis-of-the-upper-eyelid.ru.html">Птоз верхнего века</a></li>
<li data-k="Пузырно-мочеточниковый рефлюкс Везикоуретеральный рефлюкс Мочеточниковый рефлюкс ПМР Vesicoureteral reflux VUR" data-letter="П"><a href="ru/vesicoureteral-reflux.ru.html">Пузырно-мочеточниковый рефлюкс</a></li>
<li data-k="Пузырчатка Пемфигус Вульгарная пузырчатка Листовидная пузырчатка Паранеопластическая пузырчатка Pemphigus" data-letter="П"><a href="ru/pemphigus.ru.html">Пузырчатка</a></li>
<li data-k="Пульпит Воспаление пульпы зуба Обратимый пульпит Необратимый пульпит Pulpitis" data-letter="П"><a href="ru/pulpitis.ru.html">Пульпит</a></li>
<li data-k="Пятая болезнь (инфекционная эритема) Инфекционная эритема Парвовирус B19 Синдром «отшлёпанных щёк» Fifth disease" data-letter="П"><a href="ru/fifth-disease-erythema-infectiosum.ru.html">Пятая болезнь (инфекционная эритема)</a></li>
</ul></div>
<div class="ed-group" data-letter="Р"><h3 id="l-%D0%A0">Р</h3>
<ul>
<li data-k="Разрыв ахиллова сухожилия Разрыв пяточного сухожилия Повреждение ахиллова сухожилия Achilles tendon rupture" data-letter="Р"><a href="ru/achilles-tendon-rupture.ru.html">Разрыв ахиллова сухожилия</a></li>
<li data-k="Разрыв мениска коленного сустава Повреждение мениска коленного сустава Разрыв мениска Дегенеративный разрыв мениска Meniscus tear Meniscal tear" data-letter="Р"><a href="ru/rupture-of-the-meniscus-of-the-knee-joint.ru.html">Разрыв мениска коленного сустава</a></li>
<li data-k="Разрыв промежности при родах Акушерский разрыв промежности Перинеальный разрыв Акушерская травма анального сфинктера Perineal tear OASIS" data-letter="Р"><a href="ru/perineal-rupture-during-childbirth.ru.html">Разрыв промежности при родах</a></li>
<li data-k="Разрыв селезёнки Травматический разрыв селезёнки Травма селезёнки Спонтанный разрыв селезёнки Splenic rupture Splenic injury" data-letter="Р"><a href="ru/rupture-of-the-spleen.ru.html">Разрыв селезёнки</a></li>
<li data-k="Разрыв сетчатки Клапанный разрыв сетчатки Подковообразный разрыв сетчатки Периферический разрыв сетчатки Retinal tear Retinal break" data-letter="Р"><a href="ru/retinal-rupture.ru.html">Разрыв сетчатки</a></li>
<li data-k="Рак влагалища Первичный рак влагалища Злокачественная опухоль влагалища Vaginal cancer Carcinoma of the vagina" data-letter="Р"><a href="ru/vaginal-cancer.ru.html">Рак влагалища</a></li>
<li data-k="Рак вульвы Первичный рак вульвы Злокачественная опухоль вульвы Vulvar cancer Carcinoma of the vulva" data-letter="Р"><a href="ru/vulvar-cancer.ru.html">Рак вульвы</a></li>
<li data-k="Рак глаза Внутриглазная меланома Увеальная меланома Ретинобластома Опухоли конъюнктивы и век" data-letter="Р"><a href="ru/eye-cancer.ru.html">Рак глаза</a></li>
<li data-k="Рак головы и шеи Плоскоклеточный рак головы и шеи Рак полости рта Рак ротоглотки Рак гортани Рак носоглотки" data-letter="Р"><a href="ru/head-and-neck-cancer.ru.html">Рак головы и шеи</a></li>
<li data-k="Рак горла Рак ротоглотки Рак гортани Рак гортаноглотки Рак носоглотки Гипофарингеальный рак Плоскоклеточный рак глотки" data-letter="Р"><a href="ru/throat-cancer.ru.html">Рак горла</a></li>
<li data-k="Рак желудка Рак желудка Злокачественная опухоль желудка Gastric cancer Gastric adenocarcinoma" data-letter="Р"><a href="ru/stomach-cancer.ru.html">Рак желудка</a></li>
<li data-k="Рак желчного пузыря Рак желчного пузыря Злокачественная опухоль желчного пузыря Gallbladder cancer Carcinoma of the gallbladder" data-letter="Р"><a href="ru/gallbladder-cancer.ru.html">Рак желчного пузыря</a></li>
<li data-k="Рак желчных протоков Рак желчных протоков Холангиокарцинома Intrahepatic cholangiocarcinoma Extrahepatic cholangiocarcinoma" data-letter="Р"><a href="ru/cancer-of-the-bile-ducts.ru.html">Рак желчных протоков</a></li>
<li data-k="Рак кишечника Рак тонкой кишки Аденокарцинома тонкой кишки Рак двенадцатиперстной кишки Рак тощей кишки Рак подвздошной кишки" data-letter="Р"><a href="ru/bowel-cancer.ru.html">Рак кишечника</a></li>
<li data-k="Рак кожи Базальноклеточный рак Плоскоклеточный рак кожи Меланома кожи Немеланомный рак кожи" data-letter="Р"><a href="ru/skin-cancer.ru.html">Рак кожи</a></li>
<li data-k="Рак костей Остеосаркома Саркома Юинга Хондросаркома Первичная саркома кости Метастазы в кости" data-letter="Р"><a href="ru/bone-cancer.ru.html">Рак костей</a></li>
<li data-k="Рак лёгких Рак лёгких Рак лёгкого Злокачественная опухоль бронха и лёгкого Немелкоклеточный рак лёгкого Мелкоклеточный рак лёгкого Lung cancer" data-letter="Р"><a href="ru/lung-cancer.ru.html">Рак лёгких</a></li>
<li data-k="Рак матки Рак эндометрия Эндометриоидная карцинома Лейомиосаркома матки Эндометриальная стромальная саркома Карциносаркома матки" data-letter="Р"><a href="ru/uterine-cancer.ru.html">Рак матки</a></li>
<li data-k="Рак молочной железы Рак молочной железы Рак груди Карцинома молочной железы Breast cancer Breast carcinoma" data-letter="Р"><a href="ru/breast-cancer.ru.html">Рак молочной железы</a></li>
<li data-k="Рак молочной железы у мужчин Рак молочной железы у мужчин Мужской рак молочной железы Мужской рак груди Male breast cancer Male breast carcinoma" data-letter="Р"><a href="ru/breast-cancer-in-men.ru.html">Рак молочной железы у мужчин</a></li>
<li data-k="Рак мочевого пузыря Рак мочевого пузыря Уротелиальная карцинома мочевого пузыря Переходноклеточный рак мочевого пузыря Bladder cancer Urothelial carcinoma of the bladder" data-letter="Р"><a href="ru/bladder-cancer.ru.html">Рак мочевого пузыря</a></li>
<li data-k="Рак надпочечников Карцинома коры надпочечника Феохромоцитома Параганглиома Нейробластома надпочечника Метастаз в надпочечник" data-letter="Р"><a href="ru/cancer-of-the-adrenal-glands.ru.html">Рак надпочечников</a></li>
<li data-k="Рак носа Рак полости носа Рак околоносовых пазух Плоскоклеточный рак носа Аденокарцинома пазух Эстезионейробластома" data-letter="Р"><a href="ru/nasal-cancer.ru.html">Рак носа</a></li>
<li data-k="Рак печени Гепатоцеллюлярная карцинома Печёночно-клеточный рак Холангиокарцинома Фиброламеллярная карцинома" data-letter="Р"><a href="ru/liver-cancer.ru.html">Рак печени</a></li>
<li data-k="Рак пищевода Рак пищевода Карцинома пищевода Плоскоклеточный рак пищевода Аденокарцинома пищевода Esophageal cancer Esophageal carcinoma" data-letter="Р"><a href="ru/cancer-of-the-esophagus.ru.html">Рак пищевода</a></li>
<li data-k="Рак поджелудочной железы Рак поджелудочной железы Протоковая аденокарцинома поджелудочной железы Экзокринный рак поджелудочной железы Pancreatic cancer Pancreatic ductal adenocarcinoma" data-letter="Р"><a href="ru/pancreatic-cancer.ru.html">Рак поджелудочной железы</a></li>
<li data-k="Рак полости рта Рак полости рта Плоскоклеточный рак полости рта Рак губы Рак языка Oral cavity cancer Oral squamous cell carcinoma" data-letter="Р"><a href="ru/oral-cancer.ru.html">Рак полости рта</a></li>
<li data-k="Рак почки Рак почки Почечно-клеточный рак Почечно-клеточная карцинома Гипернефрома Renal cell carcinoma Kidney cancer" data-letter="Р"><a href="ru/kidney-cancer.ru.html">Рак почки</a></li>
<li data-k="Рак предстательной железы Рак предстательной железы Рак простаты Аденокарцинома предстательной железы Prostate cancer Prostate adenocarcinoma" data-letter="Р"><a href="ru/prostate-cancer.ru.html">Рак предстательной железы</a></li>
<li data-k="Рак слюнных желез Рак слюнных желез Злокачественные опухоли слюнных желез Карцинома слюнной железы Salivary gland cancer Salivary gland carcinoma" data-letter="Р"><a href="ru/cancer-of-the-salivary-glands.ru.html">Рак слюнных желез</a></li>
<li data-k="Рак тимуса Рак тимуса Рак вилочковой железы Тимома Тимическая карцинома Thymoma Thymic carcinoma Thymic epithelial tumor" data-letter="Р"><a href="ru/cancer-of-the-thymus.ru.html">Рак тимуса</a></li>
<li data-k="Рак шейки матки Рак шейки матки Карцинома шейки матки Рак цервикального канала Cervical cancer Cervical carcinoma" data-letter="Р"><a href="ru/cervical-cancer.ru.html">Рак шейки матки</a></li>
<li data-k="Рак щитовидной железы Рак щитовидной железы Карцинома щитовидной железы Папиллярный рак Фолликулярный рак Медуллярный рак Анапластический рак Thyroid cancer" data-letter="Р"><a href="ru/thyroid-cancer.ru.html">Рак щитовидной железы</a></li>
<li data-k="Рак яичек Рак яичек Рак семенников Герминогенная опухоль яичка Семинома Несеминома Testicular cancer Testicular germ cell tumor" data-letter="Р"><a href="ru/testicular-cancer.ru.html">Рак яичек</a></li>
<li data-k="Рак яичников Рак яичников Карцинома яичника Рак маточной трубы Первичный рак брюшины Ovarian cancer Ovarian carcinoma" data-letter="Р"><a href="ru/ovarian-cancer.ru.html">Рак яичников</a></li>
<li data-k="Рассеянный склероз Рассеянный склероз РС Multiple sclerosis MS Демиелинизирующее заболевание центральной нервной системы" data-letter="Р"><a href="ru/multiple-sclerosis.ru.html">Рассеянный склероз</a></li>
<li data-k="Расстройства аутистического спектра РАС Аутизм Расстройство аутистического спектра Autism spectrum disorder (ASD)" data-letter="Р"><a href="ru/autism-spectrum-disorders.ru.html">Расстройства аутистического спектра</a></li>
<li data-k="Расстройства вкуса и обоняния Аносмия Гипосмия Паросмия Фантосмия Агевзия Дисгевзия Потеря обоняния Smell and taste disorders" data-letter="Р"><a href="ru/disorders-of-taste-and-smell.ru.html">Расстройства вкуса и обоняния</a></li>
<li data-k="Расстройства глотания (дисфагия) Дисфагия Ротоглоточная дисфагия Пищеводная дисфагия Одинофагия Dysphagia" data-letter="Р"><a href="ru/swallowing-disorders-dysphagia.ru.html">Расстройства глотания (дисфагия)</a></li>
<li data-k="Расстройства личности Пограничное расстройство личности ПРЛ Антисоциальное расстройство личности Нарциссическое расстройство личности Психопатия Personality disorders" data-letter="Р"><a href="ru/personality-disorders.ru.html">Расстройства личности</a></li>
<li data-k="Расстройства пищевого поведения РПП Нервная анорексия Нервная булимия Компульсивное переедание ARFID Eating disorders" data-letter="Р"><a href="ru/eating-disorders.ru.html">Расстройства пищевого поведения</a></li>
<li data-k="Расстройства поведения у детей Оппозиционно-вызывающее расстройство ОВР Расстройство поведения Диссоциальное расстройство поведения Conduct disorder" data-letter="Р"><a href="ru/behavioral-disorders-in-children.ru.html">Расстройства поведения у детей</a></li>
<li data-k="Расстройства сна Бессонница Инсомния Апноэ сна Синдром беспокойных ног Нарколепсия Парасомнии Sleep disorders" data-letter="Р"><a href="ru/sleep-disorders.ru.html">Расстройства сна</a></li>
<li data-k="Расстройства фетального алкогольного спектра ФАСР Фетальный алкогольный синдром ФАС Алкогольная эмбриофетопатия FASD" data-letter="Р"><a href="ru/fetal-alcohol-spectrum-disorders.ru.html">Расстройства фетального алкогольного спектра</a></li>
<li data-k="Расстройство желудка (диспепсия) Диспепсия Функциональная диспепсия Синдром эпигастральной боли Постпрандиальный дистресс-синдром Indigestion" data-letter="Р"><a href="ru/indigestion-dyspepsia.ru.html">Расстройство желудка (диспепсия)</a></li>
<li data-k="Расстройство, связанное с употреблением алкоголя Алкоголизм Алкогольная зависимость Пагубное употребление алкоголя Алкогольный абстинентный синдром РУА AUD" data-letter="Р"><a href="ru/alcohol-related-disorder.ru.html">Расстройство, связанное с употреблением алкоголя</a></li>
<li data-k="Расстройство, связанное с употреблением опиоидов Опиоидная зависимость Злоупотребление опиоидами Наркомания Передозировка опиоидов Opioid use disorder" data-letter="Р"><a href="ru/opioid-use-disorder.ru.html">Расстройство, связанное с употреблением опиоидов</a></li>
<li data-k="Растяжение мышцы Травматическое растяжение мышцы Частичный разрыв мышцы Надрыв мышцы Мышечная травма Muscle strain Pulled muscle" data-letter="Р"><a href="ru/stretching-a-muscle.ru.html">Растяжение мышцы</a></li>
<li data-k="Растяжения связок Растяжение связок голеностопа Подворот стопы Разрыв связки Дисторсия Sprain" data-letter="Р"><a href="ru/ligament-sprains.ru.html">Растяжения связок</a></li>
<li data-k="Расщелина губы и нёба Заячья губа Волчья пасть Расщелина нёба Хейлосхизис Cleft lip and palate" data-letter="Р"><a href="ru/cleft-lip-and-palate.ru.html">Расщелина губы и нёба</a></li>
<li data-k="Расщелина позвоночника Spina bifida Миеломенингоцеле Менингоцеле Дефект нервной трубки Спинномозговая грыжа" data-letter="Р"><a href="ru/spina-bifida.ru.html">Расщелина позвоночника</a></li>
<li data-k="Рахит Дефицит витамина D у детей X-сцепленная гипофосфатемия Гипофосфатемический рахит Остеомаляция Rickets" data-letter="Р"><a href="ru/rickets.ru.html">Рахит</a></li>
<li data-k="Реактивная гастропатия Химическая гастропатия Химический (реактивный) гастрит Гастрит типа С НПВП-гастропатия Рефлюкс-гастрит Reactive gastropathy Chemical gastropathy" data-letter="Р"><a href="ru/reactive-gastropathy.ru.html">Реактивная гастропатия</a></li>
<li data-k="Реактивный артрит Постинфекционный реактивный артрит Болезнь Рейтера Синдром Рейтера РеА Reactive arthritis" data-letter="Р"><a href="ru/reactive-arthritis.ru.html">Реактивный артрит</a></li>
<li data-k="Ревматическая полимиалгия РПМ Полимиалгия Polymyalgia rheumatica PMR" data-letter="Р"><a href="ru/polymyalgia-rheumatica.ru.html">Ревматическая полимиалгия</a></li>
<li data-k="Ревматоидный артрит РА Серопозитивный РА Серонегативный РА Синдром Фелти Rheumatoid arthritis" data-letter="Р"><a href="ru/rheumatoid-arthritis.ru.html">Ревматоидный артрит</a></li>
<li data-k="Резус-несовместимость Резус-конфликт Гемолитическая болезнь плода и новорождённого ГБН Резус-иммунизация Rh incompatibility" data-letter="Р"><a href="ru/rh-incompatibility.ru.html">Резус-несовместимость</a></li>
<li data-k="Респираторно-синцитиальные вирусные инфекции РСВ РС-инфекция Бронхиолит RSV" data-letter="Р"><a href="ru/respiratory-syncytial-virus-infections.ru.html">Респираторно-синцитиальные вирусные инфекции</a></li>
<li data-k="Ретенция зуба Ретенированный зуб Непрорезавшийся зуб Полуретенция Ретенция зуба мудрости Impacted tooth" data-letter="Р"><a href="ru/tooth-retention.ru.html">Ретенция зуба</a></li>
<li data-k="Рефлюкс у детей (ГЭРБ) ГЭРБ у детей Гастроэзофагеальный рефлюкс Изжога у детей Рефлюкс-эзофагит Pediatric GERD" data-letter="Р"><a href="ru/reflux-in-children-gerd.ru.html">Рефлюкс у детей (ГЭРБ)</a></li>
<li data-k="Рефлюкс у младенцев Срыгивания у младенцев ГЭР младенцев ГЭРБ младенцев Infant reflux" data-letter="Р"><a href="ru/infant-reflux.ru.html">Рефлюкс у младенцев</a></li>
<li data-k="Рецидивирующий афтозный стоматит Рецидивирующие афты полости рта Хронический рецидивирующий афтозный стоматит Афтозные язвы РАС ХРАС Recurrent aphthous stomatitis" data-letter="Р"><a href="ru/recurrent-aphthous-stomatitis.ru.html">Рецидивирующий афтозный стоматит</a></li>
<li data-k="Речевые и языковые проблемы у детей Задержка речи Расстройство развития языка DLD Детская апраксия речи Нарушения звукопроизношения Алалия Speech and language delay" data-letter="Р"><a href="ru/speech-and-language-problems-in-children.ru.html">Речевые и языковые проблемы у детей</a></li>
<li data-k="Ригидный большой палец стопы Остеоартрит первого плюснефалангового сустава Артроз первого плюснефалангового сустава Ригидный первый палец Hallux rigidus Hallux limitus" data-letter="Р"><a href="ru/rigid-big-toe.ru.html">Ригидный большой палец стопы</a></li>
<li data-k="Родимые пятна Гемангиома Пламенеющий невус Винное пятно Монгольское пятно Врождённый невус Пятна «кофе с молоком» Birthmarks" data-letter="Р"><a href="ru/birthmarks.ru.html">Родимые пятна</a></li>
<li data-k="Родинки Меланоцитарный невус Невус Диспластический невус Атипичный невус Moles" data-letter="Р"><a href="ru/moles.ru.html">Родинки</a></li>
<li data-k="Рожистое воспаление Рожа Рожистая инфекция Стрептококковая рожа Erysipelas" data-letter="Р"><a href="ru/erysipelas.ru.html">Рожистое воспаление</a></li>
<li data-k="Розацеа (розовые угри) Розовые угри Ринофима Офтальморозацеа Купероз Rosacea" data-letter="Р"><a href="ru/rosacea.ru.html">Розацеа (розовые угри)</a></li>
<li data-k="Ротавирусные инфекции Ротавирус Ротавирусный гастроэнтерит Кишечный грипп Rotavirus" data-letter="Р"><a href="ru/rotavirus-infections.ru.html">Ротавирусные инфекции</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Сальмонеллёз Salmonella Сальмонеллёзная инфекция Брюшной тиф Паратиф Salmonellosis" data-letter="С"><a href="ru/salmonellosis.ru.html">Сальмонеллёз</a></li>
<li data-k="Саркоидоз Болезнь Беснье–Бека–Шаумана Синдром Лёфгрена Кардиосаркоидоз Нейросаркоидоз Sarcoidosis" data-letter="С"><a href="ru/sarcoidosis.ru.html">Саркоидоз</a></li>
<li data-k="Саркома Капоши Саркома Капоши при ВИЧ Классическая саркома Капоши HHV-8 KSHV Kaposi sarcoma" data-letter="С"><a href="ru/kaposi-sarcoma.ru.html">Саркома Капоши</a></li>
<li data-k="Саркома мягких тканей Липосаркома Лейомиосаркома Синовиальная саркома Рабдомиосаркома Недифференцированная плеоморфная саркома Soft tissue sarcoma" data-letter="С"><a href="ru/soft-tissue-sarcoma.ru.html">Саркома мягких тканей</a></li>
<li data-k="Сахарный диабет СД Диабет 1 типа Диабет 2 типа LADA Diabetes mellitus" data-letter="С"><a href="ru/diabetes-mellitus.ru.html">Сахарный диабет</a></li>
<li data-k="Сахарный диабет 1 типа СД1 Инсулинозависимый диабет Юношеский диабет LADA Type 1 diabetes" data-letter="С"><a href="ru/type-1-diabetes-mellitus.ru.html">Сахарный диабет 1 типа</a></li>
<li data-k="Сахарный диабет 2 типа СД2 Инсулинонезависимый диабет Диабет взрослых Type 2 diabetes" data-letter="С"><a href="ru/type-2-diabetes-mellitus.ru.html">Сахарный диабет 2 типа</a></li>
<li data-k="Сахарный диабет и беременность Гестационный сахарный диабет ГСД Диабет беременных Прегестационный диабет Gestational diabetes" data-letter="С"><a href="ru/diabetes-mellitus-and-pregnancy.ru.html">Сахарный диабет и беременность</a></li>
<li data-k="Сахарный диабет у детей и подростков Детский диабет СД1 у детей СД2 у подростков MODY Неонатальный диабет Diabetes in children" data-letter="С"><a href="ru/diabetes-mellitus-in-children-and-adolescents.ru.html">Сахарный диабет у детей и подростков</a></li>
<li data-k="Свищи (фистулы) Фистулы Анальный свищ Параректальный свищ Ректовагинальный свищ Акушерский свищ Кишечно-кожный свищ Fistula" data-letter="С"><a href="ru/fistulas.ru.html">Свищи (фистулы)</a></li>
<li data-k="Себорейный кератоз Себорейная кератома Себорейная бородавка Старческая бородавка Базальноклеточная папиллома Seborrheic keratosis" data-letter="С"><a href="ru/seborrheic-keratosis.ru.html">Себорейный кератоз</a></li>
<li data-k="Сезонное аффективное расстройство САР Зимняя депрессия Сезонная депрессия Депрессия с сезонным паттерном SAD" data-letter="С"><a href="ru/seasonal-affective-disorder.ru.html">Сезонное аффективное расстройство</a></li>
<li data-k="Сексуальные проблемы у женщин Женская сексуальная дисфункция Снижение либидо Аноргазмия Диспареуния Вагинизм Female sexual dysfunction" data-letter="С"><a href="ru/sexual-problems-in-women.ru.html">Сексуальные проблемы у женщин</a></li>
<li data-k="Сексуальные проблемы у мужчин Эректильная дисфункция Импотенция Преждевременная эякуляция Снижение либидо Болезнь Пейрони Male sexual dysfunction" data-letter="С"><a href="ru/sexual-problems-in-men.ru.html">Сексуальные проблемы у мужчин</a></li>
<li data-k="Сенная лихорадка Поллиноз Сезонный аллергический ринит Аллергия на пыльцу Аллергический риноконъюнктивит Hay fever" data-letter="С"><a href="ru/hay-fever.ru.html">Сенная лихорадка</a></li>
<li data-k="Сепсис Септический шок Заражение крови Септицемия Уросепсис Sepsis" data-letter="С"><a href="ru/sepsis.ru.html">Сепсис</a></li>
<li data-k="Сердечная недостаточность ХСН Хроническая сердечная недостаточность Застойная сердечная недостаточность СНнФВ СНсФВ Heart failure" data-letter="С"><a href="ru/heart-failure.ru.html">Сердечная недостаточность</a></li>
<li data-k="Сердечный приступ (инфаркт миокарда) Инфаркт миокарда Острый коронарный синдром ИМпСТ ИМбпСТ Heart attack Myocardial infarction" data-letter="С"><a href="ru/heart-attack-myocardial-infarction.ru.html">Сердечный приступ (инфаркт миокарда)</a></li>
<li data-k="Серная пробка Скопление ушной серы Обтурация слухового прохода серой Церуменальная пробка Cerumen impaction Earwax impaction" data-letter="С"><a href="ru/the-sulfur-plug.ru.html">Серная пробка</a></li>
<li data-k="Серповидноклеточная болезнь (анемия) Серповидноклеточная болезнь HbSS Дрепаноцитоз Гемоглобин S Sickle cell disease" data-letter="С"><a href="ru/sickle-cell-disease-anemia.ru.html">Серповидноклеточная болезнь (анемия)</a></li>
<li data-k="СИБР Синдром избыточного бактериального роста в тонкой кишке Избыточный бактериальный рост в тонкой кишке Синдром избыточного роста бактерий Синдром слепой петли SIBO Small intestinal bacterial overgrowth" data-letter="С"><a href="ru/sibr.ru.html">СИБР</a></li>
<li data-k="Синдром (болезнь) Шёгрена Болезнь Шёгрена Сухой синдром Ксеростомия Sjogren syndrome" data-letter="С"><a href="ru/syndrome-disease-sjogren-s.ru.html">Синдром (болезнь) Шёгрена</a></li>
<li data-k="Синдром Ашера (Ушера) Синдром Ушера Usher syndrome Глухота с пигментным ретинитом" data-letter="С"><a href="ru/asher-s-syndrome-usher-s-syndrome.ru.html">Синдром Ашера (Ушера)</a></li>
<li data-k="Синдром беспокойных ног СБН Болезнь Виллиса–Экбома Restless legs syndrome RLS" data-letter="С"><a href="ru/restless-legs-syndrome.ru.html">Синдром беспокойных ног</a></li>
<li data-k="Синдром внезапной детской смерти СВДС SIDS Внезапная неожиданная младенческая смерть SUID Безопасный сон младенца" data-letter="С"><a href="ru/sudden-infant-death-syndrome.ru.html">Синдром внезапной детской смерти</a></li>
<li data-k="Синдром выхода из грудной клетки Синдром верхней апертуры Скаленус-синдром Синдром Педжета–Шрёттера Шейное ребро Thoracic outlet syndrome" data-letter="С"><a href="ru/chest-exit-syndrome.ru.html">Синдром выхода из грудной клетки</a></li>
<li data-k="Синдром Гийена–Барре СГБ Острая воспалительная демиелинизирующая полирадикулонейропатия Синдром Миллера Фишера Guillain-Barre syndrome" data-letter="С"><a href="ru/guillainbarre-syndrome.ru.html">Синдром Гийена–Барре</a></li>
<li data-k="Синдром Дауна Трисомия 21 Down syndrome Болезнь Дауна" data-letter="С"><a href="ru/down-syndrome.ru.html">Синдром Дауна</a></li>
<li data-k="Синдром дефицита внимания и гиперактивности СДВГ ADHD Гиперкинетическое расстройство Дефицит внимания" data-letter="С"><a href="ru/attention-deficit-hyperactivity-disorder.ru.html">Синдром дефицита внимания и гиперактивности</a></li>
<li data-k="Синдром диабетической стопы СДС Диабетическая язва стопы Стопа Шарко Diabetic foot" data-letter="С"><a href="ru/diabetic-foot-syndrome.ru.html">Синдром диабетической стопы</a></li>
<li data-k="Синдром запястного канала Туннельный синдром Карпальный синдром Сдавление срединного нерва Carpal tunnel syndrome" data-letter="С"><a href="ru/carpal-tunnel-syndrome.ru.html">Синдром запястного канала</a></li>
<li data-k="Синдром Клайнфелтера 47,XXY Трисомия XXY Klinefelter syndrome" data-letter="С"><a href="ru/klinefelter-syndrome.ru.html">Синдром Клайнфелтера</a></li>
<li data-k="Синдром кубитального канала Невропатия локтевого нерва на уровне локтя Кубитальный туннельный синдром Туннельная невропатия локтевого нерва Cubital tunnel syndrome Ulnar neuropathy at the elbow" data-letter="С"><a href="ru/cubital-canal-syndrome.ru.html">Синдром кубитального канала</a></li>
<li data-k="Синдром Кушинга Гиперкортицизм Болезнь Кушинга Эктопический АКТГ-синдром Cushing syndrome" data-letter="С"><a href="ru/cushing-s-syndrome.ru.html">Синдром Кушинга</a></li>
<li data-k="Синдром Марфана Болезнь Марфана FBN1 Арахнодактилия Marfan syndrome" data-letter="С"><a href="ru/marfan-syndrome.ru.html">Синдром Марфана</a></li>
<li data-k="Синдром мышцы, поднимающей задний проход Синдром леватора Спазм мышцы, поднимающей задний проход Хроническая прокталгия Синдром лобково-прямокишечной мышцы Levator ani syndrome" data-letter="С"><a href="ru/syndrome-of-the-anus-lifting-muscle.ru.html">Синдром мышцы, поднимающей задний проход</a></li>
<li data-k="Синдром поликистозных яичников СПКЯ PCOS Синдром Штейна–Левенталя Гиперандрогения" data-letter="С"><a href="ru/polycystic-ovary-syndrome.ru.html">Синдром поликистозных яичников</a></li>
<li data-k="Синдром постуральной ортостатической тахикардии Синдром постуральной тахикардии Постуральная ортостатическая тахикардия СПОТ СПОТС POTS PoTS Postural orthostatic tachycardia syndrome" data-letter="С"><a href="ru/postural-orthostatic-tachycardia-syndrome.ru.html">Синдром постуральной ортостатической тахикардии</a></li>
<li data-k="Синдром Прадера–Вилли Prader-Willi syndrome Гиперфагия при синдроме Прадера-Вилли 15q11-q13" data-letter="С"><a href="ru/praderwilli-syndrome.ru.html">Синдром Прадера–Вилли</a></li>
<li data-k="Синдром раздражённого кишечника СРК IBS Синдром раздражённой толстой кишки Спастический колит" data-letter="С"><a href="ru/irritable-bowel-syndrome.ru.html">Синдром раздражённого кишечника</a></li>
<li data-k="Синдром Ретта Rett syndrome MECP2 Синдром Ретт" data-letter="С"><a href="ru/rett-syndrome.ru.html">Синдром Ретта</a></li>
<li data-k="Синдром Рея (Рейе) Синдром Рейе Reye syndrome Острая энцефалопатия с жировой дистрофией печени" data-letter="С"><a href="ru/reye-s-syndrome.ru.html">Синдром Рея (Рейе)</a></li>
<li data-k="Синдром сухого глаза Болезнь сухого глаза Сухой кератоконъюнктивит ССГ Dry eye disease Dry eye syndrome Keratoconjunctivitis sicca" data-letter="С"><a href="ru/dry-eye-syndrome.ru.html">Синдром сухого глаза</a></li>
<li data-k="Синдром Тернера Синдром Шерешевского–Тернера 45,X Моносомия X Turner syndrome" data-letter="С"><a href="ru/turner-syndrome.ru.html">Синдром Тернера</a></li>
<li data-k="Синдром Туретта Болезнь Туретта Тиковое расстройство Тики Tourette syndrome" data-letter="С"><a href="ru/tourette-s-syndrome.ru.html">Синдром Туретта</a></li>
<li data-k="Синдром хронической тазовой боли у мужчин Хронический небактериальный простатит Хронический простатит / синдром хронической тазовой боли Простатодиния СХТБ ХП/СХТБ CP/CPPS Chronic prostatitis/chronic pelvic pain syndrome" data-letter="С"><a href="ru/chronic-pelvic-pain-syndrome-in-men.ru.html">Синдром хронической тазовой боли у мужчин</a></li>
<li data-k="Синдром хрупкой X-хромосомы Синдром Мартина–Белла FMR1 Fragile X syndrome FXPOI FXTAS" data-letter="С"><a href="ru/fragile-x-chromosome-syndrome.ru.html">Синдром хрупкой X-хромосомы</a></li>
<li data-k="Синдромы Элерса–Данло ЭДС Гипермобильный тип Сосудистый тип hEDS vEDS Ehlers-Danlos syndrome" data-letter="С"><a href="ru/ehlersdanlo-syndromes.ru.html">Синдромы Элерса–Данло</a></li>
<li data-k="Синехии малых половых губ Сращение малых половых губ Синехии вульвы Лабиальные адгезии Агглютинация половых губ Labial adhesions Labial fusion" data-letter="С"><a href="ru/synechia-of-the-labia-minora.ru.html">Синехии малых половых губ</a></li>
<li data-k="Синусит (риносинусит) Риносинусит Гайморит Фронтит Полипы носа Хронический синусит Sinusitis" data-letter="С"><a href="ru/sinusitis-rhinosinusitis.ru.html">Синусит (риносинусит)</a></li>
<li data-k="Сирингомиелия Сиринкс Гидромиелия Сирингобульбия Посттравматическая сирингомиелия Syringomyelia" data-letter="С"><a href="ru/syringomyelia.ru.html">Сирингомиелия</a></li>
<li data-k="Системная красная волчанка СКВ Волчанка Красная волчанка Волчаночный нефрит Systemic lupus erythematosus SLE" data-letter="С"><a href="ru/systemic-lupus-erythematosus.ru.html">Системная красная волчанка</a></li>
<li data-k="Сифилис Treponema pallidum Твёрдый шанкр Нейросифилис Врождённый сифилис Люэс Syphilis" data-letter="С"><a href="ru/syphilis.ru.html">Сифилис</a></li>
<li data-k="Складчатый язык Бороздчатый язык Скротальный язык Морщинистый язык Fissured tongue Scrotal tongue Lingua plicata" data-letter="С"><a href="ru/fissured-tongue.ru.html">Складчатый язык</a></li>
<li data-k="Склероатрофический лишай Склерозирующий лишай Крауроз вульвы Облитерирующий ксеротический баланит САЛ Lichen sclerosus Lichen sclerosus et atrophicus" data-letter="С"><a href="ru/sclerotrophic-lichen.ru.html">Склероатрофический лишай</a></li>
<li data-k="Склеродермия Системный склероз Морфеа Локализованная склеродермия CREST-синдром Склеродермический почечный криз Scleroderma" data-letter="С"><a href="ru/scleroderma.ru.html">Склеродермия</a></li>
<li data-k="Сколиоз Идиопатический сколиоз Искривление позвоночника Угол Кобба Нейромышечный сколиоз Scoliosis" data-letter="С"><a href="ru/scoliosis.ru.html">Сколиоз</a></li>
<li data-k="Слюннокаменная болезнь Сиалолитиаз Камни слюнных желёз Калькулёзный сиаладенит СКБ Sialolithiasis Salivary stones" data-letter="С"><a href="ru/salivary-stone-disease.ru.html">Слюннокаменная болезнь</a></li>
<li data-k="Солнечное лентиго Сенильное лентиго Актиническое лентиго Возрастные пигментные пятна Печёночные пятна Solar lentigo Lentigo senilis" data-letter="С"><a href="ru/sunny-lentigo.ru.html">Солнечное лентиго</a></li>
<li data-k="Сотрясение мозга (лёгкая ЧМТ) Лёгкая черепно-мозговая травма Коммоция Спортивное сотрясение Concussion" data-letter="С"><a href="ru/concussion-mild-tbi.ru.html">Сотрясение мозга (лёгкая ЧМТ)</a></li>
<li data-k="Спайки (спаечная болезнь) Спаечная болезнь Адгезивный процесс Спаечная непроходимость Синдром Ашермана Adhesions" data-letter="С"><a href="ru/adhesions-adhesive-disease.ru.html">Спайки (спаечная болезнь)</a></li>
<li data-k="Сперматоцеле Семенная киста придатка яичка Киста придатка яичка Семенная киста Spermatocele Epididymal cyst" data-letter="С"><a href="ru/spermatocele.ru.html">Сперматоцеле</a></li>
<li data-k="Спинальная мышечная атрофия СМА SMA Болезнь Верднига–Гоффмана Болезнь Кугельберга–Веландер SMN1" data-letter="С"><a href="ru/spinal-muscular-atrophy.ru.html">Спинальная мышечная атрофия</a></li>
<li data-k="Спондилолистез Смещение позвонка Переднее смещение позвонка Спондилолизный спондилолистез Дегенеративный спондилолистез Spondylolisthesis" data-letter="С"><a href="ru/spondylolisthesis.ru.html">Спондилолистез</a></li>
<li data-k="Стафилококковая пищевая интоксикация Стафилококковое пищевое отравление Стафилококковый токсикоз Staphylococcal food poisoning" data-letter="С"><a href="ru/staphylococcal-food-poisoning.ru.html">Стафилококковая пищевая интоксикация</a></li>
<li data-k="Стафилококковые инфекции Staphylococcus aureus Золотистый стафилококк MRSA Синдром токсического шока Стафилококковая бактериемия" data-letter="С"><a href="ru/staphylococcal-infections.ru.html">Стафилококковые инфекции</a></li>
<li data-k="Стеатозная болезнь печени (MASLD) MASLD MASH НАЖБП Неалкогольная жировая болезнь печени Стеатогепатит Жировой гепатоз MetALD" data-letter="С"><a href="ru/steatous-liver-disease-masld.ru.html">Стеатозная болезнь печени (MASLD)</a></li>
<li data-k="Стеноз позвоночного канала Стеноз позвоночного канала Нейрогенная перемежающаяся хромота Шейная миелопатия Spinal stenosis" data-letter="С"><a href="ru/spinal-canal-stenosis.ru.html">Стеноз позвоночного канала</a></li>
<li data-k="Стенокардия Стенокардия напряжения Ангина пекторис ИБС Ишемическая болезнь сердца Нестабильная стенокардия Стенокардия Принцметала Микрососудистая стенокардия" data-letter="С"><a href="ru/angina-pectoris.ru.html">Стенокардия</a></li>
<li data-k="Столбняк Тетанус Clostridium tetani Тризм Столбняк новорождённых" data-letter="С"><a href="ru/tetanus.ru.html">Столбняк</a></li>
<li data-k="Стрептококковые инфекции Streptococcus pyogenes Стрептококк группы A Стрептококк группы B Скарлатина Эризипелас Некротизирующий фасциит Ревматическая лихорадка" data-letter="С"><a href="ru/streptococcal-infections.ru.html">Стрептококковые инфекции</a></li>
<li data-k="Стриктура мочеточника Сужение мочеточника Стеноз мочеточника Обструкция мочеточника Ureteral stricture" data-letter="С"><a href="ru/stricture-of-the-ureter.ru.html">Стриктура мочеточника</a></li>
<li data-k="Стриктура уретры Сужение мочеиспускательного канала Стриктура мочеиспускательного канала Urethral stricture" data-letter="С"><a href="ru/urethral-stricture.ru.html">Стриктура уретры</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Тазовое предлежание плода Ягодичное предлежание плода Ножное предлежание плода Тазовое предлежание Breech presentation" data-letter="Т"><a href="ru/pelvic-presentation-of-the-fetus.ru.html">Тазовое предлежание плода</a></li>
<li data-k="Талассемия Бета-талассемия Альфа-талассемия Анемия Кули Болезнь гемоглобина H Средиземноморская анемия" data-letter="Т"><a href="ru/thalassemia.ru.html">Талассемия</a></li>
<li data-k="Тендинит (тендинопатия) Тендинопатия Теносиновит Эпикондилит Локоть теннисиста Ахиллова тендинопатия Болезнь де Кервена" data-letter="Т"><a href="ru/tendonitis-tendinopathy.ru.html">Тендинит (тендинопатия)</a></li>
<li data-k="Тепловая болезнь и тепловой удар Тепловой удар Солнечный удар Перегревание Тепловое истощение Гипертермия Тепловые судороги" data-letter="Т"><a href="ru/heat-sickness-and-heat-stroke.ru.html">Тепловая болезнь и тепловой удар</a></li>
<li data-k="Токсоплазмоз Toxoplasma gondii Врождённый токсоплазмоз Глазной токсоплазмоз Токсоплазменный энцефалит" data-letter="Т"><a href="ru/toxoplasmosis.ru.html">Токсоплазмоз</a></li>
<li data-k="Тонзиллит Ангина Тонзиллофарингит Воспаление миндалин Стрептококковый тонзиллит Паратонзиллярный абсцесс" data-letter="Т"><a href="ru/tonsillitis.ru.html">Тонзиллит</a></li>
<li data-k="Травматическая эрозия роговицы Ссадина роговицы Абразия роговицы Эрозия роговицы Corneal abrasion" data-letter="Т"><a href="ru/traumatic-erosion-of-the-cornea.ru.html">Травматическая эрозия роговицы</a></li>
<li data-k="Травмы глаза Травма глаза Ожог глаза Инородное тело глаза Эрозия роговицы Гифема Контузия глаза Перелом глазницы" data-letter="Т"><a href="ru/eye-injuries.ru.html">Травмы глаза</a></li>
<li data-k="Травмы головы Черепно-мозговая травма ЧМТ Сотрясение мозга Субдуральная гематома Эпидуральная гематома Перелом черепа" data-letter="Т"><a href="ru/head-injuries.ru.html">Травмы головы</a></li>
<li data-k="Травмы спинного мозга Позвоночно-спинномозговая травма Тетраплегия Параплегия Миелопатия Вегетативная дизрефлексия" data-letter="Т"><a href="ru/spinal-cord-injuries.ru.html">Травмы спинного мозга</a></li>
<li data-k="Транзиторная ишемическая атака (ТИА) ТИА Микроинсульт Предынсультное состояние Преходящее нарушение мозгового кровообращения Преходящая слепота" data-letter="Т"><a href="ru/transient-ischemic-attack-tia.ru.html">Транзиторная ишемическая атака (ТИА)</a></li>
<li data-k="Тревога и тревожные расстройства Тревожное расстройство Генерализованное тревожное расстройство Паническое расстройство Панические атаки Социальная тревожность Агорафобия" data-letter="Т"><a href="ru/anxiety-and-anxiety-disorders.ru.html">Тревога и тревожные расстройства</a></li>
<li data-k="Трихомониаз Trichomonas vaginalis Трихомонадный вагинит Трихомонадный уретрит Трихомонадная инфекция" data-letter="Т"><a href="ru/trichomoniasis.ru.html">Трихомониаз</a></li>
<li data-k="Тромбоз глубоких вен ТГВ Венозная тромбоэмболия Флеботромбоз Тромбофлебит глубоких вен Посттромботический синдром" data-letter="Т"><a href="ru/deep-vein-thrombosis.ru.html">Тромбоз глубоких вен</a></li>
<li data-k="Тромбоцитарные нарушения Тромбоцитопения ИТП Идиопатическая тромбоцитопеническая пурпура Тромбоцитоз Тромбоцитопатия ТТП Эссенциальная тромбоцитемия" data-letter="Т"><a href="ru/platelet-disorders.ru.html">Тромбоцитарные нарушения</a></li>
<li data-k="Тромбоэмболия лёгочной артерии ТЭЛА Легочная эмболия Венозная тромбоэмболия Инфаркт лёгкого Хроническая постэмболическая легочная гипертензия" data-letter="Т"><a href="ru/pulmonary-embolism.ru.html">Тромбоэмболия лёгочной артерии</a></li>
<li data-k="Трудности с обучением (расстройства учебных навыков) Дислексия Дисграфия Дискалькулия Специфические расстройства обучения Неспособность к обучению" data-letter="Т"><a href="ru/learning-difficulties-learning-skills-disorders.ru.html">Трудности с обучением (расстройства учебных навыков)</a></li>
<li data-k="Туберкулёз ТБ Mycobacterium tuberculosis Чахотка Латентная туберкулёзная инфекция Туберкулёзный менингит МЛУ-ТБ" data-letter="Т"><a href="ru/tuberculosis.ru.html">Туберкулёз</a></li>
<li data-k="Туберозный склероз Комплекс туберозного склероза Болезнь Бурневилля TSC TSC1 TSC2 Эпилоия" data-letter="Т"><a href="ru/tuberous-sclerosis.ru.html">Туберозный склероз</a></li>
<li data-k="Тугоухость и глухота Потеря слуха Тугоухость Пресбиакузис Нейросенсорная тугоухость Hearing loss" data-letter="Т"><a href="ru/hearing-loss-and-deafness.ru.html">Тугоухость и глухота</a></li>
<li data-k="Тугоухость у детей Проблемы со слухом у детей Врождённая тугоухость Детская глухота Сенсоневральная тугоухость Hearing loss in children" data-letter="Т"><a href="ru/hearing-loss-in-children.ru.html">Тугоухость у детей</a></li>
</ul></div>
<div class="ed-group" data-letter="У"><h3 id="l-%D0%A3">У</h3>
<ul>
<li data-k="Удушье (инородное тело в дыхательных путях) Асфиксия Обструкция дыхательных путей Инородное тело дыхательных путей Поперхивание Приём Геймлиха" data-letter="У"><a href="ru/suffocation-foreign-body-in-the-respiratory-tract.ru.html">Удушье (инородное тело в дыхательных путях)</a></li>
<li data-k="Узловой зоб Узлы щитовидной железы Многоузловой зоб Узловое образование щитовидной железы Токсический узловой зоб Nodular goiter Thyroid nodule" data-letter="У"><a href="ru/nodular-goiter.ru.html">Узловой зоб</a></li>
<li data-k="Укусы животных Укус собаки Укус кошки Укус человека Бешенство Антирабическая профилактика Болезнь кошачьей царапины" data-letter="У"><a href="ru/animal-bites.ru.html">Укусы животных</a></li>
<li data-k="Укусы и ужаления насекомых Укус пчелы Укус осы Укус шершня Аллергия на яд насекомых Анафилаксия Постельные клопы" data-letter="У"><a href="ru/insect-bites-and-stings.ru.html">Укусы и ужаления насекомых</a></li>
<li data-k="Укусы клещей Клещевой энцефалит Болезнь Лайма Иксодовый клещевой боррелиоз Мигрирующая эритема Анаплазмоз Бабезиоз" data-letter="У"><a href="ru/tick-bites.ru.html">Укусы клещей</a></li>
<li data-k="Укусы комаров Малярия Денге Чикунгунья Вирус Зика Лихорадка Западного Нила Жёлтая лихорадка" data-letter="У"><a href="ru/mosquito-bites.ru.html">Укусы комаров</a></li>
<li data-k="Укусы пауков Укус каракурта Чёрная вдова Latrodectus Коричневый отшельник Loxosceles Аранеизм" data-letter="У"><a href="ru/spider-bites.ru.html">Укусы пауков</a></li>
<li data-k="Уретрит Воспаление мочеиспускательного канала Гонококковый уретрит Негонококковый уретрит НГУ Urethritis" data-letter="У"><a href="ru/urethritis.ru.html">Уретрит</a></li>
<li data-k="Утопление Утопление и погружение Асфиксия в воде Аспирация воды Безопасность на воде" data-letter="У"><a href="ru/drowning.ru.html">Утопление</a></li>
<li data-k="Ушиб копчика Контузия копчика Травма копчика Посттравматическая кокцигодиния Coccygeal contusion Bruised tailbone" data-letter="У"><a href="ru/coccyx-injury.ru.html">Ушиб копчика</a></li>
<li data-k="Ушибы и синяки Синяки Кровоподтёк Гематома Экхимоз Пурпура Петехии" data-letter="У"><a href="ru/bruises-and-bruises.ru.html">Ушибы и синяки</a></li>
<li data-k="Ушные инфекции (отиты) Отит Средний отит Наружный отит Ухо пловца Экссудативный отит Мастоидит" data-letter="У"><a href="ru/ear-infections-otitis-media.ru.html">Ушные инфекции (отиты)</a></li>
</ul></div>
<div class="ed-group" data-letter="Ф"><h3 id="l-%D0%A4">Ф</h3>
<ul>
<li data-k="Фенилкетонурия ФКУ PKU Гиперфенилаланинемия Болезнь Фёллинга" data-letter="Ф"><a href="ru/phenylketonuria.ru.html">Фенилкетонурия</a></li>
<li data-k="Феномен Рейно Синдром Рейно Болезнь Рейно Вазоспазм пальцев Вибрационная болезнь" data-letter="Ф"><a href="ru/the-raynaud-phenomenon.ru.html">Феномен Рейно</a></li>
<li data-k="Феохромоцитома и параганглиома Параганглиома Опухоль надпочечника Катехоламиновый криз Хромаффинная опухоль" data-letter="Ф"><a href="ru/pheochromocytoma-and-paraganglioma.ru.html">Феохромоцитома и параганглиома</a></li>
<li data-k="Фибрилляция предсердий ФП Мерцательная аритмия Аритмия Трепетание предсердий Пароксизмальная фибрилляция предсердий" data-letter="Ф"><a href="ru/atrial-fibrillation.ru.html">Фибрилляция предсердий</a></li>
<li data-k="Фиброаденома молочной железы Фиброаденома Узловая форма фиброаденоматоза Fibroadenoma of the breast" data-letter="Ф"><a href="ru/breast-fibroadenoma.ru.html">Фиброаденома молочной железы</a></li>
<li data-k="Фиброзно-кистозные изменения молочных желёз Фиброзно-кистозная мастопатия Мастопатия Доброкачественная дисплазия молочной железы ФКМ Fibrocystic breast changes" data-letter="Ф"><a href="ru/fibrocystic-changes-in-the-mammary-glands.ru.html">Фиброзно-кистозные изменения молочных желёз</a></li>
<li data-k="Фибромиалгия Фибромиалгический синдром Хроническая распространённая боль Центральная сенситизация" data-letter="Ф"><a href="ru/fibromyalgia.ru.html">Фибромиалгия</a></li>
<li data-k="Фобии Специфическая фобия Социальное тревожное расстройство Агорафобия Боязнь уколов Стоматофобия Аэрофобия" data-letter="Ф"><a href="ru/phobias.ru.html">Фобии</a></li>
<li data-k="Фолатодефицитная анемия Фолиеводефицитная анемия Фолиеводефицитная мегалобластная анемия Дефицит фолатов Folate deficiency anemia" data-letter="Ф"><a href="ru/folate-deficiency-anemia.ru.html">Фолатодефицитная анемия</a></li>
<li data-k="Фурункул Чирей Фурункулёз Карбункул Furuncle Boil" data-letter="Ф"><a href="ru/the-boil.ru.html">Фурункул</a></li>
</ul></div>
<div class="ed-group" data-letter="Х"><h3 id="l-%D0%A5">Х</h3>
<ul>
<li data-k="Халязион Халазион Мейбомиева киста Градина Chalazion" data-letter="Х"><a href="ru/chalazion.ru.html">Халязион</a></li>
<li data-k="Хантавирусные инфекции ГЛПС Геморрагическая лихорадка с почечным синдромом Мышиная лихорадка Хантавирусный легочный синдром Вирус Пуумала" data-letter="Х"><a href="ru/hantavirus-infections.ru.html">Хантавирусные инфекции</a></li>
<li data-k="Хламидийные инфекции Хламидиоз Chlamydia trachomatis Chlamydia pneumoniae Трахома Венерическая лимфогранулёма Пситтакоз" data-letter="Х"><a href="ru/chlamydia-infections.ru.html">Хламидийные инфекции</a></li>
<li data-k="Хлыстовая травма шеи Хлыстовая травма Хлыстовая травма шейного отдела позвоночника Растяжение связок шеи WAD Whiplash" data-letter="Х"><a href="ru/whiplash-injury-to-the-neck.ru.html">Хлыстовая травма шеи</a></li>
<li data-k="Холедохолитиаз Камни общего желчного протока Камни холедоха Камни желчных протоков Choledocholithiasis Common bile duct stones" data-letter="Х"><a href="ru/choledocholithiasis.ru.html">Холедохолитиаз</a></li>
<li data-k="Холера Vibrio cholerae Холерный вибрион Острая водянистая диарея" data-letter="Х"><a href="ru/cholera.ru.html">Холера</a></li>
<li data-k="Хондромаляция надколенника Хондромаляция суставной поверхности надколенника Хондропатия надколенника Колено бегуна Chondromalacia patellae" data-letter="Х"><a href="ru/patellar-chondromalacia.ru.html">Хондромаляция надколенника</a></li>
<li data-k="Хроническая болезнь почек ХБП Хроническая почечная недостаточность Нефропатия Альбуминурия Диализ Терминальная почечная недостаточность" data-letter="Х"><a href="ru/chronic-kidney-disease.ru.html">Хроническая болезнь почек</a></li>
<li data-k="Хроническая боль Хронический болевой синдром Нейропатическая боль Ноципластическая боль Центральная сенситизация Комплексный регионарный болевой синдром" data-letter="Х"><a href="ru/chronic-pain.ru.html">Хроническая боль</a></li>
<li data-k="Хроническая обструктивная болезнь лёгких (ХОБЛ) ХОБЛ Эмфизема Хронический обструктивный бронхит Дефицит альфа-1-антитрипсина" data-letter="Х"><a href="ru/chronic-obstructive-pulmonary-disease-copd.ru.html">Хроническая обструктивная болезнь лёгких (ХОБЛ)</a></li>
<li data-k="Хронический бактериальный простатит Хронический инфекционный простатит Простатит категории II ХБП Chronic bacterial prostatitis CBP" data-letter="Х"><a href="ru/chronic-bacterial-prostatitis.ru.html">Хронический бактериальный простатит</a></li>
<li data-k="Хронический бронхит Кашель курильщика Хронический обструктивный бронхит Хронический продуктивный кашель" data-letter="Х"><a href="ru/chronic-bronchitis.ru.html">Хронический бронхит</a></li>
<li data-k="Хронический лимфолейкоз ХЛЛ CLL ХЛЛ/лимфома из малых лимфоцитов (CLL/SLL)" data-letter="Х"><a href="ru/chronic-lymphocytic-leukemia.ru.html">Хронический лимфолейкоз</a></li>
<li data-k="Хронический миелоидный лейкоз ХМЛ Миелолейкоз BCR-ABL1-положительный лейкоз Филадельфийская хромосома" data-letter="Х"><a href="ru/chronic-myeloid-leukemia.ru.html">Хронический миелоидный лейкоз</a></li>
<li data-k="Хронический холецистит Хроническое воспаление желчного пузыря Хронический калькулёзный холецистит Хронический бескаменный холецистит Chronic cholecystitis" data-letter="Х"><a href="ru/chronic-cholecystitis.ru.html">Хронический холецистит</a></li>
</ul></div>
<div class="ed-group" data-letter="Ц"><h3 id="l-%D0%A6">Ц</h3>
<ul>
<li data-k="Целиакия Глютеновая энтеропатия Глютенчувствительная целиакия Целиакия-спру Непереносимость глютена" data-letter="Ц"><a href="ru/celiac-disease.ru.html">Целиакия</a></li>
<li data-k="Целлюлит (инфекция кожи и подкожной клетчатки) Флегмона Рожа Эризипелас Инфекция кожи и мягких тканей" data-letter="Ц"><a href="ru/cellulite-infection-of-the-skin-and-subcutaneous-tissue.ru.html">Целлюлит (инфекция кожи и подкожной клетчатки)</a></li>
<li data-k="Цервикальная интраэпителиальная неоплазия Дисплазия шейки матки Плоскоклеточное интраэпителиальное поражение ЦИН CIN LSIL HSIL Cervical intraepithelial neoplasia" data-letter="Ц"><a href="ru/cervical-intraepithelial-neoplasia.ru.html">Цервикальная интраэпителиальная неоплазия</a></li>
<li data-k="Цервицит Воспаление шейки матки Эндоцервицит Экзоцервицит Слизисто-гнойный цервицит Cervicitis" data-letter="Ц"><a href="ru/cervicitis.ru.html">Цервицит</a></li>
<li data-k="Цирроз печени Фиброз печени Алкогольный цирроз Портальная гипертензия Декомпенсированная болезнь печени" data-letter="Ц"><a href="ru/cirrhosis-of-the-liver.ru.html">Цирроз печени</a></li>
<li data-k="Цитомегаловирусная инфекция ЦМВ CMV ЦМВ-инфекция Цитомегалия Врождённая цитомегаловирусная инфекция" data-letter="Ц"><a href="ru/cytomegalovirus-infection.ru.html">Цитомегаловирусная инфекция</a></li>
</ul></div>
<div class="ed-group" data-letter="Ч"><h3 id="l-%D0%A7">Ч</h3>
<ul>
<li data-k="Черепно-лицевые аномалии Расщелина губы и нёба Краниосиностоз Черепно-лицевые пороки развития Аномалии развития лица и черепа" data-letter="Ч"><a href="ru/craniofacial-anomalies.ru.html">Черепно-лицевые аномалии</a></li>
<li data-k="Черепно-мозговая травма ЧМТ Сотрясение мозга Травма головы Ушиб мозга Субдуральная гематома" data-letter="Ч"><a href="ru/traumatic-brain-injury.ru.html">Черепно-мозговая травма</a></li>
<li data-k="Чёрный волосатый язык Волосатый язык Гипертрофия сосочков языка Чёрный ворсистый язык Lingua villosa nigra Black hairy tongue" data-letter="Ч"><a href="ru/black-hairy-tongue.ru.html">Чёрный волосатый язык</a></li>
<li data-k="Чесотка Скабиес Чесоточный клещ Норвежская чесотка Корковая чесотка" data-letter="Ч"><a href="ru/scabies.ru.html">Чесотка</a></li>
<li data-k="Чикунгунья Лихорадка чикунгунья Вирус чикунгунья CHIKV" data-letter="Ч"><a href="ru/chikungunya.ru.html">Чикунгунья</a></li>
<li data-k="Чрезмерная рвота беременных Неукротимая рвота беременных Гиперемезис беременных Тяжёлая рвота беременных HG Hyperemesis gravidarum" data-letter="Ч"><a href="ru/excessive-vomiting-of-pregnant-women.ru.html">Чрезмерная рвота беременных</a></li>
<li data-k="Чувствительность к глютену без целиакии Нецелиакийная чувствительность к глютену Непереносимость глютена Чувствительность к пшенице" data-letter="Ч"><a href="ru/gluten-sensitivity-without-celiac-disease.ru.html">Чувствительность к глютену без целиакии</a></li>
<li data-k="Чума Бубонная чума Лёгочная чума Чёрная смерть Yersinia pestis" data-letter="Ч"><a href="ru/the-plague.ru.html">Чума</a></li>
</ul></div>
<div class="ed-group" data-letter="Ш"><h3 id="l-%D0%A8">Ш</h3>
<ul>
<li data-k="Шигеллёз Дизентерия Бактериальная дизентерия Шигеллез Shigellosis Bacillary dysentery" data-letter="Ш"><a href="ru/shigellosis.ru.html">Шигеллёз</a></li>
<li data-k="Шизофрения Психоз Шизофреническое расстройство Первый психотический эпизод Параноидная шизофрения" data-letter="Ш"><a href="ru/schizophrenia.ru.html">Шизофрения</a></li>
<li data-k="Шок Септический шок Кардиогенный шок Гиповолемический шок Анафилактический шок Циркуляторная недостаточность" data-letter="Ш"><a href="ru/shock.ru.html">Шок</a></li>
<li data-k="Шрамы и рубцы Рубцы Келоид Гипертрофический рубец Рубцовая контрактура Постакне рубцы" data-letter="Ш"><a href="ru/scars-and-scars.ru.html">Шрамы и рубцы</a></li>
</ul></div>
<div class="ed-group" data-letter="Щ"><h3 id="l-%D0%A9">Щ</h3>
<ul>
<li data-k="Щёлкающий палец Стенозирующий лигаментит Стенозирующий тендовагинит сгибателей пальцев Болезнь Нотта Пружинящий палец Trigger finger Stenosing tenosynovitis" data-letter="Щ"><a href="ru/the-snapping-finger.ru.html">Щёлкающий палец</a></li>
</ul></div>
<div class="ed-group" data-letter="Э"><h3 id="l-%D0%AD">Э</h3>
<ul>
<li data-k="Эбола Болезнь, вызванная вирусом Эбола Лихорадка Эбола Геморрагическая лихорадка Эбола" data-letter="Э"><a href="ru/ebola.ru.html">Эбола</a></li>
<li data-k="Экзема и атопический дерматит Атопический дерматит Нейродермит Дерматит Диатез Экзематозный дерматит" data-letter="Э"><a href="ru/eczema-and-atopic-dermatitis.ru.html">Экзема и атопический дерматит</a></li>
<li data-k="Экзокринная недостаточность поджелудочной железы Внешнесекреторная недостаточность поджелудочной железы Экзокринная панкреатическая недостаточность Панкреатическая стеаторея ЭНПЖ ВНПЖ EPI Exocrine pancreatic insufficiency" data-letter="Э"><a href="ru/exocrine-pancreatic-insufficiency.ru.html">Экзокринная недостаточность поджелудочной железы</a></li>
<li data-k="Эктропион века Выворот века Эктропион Старческий выворот века Ectropion Eyelid ectropion" data-letter="Э"><a href="ru/ectropion-of-the-century.ru.html">Эктропион века</a></li>
<li data-k="Электротравмы Электротравма Поражение электрическим током Электроожог Поражение молнией" data-letter="Э"><a href="ru/electrical-injuries.ru.html">Электротравмы</a></li>
<li data-k="Эмфизема лёгких Эмфизема Буллёзная эмфизема Дефицит альфа-1-антитрипсина ХОБЛ" data-letter="Э"><a href="ru/emphysema-of-the-lungs.ru.html">Эмфизема лёгких</a></li>
<li data-k="Эндометриоз Аденомиоз Эндометриоидная киста Эндометриома Глубокий эндометриоз" data-letter="Э"><a href="ru/endometriosis.ru.html">Эндометриоз</a></li>
<li data-k="Энтеробиоз (острицы) Энтеробиоз Острицы Оксиуриоз Enterobius vermicularis Pinworm infection" data-letter="Э"><a href="ru/enterobiasis-pinworms.ru.html">Энтеробиоз (острицы)</a></li>
<li data-k="Энтропион века Заворот века Энтропион Старческий заворот века Entropion Eyelid entropion" data-letter="Э"><a href="ru/entropion-of-the-century.ru.html">Энтропион века</a></li>
<li data-k="Энцефалит Воспаление мозга Герпетический энцефалит Аутоиммунный энцефалит Клещевой энцефалит Менингоэнцефалит" data-letter="Э"><a href="ru/encephalitis.ru.html">Энцефалит</a></li>
<li data-k="Эозинофильные расстройства Эозинофилия Гиперэозинофильный синдром Эозинофильный васкулит Синдром Чёрга—Штраусс" data-letter="Э"><a href="ru/eosinophilic-disorders.ru.html">Эозинофильные расстройства</a></li>
<li data-k="Эозинофильный эзофагит Эозинофильное воспаление пищевода ЭЭоФ Аллергический эзофагит" data-letter="Э"><a href="ru/eosinophilic-esophagitis.ru.html">Эозинофильный эзофагит</a></li>
<li data-k="Эпидемический паротит Свинка Паротит Заушница Вирусный паротит" data-letter="Э"><a href="ru/mumps-epidemic.ru.html">Эпидемический паротит</a></li>
<li data-k="Эпидидимит Воспаление придатка яичка Эпидидимоорхит Epididymitis Epididymo-orchitis" data-letter="Э"><a href="ru/epididymitis.ru.html">Эпидидимит</a></li>
<li data-k="Эпилепсия Эпилептические приступы Судорожные приступы Эпилептический статус Абсансы Падучая болезнь" data-letter="Э"><a href="ru/epilepsy.ru.html">Эпилепсия</a></li>
<li data-k="Эпиретинальная мембрана Макулярная складка Эпиретинальный фиброз Целлофановая макулопатия Морщинистость макулы ЭРМ ERM Epiretinal membrane Macular pucker" data-letter="Э"><a href="ru/epiretinal-membrane.ru.html">Эпиретинальная мембрана</a></li>
<li data-k="Эректильная дисфункция Импотенция Нарушение эрекции Расстройство эрекции" data-letter="Э"><a href="ru/erectile-dysfunction.ru.html">Эректильная дисфункция</a></li>
<li data-k="Эссенциальный тремор Семейный тремор Доброкачественный эссенциальный тремор Болезнь Минора ЭТ ET Essential tremor" data-letter="Э"><a href="ru/essential-tremor.ru.html">Эссенциальный тремор</a></li>
</ul></div>
<div class="ed-group" data-letter="Ю"><h3 id="l-%D0%AE">Ю</h3>
<ul>
<li data-k="Ювенильный идиопатический артрит Ювенильный ревматоидный артрит Детский артрит Болезнь Стилла ЮИА" data-letter="Ю"><a href="ru/juvenile-idiopathic-arthritis.ru.html">Ювенильный идиопатический артрит</a></li>
</ul></div>
<div class="ed-group" data-letter="Я"><h3 id="l-%D0%AF">Я</h3>
<ul>
<li data-k="Язвенная болезнь желудка и двенадцатиперстной кишки Язва желудка Язва двенадцатиперстной кишки Пептическая язва Helicobacter pylori" data-letter="Я"><a href="ru/peptic-ulcer-of-the-stomach-and-duodenum.ru.html">Язвенная болезнь желудка и двенадцатиперстной кишки</a></li>
<li data-k="Язвенный колит Неспецифический язвенный колит НЯК Воспалительные заболевания кишечника Проктит" data-letter="Я"><a href="ru/ulcerative-colitis.ru.html">Язвенный колит</a></li>
<li data-k="Ячмень Гордеолум Наружный ячмень Внутренний ячмень Мейбомит Hordeolum Stye" data-letter="Я"><a href="ru/barley.ru.html">Ячмень</a></li>
</ul></div>
  </div>
</div>

<p class="ed-secs-label">По специальностям</p>
<div class="dx-grid ed-dx-grid">
<a class="dx-card" href="ru/cardio/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Кардиология</span></span><span class="dx-desc">Сердце и сосуды</span><span class="dx-count">58 статей</span></span></a>
<a class="dx-card" href="ru/pulmo/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Пульмонология</span></span><span class="dx-desc">Лёгкие и дыхание</span><span class="dx-count">47 статей</span></span></a>
<a class="dx-card" href="ru/gastro/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Гастроэнтерология</span></span><span class="dx-desc">Желудок, кишечник, печень</span><span class="dx-count">96 статей</span></span></a>
<a class="dx-card" href="ru/endo/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Эндокринология</span></span><span class="dx-desc">Гормоны, диабет, обмен веществ</span><span class="dx-count">75 статей</span></span></a>
<a class="dx-card" href="ru/neuro/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Неврология</span></span><span class="dx-desc">Нервная система и мозг</span><span class="dx-count">133 статьи</span></span></a>
<a class="dx-card" href="ru/psych/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Психиатрия и психотерапия</span></span><span class="dx-desc">Психика и зависимости</span><span class="dx-count">33 статьи</span></span></a>
<a class="dx-card" href="ru/nephro/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Нефрология и урология</span></span><span class="dx-desc">Почки и мочевые пути</span><span class="dx-count">39 статей</span></span></a>
<a class="dx-card" href="ru/gyn/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Гинекология и акушерство</span></span><span class="dx-desc">Женское здоровье, беременность</span><span class="dx-count">61 статья</span></span></a>
<a class="dx-card" href="ru/andro/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Андрология</span></span><span class="dx-desc">Мужское и сексуальное здоровье</span><span class="dx-count">31 статья</span></span></a>
<a class="dx-card" href="ru/hemat/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Гематология</span></span><span class="dx-desc">Кровь и лимфа</span><span class="dx-count">41 статья</span></span></a>
<a class="dx-card" href="ru/rheum/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Ревматология</span></span><span class="dx-desc">Суставы и соединительная ткань</span><span class="dx-count">40 статей</span></span></a>
<a class="dx-card" href="ru/ortho/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Травматология и ортопедия</span></span><span class="dx-desc">Кости, мышцы, травмы</span><span class="dx-count">113 статей</span></span></a>
<a class="dx-card" href="ru/derma/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Дерматология</span></span><span class="dx-desc">Кожа, волосы, ногти</span><span class="dx-count">79 статей</span></span></a>
<a class="dx-card" href="ru/ophth/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Офтальмология</span></span><span class="dx-desc">Глаза и зрение</span><span class="dx-count">40 статей</span></span></a>
<a class="dx-card" href="ru/ent/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Оториноларингология</span></span><span class="dx-desc">Ухо, горло, нос</span><span class="dx-count">32 статьи</span></span></a>
<a class="dx-card" href="ru/dent/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Стоматология</span></span><span class="dx-desc">Зубы и полость рта</span><span class="dx-count">28 статей</span></span></a>
<a class="dx-card" href="ru/infect/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Инфекционные болезни</span></span><span class="dx-desc">Инфекции и прививки</span><span class="dx-count">151 статья</span></span></a>
<a class="dx-card" href="ru/immuno/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Аллергология и иммунология</span></span><span class="dx-desc">Иммунитет и аллергия</span><span class="dx-count">54 статьи</span></span></a>
<a class="dx-card" href="ru/onco/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Онкология</span></span><span class="dx-desc">Опухоли</span><span class="dx-count">66 статей</span></span></a>
<a class="dx-card" href="ru/genetic/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Генетика</span></span><span class="dx-desc">Врождённые и наследственные</span><span class="dx-count">46 статей</span></span></a>
<a class="dx-card" href="ru/other/"><span class="dx-card-link"><span class="dx-card-top"><span class="dx-name">Другое</span></span><span class="dx-desc">Без специальности</span><span class="dx-count">2 статьи</span></span></a>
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
