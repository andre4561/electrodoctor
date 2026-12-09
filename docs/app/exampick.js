// SPDX-License-Identifier: AGPL-3.0-or-later
// Электродоктор — добавить осмотр в карточку клиента (выбор включённого пункта → бланк в карточке).
import * as Exams from "./exams.js";
import * as Settings from "./settings.js";
import * as I18n from "./i18n.js";
import { bindExamSignDescClicks, lockScroll, unlockScroll } from "./ui.js";
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function enabledExams() {
    Exams.applyOwn(Settings.load().exams);
    return Exams.all().filter(Exams.isEnabled);
}
function signLabelHtml(examId, line) {
    const desc = Exams.resolvedDesc(examId, line).trim();
    if (!desc)
        return `<span>${esc(line.label)}</span>`;
    return `<button type="button" class="exam-sign-link" data-exam-sign-desc="${esc(line.id)}" data-exam-id="${esc(examId)}" title="${esc(I18n.t("set.exam.sign_desc_tip", "как понять этот признак"))}">${esc(line.label)}</button>`;
}
/** Характер суставной боли — только если отмечена «Боль в суставе». */
const MSK_PAIN_GATE = "pain_joint";
const MSK_PAIN_KINDS = ["pain_sudden", "pain_night", "pain_move", "pain_load", "pain_rest"];
const MSK_PAIN_KIND_SET = new Set(MSK_PAIN_KINDS);
function checkBoxes(examId, lines, cols2, values, disabledIds) {
    if (!lines.length)
        return "";
    return `<div class="exam-check-list${cols2 ? " cols-2" : ""}">${lines.map(l => {
        const dis = disabledIds?.has(l.id) ? " disabled" : "";
        const on = !!(values && values[l.id]) && !dis;
        return `<label class="exam-check${dis ? " is-disabled" : ""}"><input type="checkbox" name="el" value="${esc(l.id)}"${on ? " checked" : ""}${dis}> ${signLabelHtml(examId, l)}</label>`;
    }).join("")}</div>`;
}
/** Включить/выключить разновидности боли в бланке msk_exam; при снятии «Боль в суставе» сбрасывает виды. */
export function syncMskJointPainGate(root) {
    const gate = root.querySelector(`input[name=el][value="${MSK_PAIN_GATE}"]`);
    if (!gate)
        return;
    const on = gate.checked;
    for (const id of MSK_PAIN_KINDS) {
        const inp = root.querySelector(`input[name=el][value="${id}"]`);
        if (!inp)
            continue;
        inp.disabled = !on;
        const lab = inp.closest("label");
        if (lab)
            lab.classList.toggle("is-disabled", !on);
        if (!on && inp.checked)
            inp.checked = false;
    }
}
/** Клик по подписи признака → оверлей с фрагментом статьи. */
export function bindFillSignDescs(scope) {
    bindExamSignDescClicks(scope, (examId, lineId) => {
        const it = Exams.get(examId);
        const line = it && Exams.flatSigns(it).find(l => l.id === lineId);
        if (!it || !line)
            return null;
        const body = Exams.resolvedDesc(examId, line).trim();
        if (!body)
            return null;
        return { title: line.label, body, articleHref: Exams.itemArticleHref(it) };
    });
}
function radioFillHtml(examId, line, fillId, values, leadIco = "") {
    const opts = line.options || [];
    const name = "el-r-" + fillId + "-" + line.id;
    const cur = values && values[line.id] != null ? String(values[line.id]) : "";
    return `<div class="exam-sign-row exam-radio-row" data-line="${esc(line.id)}">
    ${leadIco}${signLabelHtml(examId, line)}
    <div class="exam-sign-radios" role="radiogroup" aria-label="${esc(line.label)}">${opts.map(([val, t]) => `<label class="choice-radio"><input type="radio" name="${esc(name)}" data-line="${esc(line.id)}" value="${esc(val)}"${cur === val ? " checked" : ""}> ${esc(t)}</label>`).join("")}</div>
  </div>`;
}
function numVal(values, id) {
    if (!values || values[id] === undefined || values[id] === "")
        return "";
    return String(values[id]);
}
export function calcBmi(heightCm, weightKg) {
    if (!(heightCm > 0 && weightKg > 0))
        return null;
    return Math.round(weightKg / ((heightCm / 100) ** 2) * 10) / 10;
}
export function calcWhr(waistCm, hipsCm) {
    if (!(waistCm > 0 && hipsCm > 0))
        return null;
    return Math.round((waistCm / hipsCm) * 100) / 100;
}
/** Обновить поле ИМТ в бланке «Рост, вес, тело» по росту и весу. */
export function syncBodyBmi(root) {
    const hEl = root.querySelector('input[data-line="height"]');
    const wEl = root.querySelector('input[data-line="weight"]');
    const bEl = root.querySelector('input[data-line="bmi"]');
    if (!hEl || !wEl || !bEl)
        return;
    const b = calcBmi(Number(hEl.value), Number(wEl.value));
    bEl.value = b == null ? "" : String(b);
}
/** Талия/бёдра (WHR) — авто из окружностей. */
export function syncBodyWhr(root) {
    const wEl = root.querySelector('input[data-line="waist"]');
    const hEl = root.querySelector('input[data-line="hips"]');
    const rEl = root.querySelector('input[data-line="whr"]');
    if (!wEl || !hEl || !rEl)
        return;
    const r = calcWhr(Number(wEl.value), Number(hEl.value));
    rEl.value = r == null ? "" : String(r);
}
function unitFor(it, line) {
    if (line.unit)
        return line.unit;
    if (it.id === "params_size") {
        if (line.id === "weight")
            return I18n.t("fld.WEIGHT.unit", "кг");
        if (line.id === "whr")
            return "";
        if (["height", "waist", "hips", "chest", "neck", "arm", "forearm", "wrist", "thigh", "calf", "arm_span", "sit_height", "shoulder_w", "pelvis_w"].includes(line.id)) {
            return I18n.t("fld.HEIGHT.unit", "см");
        }
    }
    if (it.id === "params_skinfolds" && line.id === "sf_fat_pct")
        return "%";
    if (it.id === "params_bodycomp") {
        if (line.id === "bc_fat_pct" || line.id === "bc_water")
            return "%";
        if (line.id === "bc_lean" || line.id === "bc_muscle")
            return "кг";
    }
    return "";
}
function linesFillBlock(it, rest, fillId, values) {
    const eid = it.id;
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
            if (l.id === "height") {
                const hA = I18n.t("fld.HEIGHT", "Рост");
                const hU = I18n.t("fld.HEIGHT.unit", "см");
                const wA = I18n.t("fld.WEIGHT", "Вес");
                const wU = I18n.t("fld.WEIGHT.unit", "кг");
                const bA = I18n.t("fld.BMI", "ИМТ");
                const bU = I18n.t("fld.BMI.unit", "кг/м²");
                const hN = Number(numVal(values, "height")), wN = Number(numVal(values, "weight"));
                const bmi = calcBmi(hN, wN);
                const bmiVal = bmi != null ? String(bmi) : numVal(values, "bmi");
                const Lbl = (id, fb) => {
                    const line = Exams.flatSigns(it).find(x => x.id === id);
                    return line ? signLabelHtml(it.id, line) : `<b>${esc(fb)}</b>`;
                };
                rows.push(`<div class="exam-sign-row exam-vitals-row">
          ${Exams.ICON_RULER}
          <span class="exam-vitals-group">
            ${Lbl("height", hA)}
            <input type="number" name="el-num" data-line="height" inputmode="numeric" step="1" min="0" value="${esc(numVal(values, "height"))}" aria-label="${esc(hA)}">
            <span class="muted exam-num-unit">${esc(hU)}</span>
          </span>
          <span class="exam-vitals-group">
            ${Lbl("weight", wA)}
            <input type="number" name="el-num" data-line="weight" inputmode="decimal" step="0.1" min="0" value="${esc(numVal(values, "weight"))}" aria-label="${esc(wA)}">
            <span class="muted exam-num-unit">${esc(wU)}</span>
          </span>
          <span class="exam-vitals-group">
            ${Lbl("bmi", bA)}
            <input type="number" name="el-num" data-line="bmi" inputmode="decimal" step="0.1" min="0" value="${esc(bmiVal)}" aria-label="${esc(bA)}" readonly tabindex="-1" title="${esc(I18n.t("field.computed", "считается автоматически"))}">
            <span class="muted exam-num-unit">${esc(bU)} · ${esc(I18n.t("field.auto", "авто"))}</span>
          </span>
        </div>`);
            }
            continue;
        }
        if (it.id === "params_bp" && (l.id === "sys" || l.id === "dia" || l.id === "pulse" || l.id === "temp" || l.id === "spo2")) {
            if (l.id === "sys") {
                const bpU = I18n.t("fld.BP_SYS.unit", "мм рт. ст.");
                const sysA = I18n.t("fld.BP_SYS", "Систолическое");
                const diaA = I18n.t("fld.BP_DIA", "Диастолическое");
                const pulseA = I18n.t("fld.PULSE", "Пульс");
                const pulseU = I18n.t("fld.PULSE.unit", "уд/мин");
                const tempA = "t°";
                const tempU = I18n.t("fld.TEMP.unit", "°C");
                const spo2A = "SpO₂";
                const spo2U = I18n.t("fld.SPO2.unit", "%");
                const Lbl = (id, fb) => {
                    const line = Exams.flatSigns(it).find(x => x.id === id);
                    return line ? signLabelHtml(it.id, line) : `<b>${esc(fb)}</b>`;
                };
                rows.push(`<div class="exam-sign-row exam-vitals-row exam-vitals-nowrap">
          ${Exams.ICON_STETHOSCOPE}
          <span class="exam-vitals-group">
            <span class="muted exam-bp-unit">${esc(bpU)}</span>
            <input type="number" name="el-num" data-line="sys" inputmode="numeric" step="1" min="0" placeholder="↑" value="${esc(numVal(values, "sys"))}" aria-label="${esc(sysA)}">
            <span class="exam-bp-slash" aria-hidden="true">/</span>
            <input type="number" name="el-num" data-line="dia" inputmode="numeric" step="1" min="0" placeholder="↓" value="${esc(numVal(values, "dia"))}" aria-label="${esc(diaA)}">
          </span>
          <span class="exam-vitals-group">
            ${Lbl("pulse", pulseA)}
            <input type="number" name="el-num" data-line="pulse" inputmode="numeric" step="1" min="0" value="${esc(numVal(values, "pulse"))}" aria-label="${esc(pulseA)}">
            <span class="muted exam-num-unit">${esc(pulseU)}</span>
          </span>
          <span class="exam-vitals-group">
            ${Lbl("temp", tempA)}
            <input type="number" name="el-num" data-line="temp" inputmode="decimal" step="0.1" min="0" value="${esc(numVal(values, "temp"))}" aria-label="${esc(I18n.t("fld.TEMP", "Температура"))}">
            <span class="muted exam-num-unit">${esc(tempU)}</span>
          </span>
          <span class="exam-vitals-group">
            ${Lbl("spo2", spo2A)}
            <input type="number" name="el-num" data-line="spo2" inputmode="numeric" step="1" min="0" max="100" value="${esc(numVal(values, "spo2"))}" aria-label="${esc(spo2A)}">
            <span class="muted exam-num-unit">${esc(spo2U)}</span>
          </span>
        </div>`);
            }
            continue;
        }
        if (Exams.usesRadio(l)) {
            const lead = it.id === "params_bp" && l.id === "rhythm" ? Exams.ICON_STOPWATCH : "";
            (radioN >= 2 ? radioRows : rows).push(radioFillHtml(eid, l, fillId, values, lead));
        }
        else if (Exams.usesNumber(l)) {
            if (it.id === "gen_rr" && l.id === "rate") {
                const hint = I18n.t("set.exam.rr_hint", "сколько дыхательных движений в минуту");
                rows.push(`<label class="exam-num-preview" data-line="rate">
          ${signLabelHtml(eid, l)}
          <input type="number" name="el-num" data-line="rate" inputmode="numeric" step="1" min="0" value="${esc(numVal(values, "rate"))}" aria-label="${esc(hint)}">
          <span class="muted">— ${esc(hint)}</span>
        </label>`);
                continue;
            }
            const unit = unitFor(it, l);
            const auto = l.id === "whr";
            const mmLead = (l.unit || "").toLowerCase() === "мм" && !mmLeadDone ? Exams.ICON_RULER : "";
            if (mmLead)
                mmLeadDone = true;
            const whrVal = auto
                ? (() => { const r = calcWhr(Number(numVal(values, "waist")), Number(numVal(values, "hips"))); return r != null ? String(r) : numVal(values, "whr"); })()
                : numVal(values, l.id);
            const html = `<div class="exam-sign-row exam-num-row">${mmLead}${signLabelHtml(eid, l)}
        <input type="number" name="el-num" data-line="${esc(l.id)}" step="any" value="${esc(whrVal)}" aria-label="${esc(l.label)}"${auto ? ` readonly tabindex="-1" title="${esc(I18n.t("field.computed", "считается автоматически"))}"` : ""}>
        ${unit || auto ? `<span class="muted exam-num-unit">${esc(unit)}${auto ? ` · ${esc(I18n.t("field.auto", "авто"))}` : ""}</span>` : ""}</div>`;
            (numN >= 2 ? numRows : rows).push(html);
        }
        else if (Exams.usesSlider(l)) {
            const ends = Exams.scaleEnds(l) || { from: "0", to: "100" };
            const has = !!(values && values[l.id] != null && values[l.id] !== "");
            const v = has ? Number(values[l.id]) : 50;
            const lead = it.id === "gen_state" && !scaleLeadDone ? Exams.ICON_SCALES : "";
            if (lead)
                scaleLeadDone = true;
            const html = `<div class="exam-sign-row exam-scale-row">${lead}${signLabelHtml(eid, l)}
        <div class="exam-sign-scale"><span class="muted">${esc(ends.from)}</span>
          <input type="range" name="el-sl" data-line="${esc(l.id)}" min="0" max="100" value="${v}"${has ? ' data-touched="1"' : ""}>
          <span class="muted">${esc(ends.to)}</span></div></div>`;
            (scaleN >= 2 ? scaleRows : rows).push(html);
        }
        else {
            const t = values && values[l.id] != null ? String(values[l.id]) : "";
            rows.push(`<div class="exam-sign-row">${signLabelHtml(eid, l)}
        <textarea name="el-text" data-line="${esc(l.id)}" rows="2">${esc(t)}</textarea></div>`);
        }
    }
    const grid = (xs) => xs.length ? `<div class="exam-param-grid">${xs.join("")}</div>` : "";
    return rows.join("") + grid(scaleRows) + grid(radioRows) + grid(numRows);
}
/** Бланк осмотра для заполнения в карточке (или в превью). */
export function fillFormHtml(it, fillId = "x", values) {
    const lines = Exams.flatSigns(it);
    const note = lines.find(l => l.id === "note");
    const notePh = note?.label || I18n.t("set.exam.comment_ph", "Комментарий");
    const noteVal = note ? (values && values[note.id] != null ? String(values[note.id]) : "") : "";
    const nests = (it.entries || []).filter(Exams.isNest);
    const flatBody = lines.filter(l => l !== note);
    const onlyChecks = flatBody.length > 0 && flatBody.every(l => Exams.usesCheck(l));
    const restFlat = flatBody.filter(l => !Exams.usesCheck(l));
    const onlyNumber = !nests.length && restFlat.length === 1 && Exams.usesNumber(restFlat[0])
        && !flatBody.some(l => Exams.usesCheck(l));
    if (onlyChecks) {
        const where = flatBody.filter(l => l.id.startsWith("where_"));
        const checks = flatBody.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
        return `${checkBoxes(it.id, checks, true, values)}
      ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxes(it.id, where, true, values)}` : ""}
      ${note ? `<hr class="exam-sep" aria-hidden="true"><label class="exam-comment"><span class="muted">${esc(notePh)}</span>
        <textarea name="el-note" data-line="${esc(note.id)}" rows="3" placeholder="${esc(notePh)}">${esc(noteVal)}</textarea></label>` : ""}`;
    }
    if (onlyNumber) {
        const num = restFlat[0];
        const hint = (num.id === "rate" && it.id === "gen_rr")
            ? I18n.t("set.exam.rr_hint", "сколько дыхательных движений в минуту")
            : "";
        return `<label class="exam-num-preview">
        <input type="number" name="el-num" data-line="${esc(num.id)}" inputmode="numeric" step="1" min="0" value="${esc(numVal(values, num.id))}" aria-label="${esc(hint || num.label)}">
        ${hint ? `<span class="muted">— ${esc(hint)}</span>` : `<span class="muted">${esc(num.label)}</span>`}
      </label>
      ${note ? `<hr class="exam-sep" aria-hidden="true"><label class="exam-comment"><span class="muted">${esc(notePh)}</span>
        <textarea name="el-note" data-line="${esc(note.id)}" rows="3" placeholder="${esc(notePh)}">${esc(noteVal)}</textarea></label>` : ""}`;
    }
    let mid = "";
    if (nests.length) {
        const nestHtml = (n) => {
            const body = n.lines.filter(l => l.id !== "note");
            const checks = body.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
            const where = body.filter(l => l.id.startsWith("where_"));
            const rest = body.filter(l => !Exams.usesCheck(l));
            // Суставы: Боль → Внешний вид → Локальный осмотр (виды боли активны только при pain_joint).
            if (it.id === "msk_exam" && n.id === "joints") {
                const lookIds = new Set(["swelling", "redness", "crepitus", "deformity", "hypermobility", "effusion", "contracture", "mtp1", "tophi"]);
                const localIds = new Set(["pain", "heat"]);
                const gate = checks.find(l => l.id === MSK_PAIN_GATE);
                const kinds = checks.filter(l => MSK_PAIN_KIND_SET.has(l.id));
                const look = checks.filter(l => lookIds.has(l.id));
                const local = checks.filter(l => localIds.has(l.id));
                const gateOn = !!(values && values[MSK_PAIN_GATE]);
                const dis = gateOn ? undefined : MSK_PAIN_KIND_SET;
                return `<section class="exam-sec" data-exam-sec="${esc(n.id)}">
          <h4 class="exam-sec-h">${esc(n.name)}</h4>
          <h4 class="exam-sec-h">${esc(I18n.t("set.exam.msk.pain_h", "Боль"))}</h4>
          ${gate ? checkBoxes(it.id, [gate], true, values) : ""}
          ${kinds.length ? checkBoxes(it.id, kinds, true, values, dis) : ""}
          <hr class="exam-sep" aria-hidden="true">
          <h4 class="exam-sec-h">${esc(I18n.t("set.exam.msk.look_h", "Внешний вид"))}</h4>
          ${look.length ? checkBoxes(it.id, look, true, values) : ""}
          <hr class="exam-sep" aria-hidden="true">
          <h4 class="exam-sec-h">${esc(I18n.t("set.exam.msk.local_h", "Локальный осмотр"))}</h4>
          ${local.length ? checkBoxes(it.id, local, true, values) : ""}
          ${linesFillBlock(it, rest, fillId, values)}
          ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxes(it.id, where, true, values)}` : ""}
        </section>`;
            }
            return `<section class="exam-sec" data-exam-sec="${esc(n.id)}">
        <h4 class="exam-sec-h">${esc(n.name)}</h4>
        ${checks.length ? checkBoxes(it.id, checks, true, values) : ""}
        ${linesFillBlock(it, rest, fillId, values)}
        ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxes(it.id, where, true, values)}` : ""}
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
        const where = flatBody.filter(l => l.id.startsWith("where_"));
        const checks = flatBody.filter(l => Exams.usesCheck(l) && !l.id.startsWith("where_"));
        const rest = flatBody.filter(l => !Exams.usesCheck(l));
        mid = `${checks.length ? checkBoxes(it.id, checks, true, values) : ""}
      ${linesFillBlock(it, rest, fillId, values)}
      ${where.length ? `<hr class="exam-sep" aria-hidden="true">${checkBoxes(it.id, where, true, values)}` : ""}`;
    }
    return `<div class="exam-signs-preview">
    ${mid}
    ${note ? `<hr class="exam-sep" aria-hidden="true"><label class="exam-comment"><span class="muted">${esc(notePh)}</span>
      <textarea name="el-note" data-line="${esc(note.id)}" rows="3" placeholder="${esc(notePh)}">${esc(noteVal)}</textarea></label>` : ""}
  </div>`;
}
export function readFill(body, it) {
    if (it.id === "params_size") {
        syncBodyBmi(body);
        syncBodyWhr(body);
    }
    if (it.id === "msk_exam")
        syncMskJointPainGate(body);
    const values = {};
    for (const l of Exams.flatSigns(it)) {
        if (Exams.usesCheck(l)) {
            const on = [...body.querySelectorAll("input[name=el]")].find(i => i.value === l.id)?.checked;
            if (on)
                values[l.id] = 1;
            continue;
        }
        if (Exams.usesRadio(l)) {
            const on = body.querySelector(`input[type=radio][data-line="${l.id}"]:checked`);
            if (on)
                values[l.id] = on.value;
            continue;
        }
        if (Exams.usesNumber(l)) {
            const el = [...body.querySelectorAll("input[name=el-num]")].find(i => i.dataset.line === l.id);
            if (el && el.value !== "")
                values[l.id] = Number(el.value);
            continue;
        }
        if (Exams.usesSlider(l)) {
            const el = [...body.querySelectorAll("input[name=el-sl]")].find(i => i.dataset.line === l.id);
            if (el && el.dataset.touched === "1")
                values[l.id] = Number(el.value);
            continue;
        }
        const ta = [...body.querySelectorAll("textarea[data-line]")].find(i => i.dataset.line === l.id);
        const t = (ta?.value || "").trim();
        if (t)
            values[l.id] = t;
    }
    if (it.id === "params_size") {
        const b = calcBmi(Number(values.height), Number(values.weight));
        if (b != null)
            values.bmi = b;
        else
            delete values.bmi;
    }
    if (it.id === "msk_exam" && !values[MSK_PAIN_GATE]) {
        for (const id of MSK_PAIN_KINDS)
            delete values[id];
    }
    return values;
}
/** Окно: выбрать включённый осмотр → сразу добавить пустой бланк в карточку. */
export function openExamPicker(opts) {
    const list = enabledExams();
    const ov = document.createElement("div");
    ov.className = "cv-overlay";
    ov.innerHTML = `<div class="cv-dialog exampick-dlg" role="dialog" aria-modal="true" aria-labelledby="exampick-title">
    <div class="cv-head"><b id="exampick-title">${esc(I18n.t("params.exam.pick_title", "Добавить осмотр"))}</b>
      <button type="button" class="btn cv-x" data-close aria-label="${esc(I18n.t("common.close_aria", "закрыть"))}">✕</button></div>
    <div class="exampick-body" id="exampick-body"></div>
  </div>`;
    document.body.appendChild(ov);
    lockScroll();
    const body = ov.querySelector("#exampick-body");
    const titleEl = ov.querySelector("#exampick-title");
    let groupId = null;
    const byGroup = new Map();
    for (const it of list) {
        const g = it.group || "other";
        if (!byGroup.has(g))
            byGroup.set(g, []);
        byGroup.get(g).push(it);
    }
    const activeGroups = Exams.GROUPS.filter(g => (byGroup.get(g.id) || []).length > 0);
    // en-индекс статей осмотра (подписи / soon) — до отрисовки списка
    void Exams.loadExamArticlesEn();
    const plural = (n) => {
        if (I18n.getLocale() === "en")
            return n === 1 ? "item" : "items";
        if (n % 10 === 1 && n % 100 !== 11)
            return I18n.t("set.exam.item.one", "пункт");
        if (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14))
            return I18n.t("set.exam.item.few", "пункта");
        return I18n.t("set.exam.item.many", "пунктов");
    };
    const close = () => {
        document.removeEventListener("keydown", onKey);
        ov.remove();
        unlockScroll();
    };
    const onKey = (e) => {
        if (e.key !== "Escape")
            return;
        if (groupId) {
            groupId = null;
            drawHome();
        }
        else
            close();
    };
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", e => { if (e.target === ov)
        close(); });
    ov.querySelector("[data-close]").addEventListener("click", close);
    const addExam = (it) => {
        const fill = {
            id: "ef_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
            examId: it.id,
            name: it.name,
            date: (opts.date || new Date().toISOString().slice(0, 10)),
            ...(opts.time ? { time: opts.time } : {}),
            savedAt: new Date().toISOString(),
            values: {},
        };
        opts.onSaved(fill);
        close();
    };
    const drawHome = () => {
        groupId = null;
        titleEl.textContent = I18n.t("params.exam.pick_title", "Добавить осмотр");
        if (!list.length) {
            body.innerHTML = `<p class="muted">${esc(I18n.t("params.exam.none_on", "Нет включённых осмотров. Включите пункты в Настройки → Осмотр."))}</p>
        <p><a href="#/settings/exam">${esc(I18n.t("params.exam.to_settings", "Открыть настройки осмотра"))}</a></p>`;
            return;
        }
        body.innerHTML = `<p class="muted exampick-lead">${esc(I18n.t("params.exam.pick_cats", "Сначала выберите раздел осмотра."))}</p>
      <div class="dx-grid exampick-grid">${activeGroups.map(g => {
            const n = (byGroup.get(g.id) || []).length;
            const gTitle = I18n.t("set.exam.g." + g.id, g.title);
            const gDesc = I18n.t("set.exam.g." + g.id + ".desc", g.desc);
            return `<button type="button" class="dx-card exampick-card" data-group="${esc(g.id)}">
          <span class="dx-name">${esc(gTitle)}</span>
          <span class="dx-desc">${esc(gDesc)}</span>
          <span class="dx-count">${n} ${plural(n)}</span></button>`;
        }).join("")}</div>`;
        body.querySelectorAll("[data-group]").forEach(btn => {
            btn.onclick = () => drawGroup(btn.dataset.group);
        });
    };
    const drawGroup = (gid) => {
        groupId = gid;
        const g = Exams.GROUPS.find(x => x.id === gid);
        const items = byGroup.get(gid) || [];
        titleEl.textContent = g ? I18n.t("set.exam.g." + g.id, g.title) : gid;
        body.innerHTML = `<p class="muted exampick-lead">${esc(I18n.t("params.exam.pick_lead", "Выберите осмотр — он появится в карточке, заполнять можно там."))}</p>
      <div class="exampick-list">${items.map(it => `<button type="button" class="btn exampick-item" data-exam="${esc(it.id)}">${esc(Exams.examItemTitle(it))}</button>`).join("")}</div>
      <div class="exam-actions" style="margin-top:14px">
        <button type="button" class="btn" data-back>${esc(I18n.t("params.exam.back_cats", "← К разделам"))}</button>
      </div>`;
        body.querySelector("[data-back]").onclick = () => drawHome();
        body.querySelectorAll("[data-exam]").forEach(btn => {
            btn.onclick = () => {
                const it = items.find(x => x.id === btn.dataset.exam);
                if (it)
                    addExam(it);
            };
        });
    };
    drawHome();
}
/** Старый examId → новый; remap полей при конфликте имён (часто `level`). */
const EXAM_MERGE = {
    gen_resp_rate: { target: "gen_rr" },
    resp_auscultation: { target: "gen_rr" },
    resp_rales: { target: "gen_rr" },
    resp_dyspnea: { target: "gen_rr", remap: { level: "dyspnea" } },
    resp_percussion: { target: "gen_rr", remap: { sound: "perc_sound", where_left: "perc_left", where_right: "perc_right" } },
    skin_color: { target: "skin_exam" },
    skin_moisture: { target: "skin_exam", remap: { level: "moisture" } },
    skin_rash: { target: "skin_exam" },
    skin_jaundice: { target: "skin_exam", remap: { level: "jaundice" } },
    skin_cyanosis: { target: "skin_exam", remap: { level: "cyanosis" } },
    gen_state: { target: "gen_exam" },
    gen_consciousness: { target: "gen_exam" },
    lymph_enlarged: { target: "lymph_exam" },
    lymph_note: { target: "lymph_exam" },
    head_pharynx: { target: "head_exam" },
    head_eyes: { target: "head_exam" },
    head_thyroid: { target: "head_exam", remap: { size: "thyroid_size" } },
    cardio_sounds: { target: "cardio_exam" },
    cardio_murmur: { target: "cardio_exam" },
    cardio_rhythm: { target: "cardio_exam" },
    cardio_edema_legs: { target: "cardio_exam", remap: { level: "edema_legs" } },
    cardio_peripheral: { target: "cardio_exam" },
    abd_soft: { target: "abd_exam" },
    abd_tenderness: { target: "abd_exam", remap: { level: "tenderness" } },
    abd_liver: { target: "abd_exam", remap: { edge: "liver" } },
    abd_spleen: { target: "abd_exam", remap: { size: "spleen" } },
    abd_bowel: { target: "abd_exam" },
    urine_tapping: { target: "urine_exam" },
    urine_face_edema: { target: "urine_exam", remap: { level: "face_edema" } },
    neuro_meningeal: { target: "neuro_exam", remap: { level: "meningeal" } },
    neuro_strength: { target: "neuro_exam" },
    neuro_romberg: { target: "neuro_exam", remap: { result: "romberg" } },
    neuro_pupils: { target: "neuro_exam" },
    msk_joints: { target: "msk_exam" },
    msk_rom: { target: "msk_exam" },
    msk_deformity: { target: "msk_exam" },
    other_local: { target: "other_exam", remap: { findings: "local_findings" } },
    other_note: { target: "other_exam", remap: { findings: "other_findings" } },
};
function remapValues(values, remap) {
    if (!remap)
        return { ...values };
    const out = { ...values };
    for (const [from, to] of Object.entries(remap)) {
        if (out[from] === undefined || out[from] === "")
            continue;
        if (out[to] === undefined || out[to] === "")
            out[to] = out[from];
        delete out[from];
    }
    return out;
}
function mergeFillValues(dst, src) {
    for (const [k, v] of Object.entries(src.values)) {
        if (v === undefined || v === "")
            continue;
        if (k === "note") {
            const a = dst.values.note != null && dst.values.note !== "" ? String(dst.values.note) : "";
            const b = String(v);
            if (!a)
                dst.values.note = b;
            else if (a !== b)
                dst.values.note = a + "\n" + b;
            continue;
        }
        if (dst.values[k] === undefined || dst.values[k] === "")
            dst.values[k] = v;
    }
}
function collapseExamId(fills, examId, date) {
    const keep = fills.findIndex(f => f.examId === examId && f.date === date);
    if (keep < 0)
        return false;
    let changed = false;
    for (let i = fills.length - 1; i > keep; i--) {
        if (fills[i].examId !== examId || fills[i].date !== date)
            continue;
        mergeFillValues(fills[keep], fills[i]);
        fills.splice(i, 1);
        changed = true;
    }
    return changed;
}
function dayFromSavedAt(iso) {
    const m = /^(\d{4}-\d{2}-\d{2})/.exec(iso || "");
    return m ? m[1] : "";
}
/** Сливает устаревшие id слайдеров; дописывает date у старых записей. */
export function migrateExamFills(fills) {
    let changed = false;
    const today = new Date().toISOString().slice(0, 10);
    const targets = new Set();
    for (const f of fills) {
        if (!f.date) {
            f.date = dayFromSavedAt(f.savedAt) || today;
            changed = true;
        }
        const m = EXAM_MERGE[f.examId];
        if (m) {
            f.values = remapValues(f.values, m.remap);
            f.examId = m.target;
            f.name = Exams.get(m.target)?.name || f.name;
            targets.add(m.target + "\0" + f.date);
            changed = true;
        }
        else if (f.examId === "gen_rr" && (f.name === "Чистота дыхания" || f.name === "Частота дыхания")) {
            f.name = Exams.get("gen_rr")?.name || "Параметры дыхания";
            changed = true;
        }
    }
    for (const key of targets) {
        const [id, date] = key.split("\0");
        if (collapseExamId(fills, id, date))
            changed = true;
    }
    return changed;
}
/** Краткая выписка результата для списка (если бланк свёрнут). */
export function fillSummary(fill) {
    Exams.applyOwn(Settings.load().exams);
    const it = Exams.get(fill.examId);
    const parts = [];
    const noteParts = [];
    if (it) {
        if (it.id === "params_bp") {
            const sys = fill.values.sys, dia = fill.values.dia;
            if ((sys !== undefined && sys !== "") || (dia !== undefined && dia !== "")) {
                parts.push(`${sys !== undefined && sys !== "" ? sys : "—"}/${dia !== undefined && dia !== "" ? dia : "—"}`);
            }
            const pulse = fill.values.pulse, temp = fill.values.temp, spo2 = fill.values.spo2;
            if (pulse !== undefined && pulse !== "")
                parts.push(`${pulse} ${I18n.t("fld.PULSE.unit", "уд/мин")}`);
            if (temp !== undefined && temp !== "")
                parts.push(`${temp}${I18n.t("fld.TEMP.unit", "°C")}`);
            if (spo2 !== undefined && spo2 !== "")
                parts.push(`SpO₂ ${spo2}`);
        }
        if (it.id === "params_size") {
            const h = fill.values.height, w = fill.values.weight, bmi = fill.values.bmi;
            if (h !== undefined && h !== "")
                parts.push(`${h} ${I18n.t("fld.HEIGHT.unit", "см")}`);
            if (w !== undefined && w !== "")
                parts.push(`${w} ${I18n.t("fld.WEIGHT.unit", "кг")}`);
            if (bmi !== undefined && bmi !== "")
                parts.push(`${I18n.t("fld.BMI", "ИМТ")} ${bmi}`);
        }
        for (const l of Exams.flatSigns(it)) {
            if (it.id === "params_bp" && (l.id === "sys" || l.id === "dia" || l.id === "pulse" || l.id === "temp" || l.id === "spo2"))
                continue;
            if (it.id === "params_size" && (l.id === "height" || l.id === "weight" || l.id === "bmi" || l.id === "whr"))
                continue;
            const v = fill.values[l.id];
            if (v === undefined || v === "" || v === 0)
                continue;
            if (Exams.usesCheck(l) && v)
                parts.push(l.label);
            else if (Exams.usesText(l))
                noteParts.push(String(v));
            else if (Exams.usesRadio(l)) {
                const lab = (l.options || []).find(o => o[0] === String(v))?.[1] || String(v);
                parts.push(lab);
            }
            else if (Exams.usesNumber(l) || Exams.usesSlider(l)) {
                if (it.id === "params_size" && l.id === "waist")
                    parts.push(`${v} ${I18n.t("fld.WAIST.unit", "см")}`);
                else
                    parts.push(`${l.label}: ${v}`);
            }
            else
                parts.push(`${l.label}: ${v}`);
        }
    }
    else {
        for (const [k, v] of Object.entries(fill.values)) {
            if (v === undefined || v === "" || v === 0)
                continue;
            if (typeof v === "number" && v === 1)
                parts.push(k);
            else
                noteParts.push(String(v));
        }
    }
    const head = parts.join(", ");
    const note = noteParts.join(" · ");
    if (head && note)
        return head + ". " + note;
    return head || note || "—";
}
