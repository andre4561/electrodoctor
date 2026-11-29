// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — Настройки → Осмотр: справочник пунктов по системам.
// У пункта — признаки и вложенные группы; у признака — «описание» и тип «шкала»/«поле».
import * as Exams from "./exams.js";
import * as Settings from "./settings.js";
import * as I18n from "./i18n.js";
import { lockScroll, unlockScroll } from "./ui.js";

const esc = (s: unknown) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as Record<string, string>)[c]!);

function syncOwn(): void {
  const st = Settings.load();
  const raw = st.exams as Record<string, Partial<Exams.ExamItem> & { id?: string }> | undefined;
  const cleaned = Exams.applyOwn(raw);
  const rawN = raw ? Object.keys(raw).length : 0;
  const cleanN = cleaned ? Object.keys(cleaned).length : 0;
  if (raw && rawN !== cleanN) {
    if (cleaned) st.exams = cleaned as typeof st.exams;
    else delete st.exams;
    Settings.save(st);
  }
}

function putOwn(id: string, patch: Partial<Exams.ExamItem> & { deleted?: boolean } | null): void {
  const st = Settings.load();
  const own = { ...(st.exams || {}) } as Record<string, any>;
  if (!patch) delete own[id];
  else {
    const next = { ...(own[id] || {}), ...patch, id };
    delete next.lines; // канон — entries
    own[id] = next;
  }
  st.exams = own;
  Settings.save(st);
  syncOwn();
}

function plural(n: number): string {
  if (I18n.getLocale() === "en") return I18n.t(n === 1 ? "set.exam.item.one" : "set.exam.item.many", n === 1 ? "item" : "items");
  if (n % 10 === 1 && n % 100 !== 11) return I18n.t("set.exam.item.one", "пункт");
  if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) return I18n.t("set.exam.item.few", "пункта");
  return I18n.t("set.exam.item.many", "пунктов");
}

function linesPlural(n: number): string {
  if (I18n.getLocale() === "en") return I18n.t(n === 1 ? "set.exam.sign.one" : "set.exam.sign.many", n === 1 ? "sign" : "signs");
  if (n % 10 === 1 && n % 100 !== 11) return I18n.t("set.exam.sign.one", "признак");
  if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) return I18n.t("set.exam.sign.few", "признака");
  return I18n.t("set.exam.sign.many", "признаков");
}

function groupTitle(g: Exams.ExamGroup): string {
  return I18n.t("set.exam.g." + g.id, g.title);
}
function groupDesc(g: Exams.ExamGroup): string {
  return I18n.t("set.exam.g." + g.id + ".desc", g.desc);
}

function replyLabelUi(reply: Exams.ExamReply): string {
  return reply === "number"
    ? I18n.t("set.exam.reply.number_short", "поле")
    : reply === "text"
      ? I18n.t("set.exam.reply.text_short", "текст")
      : reply === "check"
        ? I18n.t("set.exam.reply.check_short", "галочка")
        : I18n.t("set.exam.reply.scale_short", "шкала");
}

function bodyLines(it: Exams.ExamItem): Exams.ExamLine[] {
  return Exams.flatSigns(it).filter(l => l.id !== "note" && !(Exams.usesText(l) && l.id === "note"));
}

/** Только галочки (+ where_ + комментарий). */
function isCheckLayout(it: Exams.ExamItem): boolean {
  const body = bodyLines(it).filter(l => !Exams.usesText(l));
  return body.length > 0 && body.every(l => Exams.usesCheck(l));
}

/** Одно число (+ комментарий). */
function isNumberLayout(it: Exams.ExamItem): boolean {
  const body = bodyLines(it).filter(l => !Exams.usesText(l));
  return body.length === 1 && Exams.usesNumber(body[0]);
}

/** Фиксированный просмотр без редактора признаков — все встроенные. */
function isPreviewOnly(it: Exams.ExamItem): boolean {
  return Exams.isLockedExam(it.id);
}

function descBtnClass(desc: string): string {
  return "btn exam-desc-btn" + (desc.trim() ? " has-tip" : " empty");
}

function syncDescTip(btn: HTMLButtonElement, desc: string): void {
  const t = desc.trim();
  btn.className = descBtnClass(t);
  if (t) btn.setAttribute("data-tip", t);
  else btn.removeAttribute("data-tip");
  btn.title = t ? "" : I18n.t("set.exam.desc_btn", "описание");
}

