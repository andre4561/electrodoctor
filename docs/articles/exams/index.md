---
title: Осмотры — Электродоктор Генетер
---

<div class="ed-head">
  <h1>Осмотры</h1>
  <p class="ed-lead">33 статьи</p>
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
<div class="ed-abc"><button type="button" class="ed-abc-btn" data-letter="А">А</button><span>Б</span><span>В</span><button type="button" class="ed-abc-btn" data-letter="Г">Г</button><button type="button" class="ed-abc-btn" data-letter="Д">Д</button><span>Е</span><button type="button" class="ed-abc-btn" data-letter="Ж">Ж</button><button type="button" class="ed-abc-btn" data-letter="З">З</button><span>И</span><span>Й</span><button type="button" class="ed-abc-btn" data-letter="К">К</button><button type="button" class="ed-abc-btn" data-letter="Л">Л</button><button type="button" class="ed-abc-btn" data-letter="М">М</button><button type="button" class="ed-abc-btn" data-letter="Н">Н</button><button type="button" class="ed-abc-btn" data-letter="О">О</button><button type="button" class="ed-abc-btn" data-letter="П">П</button><button type="button" class="ed-abc-btn" data-letter="Р">Р</button><button type="button" class="ed-abc-btn" data-letter="С">С</button><button type="button" class="ed-abc-btn" data-letter="Т">Т</button><span>У</span><span>Ф</span><span>Х</span><span>Ц</span><span>Ч</span><span>Ш</span><span>Щ</span><span>Э</span><span>Ю</span><span>Я</span></div>
</div>

