// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — Настройки → Осмотр: справочник пунктов по системам.
// У пункта — признаки и вложенные группы; у признака — «описание» и тип «шкала»/«поле».
import * as Exams from "./exams.js";
import * as Settings from "./settings.js";
import * as I18n from "./i18n.js";
import { bindExamSignDescClicks, lockScroll, unlockScroll } from "./ui.js";
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function syncOwn() {
    const st = Settings.load();
    const raw = st.exams;
    const cleaned = Exams.applyOwn(raw);
    const rawN = raw ? Object.keys(raw).length : 0;
    const cleanN = cleaned ? Object.keys(cleaned).length : 0;
    if (raw && rawN !== cleanN) {
        if (cleaned)
            st.exams = cleaned;
        else
            delete st.exams;
        Settings.save(st);
    }
}
function putOwn(id, patch) {
    const st = Settings.load();
    const own = { ...(st.exams || {}) };
    if (!patch)
        delete own[id];
    else {
        const next = { ...(own[id] || {}), ...patch, id };
        delete next.lines; // канон — entries
        own[id] = next;
    }
    st.exams = own;
    Settings.save(st);
    syncOwn();
}
function plural(n) {
    if (I18n.getLocale() === "en")
        return I18n.t(n === 1 ? "set.exam.item.one" : "set.exam.item.many", n === 1 ? "item" : "items");
    if (n % 10 === 1 && n % 100 !== 11)
        return I18n.t("set.exam.item.one", "пункт");
    if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14))
        return I18n.t("set.exam.item.few", "пункта");
    return I18n.t("set.exam.item.many", "пунктов");
}
function linesPlural(n) {
    if (I18n.getLocale() === "en")
        return I18n.t(n === 1 ? "set.exam.sign.one" : "set.exam.sign.many", n === 1 ? "sign" : "signs");
    if (n % 10 === 1 && n % 100 !== 11)
        return I18n.t("set.exam.sign.one", "признак");
    if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14))
        return I18n.t("set.exam.sign.few", "признака");
    return I18n.t("set.exam.sign.many", "признаков");
}
function groupTitle(g) {
    return I18n.t("set.exam.g." + g.id, g.title);
}
function groupDesc(g) {
    return I18n.t("set.exam.g." + g.id + ".desc", g.desc);
}
const ICON_COPY = `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16V4a2 2 0 0 1 2-2h10"/></svg>`;
/** Короткий указатель для агента: что открыть/править (без лишнего — код он смотрит сам). */
function examCopyBrief(kind, id) {
    if (kind === "group") {
        const g = Exams.GROUPS.find(x => x.id === id);
        if (!g)
            return null;
        const ids = Exams.inGroup(g.id).map(it => it.id).join(", ") || "—";
        return `осмотр · группа ${g.id} — ${groupTitle(g)}\n#/settings/exam/${g.id}\nпункты: ${ids}`;
    }
    const it = Exams.get(id);
    if (!it)
        return null;
    const art = (it.article || "").trim();
    return [
        `осмотр · слайдер ${it.id} — ${Exams.examItemTitle(it)}`,
        `группа ${it.group} · #/settings/exam/${it.group}`,
        art ? `статья: docs/articles/exams/ru/${art}.md` : null,
    ].filter(Boolean).join("\n");
}
function examCopyBtnHtml(kind, id) {
    const tip = kind === "group"
        ? I18n.t("set.exam.group_copy_tip", "Скопировать для агента")
        : I18n.t("set.exam.item_copy_tip", "Скопировать для агента");
    return `<button type="button" class="dx-card-copy" data-exam-copy="${kind}:${esc(id)}" title="${esc(tip)}" aria-label="${esc(tip)}">${ICON_COPY}</button>`;
}
async function copyText(text) {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    }
    catch { /* fallback ниже */ }
    try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
    }
    catch {
        return false;
    }
}
/** Одна привязка для кнопок группы и слайдера (`data-exam-copy="group:id"|"item:id"`). */
function bindExamCopyButtons(root) {
    root.querySelectorAll("[data-exam-copy]").forEach(btn => {
        const raw = btn.dataset.examCopy || "";
        const i = raw.indexOf(":");
        if (i <= 0)
            return;
        const kind = raw.slice(0, i);
        const id = raw.slice(i + 1);
        if (kind !== "group" && kind !== "item")
            return;
        btn.onclick = async (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            const text = examCopyBrief(kind, id);
            const ok = !!(text && await copyText(text));
            btn.querySelector(".dx-copy-flash")?.remove();
            const flash = document.createElement("span");
            flash.className = "dx-copy-flash" + (ok ? "" : " bad");
            flash.setAttribute("role", "status");
            flash.textContent = ok
                ? I18n.t("set.exam.group_copy_ok", "Скопировано в буфер")
                : I18n.t("set.exam.group_copy_fail", "Не удалось скопировать");
            btn.appendChild(flash);
            btn.classList.toggle("on", ok);
            window.setTimeout(() => { flash.remove(); btn.classList.remove("on"); }, 1600);
        };
    });
}
function replyLabelUi(reply) {
    return reply === "number"
        ? I18n.t("set.exam.reply.number_short", "поле")
        : reply === "text"
            ? I18n.t("set.exam.reply.text_short", "текст")
            : reply === "check"
                ? I18n.t("set.exam.reply.check_short", "галочка")
                : I18n.t("set.exam.reply.scale_short", "шкала");
}
function bodyLines(it) {
    return Exams.flatSigns(it).filter(l => l.id !== "note" && !(Exams.usesText(l) && l.id === "note"));
}
/** Только галочки (+ where_ + комментарий). */
function isCheckLayout(it) {
    const body = bodyLines(it).filter(l => !Exams.usesText(l));
    return body.length > 0 && body.every(l => Exams.usesCheck(l));
}
/** Одно число (+ комментарий). */
function isNumberLayout(it) {
    const body = bodyLines(it).filter(l => !Exams.usesText(l));
    return body.length === 1 && Exams.usesNumber(body[0]);
}
/** Фиксированный просмотр без редактора признаков — все встроенные. */
function isPreviewOnly(it) {
    return Exams.isLockedExam(it.id);
}
function descBtnClass(desc) {
    return "btn exam-desc-btn" + (desc.trim() ? " has-tip" : " empty");
}
function syncDescTip(btn, desc) {
    const t = desc.trim();
    btn.className = descBtnClass(t);
    if (t)
        btn.setAttribute("data-tip", t);
    else
        btn.removeAttribute("data-tip");
    btn.title = t ? "" : I18n.t("set.exam.desc_btn", "описание");
}
function replyBtn(line) {
    const reply = Exams.replyOf(line);
    return `<button type="button" class="btn exam-reply-btn" data-exam-act="edit-reply" data-reply="${esc(reply)}" title="${esc(I18n.t("set.exam.reply_tip", "тип значения в карточке"))}">${esc(replyLabelUi(reply))}</button>`;
}
/** Текст для просмотра: своё desc, иначе из статьи / from–to. */
function lineEditorText(line, examId) {
    const own = Exams.editorDesc(line).trim();
    if (own)
        return own;
    if (examId)
        return Exams.resolvedDesc(examId, line);
    return "";
}
function lineCard(line, examId) {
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
function signLabelHtml(examId, line) {
    const desc = Exams.resolvedDesc(examId, line).trim();
    if (!desc)
        return `<span>${esc(line.label)}</span>`;
    return `<button type="button" class="exam-sign-link" data-exam-sign-desc="${esc(line.id)}" data-exam-id="${esc(examId)}" title="${esc(I18n.t("set.exam.sign_desc_tip", "как понять этот признак"))}">${esc(line.label)}</button>`;
}
function checkBoxesHtml(lines, cols2, examId) {
    if (!lines.length)
        return "";
    return `<div class="exam-check-list${cols2 ? " cols-2" : ""}">${lines.map(l => `<label class="exam-check"><input type="checkbox" disabled> ${signLabelHtml(examId, l)}</label>`).join("")}</div>`;
}
function checkLayoutHtml(it) {
    const lines = Exams.flatSigns(it);
    const findings = lines.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
    const where = lines.filter(l => l.id.startsWith("where_"));
    const note = lines.find(l => Exams.usesText(l) || l.id === "note");
    const notePh = note?.label || I18n.t("set.exam.comment_ph", "Комментарий");
    return `${checkBoxesHtml(findings, true, it.id)}
    <hr class="exam-sep" aria-hidden="true">
    ${checkBoxesHtml(where, true, it.id)}
    <label class="exam-comment"><span class="muted">${esc(notePh)}</span>
      <textarea name="exam-comment" rows="3" disabled placeholder="${esc(notePh)}"></textarea></label>`;
}
function numberLayoutHtml(it) {
    const lines = Exams.flatSigns(it);
    const num = lines.find(l => Exams.usesNumber(l));
    const note = lines.find(l => l.id === "note" || Exams.usesText(l));
    const hint = (num?.id === "rate" && it.id === "gen_rr")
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
function radioRowHtml(examId, line, disabled, leadIco = "") {
    const opts = line.options || [];
    const name = "exam-r-" + line.id;
    return `<div class="exam-sign-row exam-radio-row" data-line="${esc(line.id)}">
    ${leadIco}${signLabelHtml(examId, line)}
    <div class="exam-sign-radios" role="radiogroup" aria-label="${esc(line.label)}">${opts.map(([val, t]) => `<label class="choice-radio"><input type="radio" name="${esc(name)}" value="${esc(val)}"${disabled ? " disabled" : ""}> ${esc(t)}</label>`).join("")}</div>
  </div>`;
}
function scaleRowHtml(examId, line, disabled, leadIco = "") {
    const ends = Exams.scaleEnds(line) || { from: "0", to: "100" };
    return `<div class="exam-sign-row exam-scale-row" data-line="${esc(line.id)}">
    ${leadIco}${signLabelHtml(examId, line)}
    <div class="exam-sign-scale">
      <span class="muted">${esc(ends.from)}</span>
      <input type="range" min="0" max="100" value="50"${disabled ? " disabled" : ""} aria-label="${esc(line.label)}">
      <span class="muted">${esc(ends.to)}</span>
    </div>
  </div>`;
}
function numberRowHtml(examId, line, disabled, unit, auto = false, leadIco = "") {
    const ro = auto ? ` readonly tabindex="-1" title="${esc(I18n.t("field.computed", "считается автоматически"))}"` : "";
    const u = unit ? `<span class="muted exam-num-unit">${esc(unit)}${auto ? ` · ${esc(I18n.t("field.auto", "авто"))}` : ""}</span>` : "";
    return `<div class="exam-sign-row exam-num-row" data-line="${esc(line.id)}">
    ${leadIco}${signLabelHtml(examId, line)}
    <input type="number" inputmode="numeric" step="any" name="el-num" data-line="${esc(line.id)}"${disabled ? " disabled" : ""}${ro} aria-label="${esc(line.label)}">
    ${u}
  </div>`;
}
function unitFor(it, line) {
    if (line.unit)
        return line.unit;
    if (it.id === "params_size") {
        if (line.id === "weight")
            return I18n.t("fld.WEIGHT.unit", "кг");
        if (["height", "waist", "hips", "chest", "neck", "arm", "forearm", "wrist", "thigh", "calf", "arm_span", "sit_height", "shoulder_w", "pelvis_w"].includes(line.id)) {
            return I18n.t("fld.HEIGHT.unit", "см");
        }
        if (line.id === "whr")
            return "";
    }
    if (it.id === "params_skinfolds") {
        if (line.id === "sf_fat_pct")
            return "%";
    }
    if (it.id === "params_bodycomp") {
        if (line.id === "bc_fat_pct" || line.id === "bc_water")
            return "%";
        if (line.id === "bc_lean" || line.id === "bc_muscle")
            return "кг";
    }
    return undefined;
}
/** Блок признаков без note: радио / шкалы / числа (с сеткой при 2+). */
function linesBlockHtml(it, rest, disabled) {
    const rows = [];
    const scaleRows = [];
    const radioRows = [];
    const numRows = [];
    const scaleN = rest.filter(Exams.usesSlider).length;
    const radioN = rest.filter(Exams.usesRadio).length;
    const numN = rest.filter(l => Exams.usesNumber(l) && !(it.id === "params_size" && (l.id === "height" || l.id === "weight" || l.id === "bmi"))).length;
    let scaleLeadDone = false;
    let mmLeadDone = false;
    for (const l of rest) {
        if (it.id === "params_size" && (l.id === "height" || l.id === "weight" || l.id === "bmi")) {
            if (l.id === "height")
                rows.push(bodyRowHtml(disabled));
            continue;
        }
        if (it.id === "params_bp" && (l.id === "sys" || l.id === "dia" || l.id === "pulse" || l.id === "temp" || l.id === "spo2")) {
            if (l.id === "sys")
                rows.push(vitalsRowHtml(disabled));
            continue;
        }
        if (Exams.usesRadio(l)) {
            const lead = it.id === "params_bp" && l.id === "rhythm" ? Exams.ICON_STOPWATCH : "";
            (radioN >= 2 ? radioRows : rows).push(radioRowHtml(it.id, l, disabled, lead));
        }
        else if (Exams.usesSlider(l)) {
            const lead = it.id === "gen_state" && !scaleLeadDone ? Exams.ICON_SCALES : "";
            if (lead)
                scaleLeadDone = true;
            (scaleN >= 2 ? scaleRows : rows).push(scaleRowHtml(it.id, l, disabled, lead));
        }
        else if (Exams.usesNumber(l)) {
            const auto = l.id === "whr" || l.id === "bmi";
            const mmLead = (l.unit || "").toLowerCase() === "мм" && !mmLeadDone ? Exams.ICON_RULER : "";
            if (mmLead)
                mmLeadDone = true;
            if (it.id === "gen_rr" && l.id === "rate") {
                const hint = I18n.t("set.exam.rr_hint", "сколько дыхательных движений в минуту");
                rows.push(`<label class="exam-num-preview" data-line="rate">
          ${signLabelHtml(it.id, l)}
          <input type="number" inputmode="numeric" step="1" min="0" name="el-num" data-line="rate"${disabled ? " disabled" : ""} aria-label="${esc(hint)}">
          <span class="muted">— ${esc(hint)}</span>
        </label>`);
                continue;
            }
            const html = numberRowHtml(it.id, l, disabled, unitFor(it, l), auto, mmLead);
            (numN >= 2 ? numRows : rows).push(html);
        }
        else if (Exams.usesText(l)) {
            rows.push(`<div class="exam-sign-row">${signLabelHtml(it.id, l)}
        <textarea rows="2"${disabled ? " disabled" : ""} placeholder="${esc(l.label)}"></textarea></div>`);
        }
        else
            rows.push(radioRowHtml(it.id, l, disabled));
    }
    const grid = (xs) => xs.length ? `<div class="exam-param-grid">${xs.join("")}</div>` : "";
    return rows.join("") + grid(scaleRows) + grid(radioRows) + grid(numRows);
}
function lineOf(examId, lineId) {
    const it = Exams.get(examId);
    return it ? Exams.flatSigns(it).find(l => l.id === lineId) : undefined;
}
function vitalLabel(examId, lineId, fallback) {
    const line = lineOf(examId, lineId);
    return line ? signLabelHtml(examId, line) : `<b>${esc(fallback)}</b>`;
}
/** Рост + вес + ИМТ (авто) в одной строке. */
function bodyRowHtml(disabled) {
    const eid = "params_size";
    const hA = I18n.t("fld.HEIGHT", "Рост");
    const hU = I18n.t("fld.HEIGHT.unit", "см");
    const wA = I18n.t("fld.WEIGHT", "Вес");
    const wU = I18n.t("fld.WEIGHT.unit", "кг");
    const bA = I18n.t("fld.BMI", "ИМТ");
    const bU = I18n.t("fld.BMI.unit", "кг/м²");
    const dis = disabled ? " disabled" : "";
    return `<div class="exam-sign-row exam-vitals-row">
    ${Exams.ICON_RULER}
    <span class="exam-vitals-group">
      ${vitalLabel(eid, "height", hA)}
      <input type="number" inputmode="numeric" step="1" min="0" aria-label="${esc(hA)}"${dis} data-line="height" name="el-num">
      <span class="muted exam-num-unit">${esc(hU)}</span>
    </span>
    <span class="exam-vitals-group">
      ${vitalLabel(eid, "weight", wA)}
      <input type="number" inputmode="decimal" step="0.1" min="0" aria-label="${esc(wA)}"${dis} data-line="weight" name="el-num">
      <span class="muted exam-num-unit">${esc(wU)}</span>
    </span>
    <span class="exam-vitals-group">
      ${vitalLabel(eid, "bmi", bA)}
      <input type="number" inputmode="decimal" step="0.1" min="0" aria-label="${esc(bA)}"${dis} data-line="bmi" name="el-num" readonly tabindex="-1" title="${esc(I18n.t("field.computed", "считается автоматически"))}">
      <span class="muted exam-num-unit">${esc(bU)} · ${esc(I18n.t("field.auto", "авто"))}</span>
    </span>
  </div>`;
}
/** АД + пульс + t° + SpO₂ в одной строке. */
function vitalsRowHtml(disabled) {
    const eid = "params_bp";
    const bpU = I18n.t("fld.BP_SYS.unit", "мм рт. ст.");
    const sysA = I18n.t("fld.BP_SYS", "Систолическое");
    const diaA = I18n.t("fld.BP_DIA", "Диастолическое");
    const pulseA = I18n.t("fld.PULSE", "Пульс");
    const pulseU = I18n.t("fld.PULSE.unit", "уд/мин");
    const tempA = "t°";
    const tempU = I18n.t("fld.TEMP.unit", "°C");
    const spo2A = "SpO₂";
    const spo2U = I18n.t("fld.SPO2.unit", "%");
    const dis = disabled ? " disabled" : "";
    return `<div class="exam-sign-row exam-vitals-row exam-vitals-nowrap">
    ${Exams.ICON_STETHOSCOPE}
    <span class="exam-vitals-group">
      <span class="muted exam-bp-unit">${esc(bpU)}</span>
      <input type="number" inputmode="numeric" step="1" min="0" placeholder="↑" aria-label="${esc(sysA)}"${dis} data-line="sys" name="el-num">
      <span class="exam-bp-slash" aria-hidden="true">/</span>
      <input type="number" inputmode="numeric" step="1" min="0" placeholder="↓" aria-label="${esc(diaA)}"${dis} data-line="dia" name="el-num">
    </span>
    <span class="exam-vitals-group">
      ${vitalLabel(eid, "pulse", pulseA)}
      <input type="number" inputmode="numeric" step="1" min="0" aria-label="${esc(pulseA)}"${dis} data-line="pulse" name="el-num">
      <span class="muted exam-num-unit">${esc(pulseU)}</span>
    </span>
    <span class="exam-vitals-group">
      ${vitalLabel(eid, "temp", tempA)}
      <input type="number" inputmode="decimal" step="0.1" min="0" aria-label="${esc(I18n.t("fld.TEMP", "Температура"))}"${dis} data-line="temp" name="el-num">
      <span class="muted exam-num-unit">${esc(tempU)}</span>
    </span>
    <span class="exam-vitals-group">
      ${vitalLabel(eid, "spo2", spo2A)}
      <input type="number" inputmode="numeric" step="1" min="0" max="100" aria-label="${esc(spo2A)}"${dis} data-line="spo2" name="el-num">
      <span class="muted exam-num-unit">${esc(spo2U)}</span>
    </span>
  </div>`;
}
function checkRowHtml(line, disabled, examId) {
    return `<label class="exam-check exam-sign-check"><input type="checkbox"${disabled ? " disabled" : ""}> ${signLabelHtml(examId, line)}</label>`;
}
/** Раскладка признаков: разделы (если есть) + радио / шкала / поле / галочки + комментарий. */
function signsLayoutHtml(it, disabled) {
    const lines = Exams.flatSigns(it);
    const note = lines.find(l => l.id === "note");
    const notePh = note?.label || I18n.t("set.exam.comment_ph", "Комментарий");
    const nests = (it.entries || []).filter(Exams.isNest);
    let mid = "";
    if (nests.length) {
        const nestHtml = (n) => {
            const body = n.lines.filter(l => l.id !== "note");
            const checks = body.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
            const where = body.filter(l => l.id.startsWith("where_"));
            const rest = body.filter(l => !Exams.usesCheck(l));
            // Суставы: Боль → Внешний вид → Локальный осмотр (как в карточке диагноза).
            if (it.id === "msk_exam" && n.id === "joints") {
                const gateId = "pain_joint";
                const kindIds = new Set(["pain_sudden", "pain_night", "pain_move", "pain_load", "pain_rest"]);
                const lookIds = new Set(["swelling", "redness", "crepitus", "deformity", "hypermobility", "effusion", "contracture", "mtp1", "tophi"]);
                const localIds = new Set(["pain", "heat"]);
                const gate = checks.find(l => l.id === gateId);
                const kinds = checks.filter(l => kindIds.has(l.id));
                const look = checks.filter(l => lookIds.has(l.id));
                const local = checks.filter(l => localIds.has(l.id));
                return `<section class="exam-sec" data-exam-sec="${esc(n.id)}">
          <h4 class="exam-sec-h">${esc(n.name)}</h4>
          <h4 class="exam-sec-h">${esc(I18n.t("set.exam.msk.pain_h", "Боль"))}</h4>
          ${gate ? `<div class="exam-check-list cols-2">${checkRowHtml(gate, disabled, it.id)}</div>` : ""}
          ${kinds.length ? `<div class="exam-check-list cols-2">${kinds.map(l => checkRowHtml(l, true, it.id)).join("")}</div>` : ""}
          <hr class="exam-sep" aria-hidden="true">
          <h4 class="exam-sec-h">${esc(I18n.t("set.exam.msk.look_h", "Внешний вид"))}</h4>
          ${look.length ? `<div class="exam-check-list cols-2">${look.map(l => checkRowHtml(l, disabled, it.id)).join("")}</div>` : ""}
          <hr class="exam-sep" aria-hidden="true">
          <h4 class="exam-sec-h">${esc(I18n.t("set.exam.msk.local_h", "Локальный осмотр"))}</h4>
          ${local.length ? `<div class="exam-check-list cols-2">${local.map(l => checkRowHtml(l, disabled, it.id)).join("")}</div>` : ""}
          ${linesBlockHtml(it, rest, disabled)}
          ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxesHtml(where, true, it.id)}` : ""}
        </section>`;
            }
            return `<section class="exam-sec" data-exam-sec="${esc(n.id)}">
        <h4 class="exam-sec-h">${esc(n.name)}</h4>
        ${checks.length ? `<div class="exam-check-list cols-2">${checks.map(l => checkRowHtml(l, disabled, it.id)).join("")}</div>` : ""}
        ${linesBlockHtml(it, rest, disabled)}
        ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxesHtml(where, true, it.id)}` : ""}
      </section>`;
        };
        const pack = (ids, titleKey, titleFb, leadKey, leadFb) => {
            const inside = nests.filter(n => ids.has(n.id));
            if (!inside.length)
                return "";
            return `<div class="exam-sec-group">
          <h3 class="exam-sec-group-h">${esc(I18n.t(titleKey, titleFb))}</h3>
          <p class="muted exam-sec-group-lead">${esc(I18n.t(leadKey, leadFb))}</p>
          ${inside.map(nestHtml).join("")}
        </div>`;
        };
        if (it.id === "gen_rr") {
            const listenIds = new Set(["auscultation", "rales", "where"]);
            mid = nests.filter(n => n.id === "rate" || n.id === "dyspnea").map(nestHtml).join("") +
                pack(listenIds, "set.exam.rr.listen", "Выслушивание", "set.exam.rr.listen_lead", "одно прослушивание: характер дыхания, хрипы и где их слышно") +
                nests.filter(n => n.id === "percussion").map(nestHtml).join("");
        }
        else if (it.id === "skin_exam") {
            mid = pack(new Set(["color", "jaundice", "cyanosis"]), "set.exam.skin.tint", "Окраска", "set.exam.skin.tint_lead", "один осмотр: общий тон, желтуха и цианоз") +
                nests.filter(n => !["color", "jaundice", "cyanosis"].includes(n.id)).map(nestHtml).join("");
        }
        else if (it.id === "cardio_exam") {
            mid = pack(new Set(["tones", "murmur", "rhythm"]), "set.exam.cardio.listen", "Аускультация", "set.exam.cardio.listen_lead", "одно выслушивание: тоны, шумы и ритм") +
                nests.filter(n => !["tones", "murmur", "rhythm"].includes(n.id)).map(nestHtml).join("");
        }
        else if (it.id === "gen_exam") {
            mid = nests.filter(n => n.id === "state").map(nestHtml).join("") +
                pack(new Set(["consciousness"]), "set.exam.gen.cons", "Сознание", "set.exam.gen.cons_lead", "уровень, ориентация, реакции и компоненты ШКГ");
        }
        else {
            mid = nests.map(nestHtml).join("");
        }
    }
    else {
        const body = lines.filter(l => l !== note);
        const where = body.filter(l => l.id.startsWith("where_"));
        const checks = body.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
        const rest = body.filter(l => !Exams.usesCheck(l));
        mid = `${checks.length ? `<div class="exam-check-list cols-2">${checks.map(l => checkRowHtml(l, disabled, it.id)).join("")}</div>` : ""}
      ${linesBlockHtml(it, rest, disabled)}
      ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxesHtml(where, true, it.id)}` : ""}`;
    }
    return `<div class="exam-signs-preview">
    ${mid}
    <hr class="exam-sep" aria-hidden="true">
    <label class="exam-comment"><span class="muted">${esc(notePh)}</span>
      <textarea name="exam-comment" rows="3"${disabled ? " disabled" : ""} placeholder="${esc(notePh)}"></textarea></label>
  </div>`;
}
function foldBodyHtml(it, lines) {
    if (isPreviewOnly(it)) {
        if (isCheckLayout(it))
            return checkLayoutHtml(it);
        if (isNumberLayout(it))
            return numberLayoutHtml(it);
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
function itemFold(it, open) {
    const lines = Exams.flatSigns(it);
    const n = lines.filter(l => l.id !== "note").length;
    const status = n ? `${n} ${linesPlural(n)}` : I18n.t("set.exam.no_signs", "нет признаков");
    const preview = isPreviewOnly(it);
    const on = Exams.isEnabled(it);
    const enLbl = I18n.t("set.prov.enabled", "Включён");
    const art = Exams.itemArticleHref(it);
    const label = Exams.examItemTitle(it);
    const nameHtml = art
        ? `<a class="art-link" href="${esc(art)}" target="_blank" rel="noopener" title="${esc(Exams.examArticleTip(it))}">${esc(label)}</a>`
        : esc(label);
    const ico = Exams.examTitleIcons(it.id);
    const title = ico
        ? `<span class="fold-title exam-title-with-ico">${ico}${nameHtml}</span>`
        : `<span class="fold-title">${nameHtml}</span>`;
    return `<details class="fold exam-item${on ? "" : " exam-off"}"${open ? " open" : ""} data-exam="${esc(it.id)}" data-exam-name="${esc(label)}"${preview ? ' data-check-only="1"' : ""}>
    <summary>${title}
      <span class="fold-status">${esc(status)}${it.own ? " · " + I18n.t("set.exam.own", "своё") : ""}</span>
      <span class="fold-trail">
        ${examCopyBtnHtml("item", it.id)}
        ${Settings.switchHtml("enabled", on, enLbl)}
      </span>
      <span class="fold-chev" aria-hidden="true"></span></summary>
    <div class="fold-body exam-body">
      ${foldBodyHtml(it, lines)}
    </div>
  </details>`;
}
function readLineCard(card) {
    const id = card.dataset.line || Exams.newLineId();
    const label = card.querySelector("[name=llabel]")?.value.trim() || "";
    if (!label)
        return null;
    const desc = card.querySelector("[name=ldesc]")?.value.trim() || "";
    const replyRaw = card.querySelector("[name=lreply]")?.value || "scale";
    const reply = replyRaw === "number" || replyRaw === "text" ? replyRaw : "scale";
    const article = card.querySelector("[name=larticle]")?.value.trim() || "";
    const line = { id, label, reply };
    if (desc)
        line.desc = desc;
    if (article)
        line.article = article;
    return line;
}
function readEntries(body) {
    const list = body.querySelector("[data-entries]");
    if (!list)
        return [];
    const out = [];
    for (const child of Array.from(list.children)) {
        if (!child.matches("[data-line]"))
            continue;
        const line = readLineCard(child);
        if (line)
            out.push(line);
    }
    return out;
}
function syncReplyBtn(card, reply) {
    const hidden = card.querySelector("[name=lreply]");
    if (hidden)
        hidden.value = reply;
    const btn = card.querySelector("[data-exam-act=edit-reply]");
    if (btn) {
        btn.dataset.reply = reply;
        btn.textContent = replyLabelUi(reply);
    }
}
/** Окно: шкала / поле / текст (радио, без галочек). */
function openReplyEditor(card, persist) {
    const label = card.querySelector("[name=llabel]")?.value.trim() || I18n.t("set.exam.sign_label", "Признак");
    const raw = card.querySelector("[name=lreply]")?.value || "scale";
    const cur = raw === "number" || raw === "text" ? raw : "scale";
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
        ov.remove();
        unlockScroll();
    };
    const onKey = (e) => { if (e.key === "Escape")
        close(); };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => { if (e.target === ov)
        close(); });
    ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
    ov.querySelector("[data-save]").onclick = () => {
        const picked = ov.querySelector("input[name=exam-reply]:checked")?.value;
        const reply = picked === "number" || picked === "text" ? picked : "scale";
        syncReplyBtn(card, reply);
        persist();
        close();
    };
    ov.querySelector("input[name=exam-reply]:checked")?.focus();
}
/** Правка описания признака — только в настройках, без ссылок на статьи сайта. */
function openDescEditor(card, persist) {
    const store = card.querySelector("[name=ldesc]");
    const btn = card.querySelector("[data-exam-act=edit-desc]");
    const label = card.querySelector("[name=llabel]")?.value.trim() || I18n.t("set.exam.sign_label", "Признак");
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
    const ta = ov.querySelector("[name=exam-desc-edit]");
    const close = () => {
        document.removeEventListener("keydown", onKey);
        ov.remove();
        unlockScroll();
    };
    const onKey = (e) => { if (e.key === "Escape")
        close(); };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => { if (e.target === ov)
        close(); });
    ov.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", close));
    ov.querySelector("[data-save]").onclick = () => {
        store.value = ta.value;
        if (btn)
            syncDescTip(btn, ta.value);
        persist();
        close();
    };
    ta.focus();
}
function bindLineActs(scope, persist) {
    scope.querySelectorAll("[data-exam-act=edit-desc]").forEach(btn => {
        btn.onclick = () => {
            const card = btn.closest("[data-line]");
            if (card)
                openDescEditor(card, persist);
        };
    });
    scope.querySelectorAll("[data-exam-act=edit-reply]").forEach(btn => {
        btn.onclick = () => {
            const card = btn.closest("[data-line]");
            if (card)
                openReplyEditor(card, persist);
        };
    });
}
function drawGroup(main, group, focusId) {
    syncOwn();
    const list = Exams.inGroup(group.id);
    const gTitle = groupTitle(group);
    main.innerHTML = `<div class="set-head">
      <h2><a class="muted" href="#/settings/exam">${esc(I18n.t("set.head.exam", "Осмотр"))}</a> · ${esc(gTitle)}</h2>
      <span class="set-head-trail">${examCopyBtnHtml("group", group.id)}<span class="muted">${list.length} ${plural(list.length)}</span></span></div>
    <div class="dx-acc exam-list">${list.map(it => itemFold(it, focusId === it.id)).join("")
        || `<p class="muted">${esc(I18n.t("set.exam.empty", "В этой группе пока пусто."))}</p>`}</div>`;
    main.querySelectorAll("[data-exam]").forEach(fold => {
        const id = fold.dataset.exam;
        const enSw = fold.querySelector(".fold-trail [name=enabled]");
        fold.querySelector(".fold-trail")?.addEventListener("click", ev => ev.stopPropagation());
        fold.querySelector(".fold-title a.art-link")?.addEventListener("click", ev => ev.stopPropagation());
        bindExamSignDescClicks(fold, (examId, lineId) => {
            const it = Exams.get(examId);
            const line = it && Exams.flatSigns(it).find(l => l.id === lineId);
            if (!it || !line)
                return null;
            const body = Exams.resolvedDesc(examId, line).trim();
            if (!body)
                return null;
            return { title: line.label, body, articleHref: Exams.itemArticleHref(it) };
        });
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
        if (fold.dataset.checkOnly)
            return;
        const body = fold.querySelector(".exam-body");
        const msg = body.querySelector(".exam-msg");
        const persistItem = () => {
            const name = (fold.dataset.examName || Exams.get(id)?.name || "").trim();
            if (!name)
                return;
            const entries = readEntries(body);
            putOwn(id, { name, entries, group: group.id, enabled: enSw ? enSw.checked : true });
            const st = fold.querySelector(".fold-status");
            const n = Exams.flatSigns({ id, name, group: group.id, entries }).length;
            if (st)
                st.textContent = (n ? `${n} ${linesPlural(n)}` : I18n.t("set.exam.no_signs", "нет признаков")) + " · " + I18n.t("set.exam.own", "своё");
        };
        bindLineActs(body, persistItem);
        body.querySelector("[data-exam-act=save]").onclick = () => {
            persistItem();
            msg.textContent = I18n.t("set.exam.saved", "Сохранено");
            setTimeout(() => { msg.textContent = ""; }, 1500);
        };
        const reset = body.querySelector("[data-exam-act=reset]");
        if (reset)
            reset.onclick = () => {
                putOwn(id, null);
                drawGroup(main, group, id);
            };
    });
    bindExamCopyButtons(main);
    if (focusId) {
        const det = main.querySelector(`details[data-exam="${CSS.escape(focusId)}"]`);
        if (det) {
            const target = det.querySelector("summary") || det;
            requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "auto" }));
        }
    }
}
export function draw(main) {
    syncOwn();
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const sub = decodeURIComponent(parts[2] || "");
    const focusId = decodeURIComponent(parts[3] || "");
    // `#/settings/exam/<группа>/<id>` или коротко `#/settings/exam/<id пункта>` (со статьи осмотра)
    let group = Exams.GROUPS.find(g => g.id === sub);
    let openId = focusId;
    if (!group && sub) {
        const it = Exams.get(sub);
        if (it) {
            group = Exams.groupOf(it.group);
            openId = it.id;
        }
    }
    const paint = () => {
        if (group)
            return drawGroup(main, group, openId || undefined);
        const total = Exams.all().length;
        main.innerHTML = `<div class="set-head"><h2>${esc(I18n.t("set.head.exam", "Осмотр"))}</h2><span class="muted">${esc(I18n.t("set.exam.count", "{n} {word} в {groups} группах", { n: total, word: plural(total), groups: Exams.GROUPS.length }))}</span></div>
    <div class="dx-grid">${Exams.GROUPS.map(g => {
            const n = Exams.inGroup(g.id).length;
            return `<div class="dx-card" data-exam-group="${esc(g.id)}">
        <a class="dx-card-link" href="#/settings/exam/${esc(g.id)}">
          <span class="dx-name">${esc(groupTitle(g))}</span>
          <span class="dx-desc">${esc(groupDesc(g))}</span>
        </a>
        <div class="dx-card-foot">
          <a class="dx-count" href="#/settings/exam/${esc(g.id)}">${n} ${plural(n)}</a>
          ${examCopyBtnHtml("group", g.id)}
        </div>
      </div>`;
        }).join("")}</div>`;
        bindExamCopyButtons(main);
    };
    // тела описаний из exam-descs.json — только для редактора настроек, не ссылки на сайт
    if (!Exams.descsLoaded()) {
        main.innerHTML = `<p class="muted">${esc(I18n.t("set.exam.loading", "Загружаю описания осмотра…"))}</p>`;
        Exams.loadDescs().finally(paint);
        return;
    }
    paint();
}