function replyBtn(line: Exams.ExamLine): string {
  const reply = Exams.replyOf(line);
  return `<button type="button" class="btn exam-reply-btn" data-exam-act="edit-reply" data-reply="${esc(reply)}" title="${esc(I18n.t("set.exam.reply_tip", "тип значения в карточке"))}">${esc(replyLabelUi(reply))}</button>`;
}

/** Текст для просмотра: своё desc, иначе из статьи / from–to. */
function lineEditorText(line: Exams.ExamLine, examId?: string): string {
  const own = Exams.editorDesc(line).trim();
  if (own) return own;
  if (examId) return Exams.resolvedDesc(examId, line);
  return "";
}

function lineCard(line: Exams.ExamLine, examId?: string): string {
  const desc = lineEditorText(line, examId);
  const tip = desc.trim() ? ` data-tip="${esc(desc)}"` : "";
  const title = desc.trim() ? "" : ` title="${esc(I18n.t("set.exam.desc_tip", "посмотреть описание"))}"`;
  const reply = Exams.replyOf(line);
  return `<div class="exam-line-card" data-line="${esc(line.id)}">
    <div class="exam-line-top">
      <label class="exam-field exam-line-label"><span>${esc(I18n.t("set.exam.sign_label", "Признак"))}</span>
        <input type="text" name="llabel" value="${esc(line.label)}" placeholder="${esc(I18n.t("set.exam.sign_ph", "название признака"))}" maxlength="200"></label>
      <button type="button" class="${descBtnClass(desc)}" data-exam-act="edit-desc"${tip}${title}>${esc(I18n.t("set.exam.desc_btn", "описание"))}</button>
      ${replyBtn(line)}
    </div>
    <textarea name="ldesc" hidden>${esc(desc)}</textarea>
    <input type="hidden" name="lreply" value="${esc(reply)}">
    <input type="hidden" name="larticle" value="${esc(line.article || "")}">
  </div>`;
}

function checkBoxesHtml(lines: Exams.ExamLine[], cols2: boolean): string {
  if (!lines.length) return "";
  return `<div class="exam-check-list${cols2 ? " cols-2" : ""}">${lines.map(l =>
    `<label class="exam-check"><input type="checkbox" disabled> <span>${esc(l.label)}</span></label>`
  ).join("")}</div>`;
}

function checkLayoutHtml(it: Exams.ExamItem): string {
  const lines = Exams.flatSigns(it);
  const findings = lines.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
  const where = lines.filter(l => l.id.startsWith("where_"));
  const note = lines.find(l => Exams.usesText(l) || l.id === "note");
  const notePh = note?.label || I18n.t("set.exam.comment_ph", "Комментарий");
  return `${checkBoxesHtml(findings, true)}
    <hr class="exam-sep" aria-hidden="true">
    ${checkBoxesHtml(where, true)}
    <label class="exam-comment"><span class="muted">${esc(notePh)}</span>
      <textarea name="exam-comment" rows="3" disabled placeholder="${esc(notePh)}"></textarea></label>`;
}

function numberLayoutHtml(it: Exams.ExamItem): string {
  const lines = Exams.flatSigns(it);
  const num = lines.find(l => Exams.usesNumber(l));
  const note = lines.find(l => l.id === "note" || Exams.usesText(l));
  const hint = it.id === "gen_resp_rate"
    ? I18n.t("set.exam.rr_hint", "сколько дыхательных движений в минуту")
    : (num?.label || "");
  const notePh = note?.label || I18n.t("set.exam.comment_ph", "Комментарий");
  return `<label class="exam-num-preview">
    <input type="number" disabled inputmode="numeric" step="1" min="0" aria-label="${esc(hint || num?.label || "")}">
    ${hint ? `<span class="muted">— ${esc(hint)}</span>` : ""}
  </label>
  ${note ? `<hr class="exam-sep" aria-hidden="true">
    <label class="exam-comment"><span class="muted">${esc(notePh)}</span>
      <textarea name="exam-comment" rows="3" disabled placeholder="${esc(notePh)}"></textarea></label>` : ""}`;
}

function radioRowHtml(line: Exams.ExamLine, disabled: boolean): string {
  const opts = line.options || [];
  const name = "exam-r-" + line.id;
  return `<div class="exam-sign-row" data-line="${esc(line.id)}">
    <b>${esc(line.label)}</b>
    <div class="exam-sign-radios" role="radiogroup" aria-label="${esc(line.label)}">${opts.map(([val, t]) =>
      `<label class="choice-radio"><input type="radio" name="${esc(name)}" value="${esc(val)}"${disabled ? " disabled" : ""}> ${esc(t)}</label>`
    ).join("")}</div>
  </div>`;
}