<div class="ed-list" id="ed-list">
<div class="ed-group" data-letter="А"><h3 id="l-%D0%90">А</h3>
<ul>
<li data-k="АД, пульс, t°, SpO₂" data-letter="А"><a href="ru/params-bp.ru.html">АД, пульс, t°, SpO₂</a></li>
<li data-k="Андрологический осмотр" data-letter="А"><a href="ru/androl-exam.ru.html">Андрологический осмотр</a></li>
</ul></div>
<div class="ed-group" data-letter="Г"><h3 id="l-%D0%93">Г</h3>
<ul>
<li data-k="Гинекологический осмотр" data-letter="Г"><a href="ru/gyn-exam.ru.html">Гинекологический осмотр</a></li>
<li data-k="Голова и шея" data-letter="Г"><a href="ru/head-exam.ru.html">Голова и шея</a></li>
</ul></div>
<div class="ed-group" data-letter="Д"><h3 id="l-%D0%94">Д</h3>
<ul>
<li data-k="Дыхание и ЛОР (жалобы)" data-letter="Д"><a href="ru/comp-resp.ru.html">Дыхание и ЛОР (жалобы)</a></li>
</ul></div>
<div class="ed-group" data-letter="Ж"><h3 id="l-%D0%96">Ж</h3>
<ul>
<li data-k="Женское здоровье (жалобы)" data-letter="Ж"><a href="ru/comp-gyn.ru.html">Женское здоровье (жалобы)</a></li>
<li data-k="Живот и пищеварение (жалобы)" data-letter="Ж"><a href="ru/comp-abd.ru.html">Живот и пищеварение (жалобы)</a></li>
<li data-k="Жировые складки" data-letter="Ж"><a href="ru/params-skinfolds.ru.html">Жировые складки</a></li>
</ul></div>
<div class="ed-group" data-letter="З"><h3 id="l-%D0%97">З</h3>
<ul>
<li data-k="Зрение (жалобы)" data-letter="З"><a href="ru/comp-eye.ru.html">Зрение (жалобы)</a></li>
</ul></div>
<div class="ed-group" data-letter="К"><h3 id="l-%D0%9A">К</h3>
<ul>
<li data-k="Кожа (жалобы)" data-letter="К"><a href="ru/comp-skin.ru.html">Кожа (жалобы)</a></li>
</ul></div>
<div class="ed-group" data-letter="Л"><h3 id="l-%D0%9B">Л</h3>
<ul>
<li data-k="Лимфоузлы" data-letter="Л"><a href="ru/lymph-exam.ru.html">Лимфоузлы</a></li>
<li data-k="Локальный статус и прочее" data-letter="Л"><a href="ru/other-exam.ru.html">Локальный статус и прочее</a></li>
</ul></div>
<div class="ed-group" data-letter="М"><h3 id="l-%D0%9C">М</h3>
<ul>
<li data-k="Мочевыделение (жалобы)" data-letter="М"><a href="ru/comp-urine.ru.html">Мочевыделение (жалобы)</a></li>
<li data-k="Мочевыделительный осмотр" data-letter="М"><a href="ru/urine-exam.ru.html">Мочевыделительный осмотр</a></li>
</ul></div>
<div class="ed-group" data-letter="Н"><h3 id="l-%D0%9D">Н</h3>
<ul>
<li data-k="Настроение и сон (жалобы)" data-letter="Н"><a href="ru/comp-psych.ru.html">Настроение и сон (жалобы)</a></li>
<li data-k="Неврологический скрининг" data-letter="Н"><a href="ru/neuro-exam.ru.html">Неврологический скрининг</a></li>
<li data-k="Неврология и боль (жалобы)" data-letter="Н"><a href="ru/comp-neuro.ru.html">Неврология и боль (жалобы)</a></li>
</ul></div>
<div class="ed-group" data-letter="О"><h3 id="l-%D0%9E">О</h3>
<ul>
<li data-k="Образ жизни" data-letter="О"><a href="ru/comp-lifestyle.ru.html">Образ жизни</a></li>
<li data-k="Общие жалобы" data-letter="О"><a href="ru/comp-general.ru.html">Общие жалобы</a></li>
<li data-k="Общий вид" data-letter="О"><a href="ru/gen-exam.ru.html">Общий вид</a></li>
<li data-k="Опорно-двигательная" data-letter="О"><a href="ru/msk-exam.ru.html">Опорно-двигательная</a></li>
<li data-k="Осмотр живота" data-letter="О"><a href="ru/abd-exam.ru.html">Осмотр живота</a></li>
<li data-k="Осмотр кожи" data-letter="О"><a href="ru/skin-exam.ru.html">Осмотр кожи</a></li>
<li data-k="Осмотр молочных желёз" data-letter="О"><a href="ru/breast-exam.ru.html">Осмотр молочных желёз</a></li>
<li data-k="Осмотр полости рта" data-letter="О"><a href="ru/oral-exam.ru.html">Осмотр полости рта</a></li>
<li data-k="Осмотр сердца" data-letter="О"><a href="ru/cardio-exam.ru.html">Осмотр сердца</a></li>
<li data-k="Офтальмологический осмотр" data-letter="О"><a href="ru/eye-exam.ru.html">Офтальмологический осмотр</a></li>
</ul></div>
<div class="ed-group" data-letter="П"><h3 id="l-%D0%9F">П</h3>
<ul>
<li data-k="Параметры дыхания" data-letter="П"><a href="ru/gen-rr.ru.html">Параметры дыхания</a></li>
</ul></div>
<div class="ed-group" data-letter="Р"><h3 id="l-%D0%A0">Р</h3>
<ul>
<li data-k="Рост, вес, тело" data-letter="Р"><a href="ru/params-size.ru.html">Рост, вес, тело</a></li>
</ul></div>
<div class="ed-group" data-letter="С"><h3 id="l-%D0%A1">С</h3>
<ul>
<li data-k="Сердце и сосуды (жалобы)" data-letter="С"><a href="ru/comp-cardio.ru.html">Сердце и сосуды (жалобы)</a></li>
<li data-k="Состав тела (приборы)" data-letter="С"><a href="ru/params-bodycomp.ru.html">Состав тела (приборы)</a></li>
<li data-k="Стопный невростатус" data-letter="С"><a href="ru/neuro-foot.ru.html">Стопный невростатус</a></li>
</ul></div>
<div class="ed-group" data-letter="Т"><h3 id="l-%D0%A2">Т</h3>
<ul>
<li data-k="Телосложение и питание" data-letter="Т"><a href="ru/physique-and-nutrition.ru.html">Телосложение и питание</a></li>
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