function scaleRowHtml(line: Exams.ExamLine, disabled: boolean): string {
  const ends = Exams.scaleEnds(line) || { from: "0", to: "100" };
  return `<div class="exam-sign-row" data-line="${esc(line.id)}">
    <b>${esc(line.label)}</b>
    <div class="exam-sign-scale">
      <span class="muted">${esc(ends.from)}</span>
      <input type="range" min="0" max="100" value="50"${disabled ? " disabled" : ""} aria-label="${esc(line.label)}">
      <span class="muted">${esc(ends.to)}</span>
    </div>
  </div>`;
}

function numberRowHtml(line: Exams.ExamLine, disabled: boolean): string {
  return `<div class="exam-sign-row" data-line="${esc(line.id)}">
    <b>${esc(line.label)}</b>
    <label class="exam-num-preview">
      <input type="number" inputmode="numeric" step="any"${disabled ? " disabled" : ""} aria-label="${esc(line.label)}">
    </label>
  </div>`;
}

function checkRowHtml(line: Exams.ExamLine, disabled: boolean): string {
  return `<label class="exam-check exam-sign-check"><input type="checkbox"${disabled ? " disabled" : ""}> <span>${esc(line.label)}</span></label>`;
}

/** Раскладка признаков: радио / шкала / поле / галочки + where + комментарий. */
function signsLayoutHtml(it: Exams.ExamItem, disabled: boolean): string {
  const lines = Exams.flatSigns(it);
  const note = lines.find(l => l.id === "note" || (Exams.usesText(l) && l === lines[lines.length - 1]));
  const body = lines.filter(l => l !== note);
  const where = body.filter(l => l.id.startsWith("where_"));
  const checks = body.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
  const rest = body.filter(l => !Exams.usesCheck(l));
  const notePh = note?.label || I18n.t("set.exam.comment_ph", "Комментарий");
  const rows = rest.map(l => {
    if (Exams.usesRadio(l)) return radioRowHtml(l, disabled);
    if (Exams.usesSlider(l)) return scaleRowHtml(l, disabled);
    if (Exams.usesNumber(l)) return numberRowHtml(l, disabled);
    if (Exams.usesText(l)) {
      return `<div class="exam-sign-row"><b>${esc(l.label)}</b>
        <textarea rows="2"${disabled ? " disabled" : ""} placeholder="${esc(l.label)}"></textarea></div>`;
    }
    return radioRowHtml(l, disabled);
  }).join("");
  return `<div class="exam-signs-preview">
    ${checks.length ? `<div class="exam-check-list cols-2">${checks.map(l => checkRowHtml(l, disabled)).join("")}</div>` : ""}
    ${rows}
    ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxesHtml(where, true)}` : ""}
    <hr class="exam-sep" aria-hidden="true">
    <label class="exam-comment"><span class="muted">${esc(notePh)}</span>
      <textarea name="exam-comment" rows="3"${disabled ? " disabled" : ""} placeholder="${esc(notePh)}"></textarea></label>
  </div>`;
}

function foldBodyHtml(it: Exams.ExamItem, lines: Exams.ExamLine[]): string {
  if (isPreviewOnly(it)) {
    if (isCheckLayout(it)) return checkLayoutHtml(it);
    if (isNumberLayout(it)) return numberLayoutHtml(it);
    return signsLayoutHtml(it, true);
  }
  return `<div class="exam-lines-wrap">
        <div class="exam-lines-head"><b>${esc(I18n.t("set.exam.signs_head", "Признаки"))}</b>
          <span class="muted">${esc(I18n.t("set.exam.signs_hint", "«описание»; тип — «шкала» / «поле» / «текст»"))}</span></div>
        <div class="exam-entry-list" data-entries>${lines.map(l => lineCard(l, it.id)).join("")}</div>
      </div>
      <div class="exam-actions">
        <button type="button" class="btn primary" data-exam-act="save">${esc(I18n.t("common.save", "Сохранить"))}</button>
        <span class="muted exam-msg" aria-live="polite"></span>
        ${it.own && !it.id.startsWith("own_")
          ? `<button type="button" class="btn" data-exam-act="reset" title="${esc(I18n.t("set.exam.reset_tip", "вернуть встроенный набор"))}">${esc(I18n.t("set.exam.reset", "Сбросить правки"))}</button>`
          : ""}
      </div>`;
}

function itemFold(it: Exams.ExamItem, open: boolean): string {
  const lines = Exams.flatSigns(it);
  const n = lines.filter(l => l.id !== "note").length;
  const status = n ? `${n} ${linesPlural(n)}` : I18n.t("set.exam.no_signs", "нет признаков");
  const preview = isPreviewOnly(it);
  const on = Exams.isEnabled(it);
  const enLbl = I18n.t("set.prov.enabled", "Включён");
  const art = Exams.itemArticleHref(it);
  const title = art
    ? `<a class="art-link" href="${esc(art)}" target="_blank" rel="noopener" title="${esc(I18n.t("set.exam.article_tip", "как осматривать — статья на сайте"))}">${esc(it.name)}</a>`
    : esc(it.name);
  return `<details class="fold exam-item${on ? "" : " exam-off"}"${open ? " open" : ""} data-exam="${esc(it.id)}" data-exam-name="${esc(it.name)}"${preview ? ' data-check-only="1"' : ""}>
    <summary><span class="fold-title">${title}</span>
      <span class="fold-status">${esc(status)}${it.own ? " · " + I18n.t("set.exam.own", "своё") : ""}</span>
      <span class="fold-trail">${Settings.switchHtml("enabled", on, enLbl)}</span>
      <span class="fold-chev" aria-hidden="true"></span></summary>
    <div class="fold-body exam-body">
      ${foldBodyHtml(it, lines)}
    </div>
  </details>`;
}

function readLineCard(card: HTMLElement): Exams.ExamLine | null {
  const id = card.dataset.line || Exams.newLineId();
  const label = card.querySelector<HTMLInputElement>("[name=llabel]")?.value.trim() || "";
  if (!label) return null;
  const desc = card.querySelector<HTMLTextAreaElement>("[name=ldesc]")?.value.trim() || "";
  const replyRaw = card.querySelector<HTMLInputElement>("[name=lreply]")?.value || "scale";
  const reply: Exams.ExamReply = replyRaw === "number" || replyRaw === "text" ? replyRaw : "scale";
  const article = card.querySelector<HTMLInputElement>("[name=larticle]")?.value.trim() || "";
  const line: Exams.ExamLine = { id, label, reply };
  if (desc) line.desc = desc;
  if (article) line.article = article;
  return line;
}

function readEntries(body: Element): Exams.ExamEntry[] {
  const list = body.querySelector<HTMLElement>("[data-entries]");
  if (!list) return [];
  const out: Exams.ExamLine[] = [];
  for (const child of Array.from(list.children) as HTMLElement[]) {
    if (!child.matches("[data-line]")) continue;
    const line = readLineCard(child);
    if (line) out.push(line);
  }
  return out;
}

function syncReplyBtn(card: HTMLElement, reply: Exams.ExamReply): void {
  const hidden = card.querySelector<HTMLInputElement>("[name=lreply]");
  if (hidden) hidden.value = reply;
  const btn = card.querySelector<HTMLButtonElement>("[data-exam-act=edit-reply]");
  if (btn) {
    btn.dataset.reply = reply;
    btn.textContent = replyLabelUi(reply);
  }
}

/** Окно: шкала / поле / текст (радио, без галочек). */
function openReplyEditor(card: HTMLElement, persist: () => void): void {
  const label = card.querySelector<HTMLInputElement>("[name=llabel]")?.value.trim() || I18n.t("set.exam.sign_label", "Признак");
  const raw = card.querySelector<HTMLInputElement>("[name=lreply]")?.value || "scale";
  const cur: Exams.ExamReply = raw === "number" || raw === "text" ? raw : "scale";
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  ov.innerHTML = `<div class="cv-dialog exam-reply-dlg" role="dialog" aria-modal="true" aria-labelledby="exam-reply-title">
    <div class="cv-head"><b id="exam-reply-title">${esc(label)}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("set.exam.close_aria", "закрыть"))}">✕</button></div>
    <div class="exam-reply-opts" role="radiogroup" aria-label="${esc(I18n.t("set.exam.reply_aria", "Тип значения"))}">
      <label class="exam-reply-opt"><input type="radio" name="exam-reply" value="scale"${cur === "scale" ? " checked" : ""}> ${esc(I18n.t("set.exam.reply.scale", "Шкала"))}</label>
      <label class="exam-reply-opt"><input type="radio" name="exam-reply" value="number"${cur === "number" ? " checked" : ""}> ${esc(I18n.t("set.exam.reply.number", "Поле"))}</label>
      <label class="exam-reply-opt"><input type="radio" name="exam-reply" value="text"${cur === "text" ? " checked" : ""}> ${esc(I18n.t("set.exam.reply.text", "Текст"))}</label>
    </div>
    <div class="exam-actions exam-reply-actions">
      <button type="button" class="btn primary" data-save>${esc(I18n.t("common.save", "Сохранить"))}</button>
      <button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button>
    </div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  const close = () => {
    document.removeEventListener("keydown", onKey);
    ov.remove(); unlockScroll();
  };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll<HTMLButtonElement>("[data-close]").forEach(b => b.addEventListener("click", close));
  ov.querySelector<HTMLButtonElement>("[data-save]")!.onclick = () => {
    const picked = ov.querySelector<HTMLInputElement>("input[name=exam-reply]:checked")?.value;
    const reply: Exams.ExamReply = picked === "number" || picked === "text" ? picked : "scale";
    syncReplyBtn(card, reply);
    persist();
    close();
  };
  ov.querySelector<HTMLInputElement>("input[name=exam-reply]:checked")?.focus();
}

/** Правка описания признака — только в настройках, без ссылок на статьи сайта. */
function openDescEditor(card: HTMLElement, persist: () => void): void {
  const store = card.querySelector<HTMLTextAreaElement>("[name=ldesc]")!;
  const btn = card.querySelector<HTMLButtonElement>("[data-exam-act=edit-desc]");
  const label = card.querySelector<HTMLInputElement>("[name=llabel]")?.value.trim() || I18n.t("set.exam.sign_label", "Признак");
  const ov = document.createElement("div");
  ov.className = "cv-overlay";
  ov.innerHTML = `<div class="cv-dialog exam-desc-dlg" role="dialog" aria-modal="true" aria-labelledby="exam-desc-title">
    <div class="cv-head"><b id="exam-desc-title">${esc(I18n.t("set.exam.desc_title", "Описание: {label}", { label }))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("set.exam.close_aria", "закрыть"))}">✕</button></div>
    <textarea name="exam-desc-edit" class="exam-desc-edit" rows="12" style="width:100%;box-sizing:border-box">${esc(store.value)}</textarea>
    <p class="muted exam-desc-hint">${esc(I18n.t("set.exam.desc_hint", "Описание хранится в настройках кабинета. Со статьями сайта не связано."))}</p>
    <div class="exam-actions" style="margin-top:12px">
      <button type="button" class="btn primary" data-save>${esc(I18n.t("common.save", "Сохранить"))}</button>
      <button type="button" class="btn" data-close>${esc(I18n.t("common.cancel", "Отмена"))}</button>
    </div>
  </div>`;
  document.body.appendChild(ov);
  lockScroll();
  const ta = ov.querySelector<HTMLTextAreaElement>("[name=exam-desc-edit]")!;
  const close = () => {
    document.removeEventListener("keydown", onKey);
    ov.remove(); unlockScroll();
  };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  ov.querySelectorAll<HTMLButtonElement>("[data-close]").forEach(b => b.addEventListener("click", close));
  ov.querySelector<HTMLButtonElement>("[data-save]")!.onclick = () => {
    store.value = ta.value;
    if (btn) syncDescTip(btn, ta.value);
    persist();
    close();
  };
  ta.focus();
}

function bindLineActs(scope: ParentNode, persist: () => void): void {
  scope.querySelectorAll<HTMLButtonElement>("[data-exam-act=edit-desc]").forEach(btn => {
    btn.onclick = () => {
      const card = btn.closest<HTMLElement>("[data-line]");
      if (card) openDescEditor(card, persist);
    };
  });
  scope.querySelectorAll<HTMLButtonElement>("[data-exam-act=edit-reply]").forEach(btn => {
    btn.onclick = () => {
      const card = btn.closest<HTMLElement>("[data-line]");
      if (card) openReplyEditor(card, persist);
    };
  });
}

function drawGroup(main: HTMLElement, group: Exams.ExamGroup, focusId?: string): void {
  syncOwn();
  const list = Exams.inGroup(group.id);
  const gTitle = groupTitle(group);
  const gDesc = groupDesc(group);
  main.innerHTML = `<div class="set-head">
      <h2><a class="muted" href="#/settings/exam">${esc(I18n.t("set.head.exam", "Осмотр"))}</a> · ${esc(gTitle)}</h2>
      <span class="muted">${list.length} ${plural(list.length)}</span></div>
    <p class="muted dx-lead">${esc(I18n.t("set.exam.group_lead", "{desc}. Признаки; описание правится здесь.", { desc: gDesc }))}</p>
    <div class="dx-acc exam-list">${list.map(it => itemFold(it, focusId === it.id)).join("")
      || `<p class="muted">${esc(I18n.t("set.exam.empty", "В этой группе пока пусто."))}</p>`}</div>`;

  main.querySelectorAll<HTMLElement>("[data-exam]").forEach(fold => {
    const id = fold.dataset.exam!;
    const enSw = fold.querySelector<HTMLInputElement>(".fold-trail [name=enabled]");
    fold.querySelector(".fold-trail")?.addEventListener("click", ev => ev.stopPropagation());
    fold.querySelector(".fold-title a.art-link")?.addEventListener("click", ev => ev.stopPropagation());
    if (enSw) {
      enSw.addEventListener("change", () => {
        const cur = Exams.get(id);
        putOwn(id, {
          name: cur?.name || fold.dataset.examName || id,
          group: group.id,
          entries: cur ? Exams.copyEntries(cur.entries) : [],
          enabled: enSw.checked,
        });
        fold.classList.toggle("exam-off", !enSw.checked);
      });
    }

    if (fold.dataset.checkOnly) return;
    const body = fold.querySelector(".exam-body")!;
    const msg = body.querySelector(".exam-msg")!;

    const persistItem = () => {
      const name = (fold.dataset.examName || Exams.get(id)?.name || "").trim();
      if (!name) return;
      const entries = readEntries(body);
      putOwn(id, { name, entries, group: group.id, enabled: enSw ? enSw.checked : true });
      const st = fold.querySelector(".fold-status");
      const n = Exams.flatSigns({ id, name, group: group.id, entries }).length;
      if (st) st.textContent = (n ? `${n} ${linesPlural(n)}` : I18n.t("set.exam.no_signs", "нет признаков")) + " · " + I18n.t("set.exam.own", "своё");
    };

    bindLineActs(body, persistItem);

    body.querySelector<HTMLButtonElement>("[data-exam-act=save]")!.onclick = () => {
      persistItem();
      msg.textContent = I18n.t("set.exam.saved", "Сохранено");
      setTimeout(() => { msg.textContent = ""; }, 1500);
    };

    const reset = body.querySelector<HTMLButtonElement>("[data-exam-act=reset]");
    if (reset) reset.onclick = () => {
      putOwn(id, null);
      drawGroup(main, group, id);
    };
  });
}

export function draw(main: HTMLElement): void {
  syncOwn();
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const sub = decodeURIComponent(parts[2] || "");
  const group = Exams.GROUPS.find(g => g.id === sub);

  const paint = () => {
    if (group) return drawGroup(main, group);
    const total = Exams.all().length;
    main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.exam", "Осмотр"))}</h2><span class="muted">${esc(I18n.t("set.exam.count", "{n} {word} в {groups} группах", { n: total, word: plural(total), groups: Exams.GROUPS.length }))}</span></div>
    <p class="muted dx-lead">${esc(I18n.t("set.exam.lead", "Конфигурация осмотров по системам. Пока только здесь в настройках — в карточку клиента не подключено. У пункта — список признаков."))}</p>
    <div class="dx-grid">${Exams.GROUPS.map(g => {
      const n = Exams.inGroup(g.id).length;
      return `<a class="dx-card" href="#/settings/exam/${esc(g.id)}"><span class="dx-name">${esc(groupTitle(g))}</span><span class="dx-desc">${esc(groupDesc(g))}</span><span class="dx-count">${n} ${plural(n)}</span></a>`;
    }).join("")}</div>`;
  };

  // тела описаний из exam-descs.json — только для редактора настроек, не ссылки на сайт
  if (!Exams.descsLoaded()) {
    main.innerHTML = `<p class="muted">${esc(I18n.t("set.exam.loading", "Загружаю описания осмотра…"))}</p>`;
    Exams.loadDescs().finally(paint);
    return;
  }
  paint();
}
